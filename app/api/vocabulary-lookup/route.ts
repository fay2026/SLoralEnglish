import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
  try {
    const { word } = await request.json();

    if (!word || typeof word !== 'string' || word.trim() === '') {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid word' },
        { status: 400 }
      );
    }

    const trimmedWord = word.trim();
    
    const prompt = `You are a helpful English vocabulary assistant for ESL learners.

Given the word: "${trimmedWord}"

Please provide:
1. IPA pronunciation (in this exact format: /pronunciation/)
2. A clear, concise definition or translation-friendly explanation
3. An example sentence showing how to use the word in context

Format your response as JSON with this structure:
{
  "word": "${trimmedWord}",
  "pronunciation": "/pronunciation/",
  "definition": "Clear definition or meaning",
  "example": "Example sentence using the word naturally"
}

Keep the definition concise (1-2 sentences) and make the example sentence natural and practical.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful English vocabulary expert. Always respond with valid JSON only, no additional text.'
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
      word: result.word,
      pronunciation: result.pronunciation,
      definition: result.definition,
      example: result.example
    });

  } catch (error) {
    console.error('Vocabulary lookup error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to lookup word information' 
      },
      { status: 500 }
    );
  }
}
