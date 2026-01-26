"""
Local LLM utilities for vocabulary lookup using LiquidAI LFM2.5-1.2B-Instruct

This provides offline, cost-free AI features for vocabulary definitions,
grammar explanations, and more.
"""

import os
from pathlib import Path
from typing import Optional, Dict, Any

# Model will be loaded lazily when first needed
_model = None
_tokenizer = None
_model_loaded = False

def get_model_path() -> Optional[Path]:
    """Get the path to the downloaded model"""
    base_dir = Path(__file__).parent.parent
    model_dir = base_dir / "models" / "LFM2.5-1.2B-Instruct"
    
    if model_dir.exists():
        return model_dir
    return None

def is_model_available() -> bool:
    """Check if the local model is downloaded and available"""
    model_path = get_model_path()
    if not model_path:
        return False
    
    # Check if essential files exist
    required_files = ["model.safetensors", "config.json", "tokenizer.json"]
    return all((model_path / file).exists() for file in required_files)

def load_model():
    """Load the LFM2.5 model into memory"""
    global _model, _tokenizer, _model_loaded
    
    if _model_loaded:
        return _model, _tokenizer
    
    try:
        from transformers import AutoTokenizer, AutoModelForCausalLM
        import torch
        
        model_path = get_model_path()
        if not model_path:
            raise FileNotFoundError("Model not found. Please run: python scripts/download_llm.py")
        
        print(f"🤖 Loading LFM2.5 model from {model_path}...")
        
        # Load tokenizer
        _tokenizer = AutoTokenizer.from_pretrained(
            str(model_path),
            local_files_only=True,
            trust_remote_code=True
        )
        
        # Load model (use CPU or GPU depending on availability)
        device = "cuda" if torch.cuda.is_available() else "cpu"
        
        _model = AutoModelForCausalLM.from_pretrained(
            str(model_path),
            local_files_only=True,
            trust_remote_code=True,
            torch_dtype=torch.float16 if device == "cuda" else torch.float32,
            low_cpu_mem_usage=True
        ).to(device)
        
        _model_loaded = True
        print(f"✅ Model loaded successfully on {device}")
        
        return _model, _tokenizer
        
    except ImportError as e:
        print(f"❌ Missing dependencies: {e}")
        print("\n📦 Please install:")
        print("   pip install transformers torch")
        return None, None
        
    except Exception as e:
        print(f"❌ Error loading model: {e}")
        return None, None

def generate_vocabulary_info(word: str, max_length: int = 200) -> Optional[Dict[str, str]]:
    """
    Generate vocabulary information for a word using the local LLM
    
    Args:
        word: The word to look up
        max_length: Maximum length of generated text
        
    Returns:
        Dictionary with pronunciation, definition, and example
    """
    model, tokenizer = load_model()
    
    if not model or not tokenizer:
        return None
    
    try:
        import torch
        
        # Create prompt for the model
        prompt = f"""Given the English word: "{word}"

Please provide:
1. IPA pronunciation (in format: /pronunciation/)
2. Clear definition  
3. Example sentence

Format your response as:
Pronunciation: /pronunciation/
Definition: [definition]
Example: [sentence]"""

        # Tokenize and generate
        inputs = tokenizer(prompt, return_tensors="pt").to(model.device)
        
        with torch.no_grad():
            outputs = model.generate(
                **inputs,
                max_new_tokens=max_length,
                temperature=0.7,
                top_p=0.9,
                do_sample=True,
                pad_token_id=tokenizer.eos_token_id
            )
        
        # Decode the output
        generated_text = tokenizer.decode(outputs[0], skip_special_tokens=True)
        
        # Extract information from generated text
        result = parse_generated_output(generated_text, word)
        
        return result
        
    except Exception as e:
        print(f"❌ Error generating vocabulary info: {e}")
        return None

def parse_generated_output(text: str, word: str) -> Dict[str, str]:
    """Parse the LLM output into structured data"""
    
    # Try to extract pronunciation, definition, and example
    lines = text.split('\n')
    
    pronunciation = ""
    definition = ""
    example = ""
    
    for line in lines:
        line = line.strip()
        
        if line.startswith("Pronunciation:"):
            pronunciation = line.replace("Pronunciation:", "").strip()
        elif line.startswith("Definition:"):
            definition = line.replace("Definition:", "").strip()
        elif line.startswith("Example:"):
            example = line.replace("Example:", "").strip()
    
    # Fallback: simple generation
    if not definition:
        definition = f"Information about the word '{word}'"
    if not example:
        example = f"An example sentence using {word}."
    if not pronunciation:
        pronunciation = f"/{word}/"
    
    return {
        "word": word,
        "pronunciation": pronunciation,
        "definition": definition,
        "example": example
    }

def unload_model():
    """Unload the model from memory to free up resources"""
    global _model, _tokenizer, _model_loaded
    
    if _model_loaded:
        del _model
        del _tokenizer
        _model = None
        _tokenizer = None
        _model_loaded = False
        
        import gc
        gc.collect()
        
        try:
            import torch
            if torch.cuda.is_available():
                torch.cuda.empty_cache()
        except:
            pass
        
        print("✅ Model unloaded from memory")
