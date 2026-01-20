'use client';

import { useState, useRef } from 'react';
import { Upload, File, X, CheckCircle } from 'lucide-react';

interface AudioUploaderProps {
  onFileSelect: (file: File) => void;
  onError?: (error: string) => void;
}

export default function AudioUploader({ onFileSelect, onError }: AudioUploaderProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const acceptedFormats = [
    'audio/mp3',
    'audio/mpeg',
    'audio/wav',
    'audio/wave',
    'audio/x-wav',
    'audio/webm',
    'audio/ogg',
    'audio/m4a',
    'audio/x-m4a',
    'audio/mp4',
  ];

  const maxFileSize = 25 * 1024 * 1024; // 25MB

  const validateFile = (file: File): boolean => {
    // Check file type
    if (!acceptedFormats.includes(file.type) && !file.name.match(/\.(mp3|wav|webm|ogg|m4a)$/i)) {
      onError?.('Invalid file format. Please upload MP3, WAV, WEBM, OGG, or M4A files.');
      return false;
    }

    // Check file size
    if (file.size > maxFileSize) {
      onError?.('File too large. Maximum size is 25MB.');
      return false;
    }

    // Check if it's actually audio
    if (!file.type.startsWith('audio/') && !file.name.match(/\.(mp3|wav|webm|ogg|m4a)$/i)) {
      onError?.('Please upload an audio file.');
      return false;
    }

    return true;
  };

  const handleFileSelect = (file: File) => {
    if (validateFile(file)) {
      setSelectedFile(file);
      onFileSelect(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleClear = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const formatDuration = (file: File): Promise<string> => {
    return new Promise((resolve) => {
      const audio = new Audio();
      audio.src = URL.createObjectURL(file);
      audio.addEventListener('loadedmetadata', () => {
        const duration = Math.floor(audio.duration);
        const mins = Math.floor(duration / 60);
        const secs = duration % 60;
        resolve(`${mins}:${secs.toString().padStart(2, '0')}`);
        URL.revokeObjectURL(audio.src);
      });
      audio.addEventListener('error', () => {
        resolve('Unknown');
      });
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Upload Audio File
          </h2>
          <p className="text-gray-600">
            Upload a pre-recorded audio file for analysis
          </p>
        </div>

        {/* Upload Area */}
        {!selectedFile ? (
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors ${
              isDragging
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-300 bg-gray-50 hover:border-primary-400 hover:bg-gray-100'
            }`}
          >
            <Upload className={`w-16 h-16 mx-auto mb-4 ${
              isDragging ? 'text-primary-600' : 'text-gray-400'
            }`} />
            
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Drop audio file here
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              or click to browse
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*,.mp3,.wav,.webm,.ogg,.m4a"
              onChange={handleFileInput}
              className="hidden"
              id="audio-upload"
            />

            <label
              htmlFor="audio-upload"
              className="inline-block bg-primary-500 text-white px-6 py-3 rounded-lg hover:bg-primary-600 cursor-pointer transition-colors font-medium"
            >
              Choose Audio File
            </label>

            <p className="text-xs text-gray-500 mt-4">
              Supported: MP3, WAV, WEBM, OGG, M4A • Max size: 25MB
            </p>
          </div>
        ) : (
          <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6">
            <div className="flex items-start space-x-4">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              
              <div className="flex-1">
                <h3 className="font-semibold text-green-900 mb-2">
                  File Selected ✓
                </h3>
                
                <div className="bg-white rounded-lg p-4 space-y-2">
                  <div className="flex items-center space-x-2">
                    <File className="w-5 h-5 text-gray-600" />
                    <span className="font-medium text-gray-800 break-all">
                      {selectedFile.name}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>Size: {formatFileSize(selectedFile.size)}</span>
                    <span>Type: {selectedFile.type || 'audio/*'}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleClear}
                className="p-2 hover:bg-red-100 rounded-full transition-colors flex-shrink-0"
                title="Remove file"
              >
                <X className="w-5 h-5 text-red-600" />
              </button>
            </div>

            <p className="text-sm text-green-700 mt-4 text-center">
              Click "Analyze Audio" below to get AI feedback
            </p>
          </div>
        )}

        {/* Info Tips */}
        <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-100">
          <h3 className="font-semibold text-blue-900 mb-2">💡 Upload Tips:</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Record yourself speaking English</li>
            <li>• Upload the audio file here</li>
            <li>• Get AI corrections and feedback</li>
            <li>• Works with files from phone, computer, or voice recorder</li>
          </ul>
        </div>

        {/* Supported Formats */}
        <div className="mt-4 text-center">
          <p className="text-xs text-gray-500">
            ✅ MP3 • WAV • WEBM • OGG • M4A
          </p>
        </div>
      </div>
    </div>
  );
}

