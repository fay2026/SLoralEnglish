import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

/**
 * OpenAI Whisper API Transcription
 * Cost: $0.006 per minute (~$0.36 per hour)
 * Very accurate, excellent for non-native speakers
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
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'OpenAI API key not configured' 
        },
        { status: 500 }
      );
    }

    // Initialize OpenAI
    const openai = new OpenAI({ apiKey });

    // Transcribe audio using Whisper
    const transcription = await openai.audio.transcriptions.create({
      file: audioFile,
      model: 'whisper-1',
      language: 'en', // English
      response_format: 'text',
      // Don't use prompt to keep it raw and unbiased
    });

    return NextResponse.json({
      success: true,
      text: transcription,
    });

  } catch (error) {
    console.error('Whisper transcription error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to transcribe audio' 
      },
      { status: 500 }
    );
  }
}

