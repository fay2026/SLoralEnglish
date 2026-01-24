'use client';

import { useState, useRef, useEffect } from 'react';
import { Mic, Square, Play, Pause } from 'lucide-react';
import { 
  getMicrophoneStream, 
  formatDuration, 
  getSupportedMimeType 
} from '@/lib/audioUtils';

interface AudioRecorderProps {
  onRecordingComplete: (blob: Blob, duration: number) => void;
  onError?: (error: string) => void;
}

export default function AudioRecorder({ 
  onRecordingComplete, 
  onError 
}: AudioRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [duration, setDuration] = useState(0);
  const [audioLevel, setAudioLevel] = useState(0);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopRecording();
      if (timerRef.current) clearInterval(timerRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  // Update audio level visualization
  const updateAudioLevel = () => {
    if (!analyserRef.current) return;

    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
    analyserRef.current.getByteFrequencyData(dataArray);
    
    const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
    setAudioLevel(Math.min(100, (average / 255) * 100));

    animationFrameRef.current = requestAnimationFrame(updateAudioLevel);
  };

  const startRecording = async () => {
    try {
      // Get microphone stream
      const stream = await getMicrophoneStream();
      streamRef.current = stream;

      // Setup audio visualization
      const audioContext = new AudioContext();
      audioContextRef.current = audioContext;
      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      analyserRef.current = analyser;
      updateAudioLevel();

      // Setup MediaRecorder
      const mimeType = getSupportedMimeType();
      const mediaRecorder = new MediaRecorder(stream, { mimeType });
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: mimeType });
        onRecordingComplete(audioBlob, duration);
        
        // Cleanup
        if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => track.stop());
        }
        if (audioContextRef.current) {
          audioContextRef.current.close();
        }
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
      };

      // Start recording
      mediaRecorder.start(100); // Collect data every 100ms
      setIsRecording(true);
      setDuration(0);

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
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsPaused(false);
      setAudioLevel(0);
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  };

  const togglePause = () => {
    if (!mediaRecorderRef.current) return;

    if (isPaused) {
      mediaRecorderRef.current.resume();
      timerRef.current = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);
    } else {
      mediaRecorderRef.current.pause();
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
    setIsPaused(!isPaused);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            {isRecording ? 'Recording...' : 'Ready to Practice'}
          </h2>
          <p className="text-gray-600">
            {isRecording 
              ? 'Speak clearly in English' 
              : 'Click the microphone to start recording'}
          </p>
        </div>

        {/* Audio Level Visualizer */}
        <div className="mb-8">
          <div className="h-24 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
            {isRecording ? (
              <div className="flex items-end space-x-1 h-16">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="w-2 bg-gradient-to-t from-primary-500 to-primary-300 rounded-full transition-all duration-100"
                    style={{
                      height: `${Math.max(10, audioLevel * Math.random())}%`,
                    }}
                  />
                ))}
              </div>
            ) : (
              <div className="text-gray-400 flex items-center space-x-2">
                <Mic className="w-8 h-8" />
                <span>Audio waveform will appear here</span>
              </div>
            )}
          </div>
        </div>

        {/* Timer */}
        <div className="text-center mb-8">
          <div className="text-5xl font-mono font-bold text-gray-800">
            {formatDuration(duration)}
          </div>
          <div className="text-sm text-gray-500 mt-2">
            {isRecording && isPaused && 'Paused'}
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center items-center space-x-4">
          {!isRecording ? (
            <button
              onClick={startRecording}
              className="flex items-center space-x-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white px-8 py-4 rounded-full hover:from-primary-600 hover:to-primary-700 transition-all transform hover:scale-105 shadow-lg"
            >
              <Mic className="w-6 h-6" />
              <span className="font-semibold text-lg">Start Recording</span>
            </button>
          ) : (
            <>
              <button
                onClick={togglePause}
                className="flex items-center space-x-2 bg-yellow-500 text-white px-6 py-3 rounded-full hover:bg-yellow-600 transition-all shadow-md"
              >
                {isPaused ? (
                  <>
                    <Play className="w-5 h-5" />
                    <span className="font-medium">Resume</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-5 h-5" />
                    <span className="font-medium">Pause</span>
                  </>
                )}
              </button>
              
              <button
                onClick={stopRecording}
                className="flex items-center space-x-2 bg-red-500 text-white px-6 py-3 rounded-full hover:bg-red-600 transition-all shadow-md"
              >
                <Square className="w-5 h-5" />
                <span className="font-medium">Stop</span>
              </button>
            </>
          )}
        </div>

        {/* Tips */}
        {!isRecording && (
          <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-100">
            <h3 className="font-semibold text-blue-900 mb-2">💡 Tips for better results:</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Speak clearly and at a moderate pace</li>
              <li>• Use a quiet environment</li>
              <li>• Hold the microphone 6-12 inches from your mouth</li>
              <li>• Practice with complete sentences</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

