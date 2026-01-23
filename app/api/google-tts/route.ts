import { NextResponse } from 'next/server';
import { TextToSpeechClient } from '@google-cloud/text-to-speech';

// Initialize Google TTS client
// Note: You'll need to set GOOGLE_APPLICATION_CREDENTIALS environment variable
// or use a service account key JSON file
let ttsClient: TextToSpeechClient | null = null;

try {
  // Try to initialize with credentials from environment or default
  ttsClient = new TextToSpeechClient({
    // If you have a service account key file, specify it here:
    // keyFilename: process.env.GOOGLE_APPLICATION_CREDENTIALS,
    // Or set GOOGLE_APPLICATION_CREDENTIALS environment variable pointing to your JSON key file
  });
} catch (error) {
  console.warn('Google TTS client initialization failed. Make sure GOOGLE_APPLICATION_CREDENTIALS is set.');
}

export async function POST(request: Request) {
  try {
    const { word, rate = 1.0 } = await request.json();

    if (!word || typeof word !== 'string') {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid word' },
        { status: 400 }
      );
    }

    // Check if client is initialized
    if (!ttsClient) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Google TTS not configured. Please set up GOOGLE_APPLICATION_CREDENTIALS environment variable.' 
        },
        { status: 500 }
      );
    }

    // Configure the request
    const request_config = {
      input: { text: word },
      voice: {
        languageCode: 'en-US',
        name: 'en-US-Neural2-D', // High-quality American English male voice
        ssmlGender: 'MALE' as const,
      },
      audioConfig: {
        audioEncoding: 'MP3' as const,
        speakingRate: rate, // 0.25 to 4.0, default 1.0
        pitch: 0, // -20.0 to 20.0, default 0
      },
    };

    // Call the API
    const [response] = await ttsClient.synthesizeSpeech(request_config);
    
    if (!response.audioContent) {
      throw new Error('No audio content received from Google TTS');
    }

    // Convert audio content to base64
    const audioBase64 = Buffer.from(response.audioContent).toString('base64');
    const audioDataUri = `data:audio/mp3;base64,${audioBase64}`;

    return NextResponse.json({
      success: true,
      audioDataUri: audioDataUri,
      format: 'mp3'
    });

  } catch (error) {
    console.error('Google TTS error:', error);
    
    // Provide helpful error messages
    if (error instanceof Error) {
      if (error.message.includes('credentials')) {
        return NextResponse.json(
          { 
            success: false, 
            error: 'Google TTS credentials not configured. Please check your GOOGLE_APPLICATION_CREDENTIALS environment variable.' 
          },
          { status: 500 }
        );
      }
      
      return NextResponse.json(
        { 
          success: false, 
          error: error.message || 'Failed to generate speech' 
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: false, error: 'Failed to generate speech' },
      { status: 500 }
    );
  }
}
