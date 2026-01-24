# 🆓 Switch to 100% FREE Mode (Web Speech API)

## ⚡ Quick Switch - 2 Minutes!

Want to use the app **completely free** without any API keys? Here's how:

---

## Step 1: Update Main Page (2 changes)

Open `app/page.tsx` and make these changes:

### Change 1: Import the FREE component

**Find this line (around line 6):**
```typescript
import AudioRecorder from '@/components/AudioRecorder';
```

**Change to:**
```typescript
import AudioRecorder from '@/components/AudioRecorderWebSpeech';
```

### Change 2: Update the callback function

**Find this function (around line 18):**
```typescript
const handleRecordingComplete = async (blob: Blob, duration: number) => {
  setRecordingDuration(duration);
  setState('transcribing');
  setError(null);

  try {
    // Step 1: Transcribe audio
    const formData = new FormData();
    formData.append('audio', blob, 'recording.webm');

    const transcribeRes = await fetch('/api/transcribe', {
      method: 'POST',
      body: formData,
    });

    const transcribeData = await transcribeRes.json();

    if (!transcribeData.success) {
      throw new Error(transcribeData.error || 'Transcription failed');
    }

    const transcribedText = transcribeData.text;
    setOriginalText(transcribedText);

    // Step 2: Get corrections
    setState('correcting');
    // ... rest of code
```

**Change to:**
```typescript
const handleRecordingComplete = async (text: string, duration: number) => {
  setRecordingDuration(duration);
  setState('correcting'); // Skip transcribing, already done!
  setError(null);
  setOriginalText(text); // Already transcribed by Web Speech API!

  try {
    // Get corrections from OpenAI
    const correctRes = await fetch('/api/correct', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });

    const correctData = await correctRes.json();

    if (!correctData.success) {
      throw new Error(correctData.error || 'Correction failed');
    }

    setCorrectedText(correctData.correctedText);
    setErrors(correctData.errors);

    // Save to history
    const recording: Recording = {
      id: uuidv4(),
      date: new Date().toISOString(),
      duration,
      originalText: text,
      correctedText: correctData.correctedText,
      errors: correctData.errors,
    };

    saveRecording(recording);
    setHistoryRefresh(prev => prev + 1);

    // Show results
    setState('results');

  } catch (err) {
    console.error('Error processing recording:', err);
    setError(err instanceof Error ? err.message : 'An error occurred');
    setState('idle');
  }
};
```

---

## Step 2: Update Environment Variables

**Option A: Free Mode (Only OpenAI needed)**

Edit `.env.local`:
```env
# Comment out or remove Azure keys (not needed anymore!)
# AZURE_SPEECH_KEY=...
# AZURE_SPEECH_REGION=...

# Keep only OpenAI (for corrections)
OPENAI_API_KEY=your_openai_key
```

**Option B: 100% Browser-Based (Coming Soon)**

If you want to remove OpenAI too, you could use a simpler grammar checker, but GPT-4 gives much better feedback!

---

## Step 3: Restart Server

```bash
# Press Ctrl+C to stop
npm run dev
```

---

## Step 4: Test It!

1. Open http://localhost:3000
2. Click "Start Recording (FREE)"
3. Speak: "I goes to store yesterday"
4. Click "Stop"
5. See real-time transcription!
6. Get AI corrections!

---

## ✨ What You Get with FREE Mode

### ✅ **Pros:**
- **$0 cost for transcription** (only pay for AI corrections)
- **Real-time transcription** - see text as you speak!
- **No Azure setup needed**
- **Works in all modern browsers**
- **Instant feedback**

### ⚠️ **Limitations:**
- Requires internet connection (Chrome)
- May auto-correct some obvious mistakes
- Slightly less accurate for strong accents
- Best in Chrome browser

---

## 💰 New Cost Breakdown

| Feature | Before | After (FREE Mode) |
|---------|--------|-------------------|
| Transcription | Azure $1/hr (5hrs free) | **FREE** ✅ |
| AI Corrections | OpenAI ~$0.01/session | Same |
| **Total** | ~$5-10/month | **~$2-5/month** 💰 |

**Savings:** ~50-75% cheaper!

---

## 🔄 Switch Back Anytime

Don't like the FREE mode? Switch back to Azure:

1. Change import back to `AudioRecorder`
2. Revert the `handleRecordingComplete` function
3. Add Azure keys back to `.env.local`

---

## 🆘 Troubleshooting FREE Mode

### "Web Speech API not supported"
→ Use Chrome, Safari, or Edge (not Firefox)

### "No speech detected"
→ Speak louder and more clearly

### Real-time transcription not showing
→ Make sure you're using Chrome (best support)

### Transcription is auto-correcting mistakes
→ This is expected - Web Speech API does some auto-correction. For truly "raw" transcription, use Azure.

---

## 🤔 Which Mode Should You Use?

### Use FREE Mode (Web Speech) if:
- ✅ You want to save money
- ✅ You're okay with slight auto-correction
- ✅ You practice occasionally (not daily)
- ✅ Your English is intermediate or better

### Use Azure Mode if:
- ✅ You want 100% raw transcription
- ✅ You have a strong accent
- ✅ You practice a lot (under 5 hours/month is free)
- ✅ You want the most accurate results

---

## 💡 Pro Tip: Hybrid Approach

Use **FREE mode for daily practice**, and **Azure mode for important recordings** you want to analyze carefully!

Just switch between them as needed! 🚀

---

**Questions?** Let me know! 😊

