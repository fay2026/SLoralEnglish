# Local LLM Setup - Cost-Free AI Features!

Use LiquidAI's LFM2.5-1.2B-Instruct model locally for **FREE vocabulary lookups** with no API costs!

## 🎯 Benefits

- ✅ **Zero API Costs** - No OpenAI charges
- ✅ **Offline** Capability - Works without internet
- ✅ **Privacy** - Data stays on your machine
- ✅ **Fast** - No network latency
- ✅ **Automatic Fallback** - Uses OpenAI if local model unavailable

## 📋 Requirements

- Python 3.8 or higher
- ~2.5 GB disk space for the model
- 4GB+ RAM recommended
- (Optional) NVIDIA GPU with CUDA for faster inference

## 🚀 Quick Setup

### Step 1: Install Python Dependencies

```bash
pip install transformers torch huggingface_hub
```

For GPU support (optional, much faster):
```bash
pip install transformers torch huggingface_hub --index-url https://download.pytorch.org/whl/cu118
```

### Step 2: Download the Model

```bash
python scripts/download_llm.py
```

This downloads the LiquidAI LFM2.5-1.2B-Instruct model (~2.35 GB) to `models/LFM2.5-1.2B-Instruct/`

**Download time:** 5-15 minutes depending on your connection

### Step 3: Test the Model

```bash
python -c "from lib.localLLMUtils import is_model_available; print('✅ Model ready!' if is_model_available() else '❌ Model not found')"
```

## 🎮 Usage

The app will **automatically use the local LLM** when available:

1. Open your vocabulary modal
2. Click "Auto-Fill" 
3. The system tries local LLM first (free!)
4. Falls back to OpenAI if local model unavailable

You'll see in the console:
- `✅ Using local LLM (cost-free!)` - No charges!
- `Using OpenAI API` - Using paid API

## 🔧 Advanced Options

### Check Model Status

```python
from lib.localLLMUtils import is_model_available, get_model_path

if is_model_available():
    print(f"Model ready at: {get_model_path()}")
else:
    print("Model not downloaded")
```

### Manual Model Loading

```python
from lib.localLLMUtils import load_model, generate_vocabulary_info

# Load model (happens automatically on first use)
model, tokenizer = load_model()

# Generate vocabulary info
result = generate_vocabulary_info("example")
print(result)
# {'word': 'example', 'pronunciation': '/ɪɡˈzæmpəl/', 
#  'definition': '...', 'example': '...'}
```

### Unload Model (Free Memory)

```python
from lib.localLLMUtils import unload_model

unload_model()  # Frees ~2-3 GB RAM
```

## 🐛 Troubleshooting

### "Model not found"
```bash
# Download the model
python scripts/download_llm.py
```

### "transformers not installed"
```bash
pip install transformers torch huggingface_hub
```

### Slow inference on CPU
- Expected: 5-15 seconds per word on CPU
- Solution: Install CUDA-enabled PyTorch for GPU acceleration (100x faster)

### Out of memory
- Close other applications
- Or disable local LLM and use OpenAI only

## 📊 Performance Comparison

| Method | Cost | Speed (CPU) | Speed (GPU) | Offline |
|--------|------|-------------|-------------|---------|
| Local LLM | **FREE** | 5-15s | 0.5-2s | ✅ Yes |
| OpenAI | ~$0.01/word | 1-3s | 1-3s | ❌ No |

## 🔄 Fallback Behavior

The system is smart:
1. **Try local LLM first** (if model downloaded)
2. **Fallback to OpenAI** (if local LLM fails/unavailable)
3. **Never fails** - Always provides vocabulary info

## 🎓 Model Information

- **Name:** LiquidAI/LFM2.5-1.2B-Instruct
- **Size:** 1.2 billion parameters (2.35 GB)
- **License:** LFM1.0
- **Source:** https://huggingface.co/LiquidAI/LFM2.5-1.2B-Instruct

## 💡 Tips

1. **First run is slow** - Model loads into memory (~10-30 seconds)
2. **Keep model loaded** - Subsequent requests are instant
3. **Use GPU** - 50-100x faster than CPU
4. **Batch requests** - Process multiple words efficiently
5. **Fallback works** - Don't worry if setup fails, OpenAI still works!

## 🆘 Need Help?

- Model issues: Check scripts/download_llm.py
- API issues: Check app/api/vocabulary-lookup/route.ts  
- Python errors: Ensure Python 3.8+ and dependencies installed

---

**Enjoy cost-free AI-powered vocabulary learning! 🎉**
