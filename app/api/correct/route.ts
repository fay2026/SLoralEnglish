import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { ErrorItem } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();

    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { success: false, error: 'No text provided' },
        { status: 400 }
      );
    }

    // Check API key
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'OpenAI API key not configured. Please add OPENAI_API_KEY to .env.local' 
        },
        { status: 500 }
      );
    }

    // Initialize OpenAI
    const openai = new OpenAI({ apiKey });

    // Create prompt for GPT-4
    const prompt = `You are an expert English language teacher. A non-native English speaker said the following:

"${text}"

Your task is to:
1. Analyze the text for any errors in grammar, vocabulary, pronunciation (based on likely transcription errors), and sentence structure
2. Provide a corrected, native-level English version
3. List specific errors with explanations

Please respond in the following JSON format:
{
  "correctedText": "The corrected version of the text",
  "errors": [
    {
      "type": "grammar|vocabulary|pronunciation|structure",
      "original": "the incorrect phrase or word",
      "corrected": "the correct version",
      "explanation": "why it's wrong and how to fix it"
    }
  ]
}

If the text is already perfect, return an empty errors array.
Be constructive and encouraging in your explanations.`;

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini', // Using gpt-4o-mini - cheaper and faster!
      messages: [
        {
          role: 'system',
          content: 'You are an expert English language teacher who provides detailed, constructive feedback on spoken English. Always respond with valid JSON.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    });

    const responseText = completion.choices[0]?.message?.content;
    
    if (!responseText) {
      throw new Error('No response from OpenAI');
    }

    // Parse the response
    const result = JSON.parse(responseText);

    // Validate response structure
    if (!result.correctedText) {
      throw new Error('Invalid response format from OpenAI');
    }

    const errors: ErrorItem[] = result.errors || [];

    return NextResponse.json({
      success: true,
      correctedText: result.correctedText,
      errors: errors,
    });

  } catch (error) {
    console.error('Correction error:', error);
    
    // Handle specific error types
    if (error instanceof Error) {
      if (error.message.includes('rate_limit')) {
        return NextResponse.json(
          { success: false, error: 'Rate limit exceeded. Please try again in a moment.' },
          { status: 429 }
        );
      }
      if (error.message.includes('insufficient_quota')) {
        return NextResponse.json(
          { success: false, error: 'OpenAI API quota exceeded. Please check your billing.' },
          { status: 429 }
        );
      }
    }

    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to correct text' 
      },
      { status: 500 }
    );
  }
}

