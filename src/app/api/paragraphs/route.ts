import { NextRequest, NextResponse } from 'next/server';
import { generateParagraph } from '@/lib/openai';

export async function GET() {
  try {
    const paragraph = await generateParagraph();
    return NextResponse.json({ paragraph });
  } catch (error) {
    console.error('문단 생성 중 오류 발생:', error);
    return NextResponse.json(
      { error: '문단 생성 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { genre } = await request.json();
    const paragraph = await generateParagraph(genre);
    return NextResponse.json({ paragraph });
  } catch (error) {
    console.error('문단 생성 중 오류 발생:', error);
    return NextResponse.json(
      { error: '문단 생성 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
