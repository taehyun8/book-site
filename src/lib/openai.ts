import OpenAI from 'openai';

if (!process.env.OPENAI_API_KEY) {
  throw new Error('Missing OPENAI_API_KEY environment variable');
}

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateTopic() {
  const completion = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      {
        role: "system",
        content: "당신은 창의적인 글쓰기 주제를 생성하는 전문가입니다. 흥미롭고 깊이 있는 사고를 유도하는 주제를 제시해주세요."
      },
      {
        role: "user",
        content: "글쓰기 대회를 위한 흥미로운 주제와 그에 대한 간단한 설명을 제시해주세요."
      }
    ],
  });

  return {
    title: completion.choices[0].message.content?.split('\n')[0] || '제목 생성 실패',
    content: completion.choices[0].message.content || '내용 생성 실패'
  };
}

export async function generateParagraph() {
  const topics = [
    "인생의 의미",
    "행복이란 무엇인가",
    "기술의 발전과 인간성",
    "자연과 인간의 공존",
    "예술의 가치",
    "시간의 소중함",
    "꿈과 현실",
    "우정의 의미",
    "변화와 적응",
    "창의성과 혁신"
  ];

  const randomTopic = topics[Math.floor(Math.random() * topics.length)];

  const completion = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      {
        role: "system",
        content: "당신은 흥미롭고 통찰력 있는 문단을 작성하는 전문가입니다. 300자 내외의 깊이 있는 문단을 작성해주세요."
      },
      {
        role: "user",
        content: `다음 주제에 대한 흥미로운 문단을 작성해주세요: ${randomTopic}`
      }
    ],
  });

  return completion.choices[0].message.content || '문단 생성 실패';
}

export async function analyzeWritings(writings: string[], criteria: string) {
  const completion = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      {
        role: "system",
        content: `당신은 글쓰기 평가 전문가입니다. 다음 기준에 따라 제출된 글들을 분석하고 평가해주세요: ${criteria}`
      },
      {
        role: "user",
        content: `다음 글들을 분석하고, 각각에 대한 점수(0-100)와 피드백을 제공해주세요. 가장 우수한 2편을 선정하고 그 이유도 설명해주세요:\n\n${writings.join('\n\n---\n\n')}`
      }
    ],
  });

  // GPT의 응답을 파싱하여 점수와 피드백을 추출하는 로직 구현 필요
  return {
    analysis: completion.choices[0].message.content || '분석 실패',
    // 실제 구현시 파싱 로직을 통해 구조화된 데이터로 변환
  };
}
