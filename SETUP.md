# 🚀 Quick Start Guide

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Configure API Keys

Create a `.env.local` file in the root directory:

```bash
# Copy the example
cp .env.local.example .env.local
```

Then edit `.env.local` with your API keys:

```env
AZURE_SPEECH_KEY=your_actual_key_here
AZURE_SPEECH_REGION=eastus
OPENAI_API_KEY=your_actual_key_here
```

### Getting Azure Speech API Key (FREE - 5 hours/month)

1. Go to [Azure Portal](https://portal.azure.com/)
2. Sign up for free (no credit card required for free tier)
3. Create a new "Speech Service" resource:
   - Click "Create a resource"
   - Search for "Speech"
   - Click "Speech" by Microsoft
   - Click "Create"
   - Fill in:
     - Resource group: Create new or use existing
     - Region: Choose closest to you (e.g., East US, West Europe)
     - Name: Any name you like
     - Pricing tier: Select "Free F0" (5 hours/month)
   - Click "Review + create"
4. Once created, go to the resource
5. Click "Keys and Endpoint" in the left menu
6. Copy **Key 1** → This is your `AZURE_SPEECH_KEY`
7. Copy **Location/Region** → This is your `AZURE_SPEECH_REGION`

### Getting OpenAI API Key (~$0.01-0.03 per use)

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up / Log in
3. Go to [API Keys](https://platform.openai.com/api-keys)
4. Click "Create new secret key"
5. Copy the key → This is your `OPENAI_API_KEY`
6. Add at least $5-10 credits to your account (Settings → Billing)

**Cost Estimate:** Each practice session costs ~$0.01-0.03, so $5 = ~200-500 sessions

## Step 3: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 4: Grant Microphone Permission

When you first click "Start Recording", your browser will ask for microphone permission. Click "Allow".

## Step 5: Start Practicing!

1. Click "Start Recording"
2. Speak clearly in English (complete sentences work best)
3. Click "Stop Recording"
4. Wait for transcription and AI feedback
5. Review your mistakes and learn!

---

## 🔧 Troubleshooting

### "Azure Speech API credentials not configured"
→ Make sure `.env.local` exists with correct keys

### "OpenAI API key not configured"
→ Add your OpenAI key to `.env.local`

### Microphone not working
→ Check browser permissions (Chrome: Settings → Privacy → Microphone)

### "No speech could be recognized"
→ Speak louder/clearer, check microphone is working

### Build errors
→ Delete `node_modules` and `.next`, then run `npm install` again

---

## 📝 File Structure

```
SLoralEnglish/
├── app/
│   ├── api/
│   │   ├── transcribe/route.ts    # Azure Speech API
│   │   └── correct/route.ts       # OpenAI GPT-4 API
│   ├── page.tsx                   # Main page
│   └── layout.tsx                 # Root layout
├── components/
│   ├── AudioRecorder.tsx          # Recording interface
│   ├── ComparisonView.tsx         # Side-by-side results
│   ├── ErrorCard.tsx              # Individual error display
│   └── HistoryPanel.tsx           # Past recordings
├── lib/
│   ├── types.ts                   # TypeScript interfaces
│   ├── audioUtils.ts              # Audio helpers
│   ├── storageUtils.ts            # localStorage helpers
│   └── diffUtils.ts               # Text diff helpers
└── .env.local                     # Your API keys (create this!)
```

---

## 🎯 Tips for Best Results

1. **Speak clearly** at a moderate pace
2. **Use complete sentences** (not just words)
3. **Quiet environment** for better transcription
4. **Hold mic 6-12 inches** from your mouth
5. **Practice regularly** to see improvement

---

## 💰 Cost Breakdown

- **Azure Speech**: FREE (5 hours/month)
- **OpenAI GPT-4**: ~$0.01-0.03 per session
- **Total**: Basically free for personal use!

If you practice 10 minutes per day:
- Monthly Azure usage: ~5 hours (FREE!)
- Monthly OpenAI cost: ~$2-5 (very affordable)

---

## 🆘 Need Help?

If you encounter any issues:
1. Check this guide again
2. Verify your API keys are correct
3. Check browser console for errors (F12)
4. Make sure you're using a modern browser (Chrome/Firefox/Safari/Edge)

---

**Happy Learning! 🎉**

