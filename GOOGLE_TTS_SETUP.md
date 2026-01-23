# 🎙️ Google Text-to-Speech Setup Guide

## Overview

This app uses **Google Cloud Text-to-Speech API** for high-quality pronunciation audio. The API provides natural-sounding American English voices that are much better than browser TTS.

## ✨ Benefits

- ✅ **High-quality audio** - Natural, human-like pronunciation
- ✅ **Consistent quality** - Same voice across all browsers/devices
- ✅ **Free tier available** - First 1-4 million characters/month free
- ✅ **Multiple voices** - Choose from various American English voices
- ✅ **Automatic fallback** - Falls back to browser TTS if Google TTS unavailable

## 📋 Setup Steps

### Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click **"Select a project"** → **"New Project"**
3. Enter project name: `sloral-english-tts` (or any name)
4. Click **"Create"**

### Step 2: Enable Text-to-Speech API

1. In your project, go to **"APIs & Services"** → **"Library"**
2. Search for **"Cloud Text-to-Speech API"**
3. Click on it and press **"Enable"**

### Step 3: Create Service Account

1. Go to **"APIs & Services"** → **"Credentials"**
2. Click **"Create Credentials"** → **"Service Account"**
3. Enter name: `sloral-tts-service`
4. Click **"Create and Continue"**
5. Skip role assignment (or add "Cloud Text-to-Speech API User")
6. Click **"Done"**

### Step 4: Create and Download Key

1. Click on your new service account
2. Go to **"Keys"** tab
3. Click **"Add Key"** → **"Create new key"**
4. Choose **JSON** format
5. Click **"Create"** - JSON file downloads automatically

### Step 5: Set Up Environment Variable

1. **Save the JSON file** somewhere safe (e.g., project root as `google-tts-key.json`)
2. **Add to `.env.local`**:
   ```bash
   GOOGLE_APPLICATION_CREDENTIALS=/absolute/path/to/google-tts-key.json
   ```
   
   **Example**:
   ```bash
   GOOGLE_APPLICATION_CREDENTIALS=/Users/zhangfan/Desktop/pronunciation/SLoralEnglish/google-tts-key.json
   ```

3. **Add to `.gitignore`** (if not already):
   ```
   google-tts-key.json
   .env.local
   ```

### Step 6: Restart Development Server

```bash
npm run dev
```

## 🧪 Testing

1. Open the app in your browser
2. Go to **Confusing Words** panel
3. Click **"Add Words"**
4. Add words like "see", "say"
5. Click **"Auto-Fill"** to get pronunciations
6. Click the 🔊 icon next to any word
7. You should hear high-quality Google TTS audio!

## 💰 Pricing & Free Tier

### Free Tier
- **First 1-4 million characters/month FREE**
- That's approximately **50,000-200,000 words/month**
- More than enough for personal practice!

### After Free Tier
- **$4 per 1 million characters** (very cheap)
- Example: 10,000 words ≈ $0.20

### Cost Estimation
- **Typical usage**: 100 words/day = 3,000/month
- **Cost**: $0 (within free tier)
- **Even heavy usage**: 10,000 words/month = still FREE

## 🔧 Troubleshooting

### Error: "Google TTS not configured"

**Problem**: `GOOGLE_APPLICATION_CREDENTIALS` not set correctly

**Solution**:
1. Check `.env.local` file exists
2. Verify path is **absolute** (not relative)
3. Verify JSON file exists at that path
4. Restart dev server after changes

### Error: "Credentials not found"

**Problem**: JSON key file path is wrong

**Solution**:
```bash
# Check if file exists
ls -la /path/to/google-tts-key.json

# Use absolute path in .env.local
GOOGLE_APPLICATION_CREDENTIALS=/Users/yourname/path/to/key.json
```

### Error: "API not enabled"

**Problem**: Text-to-Speech API not enabled in Google Cloud

**Solution**:
1. Go to Google Cloud Console
2. Enable "Cloud Text-to-Speech API"
3. Wait 1-2 minutes for activation
4. Try again

### Error: "Quota exceeded"

**Problem**: Exceeded free tier limit

**Solution**:
- App automatically falls back to browser TTS
- Or upgrade Google Cloud billing
- Or wait for next month's quota reset

### Audio Not Playing

**Problem**: API works but audio doesn't play

**Solution**:
1. Check browser console for errors
2. Verify audio format (should be MP3)
3. Check browser audio permissions
4. Try different browser

## 🔄 Fallback Behavior

The app **automatically falls back** to browser TTS if:
- Google TTS credentials not configured
- API quota exceeded
- Network error
- Any other Google TTS failure

**You'll see a warning in console**, but the app continues working with browser TTS.

## 🎯 Voice Options

Current voice: **en-US-Neural2-D** (High-quality American English male)

### Other Available Voices

You can change the voice in `app/api/google-tts/route.ts`:

```typescript
voice: {
  languageCode: 'en-US',
  name: 'en-US-Neural2-D', // Change this
  ssmlGender: 'MALE',
}
```

**Popular options**:
- `en-US-Neural2-D` - Male (current)
- `en-US-Neural2-F` - Female
- `en-US-Standard-D` - Standard quality male
- `en-US-Wavenet-D` - WaveNet male (premium)

See [Google TTS Voices](https://cloud.google.com/text-to-speech/docs/voices) for full list.

## 📚 Additional Resources

- [Google Cloud TTS Documentation](https://cloud.google.com/text-to-speech/docs)
- [Pricing Information](https://cloud.google.com/text-to-speech/pricing)
- [Available Voices](https://cloud.google.com/text-to-speech/docs/voices)
- [API Reference](https://cloud.google.com/text-to-speech/docs/reference/rest)

## ✅ Quick Checklist

- [ ] Google Cloud project created
- [ ] Text-to-Speech API enabled
- [ ] Service account created
- [ ] JSON key downloaded
- [ ] `GOOGLE_APPLICATION_CREDENTIALS` set in `.env.local`
- [ ] Dev server restarted
- [ ] Audio plays when clicking words

---

**Once set up, you'll enjoy high-quality pronunciation audio! 🎉**
