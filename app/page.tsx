'use client';

import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { GraduationCap, RefreshCw, AlertTriangle, Mic, Upload as UploadIcon } from 'lucide-react';
import AudioRecorder from '@/components/AudioRecorderWebSpeech';
import AudioUploader from '@/components/AudioUploader';
import ComparisonView from '@/components/ComparisonView';
import MainSidebar from '@/components/MainSidebar';
import ConfusingWordsPanel from '@/components/ConfusingWordsPanel';
import VocabularyPanel from '@/components/VocabularyPanel';
import HistoryPanel from '@/components/HistoryPanel';
import { Recording, ErrorItem } from '@/lib/types';
import { saveRecording } from '@/lib/storageUtils';

type AppState = 'idle' | 'recording' | 'recorded' | 'correcting' | 'results';
type InputMode = 'record' | 'upload';
type MainTabType = 'recording' | 'confusing' | 'vocabulary' | 'history';

export default function Home() {
  const [activeTab, setActiveTab] = useState<MainTabType>('recording');
  const [state, setState] = useState<AppState>('idle');
  const [inputMode, setInputMode] = useState<InputMode>('record');
  const [originalText, setOriginalText] = useState('');
  const [correctedText, setCorrectedText] = useState('');
  const [errors, setErrors] = useState<ErrorItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [historyRefresh, setHistoryRefresh] = useState(0);
  const [vocabularyRefresh, setVocabularyRefresh] = useState(0);
  const [confusingWordsRefresh, setConfusingWordsRefresh] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleRecordingComplete = (text: string, duration: number) => {
    setRecordingDuration(duration);
    setOriginalText(text); // Save the transcribed text
    setState('recorded'); // Show recorded state with Analyze button
    setError(null);
  };

  const handleAnalyzeRecording = async () => {
    if (!originalText) {
      setError('No recording to analyze');
      return;
    }

    setState('correcting');
    setError(null);

    try {
      // Get AI corrections

      const correctRes = await fetch('/api/correct', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: originalText }),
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
        duration: recordingDuration,
        originalText: originalText,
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
      setState('recorded'); // Go back to recorded state so user can try again
    }
  };

  const handleRecorderError = (errorMessage: string) => {
    setError(errorMessage);
  };

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setError(null);
  };

  const handleFileError = (errorMessage: string) => {
    setError(errorMessage);
    setSelectedFile(null);
  };

  const handleAnalyzeUpload = async () => {
    if (!selectedFile) {
      setError('Please select an audio file first');
      return;
    }

    setState('correcting');
    setError(null);

    try {
      // Step 1: Transcribe uploaded audio using OpenAI Whisper
      const formData = new FormData();
      formData.append('audio', selectedFile);

      const transcribeRes = await fetch('/api/transcribe-openai', {
        method: 'POST',
        body: formData,
      });

      const transcribeData = await transcribeRes.json();

      if (!transcribeData.success) {
        throw new Error(transcribeData.error || 'Transcription failed');
      }

      const transcribedText = transcribeData.text;
      setOriginalText(transcribedText);

      // Step 2: Get AI corrections
      const correctRes = await fetch('/api/correct', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: transcribedText }),
      });

      const correctData = await correctRes.json();

      if (!correctData.success) {
        throw new Error(correctData.error || 'Correction failed');
      }

      setCorrectedText(correctData.correctedText);
      setErrors(correctData.errors);

      // Save to history (estimate duration from file)
      const recording: Recording = {
        id: uuidv4(),
        date: new Date().toISOString(),
        duration: 0, // Could calculate from audio file if needed
        originalText: transcribedText,
        correctedText: correctData.correctedText,
        errors: correctData.errors,
      };

      saveRecording(recording);
      setHistoryRefresh(prev => prev + 1);

      // Show results
      setState('results');
      setSelectedFile(null); // Clear for next upload

    } catch (err) {
      console.error('Error processing upload:', err);
      setError(err instanceof Error ? err.message : 'An error occurred');
      setState('idle');
    }
  };

  const handleReset = () => {
    setState('idle');
    setOriginalText('');
    setCorrectedText('');
    setErrors([]);
    setError(null);
    setRecordingDuration(0);
    setSelectedFile(null);
  };

  const showRecorder = state === 'idle' || state === 'recording';
  const showRecorded = state === 'recorded';
  const showLoading = state === 'correcting';
  const showResults = state === 'results';

  const renderContent = () => {
    switch (activeTab) {
      case 'recording':
        return renderRecordingContent();
      case 'confusing':
        return <ConfusingWordsPanel refreshTrigger={confusingWordsRefresh} />;
      case 'vocabulary':
        return <VocabularyPanel refreshTrigger={vocabularyRefresh} />;
      case 'history':
        return <HistoryPanel refreshTrigger={historyRefresh} />;
      default:
        return renderRecordingContent();
    }
  };

  const renderRecordingContent = () => {
    return (
      <>
        {showRecorder && (
          <>
            {/* Mode Selector */}
            <div className="flex items-center justify-center space-x-4 mb-6">
              <button
                onClick={() => setInputMode('record')}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all ${
                  inputMode === 'record'
                    ? 'bg-primary-500 text-white shadow-lg'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <Mic className="w-5 h-5" />
                <span>Record Audio</span>
              </button>
              
              <button
                onClick={() => setInputMode('upload')}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all ${
                  inputMode === 'upload'
                    ? 'bg-primary-500 text-white shadow-lg'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <UploadIcon className="w-5 h-5" />
                <span>Upload File</span>
              </button>
            </div>

            {/* Show Record or Upload Component */}
            {inputMode === 'record' ? (
              <AudioRecorder
                onRecordingComplete={handleRecordingComplete}
                onError={handleRecorderError}
              />
            ) : (
              <>
                <AudioUploader
                  onFileSelect={handleFileSelect}
                  onError={handleFileError}
                />
                
                {selectedFile && (
                  <div className="mt-6 flex justify-center">
                    <button
                      onClick={handleAnalyzeUpload}
                      className="flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white px-8 py-4 rounded-full hover:from-primary-600 hover:to-primary-700 transition-all transform hover:scale-105 shadow-lg font-semibold"
                    >
                      <UploadIcon className="w-5 h-5" />
                      <span>Analyze Audio File</span>
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}

        {showRecorded && (
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            {/* Success Message */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Recording Complete! ✓
              </h2>
              <p className="text-gray-600">
                Review and edit your transcription before analyzing
              </p>
            </div>

            {/* Editable Transcribed Text */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-blue-900">
                  📝 Your Transcription (Editable):
                </h3>
                <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded">
                  ✏️ Click to edit
                </span>
              </div>
              <textarea
                value={originalText}
                onChange={(e) => setOriginalText(e.target.value)}
                className="w-full bg-white rounded-lg p-4 text-gray-800 leading-relaxed border-2 border-blue-200 focus:border-blue-400 focus:outline-none resize-none min-h-[120px] font-sans"
                placeholder="Your transcribed text will appear here..."
              />
              <div className="mt-3 flex items-center justify-between text-sm text-blue-700">
                <span>Duration: {Math.floor(recordingDuration / 60)}:{(recordingDuration % 60).toString().padStart(2, '0')}</span>
                <span>Words: {originalText.split(' ').filter(w => w.length > 0).length}</span>
              </div>
              <div className="mt-2 text-xs text-blue-600">
                💡 Tip: Add periods, fix spelling, or correct any transcription errors
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleAnalyzeRecording}
                className="flex items-center justify-center space-x-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white px-8 py-4 rounded-full hover:from-primary-600 hover:to-primary-700 transition-all transform hover:scale-105 shadow-lg font-semibold"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
                <span>Analyze with AI</span>
              </button>

              <button
                onClick={handleReset}
                className="flex items-center justify-center space-x-2 bg-gray-200 text-gray-700 px-8 py-4 rounded-full hover:bg-gray-300 transition-all font-semibold"
              >
                <RefreshCw className="w-5 h-5" />
                <span>Record Again</span>
              </button>
            </div>

            {/* Info */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500">
                💡 Review your transcription before analyzing, or record again if needed
              </p>
            </div>
          </div>
        )}

        {showLoading && (
          <div className="bg-white rounded-2xl shadow-xl p-12 border border-gray-100 text-center">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mb-6"></div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Analyzing...
              </h2>
              <p className="text-gray-600">
                AI is reviewing and correcting your English
              </p>
              <div className="mt-6 flex space-x-2">
                <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}

        {showResults && (
          <div className="space-y-6">
            <ComparisonView
              originalText={originalText}
              correctedText={correctedText}
              errors={errors}
              onVocabularyAdded={() => setVocabularyRefresh(prev => prev + 1)}
            />

            {/* Action Buttons */}
            <div className="flex justify-center space-x-4">
              <button
                onClick={handleReset}
                className="flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white px-8 py-4 rounded-full hover:from-primary-600 hover:to-primary-700 transition-all transform hover:scale-105 shadow-lg font-semibold"
              >
                <RefreshCw className="w-5 h-5" />
                <span>Practice Again</span>
              </button>
            </div>
          </div>
        )}
      </>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex h-screen">
        {/* Left Sidebar */}
        <MainSidebar activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto">
          <div className="py-8 px-8">
            {/* Header - Only show for recording tab */}
            {activeTab === 'recording' && (
              <header className="text-center mb-12">
                <div className="flex items-center justify-center mb-4">
                  <GraduationCap className="w-12 h-12 text-primary-600 mr-3" />
                  <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
                    SLoralEnglish
                  </h1>
                </div>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Improve your spoken English with AI-powered feedback and corrections
                </p>
                <div className="mt-4 flex items-center justify-center space-x-4 text-sm text-gray-500">
                  <span>🎤 Record (FREE)</span>
                  <span>→</span>
                  <span>🤖 AI Review</span>
                  <span>→</span>
                  <span>📈 Improve</span>
                </div>
                <div className="mt-2 flex items-center justify-center space-x-3">
                  <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                    🆓 Using FREE Web Speech API - No Azure needed!
                  </span>
                  <a
                    href="/test-mic"
                    className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold hover:bg-blue-200 transition-colors"
                  >
                    🎤 Test Microphone
                  </a>
                </div>
              </header>
            )}

            {/* Error Alert */}
            {error && (
              <div className="max-w-4xl mx-auto mb-6">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start space-x-3">
                  <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-red-800 mb-1">Error</h4>
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                  <button
                    onClick={() => setError(null)}
                    className="text-red-400 hover:text-red-600"
                  >
                    ×
                  </button>
                </div>
              </div>
            )}

            {/* Content */}
            <div className="max-w-7xl mx-auto">
              {renderContent()}
            </div>

            {/* Footer - Only show for recording tab */}
            {activeTab === 'recording' && (
              <footer className="mt-16 text-center text-gray-500 text-sm">
                <div className="max-w-2xl mx-auto">
                  <p className="mb-2">
                    🆓 Powered by <strong>FREE Web Speech API</strong> & OpenAI GPT-4o-mini
                  </p>
                  <p className="text-xs">
                    All your practice data is stored locally in your browser.
                    Record live or upload audio files for analysis.
                  </p>
                  <p className="mt-4 text-xs text-gray-400">
                    Built with ❤️ for English learners worldwide
                  </p>
                </div>
              </footer>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

