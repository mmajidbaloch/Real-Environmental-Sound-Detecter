# inference.py
"""
Inference script for audio deepfake detection models.
Outputs probabilities: {"deepfake_percentage": X%, "real_percentage": Y%}
"""

import torch
import os
import json
import numpy as np
from preprocessing.audio_preprocess import load_audio, extract_mfcc
from models.baseline_cnn import BaselineCNN
from models.baseline_lstm import BaselineLSTM
from models.proposed_model_A import ProposedModelA
from models.proposed_model_B import ProposedModelB
from training.train_utils import get_device

# Model registry
MODELS_CONFIG = {
    "model1_cnn": {"class": BaselineCNN, "kwargs": {"n_mfcc": 40}},
    "model2_lstm": {"class": BaselineLSTM, "kwargs": {"n_features": 40}},
    "model3_proposedA": {"class": ProposedModelA, "kwargs": {"n_mfcc": 40}},
    "model4_proposedB": {"class": ProposedModelB, "kwargs": {"n_mfcc": 40}},
}

def load_model(model_name, checkpoint_path, device):
    """
    Load a trained model from checkpoint.
    
    Args:
        model_name: Name of the model (e.g., 'model1_cnn')
        checkpoint_path: Path to saved model weights
        device: torch device (cpu or cuda)
    
    Returns:
        model: Loaded model in eval mode
    """
    if model_name not in MODELS_CONFIG:
        raise ValueError(f"Unknown model: {model_name}")
    
    config = MODELS_CONFIG[model_name]
    model = config["class"](**config["kwargs"]).to(device)
    
    # Load checkpoint
    checkpoint = torch.load(checkpoint_path, map_location=device)
    model.load_state_dict(checkpoint['model_state_dict'])
    model.eval()
    
    return model

def predict_audio(audio_path, model_name, checkpoint_path, device=None):
    """
    Predict deepfake vs real for a single audio file.
    
    Args:
        audio_path: Path to audio file (.wav, .mp3, etc.)
        model_name: Name of the model to use
        checkpoint_path: Path to saved model weights
        device: torch device (default: auto-detect)
    
    Returns:
        dict: {
            "deepfake_percentage": float (0-100),
            "real_percentage": float (0-100),
            "model": str,
            "confidence": float (0-100)
        }
    """
    if device is None:
        device = get_device()
    
    # Load model
    model = load_model(model_name, checkpoint_path, device)
    
    # Load and preprocess audio
    waveform, sr = load_audio(audio_path)
    mfcc = extract_mfcc(waveform, sr)
    mfcc_tensor = torch.tensor(mfcc, dtype=torch.float32).unsqueeze(0).to(device)  # Add batch dim
    
    # Inference
    with torch.no_grad():
        logits = model(mfcc_tensor)  # Raw output before softmax
        probabilities = torch.nn.functional.softmax(logits, dim=1)[0]  # Apply softmax
        
        # Get percentages
        real_percentage = probabilities[0].item() * 100  # Class 0: real
        deepfake_percentage = probabilities[1].item() * 100  # Class 1: deepfake
        confidence = max(probabilities).item() * 100
    
    return {
        "deepfake_percentage": round(deepfake_percentage, 2),
        "real_percentage": round(real_percentage, 2),
        "model": model_name,
        "confidence": round(confidence, 2)
    }

def predict_audio_ensemble(audio_path, models_config=None, device=None):
    """
    Predict using all 4 models and return ensemble average.
    
    Args:
        audio_path: Path to audio file
        models_config: Dict with model names as keys and checkpoint paths as values
        device: torch device
    
    Returns:
        dict: Ensemble predictions with individual model results
    """
    if device is None:
        device = get_device()
    
    if models_config is None:
        models_config = {
            "model1_cnn": "saved_models/model1_cnn.pth",
            "model2_lstm": "saved_models/model2_lstm.pth",
            "model3_proposedA": "saved_models/model3_proposedA.pth",
            "model4_proposedB": "saved_models/model4_proposedB.pth",
        }
    
    predictions = {}
    deepfake_probs = []
    real_probs = []
    
    for model_name, checkpoint_path in models_config.items():
        try:
            result = predict_audio(audio_path, model_name, checkpoint_path, device)
            predictions[model_name] = result
            deepfake_probs.append(result["deepfake_percentage"])
            real_probs.append(result["real_percentage"])
        except Exception as e:
            print(f"Error with {model_name}: {e}")
            continue
    
    # Ensemble average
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

if __name__ == "__main__":
    # Example usage
    import sys
    
    if len(sys.argv) < 2:
        print("Usage: python inference.py <audio_path> [model_name]")
        print("Models: model1_cnn, model2_lstm, model3_proposedA, model4_proposedB")
        sys.exit(1)
    
    audio_file = sys.argv[1]
    model_choice = sys.argv[2] if len(sys.argv) > 2 else None
    
    if not os.path.exists(audio_file):
        print(f"Error: Audio file not found: {audio_file}")
        sys.exit(1)
    
    device = get_device()
    print(f"Using device: {device}")
    
    if model_choice:
        # Single model
        checkpoint = f"saved_models/{model_choice}.pth"
        if not os.path.exists(checkpoint):
            print(f"Error: Model checkpoint not found: {checkpoint}")
            sys.exit(1)
        result = predict_audio(audio_file, model_choice, checkpoint, device)
        print(json.dumps(result, indent=2))
    else:
        # Ensemble
        result = predict_audio_ensemble(audio_file, device=device)
        print(json.dumps(result, indent=2))
