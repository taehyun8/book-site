import { NextRequest, NextResponse } from 'next/server';
import { generateTopic } from '@/lib/openai';

export async function POST(request: NextRequest) {
  try {
    const { genre } = await request.json();
    const topic = await generateTopic(genre);
    
    // 임시로 데이터베이스 저장 없이 주제만 반환 (API 키만으로 테스트)
    return NextResponse.json({
      id: Date.now().toString(),
      title: topic.title,
      content: topic.content,
      genre: genre || '일반',
      createdAt: new Date().toISOString(),
      participants: 0,
      rounds: 1,
      views: 0
    });
  } catch (error) {
    console.error('Error generating topic:', error);
    return NextResponse.json(
      { error: 'Failed to generate topic' },
      { status: 500 }
    );
  }
}
