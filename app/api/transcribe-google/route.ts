import { NextRequest, NextResponse } from 'next/server';

/**
 * Google Cloud Speech-to-Text API
 * Free tier: 60 minutes per month
 * After that: $0.006 per 15 seconds
 * 
 * Setup required:
 * 1. Enable Cloud Speech-to-Text API in Google Cloud Console
 * 2. Create service account and download JSON key
 * 3. Set GOOGLE_APPLICATION_CREDENTIALS or provide key in code
 */

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const audioFile = formData.get('audio') as File;

    if (!audioFile) {
      return NextResponse.json(
        { success: false, error: 'No audio file provided' },
        { status: 400 }
      );
    }

    // Check API key
    const apiKey = process.env.GOOGLE_SPEECH_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Google Speech API key not configured. Add GOOGLE_SPEECH_API_KEY to .env.local' 
        },
        { status: 500 }
      );
    }

    // Convert audio to base64
    const arrayBuffer = await audioFile.arrayBuffer();
    const base64Audio = Buffer.from(arrayBuffer).toString('base64');

    // Call Google Speech-to-Text REST API
    const response = await fetch(
      `https://speech.googleapis.com/v1/speech:recognize?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          config: {
            encoding: 'WEBM_OPUS',
            sampleRateHertz: 48000,
            languageCode: 'en-US',
            enableAutomaticPunctuation: true,
            model: 'default',
            // Don't use profanity filter to keep raw transcription
            profanityFilter: false,
          },
          audio: {
            content: base64Audio,
          },
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || 'Google Speech API error');
    }

    // Extract transcription
    if (data.results && data.results.length > 0) {
      const transcript = data.results
        .map((result: any) => result.alternatives[0].transcript)
        .join(' ');

      return NextResponse.json({
        success: true,
        text: transcript,
      });
    } else {
      return NextResponse.json({
        success: false,
        error: 'No speech could be recognized',
      }, { status: 400 });
    }

  } catch (error) {
    console.error('Google Speech transcription error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to transcribe audio' 
      },
      { status: 500 }
    );
  }
}

