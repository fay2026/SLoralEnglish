import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

/**
 * API route to serve local audio files from Archive/audio/
 * Copies files to public/audio/ on-demand for Next.js to serve
 * 
 * Accent priority (for American preference):
 * 1. word_2.mp3 (American)
 * 2. word.mp3 (fallback)
 * 3. word_1.mp3 (British, if American not available)
 */
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const word = searchParams.get('word');
    const accent = searchParams.get('accent') || 'american'; // 'american' or 'british'

    if (!word) {
      return NextResponse.json(
        { success: false, error: 'Please provide a word parameter' },
        { status: 400 }
      );
    }

    // Sanitize word to match filename format (lowercase, replace spaces with underscores, remove special chars)
    const sanitizedWord = word.toLowerCase().trim().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '');
    
    // Determine file priority based on accent preference
    let filePriority: string[];
    if (accent === 'american') {
      // American preference: try _2, then base, then _1
      filePriority = [
        `${sanitizedWord}_2.mp3`,
        `${sanitizedWord}.mp3`,
        `${sanitizedWord}_1.mp3`
      ];
    } else {
      // British preference: try _1, then base, then _2
      filePriority = [
        `${sanitizedWord}_1.mp3`,
        `${sanitizedWord}.mp3`,
        `${sanitizedWord}_2.mp3`
      ];
    }

    const archiveDir = path.join(process.cwd(), 'Archive', 'audio');
    const publicDir = path.join(process.cwd(), 'public', 'audio');

    // Ensure public/audio directory exists
    try {
      await fs.mkdir(publicDir, { recursive: true });
    } catch (error) {
      // Directory might already exist, ignore
    }

    // Try to find and copy the file
    let foundFile: string | null = null;
    let copiedFile: string | null = null;

    for (const filename of filePriority) {
      const archivePath = path.join(archiveDir, filename);
      const publicPath = path.join(publicDir, filename);

      try {
        // Check if file exists in Archive
        await fs.access(archivePath);
        foundFile = filename;

        // Check if already copied to public
        try {
          await fs.access(publicPath);
          // File already exists in public, use it
          copiedFile = filename;
        } catch {
          // File doesn't exist in public, copy it
          const fileContent = await fs.readFile(archivePath);
          await fs.writeFile(publicPath, fileContent);
          copiedFile = filename;
        }

        // Found and copied, break
        break;
      } catch {
        // File doesn't exist, try next priority
        continue;
      }
    }

    if (!foundFile || !copiedFile) {
      return NextResponse.json(
        { 
          success: false, 
          error: `Audio file not found for word: ${word}`,
          availableFiles: filePriority
        },
        { status: 404 }
      );
    }

    // Return the URL path (Next.js will serve from public/audio/)
    const audioUrl = `/audio/${copiedFile}`;

    return NextResponse.json({
      success: true,
      audioUrl: audioUrl,
      filename: copiedFile,
      accent: accent
    });

  } catch (error) {
    console.error('Local audio API error:', error);
    
    if (error instanceof Error) {
      return NextResponse.json(
        { 
          success: false, 
          error: error.message || 'Failed to get audio file' 
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: false, error: 'Failed to get audio file' },
      { status: 500 }
    );
  }
}
