import { NextRequest, NextResponse } from 'next/server';
import { editImage, ImageEditParams } from '@/lib/kie-ai';

export async function POST(request: NextRequest) {
  try {
    const params: ImageEditParams = await request.json();

    const editedImageData = await editImage(params);

    return NextResponse.json({
      success: true,
      image: editedImageData,
    });
  } catch (error) {
    console.error('Image edit error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
