import { NextRequest, NextResponse } from 'next/server';
import { analyzeWritings } from '@/lib/openai';
import prisma from '@/lib/prisma';

export async function POST(
  request: NextRequest,
  { params }: { params: { roundId: string } }
) {
  try {
    const { content, userId } = await request.json();
    const { roundId } = params;

    const writing = await prisma.writing.create({
      data: {
        content,
        userId,
        roundId,
      }
    });

    return NextResponse.json(writing);
  } catch (error) {
    console.error('Error submitting writing:', error);
    return NextResponse.json(
      { error: 'Failed to submit writing' },
      { status: 500 }
    );
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: { roundId: string } }
) {
  try {
    const { roundId } = params;

    const writings = await prisma.writing.findMany({
      where: {
        roundId
      }
    });

    return NextResponse.json(writings);
  } catch (error) {
    console.error('Error fetching writings:', error);
    return NextResponse.json(
      { error: 'Failed to fetch writings' },
      { status: 500 }
    );
  }
}
