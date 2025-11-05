import { NextRequest, NextResponse } from 'next/server';
import { generateImage, ImageGenerationParams } from '@/lib/kie-ai';

export async function POST(request: NextRequest) {
  try {
    const params: ImageGenerationParams = await request.json();

    const imageData = await generateImage(params);

    return NextResponse.json({
      success: true,
      image: imageData,
    });
  } catch (error) {
    console.error('Image generation error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
