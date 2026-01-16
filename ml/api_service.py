# api_service.py
"""
API Service for Environmental Sound Deepfake Detection
Provides a simple interface to predict if sound is deepfake or real
Returns JSON with percentage probabilities
"""

import torch
import os
import json
import sys
from pathlib import Path
from preprocessing.audio_preprocess import load_audio, extract_mfcc
from models.baseline_cnn import BaselineCNN
from models.baseline_lstm import BaselineLSTM
from models.proposed_model_A import ProposedModelA
from models.proposed_model_B import ProposedModelB
from training.train_utils import get_device

# Get the directory where this script is located
SCRIPT_DIR = Path(__file__).parent.resolve()

# Model registry
MODELS_CONFIG = {
    "model1_cnn": {"class": BaselineCNN, "kwargs": {"n_mfcc": 40}},
    "model2_lstm": {"class": BaselineLSTM, "kwargs": {"n_features": 40}},
    "model3_proposedA": {"class": ProposedModelA, "kwargs": {"n_mfcc": 40}},
    "model4_proposedB": {"class": ProposedModelB, "kwargs": {"n_mfcc": 40}},
}

MODEL_PATHS = {
    "model1_cnn": str(SCRIPT_DIR / "saved_models" / "model1_cnn.pth"),
    "model2_lstm": str(SCRIPT_DIR / "saved_models" / "model2_lstm.pth"),
    "model3_proposedA": str(SCRIPT_DIR / "saved_models" / "model3_proposedA.pth"),
    "model4_proposedB": str(SCRIPT_DIR / "saved_models" / "model4_proposedB.pth"),
}


class SoundDeepfakeDetector:
    """Main detection service"""
    
    def __init__(self, device=None):
        self.device = device if device else get_device()
        self.models = {}
        self._load_all_models()
    
    def _load_all_models(self):
        """Load all trained models"""
        for model_name, checkpoint_path in MODEL_PATHS.items():
            try:
                if not os.path.exists(checkpoint_path):
                    print(f"Warning: Model checkpoint not found: {checkpoint_path}")
                    continue
                
                config = MODELS_CONFIG[model_name]
                model = config["class"](**config["kwargs"]).to(self.device)
                
                checkpoint = torch.load(checkpoint_path, map_location=self.device)
                model.load_state_dict(checkpoint['model_state_dict'])
                model.eval()
                
                self.models[model_name] = model
                print(f"✓ Loaded {model_name}")
            except Exception as e:
                print(f"✗ Failed to load {model_name}: {e}")
    
    def predict_single_model(self, audio_path, model_name):
        """
        Predict using a single model
        
        Returns:
            dict: {
                "deepfake_percentage": float,
                "real_percentage": float,
                "model": str,
                "confidence": float
            }
        """
        if model_name not in self.models:
            raise ValueError(f"Model {model_name} not loaded")
        
        model = self.models[model_name]
        
        # Load and preprocess
        waveform, sr = load_audio(audio_path)
        mfcc = extract_mfcc(waveform, sr)
        mfcc_tensor = torch.tensor(mfcc, dtype=torch.float32).unsqueeze(0).to(self.device)
        
        # Predict
        with torch.no_grad():
            logits = model(mfcc_tensor)
            probabilities = torch.nn.functional.softmax(logits, dim=1)[0]
            
            real_percentage = probabilities[0].item() * 100
            deepfake_percentage = probabilities[1].item() * 100
            confidence = max(probabilities).item() * 100
        
        return {
            "deepfake_percentage": round(deepfake_percentage, 2),
            "real_percentage": round(real_percentage, 2),
            "model": model_name,
            "confidence": round(confidence, 2)
        }
    
    def predict_ensemble(self, audio_path):
        """
        Predict using all available models and return ensemble average
        
        Returns:
            dict: {
                "ensemble": {
                    "deepfake_percentage": float,
                    "real_percentage": float,
                    "confidence": float,
                    "num_models": int
                },
                "individual_models": {
                    "model1_cnn": {...},
                    "model2_lstm": {...},
                    ...
                }
            }
        """
        if not self.models:
            raise RuntimeError("No models loaded")
        
        predictions = {}
        deepfake_probs = []
        real_probs = []
        
        for model_name in self.models.keys():
            try:
                result = self.predict_single_model(audio_path, model_name)
                predictions[model_name] = result
                deepfake_probs.append(result["deepfake_percentage"])
                real_probs.append(result["real_percentage"])
            except Exception as e:
                print(f"Error with {model_name}: {e}")
                continue
        
        # Calculate ensemble averages
        import numpy as np
        ensemble_deepfake = np.mean(deepfake_probs)
        ensemble_real = np.mean(real_probs)
        
        return {
            "ensemble": {
                "deepfake_percentage": round(ensemble_deepfake, 2),
                "real_percentage": round(ensemble_real, 2),
                "confidence": round(max(ensemble_deepfake, ensemble_real), 2),
                "num_models": len(predictions)
            },
            "individual_models": predictions
        }


# Flask API with CORS support for frontend integration
try:
    from flask import Flask, request, jsonify
    from flask_cors import CORS
    import tempfile
    
    app = Flask(__name__)
    CORS(app)  # Enable CORS for all routes
    detector = SoundDeepfakeDetector()
    
    # Store analysis history for reports endpoint
    analysis_history = []
    
    def format_response(raw_result, model_choice=None):
        """
        Format backend response to match frontend expectations
        Frontend expects: real_probability, fake_probability, noise_score, voice_to_text
        """
        # Handle ensemble vs single model response
        if "ensemble" in raw_result:
            ensemble = raw_result["ensemble"]
            return {
                "real_probability": ensemble["real_percentage"],
                "fake_probability": ensemble["deepfake_percentage"],
                "confidence": ensemble["confidence"],
                "num_models": ensemble["num_models"],
                "individual_models": raw_result["individual_models"],
                "noise_score": 0.0,  # Placeholder
                "voice_to_text": "N/A"  # Placeholder
            }
        else:
            # Single model response
            return {
                "real_probability": raw_result["real_percentage"],
                "fake_probability": raw_result["deepfake_percentage"],
                "confidence": raw_result["confidence"],
                "model": raw_result["model"],
                "noise_score": 0.0,  # Placeholder
                "voice_to_text": "N/A"  # Placeholder
            }
    
    @app.route('/analyze/', methods=['POST'])
    def analyze():
        """
        Main endpoint matching frontend expectations
        Frontend sends: file (audio), model (model name)
        """
        try:
            if 'file' not in request.files:
                return jsonify({"error": "No audio file provided"}), 400
            
            audio_file = request.files['file']
            model_choice = request.form.get('model', 'optimum')
            
            # Save to temporary file
            with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as tmp:
                audio_file.save(tmp.name)
                audio_path = tmp.name
            
            # Route to appropriate predictor
            if model_choice == 'optimum':
                raw_result = detector.predict_ensemble(audio_path)
            else:
                raw_result = detector.predict_single_model(audio_path, model_choice)
            
            response = format_response(raw_result, model_choice)
            
            # Store in history
            analysis_history.append({
                "filename": audio_file.filename,
                "model": model_choice,
                "result": response
            })
            
            # Cleanup temp file
            os.remove(audio_path)
            
            return jsonify(response), 200
            
        except Exception as e:
            print(f"Error in /analyze/: {e}")
            return jsonify({"error": str(e)}), 500
    
    @app.route('/reports/', methods=['GET'])
    def get_reports():
        """Get all saved analysis reports"""
        try:
            return jsonify(analysis_history), 200
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/predict', methods=['POST'])
    def predict():
        """Legacy endpoint - predict deepfake/real from uploaded audio"""
        try:
            if 'audio' not in request.files:
                return jsonify({"error": "No audio file provided"}), 400
            
            audio_file = request.files['audio']
            
            # Save to temporary file
            with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as tmp:
                audio_file.save(tmp.name)
                audio_path = tmp.name
            
            # Use ensemble by default
            raw_result = detector.predict_ensemble(audio_path)
            response = format_response(raw_result)
            
            # Cleanup temp file
            os.remove(audio_path)
            
            return jsonify(response), 200
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/predict/<model_name>', methods=['POST'])
    def predict_model(model_name):
        """Endpoint to predict with a specific model"""
        try:
            if 'audio' not in request.files:
                return jsonify({"error": "No audio file provided"}), 400
            
            audio_file = request.files['audio']
            
            # Save to temporary file
            with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as tmp:
                audio_file.save(tmp.name)
                audio_path = tmp.name
            
            raw_result = detector.predict_single_model(audio_path, model_name)
            response = format_response(raw_result, model_name)
            
            # Cleanup temp file
            os.remove(audio_path)
            
            return jsonify(response), 200
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/models', methods=['GET'])
    def get_models():
        """Get list of available models"""
        return jsonify({"models": list(detector.models.keys())}), 200
    
    @app.route('/health', methods=['GET'])
    def health():
        """Health check endpoint"""
        return jsonify({
            "status": "healthy",
            "models_loaded": len(detector.models),
            "available_models": list(detector.models.keys())
        }), 200
    
    if __name__ == "__main__":
        print("Starting Flask API server on http://0.0.0.0:5000")
        print("CORS enabled for frontend integration")
        print("Available endpoints:")
        print("  POST /analyze/ - Main endpoint for frontend")
        print("  GET  /reports/ - Get analysis history")
        print("  GET  /health  - Health check")
        app.run(debug=False, host="0.0.0.0", port=5000, threaded=True)

except ImportError:
    # Flask not installed, provide CLI interface only
    pass


if __name__ == "__main__":
    # CLI usage
    if len(sys.argv) < 2:
        print("Usage:")
        print("  python api_service.py <audio_path>              # Ensemble prediction")
        print("  python api_service.py <audio_path> <model_name> # Single model prediction")
        print("\nAvailable models: model1_cnn, model2_lstm, model3_proposedA, model4_proposedB")
        sys.exit(1)
    
    audio_file = sys.argv[1]
    model_choice = sys.argv[2] if len(sys.argv) > 2 else None
    
    if not os.path.exists(audio_file):
        print(f"Error: Audio file not found: {audio_file}")
        sys.exit(1)
    
    detector = SoundDeepfakeDetector()
    
    if model_choice:
        result = detector.predict_single_model(audio_file, model_choice)
    else:
        result = detector.predict_ensemble(audio_file)
    
    print(json.dumps(result, indent=2))
