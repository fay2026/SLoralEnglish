"""
Test script for local LLM integration

This tests:
1. Model availability check
2. Vocabulary generation
3. Fallback behavior
"""

import sys
import os
from pathlib import Path

# Add the project root to Python path
project_root = Path(__file__).parent.parent
sys.path.insert(0, str(project_root / 'lib'))

def test_model_availability():
    """Test if model is downloaded and available"""
    print("🧪 Testing model availability...")
    
    try:
        from localLLMUtils import is_model_available, get_model_path
        
        if is_model_available():
            print(f"✅ Model available at: {get_model_path()}")
            return True
        else:
            print("⚠️  Model not downloaded")
            print("   Run: python scripts/download_llm.py")
            return False
    except Exception as e:
        print(f"❌ Error: {e}")
        return False

def test_vocabulary_generation():
    """Test vocabulary generation with local LLM"""
    print("\n🧪 Testing vocabulary generation...")
    
    try:
        from localLLMUtils import generate_vocabulary_info
        
        test_word = "example"
        print(f"   Generating info for '{test_word}'...")
        
        result = generate_vocabulary_info(test_word)
        
        if result:
            print(f"✅ Successfully generated vocabulary info:")
            print(f"   Word: {result.get('word')}")
            print(f"   Pronunciation: {result.get('pronunciation')}")
            print(f"   Definition: {result.get('definition')[:50]}...")
            print(f"   Example: {result.get('example')[:50]}...")
            return True
        else:
            print("❌ Failed to generate vocabulary info")
            return False
            
    except Exception as e:
        print(f"❌ Error: {e}")
        return False

def test_api_endpoint():
    """Test the API endpoint (requires server to be running)"""
    print("\n🧪 Testing API endpoint...")
    print("   Make sure the dev server is running (npm run dev)")
    
    try:
        import requests
        
        response = requests.post(
            'http://localhost:3000/api/vocabulary-lookup',
            json={'word': 'test'},
            timeout=30
        )
        
        if response.status_code == 200:
            data = response.json()
            source = data.get('source', 'unknown')
            
            if source == 'local-llm':
                print(f"✅ API using local LLM (cost-free!)")
            elif source == 'openai':
                print(f"✅ API using OpenAI (fallback)")
            else:
                print(f"✅ API working (source: {source})")
                
            return True
        else:
            print(f"❌ API returned status {response.status_code}")
            return False
            
    except Exception as e:
        print(f"⚠️  Could not test API: {e}")
        print("   (Make sure server is running: npm run dev)")
        return False

def main():
    """Run all tests"""
    print("=" * 60)
    print("Local LLM Integration Test Suite")
    print("=" * 60)
    
    results = []
    
    # Test 1: Model availability
    results.append(("Model Availability", test_model_availability()))
    
    # Test 2: Vocabulary generation (only if model available)
    if results[0][1]:
        results.append(("Vocabulary Generation", test_vocabulary_generation()))
    
    # Test 3: API endpoint
    results.append(("API Endpoint", test_api_endpoint()))
    
    # Summary
    print("\n" + "=" * 60)
    print("Test Summary")
    print("=" * 60)
    
    for test_name, passed in results:
        status = "✅ PASS" if passed else "❌ FAIL"
        print(f"{status} - {test_name}")
    
    total = len(results)
    passed = sum(1 for _, p in results if p)
    
    print(f"\nPassed: {passed}/{total}")
    
    if passed == total:
        print("\n🎉 All tests passed! Local LLM integration working!")
    else:
        print("\n⚠️  Some tests failed. Check logs above for details.")

if __name__ == "__main__":
    main()
