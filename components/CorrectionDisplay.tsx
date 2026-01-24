'use client';

import { CheckCircle, Loader2 } from 'lucide-react';

interface CorrectionDisplayProps {
  text: string;
  isLoading?: boolean;
}

export default function CorrectionDisplay({ 
  text, 
  isLoading = false 
}: CorrectionDisplayProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-green-200">
      <div className="flex items-center space-x-2 mb-4">
        <CheckCircle className="w-5 h-5 text-green-600" />
        <h3 className="text-lg font-semibold text-gray-800">
          Corrected Version
        </h3>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 text-green-500 animate-spin" />
          <span className="ml-3 text-gray-600">AI is reviewing your speech...</span>
        </div>
      ) : text ? (
        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-wrap">
            {text}
          </p>
        </div>
      ) : (
        <div className="text-center py-12 text-gray-400">
          <CheckCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>Corrected version will appear here</p>
        </div>
      )}

      {text && !isLoading && (
        <div className="mt-4 pt-4 border-t border-green-200">
          <p className="text-sm text-green-700">
            ✓ Native English speaker level
          </p>
        </div>
      )}
    </div>
  );
}

