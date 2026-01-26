import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { spawn } from 'child_process';
import path from 'path';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Try local LLM first, fall back to OpenAI if local LLM fails
 * This saves API costs when possible!
 */
async function tryLocalLLM(word: string): Promise<any> {
  return new Promise((resolve) => {
    const pythonScript = path.join(process.cwd(), 'lib', 'localLLMUtils.py');
    
    // Call Python script to use local LLM
    const python = spawn('python3', ['-c', `
import sys
sys.path.insert(0, '${path.join(process.cwd(), 'lib')}')
from localLLMUtils import generate_vocabulary_info, is_model_available
import json

if not is_model_available():
    print(json.dumps({"available": False}))
    sys.exit(0)

result = generate_vocabulary_info('${word.replace(/'/g, "\\'")}')
if result:
    print(json.dumps({"available": True, **result}))
else:
    print(json.dumps({"available": False}))
`]);

    let output = '';
    let errorOutput = '';

    python.stdout.on('data', (data) => {
      output += data.toString();
    });

    python.stderr.on('data', (data) => {
      errorOutput += data.toString();
    });

    python.on('close', (code) => {
      if (code !== 0 || !output.trim()) {
        console.log('Local LLM not available, using OpenAI');
        resolve(null);
        return;
      }

      try {
        const result = JSON.parse(output.trim());
        if (result.available) {
          resolve(result);
        } else {
          resolve(null);
        }
      } catch (e) {
        console.error('Error parsing local LLM output:', e);
        resolve(null);
      }
    });

    // Timeout after 10 seconds
    setTimeout(() => {
      python.kill();
      resolve(null);
    }, 10000);
  });
}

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
    
    // Try local LLM first
    console.log(`Attempting local LLM for word: ${trimmedWord}`);
    const localResult = await tryLocalLLM(trimmedWord);
    
    if (localResult) {
      console.log(`✅ Using local LLM (cost-free!)`);
      return NextResponse.json({
        success: true,
        word: localResult.word,
        pronunciation: localResult.pronunciation,
        definition: localResult.definition,
        example: localResult.example,
        source: 'local-llm'
      });
    }

    // Fallback to OpenAI
    console.log(`Using OpenAI API for word: ${trimmedWord}`);
    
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
      example: result.example,
      source: 'openai'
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
