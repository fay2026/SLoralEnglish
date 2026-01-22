# SLoralEnglish - AI-Powered English Speaking Practice App

> Improve your spoken English with real-time AI feedback and corrections

## 📖 Overview

SLoralEnglish is a web application designed to help non-native English speakers improve their oral English skills. The app records your speech, transcribes it without any auto-corrections (keeping it original), and uses AI to identify errors and provide native-level corrections with detailed explanations.

## ✨ Features

- 🎤 **Audio Recording** - Record your speech directly from your browser using your Mac's microphone
- 📝 **Raw Transcription** - Get unfiltered speech-to-text conversion to see exactly what you said
- 🤖 **AI-Powered Corrections** - Intelligent analysis of grammar, vocabulary, pronunciation, and sentence structure
- 🔍 **Side-by-Side Comparison** - View original vs. corrected text with highlighted differences
- 📊 **Error Categorization** - Understand the types of mistakes you're making
- 💡 **Detailed Explanations** - Learn why something is wrong and how to fix it
- 📚 **Practice History** - Review past recordings and track your progress
- 💾 **Local Storage** - All data stored securely in your browser (no server database needed)
- 📥 **Export/Import** - Backup your recordings to JSON files and restore them anytime
- 📖 **Vocabulary Builder** - Save difficult words and practice them with flashcards
- 🎯 **Confusing Words Tracker** - Track words you mix up in pronunciation with AI-powered auto-fill for IPA pronunciations and differences

## 🏗️ Architecture

### Tech Stack

```
┌─────────────────────────────────────────────────────┐
│              Frontend: Next.js 14 (React)           │
│              Styling: Tailwind CSS                  │
│              Language: TypeScript                   │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│         Audio Recording: MediaRecorder API          │
│         Browser Storage: localStorage               │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│    Speech-to-Text: Azure Speech API (Free Tier)    │
│    AI Correction: OpenAI GPT-4 API                  │
└─────────────────────────────────────────────────────┘
```

### Processing Pipeline

```
┌──────────────┐
│ User Speaks  │
└──────┬───────┘
       ↓
┌──────────────────────┐
│  Record Audio        │
│  (MediaRecorder API) │
└──────┬───────────────┘
       ↓
┌──────────────────────┐
│  Azure Speech API    │
│  (Transcription)     │
└──────┬───────────────┘
       ↓
┌──────────────────────┐
│  Raw Text Output     │
│  (Unfiltered)        │
└──────┬───────────────┘
       ↓
┌──────────────────────┐
│  OpenAI GPT-4        │
│  (Error Analysis)    │
└──────┬───────────────┘
       ↓
┌──────────────────────────────┐
│  Corrected Text + Feedback   │
│  • Grammar errors            │
│  • Vocabulary suggestions    │
│  • Pronunciation issues      │
│  • Structure improvements    │
└──────────────────────────────┘
       ↓
┌──────────────────────┐
│  Display Results     │
│  (Side-by-Side)      │
└──────────────────────┘
       ↓
┌──────────────────────┐
│  Save to History     │
│  (localStorage)      │
└──────────────────────┘
```

## 📁 Project Structure

```
SLoralEnglish/
├── README.md                 # Project documentation
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── tailwind.config.ts        # Tailwind CSS configuration
├── next.config.js            # Next.js configuration
├── .env.local                # Environment variables (API keys)
│
├── app/                      # Next.js App Router
│   ├── layout.tsx            # Root layout with metadata
│   ├── page.tsx              # Main home page
│   ├── globals.css           # Global styles
│   │
│   └── api/                  # API routes
│       ├── transcribe/       # Azure Speech-to-Text endpoint
│       │   └── route.ts
│       └── correct/          # OpenAI correction endpoint
│           └── route.ts
│
├── components/               # React components
│   ├── AudioRecorder.tsx     # Recording interface with controls
│   ├── TranscriptionDisplay.tsx  # Display raw transcription
│   ├── CorrectionDisplay.tsx     # Display corrected version
│   ├── ComparisonView.tsx        # Side-by-side comparison
│   ├── ErrorCard.tsx             # Individual error display
│   └── HistoryPanel.tsx          # Past recordings list
│
├── lib/                      # Utility functions and types
│   ├── audioUtils.ts         # Audio recording helpers
│   ├── storageUtils.ts       # localStorage management
│   ├── diffUtils.ts          # Text difference highlighting
│   └── types.ts              # TypeScript interfaces
│
└── public/                   # Static assets
    └── icons/                # App icons
```

## 🗃️ Data Models

### Recording Interface
```typescript
interface Recording {
  id: string;                  // Unique identifier (UUID)
  date: string;                // ISO timestamp
  duration: number;            // Recording length in seconds
  originalText: string;        // Raw transcription from Azure
  correctedText: string;       // AI-corrected version
  errors: ErrorItem[];         // List of identified errors
  audioUrl?: string;           // Optional: base64 audio data
}
```

### Error Interface
```typescript
interface ErrorItem {
  type: 'grammar' | 'vocabulary' | 'pronunciation' | 'structure';
  original: string;            // Original phrase/word
  corrected: string;           // Corrected version
  explanation: string;         // Why it's wrong and how to fix
  position?: number;           // Character position in text
}
```

## 🔧 Core Components

### 1. AudioRecorder Component
**Purpose:** Handle audio recording with user controls

**Features:**
- Start/Stop recording button
- Real-time recording timer
- Visual audio waveform or level indicator
- Audio preview playback
- Export audio blob for transcription

### 2. TranscriptionDisplay Component
**Purpose:** Show the raw, unfiltered transcription

**Features:**
- Display original text from speech-to-text
- Loading state during transcription
- Error handling for failed transcriptions

### 3. CorrectionDisplay Component
**Purpose:** Display AI-corrected version with improvements

**Features:**
- Show corrected native English
- Highlight changes from original
- Display confidence scores (optional)

### 4. ComparisonView Component
**Purpose:** Side-by-side comparison with detailed feedback

**Features:**
- Split view: Original (left) vs. Corrected (right)
- Color-coded differences (red = error, green = correction)
- Click on errors to see explanations
- Responsive design for mobile

### 5. ErrorCard Component
**Purpose:** Display individual error with context

**Features:**
- Error type badge (grammar/vocabulary/etc.)
- Before/after snippets
- Detailed explanation
- Learning tips

### 6. HistoryPanel Component
**Purpose:** Manage and review past practice sessions

**Features:**
- Chronological list of recordings
- Quick stats (date, duration, error count)
- Click to review
- Delete recordings
- Search/filter functionality

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- Modern web browser (Chrome, Safari, Firefox, Edge)
- Microphone access permission
- API Keys (see setup below)

### Installation

1. **Clone or navigate to the project directory**
```bash
cd /Users/zhangfan/Desktop/pronunciation/SLoralEnglish
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**

Create a `.env.local` file in the root directory:

```bash
# Azure Speech Service
AZURE_SPEECH_KEY=your_azure_speech_key_here
AZURE_SPEECH_REGION=your_azure_region_here  # e.g., eastus, westus

# OpenAI API
OPENAI_API_KEY=your_openai_api_key_here
```

4. **Run the development server**
```bash
npm run dev
```

5. **Open your browser**
```
http://localhost:3000
```

## 🔑 API Configuration

### Azure Speech Service (Free Tier: 5 hours/month)

1. Go to [Azure Portal](https://portal.azure.com/)
2. Create a free account if you don't have one
3. Create a "Speech Service" resource
4. Navigate to "Keys and Endpoint"
5. Copy `KEY 1` and `REGION`
6. Add to `.env.local`

**Free Tier Limits:**
- 5 hours of speech-to-text per month
- Standard voice, 1 concurrent request

### OpenAI API (Pay-as-you-go)

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up and verify your account
3. Add payment method (required, but costs are minimal)
4. Generate an API key from [API Keys page](https://platform.openai.com/api-keys)
5. Add to `.env.local`

**Estimated Costs:**
- GPT-4: ~$0.01-0.03 per correction
- For 100 practice sessions: ~$1-3 total

## 🎯 How It Works

### Step-by-Step Flow

1. **User clicks "Start Recording"**
   - Browser requests microphone permission
   - MediaRecorder begins capturing audio
   - Timer starts counting

2. **User speaks in English**
   - Audio is captured in real-time
   - Visual feedback shows recording is active

3. **User clicks "Stop Recording"**
   - Audio recording stops
   - Audio blob is created
   - Sent to backend API

4. **Transcription Phase**
   - Audio sent to Azure Speech API
   - Returns raw text (unfiltered, with potential errors)
   - Displayed in "Original" section

5. **AI Correction Phase**
   - Raw text sent to OpenAI GPT-4
   - AI analyzes for errors:
     - Grammar mistakes
     - Incorrect word choices
     - Pronunciation-related transcription errors
     - Unnatural sentence structures
   - Returns corrected text + detailed feedback

6. **Display Results**
   - Side-by-side comparison shown
   - Differences highlighted with colors
   - Error cards display explanations
   - User can review and learn

7. **Save to History**
   - Recording saved to localStorage
   - Accessible from History panel
   - Can be reviewed anytime

## 🎨 UI/UX Design Principles

- **Clean & Minimal** - Focus on the practice experience
- **Visual Feedback** - Clear indication of recording state
- **Responsive** - Works on desktop and mobile
- **Accessible** - Keyboard navigation and screen reader support
- **Color Coding** - Red (errors), Green (corrections), Blue (info)
- **Progressive Disclosure** - Show details on demand

## 🔒 Privacy & Data

- **No Server Storage** - All data stored locally in your browser
- **No Third-Party Tracking** - No analytics or cookies
- **API Communication Only** - Audio/text sent only to Azure and OpenAI for processing
- **User Control** - You can delete recordings anytime
- **Offline History** - Access past recordings without internet

## 🚀 Future Enhancements

### Phase 2 (Optional)
- [ ] Add Supabase integration for multi-device sync
- [ ] Export recordings as PDF reports
- [ ] Speech synthesis to hear correct pronunciation
- [ ] Difficulty level selection (beginner/intermediate/advanced)
- [ ] Topic-based practice (business, casual, academic)
- [ ] Progress charts and statistics
- [ ] Pronunciation scoring
- [ ] Common mistake patterns analysis

### Phase 3 (Advanced)
- [ ] User accounts and authentication
- [ ] Share recordings with teachers/tutors
- [ ] AI conversation practice (interactive dialogue)
- [ ] Vocabulary builder from your mistakes
- [ ] Spaced repetition for error review
- [ ] Multiple language support
- [ ] Native speaker comparison audio
- [ ] Speech rate and fluency analysis

## 🛠️ Development Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Run type check
npm run type-check
```

## 📦 Dependencies

### Core
- `next`: ^14.0.0 - React framework
- `react`: ^18.2.0 - UI library
- `typescript`: ^5.0.0 - Type safety

### Styling
- `tailwindcss`: ^3.4.0 - Utility-first CSS
- `@headlessui/react`: UI components (optional)
- `lucide-react`: Icons

### APIs & Utils
- `microsoft-cognitiveservices-speech-sdk`: Azure Speech client
- `openai`: OpenAI API client
- `uuid`: Generate unique IDs
- `date-fns`: Date formatting

## 🐛 Troubleshooting

### Microphone not working
- Check browser permissions (Chrome: Settings > Privacy > Microphone)
- Use HTTPS or localhost (HTTP won't allow microphone access)
- Try a different browser

### Azure Speech API errors
- Verify API key and region in `.env.local`
- Check free tier quota (5 hours/month)
- Ensure audio format is supported (WAV/MP3/OGG)

### OpenAI API errors
- Verify API key is valid
- Check billing and usage limits
- Ensure sufficient credits in account

### localStorage full
- Clear old recordings from History panel
- Browser localStorage limit is ~5-10MB
- **Export your recordings** to free up space - See [BACKUP_GUIDE.md](./BACKUP_GUIDE.md)

## 📚 Documentation

- [BACKUP_GUIDE.md](./BACKUP_GUIDE.md) - How to backup and restore your recordings
- [CONFUSING_WORDS_GUIDE.md](./CONFUSING_WORDS_GUIDE.md) - Track & practice words you mix up with AI auto-fill
- [VOCABULARY_FEATURE.md](./VOCABULARY_FEATURE.md) - Using the vocabulary builder
- [AUDIO_UPLOAD_GUIDE.md](./AUDIO_UPLOAD_GUIDE.md) - Uploading audio files
- [TROUBLESHOOTING_RECORDING.md](./TROUBLESHOOTING_RECORDING.md) - Fixing recording issues
- [SWITCH_TO_FREE.md](./SWITCH_TO_FREE.md) - Using free transcription services

## 📄 License

MIT License - Feel free to use and modify for personal or commercial projects

## 👨‍💻 Author

Built with ❤️ for English learners worldwide

---

**Happy Learning! 🎉**

Start improving your English speaking skills today!

