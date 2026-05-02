import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { promptMap, negativePrompt } from '@/data/imagePrompts';
import { imageModel } from '@/lib/image-generation/config';
import { ExpressionKey } from '@/lib/game/types';

export async function POST(req: NextRequest) {
  try {
    if (!process.env.OPENAI_API_KEY) return NextResponse.json({ error: 'OPENAI_API_KEY missing' }, { status: 400 });
    const { expression } = await req.json() as { expression: ExpressionKey };
    if (!promptMap[expression]) return NextResponse.json({ error: 'Invalid expression' }, { status: 400 });

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const result = await client.images.generate({
      model: imageModel,
      prompt: `${promptMap[expression]}\nnegative prompt: ${negativePrompt}`,
      size: '1024x1024'
    });

    const b64 = result.data?.[0]?.b64_json;
    if (!b64) throw new Error('No image data');
    const dir = join(process.cwd(), 'public', 'generated');
    await mkdir(dir, { recursive: true });
    const fileName = `${expression}-${Date.now()}.png`;
    await writeFile(join(dir, fileName), Buffer.from(b64, 'base64'));
    return NextResponse.json({ path: `/generated/${fileName}` });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'unknown' }, { status: 500 });
  }
}
