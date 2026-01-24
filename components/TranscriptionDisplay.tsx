'use client';

import { FileText, Loader2 } from 'lucide-react';

interface TranscriptionDisplayProps {
  text: string;
  isLoading?: boolean;
}

export default function TranscriptionDisplay({ 
  text, 
  isLoading = false 
}: TranscriptionDisplayProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
      <div className="flex items-center space-x-2 mb-4">
        <FileText className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-800">
          Original Transcription
        </h3>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
          <span className="ml-3 text-gray-600">Transcribing your speech...</span>
        </div>
      ) : text ? (
        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-wrap">
            {text}
          </p>
        </div>
      ) : (
        <div className="text-center py-12 text-gray-400">
          <FileText className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>Your transcription will appear here</p>
        </div>
      )}

      {text && !isLoading && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            ℹ️ This is the raw transcription without any corrections
          </p>
        </div>
      )}
    </div>
  );
}

