"""
Download LiquidAI LFM2.5-1.2B-Instruct model from HuggingFace

This script downloads the small language model for offline use.
No API costs, runs locally on your machine.

Model: LiquidAI/LFM2.5-1.2B-Instruct (2.35 GB)
"""

import os
from pathlib import Path

def download_model():
    """Download the LFM2.5 model from HuggingFace"""
    try:
        from huggingface_hub import snapshot_download
        
        print("🚀 Starting download of LiquidAI LFM2.5-1.2B-Instruct model...")
        print("📦 Size: ~2.35 GB")
        print("⏳ This may take a few minutes depending on your connection...\n")
        
        # Set download directory
        model_dir = Path(__file__).parent.parent / "models" / "LFM2.5-1.2B-Instruct"
        
        # Download the model
        model_path = snapshot_download(
            repo_id="LiquidAI/LFM2.5-1.2B-Instruct",
            local_dir=str(model_dir),
            local_dir_use_symlinks=False,
            resume_download=True  # Resume if interrupted
        )
        
        print(f"\n✅ Model downloaded successfully!")
        print(f"📁 Location: {model_path}")
        print(f"\n💡 The model is ready to use for:")
        print("   - Offline vocabulary definitions")
        print("   - Grammar explanations")
        print("   - Cost-free AI features")
        
        return model_path
        
    except ImportError:
        print("❌ Error: huggingface_hub not installed")
        print("\n📦 Please install it first:")
        print("   pip install huggingface_hub")
        return None
        
    except Exception as e:
        print(f"❌ Error downloading model: {e}")
        print("\n💡 Alternative method:")
        print("   1. Install Git LFS: git lfs install")
        print("   2. Clone: git clone https://huggingface.co/LiquidAI/LFM2.5-1.2B-Instruct")
        return None

if __name__ == "__main__":
    download_model()
