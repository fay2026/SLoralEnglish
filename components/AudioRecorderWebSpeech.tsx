'use client';

import { useState, useRef, useEffect } from 'react';
import { Mic, Square } from 'lucide-react';
import { 
  getMicrophoneStream, 
  formatDuration 
} from '@/lib/audioUtils';
import {
  isWebSpeechSupported,
  createRealtimeRecognizer
} from '@/lib/webSpeechUtils';

interface AudioRecorderWebSpeechProps {
  onRecordingComplete: (text: string, duration: number) => void;
  onError?: (error: string) => void;
}

export default function AudioRecorderWebSpeech({ 
  onRecordingComplete, 
  onError 
}: AudioRecorderWebSpeechProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [duration, setDuration] = useState(0);
  const [interimText, setInterimText] = useState('');
  const [finalText, setFinalText] = useState('');
  
  const recognizerRef = useRef<any>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      // Cleanup on unmount
      if (recognizerRef.current) {
        try {
          recognizerRef.current.stop();
        } catch (e) {
          // Ignore errors if recognizer is already stopped
        }
        recognizerRef.current = null;
      }
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      
      if (streamRef.current) {
        try {
          streamRef.current.getTracks().forEach(track => track.stop());
        } catch (e) {
          // Ignore errors if stream is already stopped
        }
        streamRef.current = null;
      }
    };
  }, []);

  const startRecording = async () => {
    try {
      // Check browser support
      if (!isWebSpeechSupported()) {
        throw new Error('Web Speech API not supported. Please use Chrome, Safari, or Edge.');
      }

      // Get microphone permission (required)
      const stream = await getMicrophoneStream();
      streamRef.current = stream;

      // Create speech recognizer
      const recognizer = createRealtimeRecognizer(
        (interim) => setInterimText(interim),
        (final) => {
          setFinalText(prev => prev + final);
          setInterimText('');
        },
        (error) => {
          console.error('Recognition error:', error);
          if (error !== 'no-speech') { // Ignore no-speech errors
            onError?.(`Speech recognition error: ${error}`);
          }
        }
      );

      if (!recognizer) {
        throw new Error('Failed to create speech recognizer');
      }

      recognizerRef.current = recognizer;
      
      // Start recognition
      recognizer.start();
      setIsRecording(true);
      setDuration(0);
      setFinalText('');
      setInterimText('');

      // Start timer
      timerRef.current = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);

    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to start recording';
      onError?.(message);
      console.error('Recording error:', error);
    }
  };

  const stopRecording = () => {
    if (!isRecording) return;
    
    try {
      if (recognizerRef.current) {
        recognizerRef.current.stop();
        recognizerRef.current = null;
      }
      
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }

      setIsRecording(false);
      
      // Only call callbacks if component is still mounted
      if (mountedRef.current) {
        // Return the final text
        const fullText = (finalText + ' ' + interimText).trim();
        if (fullText) {
          onRecordingComplete(fullText, duration);
        } else {
          onError?.('No speech detected. Please try again and speak more clearly.');
        }
      }
    } catch (error) {
      console.error('Error stopping recording:', error);
      setIsRecording(false);
    }
  };

  const displayText = finalText + (interimText ? ' ' + interimText : '');

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-4">
            🆓 FREE Mode - Web Speech API
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            {isRecording ? 'Recording...' : 'Ready to Practice'}
          </h2>
          <p className="text-gray-600">
            {isRecording 
              ? 'Speak clearly in English' 
              : 'Click the microphone to start recording'}
          </p>
        </div>

        {/* Real-time Transcription */}
        {isRecording && displayText && (
          <div className="mb-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="text-xs font-semibold text-blue-600 mb-2">
              📝 Live Transcription:
            </div>
            <p className="text-gray-700 leading-relaxed">
              {displayText}
              {interimText && <span className="text-gray-400 italic"> (typing...)</span>}
            </p>
          </div>
        )}

        {/* Timer */}
        <div className="text-center mb-8">
          <div className="text-5xl font-mono font-bold text-gray-800">
            {formatDuration(duration)}
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center items-center space-x-4">
          {!isRecording ? (
            <button
              onClick={startRecording}
              className="flex items-center space-x-3 bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 rounded-full hover:from-green-600 hover:to-green-700 transition-all transform hover:scale-105 shadow-lg"
            >
              <Mic className="w-6 h-6" />
              <span className="font-semibold text-lg">Start Recording (FREE)</span>
            </button>
          ) : (
            <button
              onClick={stopRecording}
              className="flex items-center space-x-2 bg-red-500 text-white px-6 py-3 rounded-full hover:bg-red-600 transition-all shadow-md"
            >
              <Square className="w-5 h-5" />
              <span className="font-medium">Stop</span>
            </button>
          )}
        </div>

        {/* Tips */}
        {!isRecording && (
          <div className="mt-8 p-4 bg-green-50 rounded-lg border border-green-100">
            <h3 className="font-semibold text-green-900 mb-2">
              ✨ Web Speech API - 100% FREE!
            </h3>
            <ul className="text-sm text-green-800 space-y-1">
              <li>• No API key required</li>
              <li>• Works in Chrome, Safari, Edge</li>
              <li>• Real-time transcription as you speak</li>
              <li>• Speak clearly for best results</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

