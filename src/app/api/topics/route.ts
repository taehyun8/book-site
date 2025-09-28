import { NextResponse } from 'next/server';
import { generateTopic } from '@/lib/openai';
import prisma from '@/lib/prisma';

export async function POST() {
  try {
    const topic = await generateTopic();
    
    const savedTopic = await prisma.topic.create({
      data: {
        title: topic.title,
        content: topic.content,
        rounds: {
          create: {
            roundNum: 1,
          }
        }
      },
      include: {
        rounds: true
      }
    });

    return NextResponse.json(savedTopic);
  } catch (error) {
    console.error('Error generating topic:', error);
    return NextResponse.json(
      { error: 'Failed to generate topic' },
      { status: 500 }
    );
  }
}
