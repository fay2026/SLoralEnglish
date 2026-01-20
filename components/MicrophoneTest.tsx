'use client';

import { useState, useEffect, useRef } from 'react';
import { Mic, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

export default function MicrophoneTest() {
  const [permissionStatus, setPermissionStatus] = useState<'checking' | 'granted' | 'denied'>('checking');
  const [audioLevel, setAudioLevel] = useState(0);
  const [isTesting, setIsTesting] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const checkPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop());
      setPermissionStatus('granted');
    } catch (error) {
      setPermissionStatus('denied');
    }
  };

  const startTest = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      streamRef.current = stream;

      const audioContext = new AudioContext();
      audioContextRef.current = audioContext;

      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      
      source.connect(analyser);
      analyserRef.current = analyser;

      setIsTesting(true);
      updateLevel();
    } catch (error) {
      console.error('Failed to start mic test:', error);
      alert('Failed to access microphone. Check permissions!');
    }
  };

  const updateLevel = () => {
    if (!analyserRef.current) return;

    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
    analyserRef.current.getByteFrequencyData(dataArray);

    const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
    setAudioLevel(Math.min(100, (average / 255) * 100));

    animationFrameRef.current = requestAnimationFrame(updateLevel);
  };

  const stopTest = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
    }
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    setIsTesting(false);
    setAudioLevel(0);
  };

  useEffect(() => {
    checkPermission();
    return () => {
      stopTest();
    };
  }, []);

  const getLevelColor = () => {
    if (audioLevel < 10) return 'bg-red-500';
    if (audioLevel < 30) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getLevelText = () => {
    if (audioLevel < 10) return 'Too quiet! Speak louder or increase volume';
    if (audioLevel < 30) return 'Low - try speaking louder';
    if (audioLevel < 60) return 'Good level!';
    return 'Excellent!';
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
      <div className="flex items-center space-x-2 mb-4">
        <Mic className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-800">
          Microphone Test
        </h3>
      </div>

      {/* Permission Status */}
      <div className="mb-4">
        <div className="flex items-center space-x-2">
          {permissionStatus === 'checking' && (
            <>
              <AlertCircle className="w-5 h-5 text-gray-400 animate-pulse" />
              <span className="text-sm text-gray-600">Checking permissions...</span>
            </>
          )}
          {permissionStatus === 'granted' && (
            <>
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="text-sm text-green-700">Microphone permission granted ✓</span>
            </>
          )}
          {permissionStatus === 'denied' && (
            <>
              <XCircle className="w-5 h-5 text-red-600" />
              <span className="text-sm text-red-700">Microphone permission denied!</span>
            </>
          )}
        </div>
      </div>

      {/* Audio Level Meter */}
      {isTesting && (
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Audio Level:</span>
            <span className={`text-sm font-semibold ${
              audioLevel < 10 ? 'text-red-600' : 
              audioLevel < 30 ? 'text-yellow-600' : 
              'text-green-600'
            }`}>
              {audioLevel.toFixed(0)}%
            </span>
          </div>
          
          {/* Level Bar */}
          <div className="h-8 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full ${getLevelColor()} transition-all duration-100`}
              style={{ width: `${audioLevel}%` }}
            />
          </div>

          {/* Level Text */}
          <p className="text-sm text-center mt-2 font-medium">
            {getLevelText()}
          </p>
        </div>
      )}

      {/* Instructions */}
      {isTesting && (
        <div className="bg-blue-50 rounded-lg p-4 mb-4">
          <p className="text-sm text-blue-800 font-medium mb-2">
            🎤 Speak now:
          </p>
          <p className="text-sm text-blue-700">
            "Hello, testing, one, two, three. Can you hear me?"
          </p>
          <p className="text-xs text-blue-600 mt-2">
            Watch the bar above. It should move when you speak!
          </p>
        </div>
      )}

      {/* Test Button */}
      <div className="flex justify-center">
        {!isTesting ? (
          <button
            onClick={startTest}
            disabled={permissionStatus === 'denied'}
            className="flex items-center space-x-2 bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            <Mic className="w-5 h-5" />
            <span className="font-medium">Start Microphone Test</span>
          </button>
        ) : (
          <button
            onClick={stopTest}
            className="flex items-center space-x-2 bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition-colors"
          >
            <XCircle className="w-5 h-5" />
            <span className="font-medium">Stop Test</span>
          </button>
        )}
      </div>

      {/* Troubleshooting Tips */}
      {permissionStatus === 'denied' && (
        <div className="mt-4 p-4 bg-red-50 rounded-lg border border-red-200">
          <h4 className="font-semibold text-red-800 mb-2">Fix Permissions:</h4>
          <ul className="text-sm text-red-700 space-y-1">
            <li>1. Click 🔒 icon in address bar</li>
            <li>2. Set Microphone to "Allow"</li>
            <li>3. Refresh this page</li>
          </ul>
        </div>
      )}

      {isTesting && audioLevel < 10 && (
        <div className="mt-4 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
          <h4 className="font-semibold text-yellow-800 mb-2">Audio too quiet!</h4>
          <ul className="text-sm text-yellow-700 space-y-1">
            <li>• System Settings → Sound → Input</li>
            <li>• Increase "Input volume" to maximum</li>
            <li>• Speak louder and closer to mic</li>
            <li>• Check mic is not muted</li>
          </ul>
        </div>
      )}
    </div>
  );
}

