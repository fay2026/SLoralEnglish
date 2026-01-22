import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
  try {
    const { words } = await request.json();

    if (!words || !Array.isArray(words) || words.length < 2) {
      return NextResponse.json(
        { success: false, error: 'Please provide at least 2 words' },
        { status: 400 }
      );
    }

    // Filter out empty words
    const validWords = words.filter((w: string) => w.trim() !== '');
    
    if (validWords.length < 2) {
      return NextResponse.json(
        { success: false, error: 'Please provide at least 2 valid words' },
        { status: 400 }
      );
    }

    const wordList = validWords.join(', ');
    
    const prompt = `You are a pronunciation expert helping ESL learners understand confusing English words.

Given these words that a learner often confuses: ${wordList}

Please provide:
1. IPA pronunciation for each word (in this exact format: /pronunciation/)
2. A brief, clear explanation of the key differences between these words' pronunciations

Format your response as JSON with this structure:
{
  "pronunciations": [
    { "word": "word1", "ipa": "/pronunciation1/" },
    { "word": "word2", "ipa": "/pronunciation2/" }
  ],
  "notes": "Clear explanation of the pronunciation differences"
}

Keep the notes concise (2-3 sentences max) and focus on the KEY sound differences that cause confusion.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful pronunciation expert. Always respond with valid JSON only, no additional text.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.3,
      response_format: { type: 'json_object' }
    });

    const responseText = completion.choices[0]?.message?.content;
    
    if (!responseText) {
      throw new Error('No response from AI');
    }

    const result = JSON.parse(responseText);

    return NextResponse.json({
      success: true,
      pronunciations: result.pronunciations,
      notes: result.notes
    });

  } catch (error) {
    console.error('Pronunciation lookup error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to lookup pronunciations' 
      },
      { status: 500 }
    );
  }
}
