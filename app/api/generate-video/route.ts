import { NextRequest, NextResponse } from 'next/server';
import { generateVideo, VideoGenerationParams } from '@/lib/kie-ai';

export async function POST(request: NextRequest) {
  try {
    const params: VideoGenerationParams = await request.json();

    const videoData = await generateVideo(params);

    return NextResponse.json({
      success: true,
      video: videoData,
    });
  } catch (error) {
    console.error('Video generation error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
