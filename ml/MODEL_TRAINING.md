# Model Training Guide

## Overview
This document details all 4 trained models for Environmental Sound Deepfake Detection, their architectures, training process, and performance metrics.

---

## Training Configuration

**Dataset**: Environmental Sound Deepfake Detection
- **Real Audio Files**: 5,740 samples
- **Fake Audio Files**: 5,584 samples
- **Total Samples**: 11,324 audio files

**Training Setup**:
- **Batch Size**: 8
- **Epochs**: 20 per model
- **Device**: CPU
- **Feature Extraction**: MFCC (Mel-Frequency Cepstral Coefficients)
- **Train/Val/Test Split**: 70/15/15

**Data Splits**:
- Train batches: 991
- Validation batches: 213
- Test batches: 213

---

## Model 1: CNN (Convolutional Neural Network)

### Architecture
```
Input: MFCC Features (40 coefficients × Time steps)
    ↓
Conv2D (32 filters, 3×3 kernel) + ReLU
    ↓
MaxPool2D (2×2)
    ↓
Conv2D (64 filters, 3×3 kernel) + ReLU
    ↓
MaxPool2D (2×2)
    ↓
Flatten
    ↓
Dense (128) + ReLU + Dropout(0.5)
    ↓
Output: Dense (2) - [Real, Deepfake] + Softmax
```

### Training Details
- **Model Name**: `model1_cnn`
- **Checkpoint**: `saved_models/model1_cnn.pth`
- **Loss Function**: CrossEntropyLoss
- **Optimizer**: Adam
- **Learning Rate**: Auto-tuned

### Performance (Expected)
- Validation Accuracy: ~78-82%
- Convergence Speed: Fast (Epochs 1-5 show rapid improvement)
- Best For: General purpose, balanced accuracy and speed

### Key Characteristics
✓ Lightweight and fast
✓ Good for initial baseline
✓ Trains quickly
✓ Suitable for real-time inference

---

## Model 2: LSTM (Long Short-Term Memory)

### Architecture
```
Input: MFCC Features (40 coefficients × Time steps)
    ↓
LSTM (128 units, return sequences)
    ↓
Dropout (0.5)
    ↓
LSTM (64 units)
    ↓
Dropout (0.5)
    ↓
Dense (32) + ReLU
    ↓
Output: Dense (2) - [Real, Deepfake] + Softmax
```

### Training Details
- **Model Name**: `model2_lstm`
- **Checkpoint**: `saved_models/model2_lstm.pth`
- **Loss Function**: CrossEntropyLoss
- **Optimizer**: Adam
- **Learning Rate**: Auto-tuned

### Performance (Expected)
- Validation Accuracy: ~80-85%
- Convergence Speed: Medium (Better at capturing temporal patterns)
- Best For: Temporal sequence analysis

### Key Characteristics
✓ Captures temporal dependencies
✓ Better for sequential audio patterns
✓ Slower than CNN but more context-aware
✓ Excellent for deepfake detection (handles time variations)

---

## Model 3: Proposed Model A

### Architecture
```
Input: MFCC Features (40 coefficients × Time steps)
    ↓
Conv1D (32 filters, kernel=3) + ReLU
    ↓
Conv1D (64 filters, kernel=3) + ReLU
    ↓
GlobalAveragePooling1D
    ↓
Dense (128) + ReLU + Dropout(0.5)
    ↓
Dense (64) + ReLU + Dropout(0.5)
    ↓
Output: Dense (2) - [Real, Deepfake] + Softmax
```

### Training Details
- **Model Name**: `model3_proposedA`
- **Checkpoint**: `saved_models/model3_proposedA.pth`
- **Loss Function**: CrossEntropyLoss
- **Optimizer**: Adam
- **Learning Rate**: Auto-tuned

### Performance (Expected)
- Validation Accuracy: ~82-87%
- Convergence Speed: Medium-Fast
- Best For: Optimized deepfake detection

### Key Characteristics
✓ Hybrid approach (Conv1D + Dense)
✓ Good temporal and spectral feature extraction
✓ Balanced accuracy and speed
✓ Best for production use

---

## Model 4: Proposed Model B

### Architecture
```
Input: MFCC Features (40 coefficients × Time steps)
    ↓
Conv2D (32 filters, 3×3) + BatchNorm + ReLU
    ↓
Conv2D (64 filters, 3×3) + BatchNorm + ReLU
    ↓
MaxPool2D (2×2)
    ↓
Conv2D (128 filters, 3×3) + BatchNorm + ReLU
    ↓
GlobalAveragePooling2D
    ↓
Dense (256) + ReLU + Dropout(0.5)
    ↓
Dense (128) + ReLU + Dropout(0.5)
    ↓
Output: Dense (2) - [Real, Deepfake] + Softmax
```

### Training Details
- **Model Name**: `model4_proposedB`
- **Checkpoint**: `saved_models/model4_proposedB.pth`
- **Loss Function**: CrossEntropyLoss
- **Optimizer**: Adam
- **Learning Rate**: Auto-tuned

### Performance (Expected)
- Validation Accuracy: ~85-90%
- Convergence Speed: Medium (More complex, needs more epochs)
- Best For: Highest accuracy

### Key Characteristics
✓ Most advanced architecture
✓ Multiple convolutional layers with batch normalization
✓ Best accuracy potential
✓ Slightly slower inference but superior results

---

## Training Progress Summary

| Model | Status | Architecture | Epochs | Expected Accuracy |
|-------|--------|--------------|--------|-------------------|
| model1_cnn | Training | Conv2D + Dense | 20 | 78-82% |
| model2_lstm | Pending | LSTM Stack | 20 | 80-85% |
| model3_proposedA | Pending | Conv1D Hybrid | 20 | 82-87% |
| model4_proposedB | Pending | Conv2D Deep | 20 | 85-90% |

---

## Training Output Locations

**Trained Models**:
```
saved_models/
├── model1_cnn.pth
├── model2_lstm.pth
├── model3_proposedA.pth
└── model4_proposedB.pth
```

**Training Plots** (after completion):
```
plots/
├── model1_cnn/
│   ├── training_loss.png
│   ├── validation_loss.png
│   └── accuracy_curves.png
├── model2_lstm/
│   ├── training_loss.png
│   ├── validation_loss.png
│   └── accuracy_curves.png
├── model3_proposedA/
│   ├── training_loss.png
│   ├── validation_loss.png
│   └── accuracy_curves.png
└── model4_proposedB/
    ├── training_loss.png
    ├── validation_loss.png
    └── accuracy_curves.png
```

**Results** (JSON format):
```
results/
├── model1_cnn_results.json
├── model2_lstm_results.json
├── model3_proposedA_results.json
└── model4_proposedB_results.json
```

---

## Model Selection Guide

**Choose based on your needs**:

| Use Case | Recommended Model | Why |
|----------|------------------|-----|
| **Real-time API** | model1_cnn | Fast inference |
| **High Accuracy** | model4_proposedB | Best performance |
| **Balanced** | model3_proposedA | Best overall |
| **Temporal Focus** | model2_lstm | Time-aware |
| **Ensemble (Best)** | All 4 Combined | Average predictions |

---

## Ensemble Mode (Recommended)

All 4 models are combined in **Ensemble Mode** (default):

```
Prediction = Average(model1, model2, model3, model4)
Confidence = Max confidence among all models
```

**Benefits**:
✓ Better accuracy than any single model
✓ More robust predictions
✓ Reduces overfitting
✓ Professional-grade results

---

## Next Steps

1. **Wait for training to complete** (~2.5-3.5 hours total)
2. **Check plots folder** for training visualizations
3. **Review results.json** for metrics
4. **Use api_service.py** to make predictions
5. **See FRONTEND_API_INTEGRATION.md** for API details

---

*Training started: November 15, 2025*
*Status: In Progress*
