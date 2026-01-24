'use client';

import { AlertCircle, BookOpen, MessageSquare, Mic2, Type } from 'lucide-react';
import { ErrorItem, ErrorType } from '@/lib/types';

interface ErrorCardProps {
  error: ErrorItem;
  index: number;
}

const errorTypeConfig: Record<ErrorType, { 
  icon: React.ReactNode; 
  color: string; 
  bgColor: string;
  label: string;
}> = {
  grammar: {
    icon: <BookOpen className="w-4 h-4" />,
    color: 'text-red-700',
    bgColor: 'bg-red-100',
    label: 'Grammar',
  },
  vocabulary: {
    icon: <Type className="w-4 h-4" />,
    color: 'text-purple-700',
    bgColor: 'bg-purple-100',
    label: 'Vocabulary',
  },
  pronunciation: {
    icon: <Mic2 className="w-4 h-4" />,
    color: 'text-orange-700',
    bgColor: 'bg-orange-100',
    label: 'Pronunciation',
  },
  structure: {
    icon: <MessageSquare className="w-4 h-4" />,
    color: 'text-blue-700',
    bgColor: 'bg-blue-100',
    label: 'Sentence Structure',
  },
};

export default function ErrorCard({ error, index }: ErrorCardProps) {
  const config = errorTypeConfig[error.type] || errorTypeConfig['grammar']; // Fallback to grammar if type not found

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-bold text-gray-400">#{index + 1}</span>
          <div className={`flex items-center space-x-1.5 px-3 py-1 rounded-full ${config.bgColor}`}>
            <span className={config.color}>{config.icon}</span>
            <span className={`text-xs font-semibold ${config.color}`}>
              {config.label}
            </span>
          </div>
        </div>
      </div>

      {/* Error Details */}
      <div className="space-y-3">
        {/* Original */}
        <div>
          <div className="flex items-center space-x-1 mb-1">
            <AlertCircle className="w-3.5 h-3.5 text-red-500" />
            <span className="text-xs font-semibold text-gray-600 uppercase">
              You said:
            </span>
          </div>
          <p className="text-sm text-gray-800 bg-red-50 px-3 py-2 rounded border-l-4 border-red-400">
            {error.original}
          </p>
        </div>

        {/* Corrected */}
        <div>
          <div className="flex items-center space-x-1 mb-1">
            <AlertCircle className="w-3.5 h-3.5 text-green-500" />
            <span className="text-xs font-semibold text-gray-600 uppercase">
              Should be:
            </span>
          </div>
          <p className="text-sm text-gray-800 bg-green-50 px-3 py-2 rounded border-l-4 border-green-400">
            {error.corrected}
          </p>
        </div>

        {/* Explanation */}
        <div className="pt-2 border-t border-gray-100">
          <div className="flex items-center space-x-1 mb-1">
            <span className="text-xs font-semibold text-gray-600 uppercase">
              💡 Explanation:
            </span>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed">
            {error.explanation}
          </p>
        </div>
      </div>
    </div>
  );
}

