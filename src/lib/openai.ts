import OpenAI from 'openai';

if (!process.env.OPENAI_API_KEY) {
  throw new Error('Missing OPENAI_API_KEY environment variable');
}

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateTopic(genre?: string) {
  const systemPrompt = genre 
    ? `당신은 ${genre} 장르의 창의적인 글쓰기 주제를 생성하는 전문가입니다. ${genre} 장르의 특성을 살린 흥미롭고 깊이 있는 사고를 유도하는 주제를 제시해주세요.`
    : "당신은 창의적인 글쓰기 주제를 생성하는 전문가입니다. 흥미롭고 깊이 있는 사고를 유도하는 주제를 제시해주세요.";

  const userPrompt = genre
    ? `${genre} 장르의 글쓰기 대회를 위한 흥미로운 주제와 그에 대한 간단한 설명을 제시해주세요. ${genre} 장르의 특성을 잘 반영한 주제여야 합니다.`
    : "글쓰기 대회를 위한 흥미로운 주제와 그에 대한 간단한 설명을 제시해주세요.";

  const completion = await openai.chat.completions.create({
    model: process.env.USE_GPT4 === 'true' ? "gpt-4" : "gpt-3.5-turbo",
    messages: [
      {
        role: "system",
        content: systemPrompt
      },
      {
        role: "user",
        content: userPrompt
      }
    ],
  });

  return {
    title: completion.choices[0].message.content?.split('\n')[0] || '제목 생성 실패',
    content: completion.choices[0].message.content || '내용 생성 실패'
  };
}

export async function generateParagraph(genre?: string) {
  const systemPrompt = genre 
    ? `당신은 ${genre} 장르의 협업 소설 프롤로그 작성자입니다. 4~5줄의 첫 문단을 작성하되, ${genre} 장르의 특성을 살린 다음 규칙을 엄격히 준수해주세요:\n\n1. 장르 특성: ${genre} 장르의 분위기와 요소를 자연스럽게 반영\n2. 단서 제시: 인물·상황·공간 중 2~3개의 단서를 제시하되, ${genre} 장르에 맞는 흥미로운 설정\n3. 제한 사항: 해결책 암시, 정체 공개는 금지하되 ${genre} 장르의 매력은 살림\n4. 시공간: ${genre} 장르에 어울리는 배경을 암시하되 구체적 특정은 금지\n5. 문체: 담백한 한국어 문학 문체 사용. 과도한 수식 지양. 모든 문장은 '~다'로만 끝낼 것\n6. 분량: 4~5줄의 완성된 문단\n7. 품질: 오타 없이 매끄럽게, 기계 번역투 지양`
    : "당신은 협업 소설의 프롤로그 작성자입니다. 4~5줄의 첫 문단을 작성하되, 다음 규칙을 엄격히 준수해주세요:\n\n1. 장르 중립성: 어떤 장르(판타지/스릴러/로맨스/역사 등)로도 발전할 수 있는 열린 구조로 작성\n2. 단서 제시: 인물·상황·공간 중 2~3개의 단서를 제시하되, 다양한 해석이 가능하도록 함\n3. 제한 사항: 해결책 암시, 정체 공개, 특정 세계관(마법/경찰/우주 등) 확정 금지\n4. 시공간: 시대·지명·기술 수준은 모호하게 암시하되 구체적 특정 금지\n5. 문체: 담백한 한국어 문학 문체 사용. 과도한 수식 지양. 모든 문장은 '~다'로만 끝낼 것 (의문형 '~까', '~가' 등 사용 금지)\n6. 분량: 4~5줄의 완성된 문단\n7. 품질: 오타 없이 매끄럽게, 기계 번역투 지양";

  const userPrompt = genre
    ? `${genre} 장르의 첫 문단(4~5줄)을 작성해주세요. ${genre} 장르의 특성을 잘 반영한 매력적인 시작 부분을 만들어주세요. 독자들이 이어서 글을 쓰고 싶어할 만한 흥미로운 프롤로그여야 합니다. 모든 문장은 '~다'로만 끝내주세요.`
    : "다음 작품의 첫 문단(4~5줄)을 작성해주세요. 독자들이 다양한 장르와 방향으로 이어갈 수 있도록 열린 구조로 작성하되, 인물·상황·공간 중 2~3개의 흥미로운 단서를 자연스럽게 녹여주세요. 모든 문장은 '~다'로만 끝내주세요. 의문형('~까', '~가' 등)은 사용하지 마세요.";

  const completion = await openai.chat.completions.create({
    model: process.env.USE_GPT4 === 'true' ? "gpt-4" : "gpt-3.5-turbo",
    messages: [
      {
        role: "system",
        content: systemPrompt
      },
      {
        role: "user",
        content: userPrompt
      }
    ],
  });

  return completion.choices[0].message.content || '문단 생성 실패';
}

export async function analyzeWritings(writings: string[], criteria: string) {
  const completion = await openai.chat.completions.create({
    model: process.env.USE_GPT4 === 'true' ? "gpt-4" : "gpt-3.5-turbo",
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
