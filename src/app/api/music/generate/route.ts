import { NextRequest, NextResponse } from 'next/server';
import { generateMockTrack } from '@/lib/mockData';

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();
    
    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    // Simulate API processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Generate mock track
    const track = generateMockTrack(prompt);

    return NextResponse.json({
      success: true,
      track,
      message: 'Music generated successfully'
    });
  } catch (error) {
    console.error('Error generating music:', error);
    return NextResponse.json(
      { error: 'Failed to generate music' },
      { status: 500 }
    );
  }
}
