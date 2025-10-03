import { NextRequest, NextResponse } from 'next/server';
import { analyzeWritings } from '@/lib/openai';
import prisma from '@/lib/prisma';

export async function POST(
  request: NextRequest,
  { params }: { params: { roundId: string } }
) {
  try {
    const { roundId } = params;

    // 현재 라운드의 모든 글 가져오기
    const writings = await prisma.writing.findMany({
      where: {
        roundId
      }
    });

    if (writings.length < 10) {
      return NextResponse.json(
        { error: '최소 10개의 글이 필요합니다.' },
        { status: 400 }
      );
    }

    // GPT를 통한 글 분석
    const criteria = "1. 주제와의 연관성\n2. 논리적 전개\n3. 창의성\n4. 표현력\n5. 완성도";
    const writingContents = writings.map(w => w.content);
    const analysis = await analyzeWritings(writingContents, criteria);

    // 분석 결과를 파싱하여 상위 2개 글 선정
    // 실제 구현시에는 GPT 응답을 파싱하여 구조화된 데이터로 변환하는 로직 필요
    const topWritings = writings.slice(0, 2); // 임시로 처음 2개 선택

    // 현재 라운드 완료 처리
    await prisma.round.update({
      where: { id: roundId },
      data: {
        status: 'COMPLETED',
        winners: {
          connect: topWritings.map(w => ({ id: w.id }))
        }
      }
    });

    // 다음 라운드 생성
    const currentRound = await prisma.round.findUnique({
      where: { id: roundId },
      include: { topic: true }
    });

    if (!currentRound) {
      throw new Error('Round not found');
    }

    const nextRound = await prisma.round.create({
      data: {
        roundNum: currentRound.roundNum + 1,
        topicId: currentRound.topicId
      }
    });

    return NextResponse.json({
      analysis: analysis.analysis,
      winners: topWritings,
      nextRound
    });
  } catch (error) {
    console.error('Error analyzing writings:', error);
    return NextResponse.json(
      { error: 'Failed to analyze writings' },
      { status: 500 }
    );
  }
}
