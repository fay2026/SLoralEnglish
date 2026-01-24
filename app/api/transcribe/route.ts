import { NextRequest, NextResponse } from 'next/server';
import * as sdk from 'microsoft-cognitiveservices-speech-sdk';

export async function POST(request: NextRequest) {
  try {
    // Get audio blob from request
    const formData = await request.formData();
    const audioFile = formData.get('audio') as File;

    if (!audioFile) {
      return NextResponse.json(
        { success: false, error: 'No audio file provided' },
        { status: 400 }
      );
    }

    // Check environment variables
    const speechKey = process.env.AZURE_SPEECH_KEY;
    const speechRegion = process.env.AZURE_SPEECH_REGION;

    if (!speechKey || !speechRegion) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Azure Speech API credentials not configured. Please add AZURE_SPEECH_KEY and AZURE_SPEECH_REGION to .env.local' 
        },
        { status: 500 }
      );
    }

    // Convert file to buffer
    const arrayBuffer = await audioFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Configure Azure Speech SDK
    const speechConfig = sdk.SpeechConfig.fromSubscription(speechKey, speechRegion);
    speechConfig.speechRecognitionLanguage = 'en-US';
    
    // Disable profanity filter to get raw transcription
    speechConfig.setProfanity(sdk.ProfanityOption.Raw);

    // Create audio config from buffer
    const pushStream = sdk.AudioInputStream.createPushStream();
    pushStream.write(buffer);
    pushStream.close();

    const audioConfig = sdk.AudioConfig.fromStreamInput(pushStream);
    const recognizer = new sdk.SpeechRecognizer(speechConfig, audioConfig);

    // Perform speech recognition
    const result = await new Promise<sdk.SpeechRecognitionResult>((resolve, reject) => {
      recognizer.recognizeOnceAsync(
        (result) => {
          recognizer.close();
          resolve(result);
        },
        (error) => {
          recognizer.close();
          reject(error);
        }
      );
    });

    // Check result
    if (result.reason === sdk.ResultReason.RecognizedSpeech) {
      return NextResponse.json({
        success: true,
        text: result.text,
      });
    } else if (result.reason === sdk.ResultReason.NoMatch) {
      return NextResponse.json({
        success: false,
        error: 'No speech could be recognized. Please speak more clearly or check your microphone.',
      }, { status: 400 });
    } else {
      return NextResponse.json({
        success: false,
        error: `Speech recognition failed: ${result.errorDetails}`,
      }, { status: 500 });
    }

  } catch (error) {
    console.error('Transcription error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to transcribe audio' 
      },
      { status: 500 }
    );
  }
}

