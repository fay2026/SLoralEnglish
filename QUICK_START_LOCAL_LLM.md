# 🚀 Quick Start: Local LLM Setup

Get free, offline AI vocabulary lookups in 3 simple steps!

## Step 1: Install Python Dependencies

```bash
cd /Users/zhangfan/Desktop/pronunciation/SLoralEnglish-main
pip install -r requirements.txt
```

**Time:** ~2-5 minutes

## Step 2: Download the Model

```bash
python scripts/download_llm.py
```

**Time:** ~5-15 minutes (downloads 2.35 GB)  
**Space:** ~2.5 GB on disk

## Step 3: Test It!

```bash
python scripts/test_local_llm.py
```

This will:
- ✅ Check if model is ready
- ✅ Test vocabulary generation
- ✅ Verify API integration

## 🎉 You're Done!

The app now uses **local LLM first** (free!) with automatic fallback to OpenAI.

### How to Use:

1. Open http://localhost:3000
2. Go to "My Vocabulary" tab
3. Click "Add Word"
4. Click any "Auto-Fill" button
5. Check console:
   - `✅ Using local LLM (cost-free!)` = Free!
   - `Using OpenAI API` = Paid fallback

## 💰 Cost Savings

- **Before:** ~$0.01 per word (OpenAI)
- **After:** $0.00 per word (Local LLM)
- **Savings:** 100% on vocabulary lookups!

## ⚡ Performance

- **CPU:** 5-15 seconds per word
- **GPU:** 0.5-2 seconds per word
- **First request:** Slower (model loads)
- **Subsequent:** Much faster!

## 🐛 Troubleshooting

### "Model not found"
```bash
python scripts/download_llm.py
```

### "transformers not installed"
```bash
pip install transformers torch huggingface_hub
```

### Slow performance
- Normal on CPU (5-15s)
- Install GPU-enabled PyTorch for 50-100x speedup

## 📚 More Info

See **LOCAL_LLM_SETUP.md** for:
- Detailed setup instructions
- Advanced configuration
- GPU setup
- Performance optimization
- Full troubleshooting guide

---

**Enjoy free AI vocabulary learning! 🎓**
