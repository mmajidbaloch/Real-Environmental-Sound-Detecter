# test_inference.py
"""
Simple test script to verify inference is working correctly
Tests the models after training is complete
"""

import os
import json
import sys
from pathlib import Path

def test_inference():
    """Test if inference is working"""
    try:
        from api_service import SoundDeepfakeDetector
        print("✓ Successfully imported SoundDeepfakeDetector")
        
        # Initialize detector
        detector = SoundDeepfakeDetector()
        print(f"✓ Loaded {len(detector.models)} models")
        
        if len(detector.models) == 0:
            print("⚠ Warning: No models loaded. Train models first:")
            print("  python run_all_experiments.py")
            return False
        
        # List available models
        print("\nAvailable models:")
        for model_name in detector.models.keys():
            print(f"  - {model_name}")
        
        # Check if test audio exists
        test_audio_files = []
        if os.path.exists("data/real"):
            real_files = list(Path("data/real").glob("*.wav"))
            if real_files:
                test_audio_files.append(real_files[0])
                print(f"\nFound test file (real): {real_files[0].name}")
        
        if os.path.exists("data/fake"):
            fake_files = list(Path("data/fake").glob("*.wav"))
            if fake_files:
                test_audio_files.append(fake_files[0])
                print(f"Found test file (fake): {fake_files[0].name}")
        
        if not test_audio_files:
            print("\n⚠ No test audio files found")
            print("Add audio files to data/real/ or data/fake/")
            return False
        
        print("\n" + "="*50)
        print("Testing Inference")
        print("="*50)
        
        for test_file in test_audio_files:
            print(f"\nTesting: {test_file.name}")
            print("-" * 50)
            
            try:
                # Test ensemble
                result = detector.predict_ensemble(str(test_file))
                
                print("Ensemble Result:")
                print(f"  Deepfake:  {result['ensemble']['deepfake_percentage']}%")
                print(f"  Real:      {result['ensemble']['real_percentage']}%")
                print(f"  Confidence: {result['ensemble']['confidence']}%")
                print(f"  Models used: {result['ensemble']['num_models']}")
                
                # Show individual models
                print("\nIndividual Models:")
                for model_name, pred in result['individual_models'].items():
                    print(f"  {model_name}:")
                    print(f"    Deepfake: {pred['deepfake_percentage']}%")
                    print(f"    Real: {pred['real_percentage']}%")
                
            except Exception as e:
                print(f"✗ Error during inference: {e}")
                import traceback
                traceback.print_exc()
                return False
        
        print("\n" + "="*50)
        print("✓ All tests passed!")
        print("="*50)
        return True
        
    except Exception as e:
        print(f"✗ Error: {e}")
        import traceback
        traceback.print_exc()
        return False


if __name__ == "__main__":
    success = test_inference()
    sys.exit(0 if success else 1)
