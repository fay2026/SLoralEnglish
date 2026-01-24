'use client';

import { useState, useEffect, useRef } from 'react';
import { History, Trash2, Clock, AlertCircle, ChevronRight, X, Download, Upload } from 'lucide-react';
import { format } from 'date-fns';
import { Recording } from '@/lib/types';
import { getRecordings, deleteRecording, exportRecordings, importRecordings } from '@/lib/storageUtils';
import { formatDuration } from '@/lib/audioUtils';
import ComparisonView from './ComparisonView';

interface HistoryPanelProps {
  onRecordingSelect?: (recording: Recording) => void;
  refreshTrigger?: number;
}

export default function HistoryPanel({ 
  onRecordingSelect,
  refreshTrigger = 0 
}: HistoryPanelProps) {
  const [recordings, setRecordings] = useState<Recording[]>([]);
  const [selectedRecording, setSelectedRecording] = useState<Recording | null>(null);
  const [showDetail, setShowDetail] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load recordings
  useEffect(() => {
    loadRecordings();
  }, [refreshTrigger]);

  const loadRecordings = () => {
    const data = getRecordings();
    setRecordings(data);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (confirm('Are you sure you want to delete this recording?')) {
      deleteRecording(id);
      loadRecordings();
      if (selectedRecording?.id === id) {
        setSelectedRecording(null);
        setShowDetail(false);
      }
    }
  };

  const handleSelect = (recording: Recording) => {
    setSelectedRecording(recording);
    setShowDetail(true);
    onRecordingSelect?.(recording);
  };

  const handleCloseDetail = () => {
    setShowDetail(false);
    setSelectedRecording(null);
  };

  const handleExport = () => {
    exportRecordings();
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const success = await importRecordings(file);
      if (success) {
        loadRecordings();
        alert('Recordings imported successfully!');
      } else {
        alert('Failed to import recordings. Please check the file format.');
      }
      // Reset input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  if (showDetail && selectedRecording) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <History className="w-6 h-6 text-primary-600" />
            <div>
              <h3 className="text-xl font-bold text-gray-800">Recording Detail</h3>
              <p className="text-sm text-gray-500">
                {format(new Date(selectedRecording.date), 'MMM dd, yyyy • hh:mm a')}
              </p>
            </div>
          </div>
          <button
            onClick={handleCloseDetail}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-blue-700">
              {formatDuration(selectedRecording.duration)}
            </div>
            <div className="text-xs text-blue-600">Duration</div>
          </div>
          <div className="bg-purple-50 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-purple-700">
              {selectedRecording.errors.length}
            </div>
            <div className="text-xs text-purple-600">Errors</div>
          </div>
          <div className="bg-green-50 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-green-700">
              {selectedRecording.originalText.split(' ').length}
            </div>
            <div className="text-xs text-green-600">Words</div>
          </div>
        </div>

        {/* Comparison */}
        <ComparisonView
          originalText={selectedRecording.originalText}
          correctedText={selectedRecording.correctedText}
          errors={selectedRecording.errors}
        />

        {/* Back Button */}
        <button
          onClick={handleCloseDetail}
          className="mt-6 w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
        >
          ← Back to History
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <History className="w-6 h-6 text-primary-600" />
          <h3 className="text-xl font-bold text-gray-800">Practice History</h3>
        </div>
        <div className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-semibold">
          {recordings.length} recording{recordings.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Export/Import Buttons */}
      {recordings.length > 0 && (
        <div className="flex gap-2 mb-4">
          <button
            onClick={handleExport}
            className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export All</span>
          </button>
          <button
            onClick={handleImportClick}
            className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            <Upload className="w-4 h-4" />
            <span>Import</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImportFile}
            className="hidden"
          />
        </div>
      )}

      {/* Recordings List */}
      {recordings.length === 0 ? (
        <div className="text-center py-12">
          <History className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 mb-2">No recordings yet</p>
          <p className="text-sm text-gray-400">
            Start practicing to see your history here
          </p>
        </div>
      ) : (
        <div className="flex-1 space-y-3 overflow-y-auto pr-2 min-h-0">
          {recordings.map((recording) => (
            <div
              key={recording.id}
              onClick={() => handleSelect(recording)}
              className="group bg-gray-50 hover:bg-primary-50 border border-gray-200 hover:border-primary-300 rounded-lg p-4 cursor-pointer transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  {/* Date and Time */}
                  <div className="flex items-center space-x-2 mb-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-medium text-gray-600">
                      {format(new Date(recording.date), 'MMM dd, yyyy')}
                    </span>
                    <span className="text-xs text-gray-400">
                      {format(new Date(recording.date), 'hh:mm a')}
                    </span>
                  </div>

                  {/* Preview Text */}
                  <p className="text-sm text-gray-700 line-clamp-2 mb-3">
                    {recording.originalText}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center space-x-4 text-xs">
                    <span className="flex items-center text-gray-500">
                      <Clock className="w-3 h-3 mr-1" />
                      {formatDuration(recording.duration)}
                    </span>
                    <span className="flex items-center text-gray-500">
                      <AlertCircle className="w-3 h-3 mr-1" />
                      {recording.errors.length} error{recording.errors.length !== 1 ? 's' : ''}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2 ml-4">
                  <button
                    onClick={(e) => handleDelete(recording.id, e)}
                    className="p-2 hover:bg-red-100 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-primary-600" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

