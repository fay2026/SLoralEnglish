'use client';

import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import MicrophoneTest from '@/components/MicrophoneTest';

export default function TestMicPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to App</span>
        </Link>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            🎤 Microphone Test Tool
          </h1>
          <p className="text-gray-600">
            Test your microphone before recording
          </p>
        </div>

        {/* Test Component */}
        <MicrophoneTest />

        {/* Instructions */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            How to Use This Test
          </h2>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Step 1: Start Test</h3>
              <p className="text-sm text-gray-600">
                Click "Start Microphone Test" button above
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Step 2: Allow Permission</h3>
              <p className="text-sm text-gray-600">
                If Chrome asks, click "Allow" to grant microphone access
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Step 3: Speak</h3>
              <p className="text-sm text-gray-600">
                Say "Hello, testing, one, two, three" at normal volume
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Step 4: Check Level</h3>
              <p className="text-sm text-gray-600">
                The audio level bar should show 30% or higher (green)
              </p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-green-50 rounded-lg">
            <h3 className="font-semibold text-green-800 mb-2">✅ Good Result:</h3>
            <ul className="text-sm text-green-700 space-y-1">
              <li>• Audio level shows 30-100% when speaking</li>
              <li>• Bar turns green</li>
              <li>• Message says "Good level!" or "Excellent!"</li>
            </ul>
            <p className="text-sm text-green-800 mt-2 font-medium">
              → Your mic works! You can use the main app now.
            </p>
          </div>

          <div className="mt-4 p-4 bg-red-50 rounded-lg">
            <h3 className="font-semibold text-red-800 mb-2">❌ Bad Result:</h3>
            <ul className="text-sm text-red-700 space-y-1">
              <li>• Audio level stays below 10%</li>
              <li>• Bar stays red or doesn't move</li>
              <li>• Message says "Too quiet!"</li>
            </ul>
            <p className="text-sm text-red-800 mt-2 font-medium">
              → Fix: Increase input volume in System Settings
            </p>
          </div>
        </div>

        {/* Quick Fixes */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            🔧 Quick Fixes
          </h2>

          <div className="space-y-3">
            <div className="p-3 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-gray-800 text-sm mb-1">
                1. Increase Microphone Volume
              </h3>
              <p className="text-xs text-gray-600">
                System Settings → Sound → Input → Slide "Input volume" to MAX
              </p>
            </div>

            <div className="p-3 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-gray-800 text-sm mb-1">
                2. Check Browser Permission
              </h3>
              <p className="text-xs text-gray-600">
                Click 🔒 in address bar → Set Microphone to "Allow"
              </p>
            </div>

            <div className="p-3 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-gray-800 text-sm mb-1">
                3. Enable Chrome in macOS
              </h3>
              <p className="text-xs text-gray-600">
                System Settings → Privacy & Security → Microphone → Enable Chrome
              </p>
            </div>

            <div className="p-3 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-gray-800 text-sm mb-1">
                4. Test in Voice Memos
              </h3>
              <p className="text-xs text-gray-600">
                Open Voice Memos app → Record → Play back to verify Mac mic works
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

