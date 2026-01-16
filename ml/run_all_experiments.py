# run_all_experiments.py
import os
import torch
from datasets.sound_dataset import get_dataloaders
from models.baseline_cnn import BaselineCNN
from models.baseline_lstm import BaselineLSTM
from models.proposed_model_A import ProposedModelA
from models.proposed_model_B import ProposedModelB
from training.train_utils import set_seed, train_model, get_device
from evaluation.evaluate import evaluate_model_on_test
from evaluation.save_plots import save_training_curves

# -----------------------------
# Configuration
# -----------------------------
BATCH_SIZE = 8  # Reduced for stability
EPOCHS = 20
LEARNING_RATE = 1e-3
DATA_DIR = "data"
SAVED_MODELS_DIR = "saved_models"
PLOTS_DIR_BASE = "plots"
RESULTS_DIR = "results"

set_seed(42)
device = get_device()

print(f"Using device: {device}")
print(f"Batch size: {BATCH_SIZE}, Epochs: {EPOCHS}")

# -----------------------------
# Load data (with caching for efficiency)
# ----------------------------- 
print("Loading data...")
train_loader, val_loader, test_loader = get_dataloaders(batch_size=BATCH_SIZE, data_dir=DATA_DIR)
print(f"Data loaded successfully")
print(f"Train batches: {len(train_loader)}, Val batches: {len(val_loader)}, Test batches: {len(test_loader)}")

# -----------------------------
# Define all models
# -----------------------------
models_info = [
    {"name": "model1_cnn", "model": BaselineCNN(n_mfcc=40)},
    {"name": "model2_lstm", "model": BaselineLSTM(n_features=40)},
    {"name": "model3_proposedA", "model": ProposedModelA(n_mfcc=40)},
    {"name": "model4_proposedB", "model": ProposedModelB(n_mfcc=40)},
]

# Create directories
os.makedirs(SAVED_MODELS_DIR, exist_ok=True)
os.makedirs(RESULTS_DIR, exist_ok=True)
os.makedirs(PLOTS_DIR_BASE, exist_ok=True)

# -----------------------------
# Train all models
# -----------------------------
for idx, info in enumerate(models_info, 1):
    name = info["name"]
    model = info["model"].to(device)

    checkpoint_path = os.path.join(SAVED_MODELS_DIR, f"{name}.pth")
    plots_dir = os.path.join(PLOTS_DIR_BASE, name)
    os.makedirs(plots_dir, exist_ok=True)

    print(f"\n{'='*50}")
    print(f"[{idx}/{len(models_info)}] Training {name}")
    print(f"{'='*50}")

    # Train the model
    trained_model, train_losses, train_accuracies, val_losses, val_accuracies = train_model(
        model, train_loader, val_loader,
        epochs=EPOCHS, lr=LEARNING_RATE,
        checkpoint_path=checkpoint_path, device=device
    )

    # Save training curves
    try:
        save_training_curves(
            train_losses, train_accuracies,
            os.path.join(plots_dir, "loss.pdf"),
            os.path.join(plots_dir, "accuracy.pdf")
        )
    except Exception as e:
        print(f"Warning: Could not save plots: {e}")

    # Evaluate on test set
    metrics_json_path = os.path.join(RESULTS_DIR, f"{name}_results.json")
    confusion_path = os.path.join(plots_dir, "confusion_matrix.pdf")
    try:
        metrics = evaluate_model_on_test(trained_model, test_loader, metrics_json_path, confusion_path, device=device)
    except Exception as e:
        print(f"Warning: Could not evaluate: {e}")

    print(f"✓ {name} training complete\n")

print("\n" + "="*50)
print("✓ All training complete!")
print("="*50)
print("\nModels saved to:", SAVED_MODELS_DIR)
print("Results saved to:", RESULTS_DIR)
print("Plots saved to:", PLOTS_DIR_BASE)
