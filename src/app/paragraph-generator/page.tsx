'use client';

import { useState } from 'react';

export default function ParagraphGenerator() {
  const [paragraph, setParagraph] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState('');
  const [content, setContent] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentStep, setCurrentStep] = useState<'genre' | 'topic' | 'writing'>('genre');
  
  const genres = {
    판타지: {
      emoji: '✨',
      description: '마법과 모험의\n세계'
    },
    SF: {
      emoji: '🚀',
      description: '과학과 미래의\n가능성'
    },
    로맨스: {
      emoji: '❤️',
      description: '사랑과 설렘의\n이야기'
    },
    스릴러: {
      emoji: '🔎',
      description: '범죄와 반전의\n이야기'
    },
    일상: {
      emoji: '☕',
      description: '평범한 삶과\n성장의 기록'
    },
    역사: {
      emoji: '🏯',
      description: '시대극 이야기'
    }
  };

  const generateTopic = async (shouldSetStepToWriting = false) => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/paragraphs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ genre: selectedGenre })
      });
      
      if (!response.ok) {
        throw new Error('문단 생성에 실패했습니다.');
      }
      
      const data = await response.json();
      setParagraph(data.paragraph);
      if (shouldSetStepToWriting) {
        setCurrentStep('writing');
      }
    } catch (error) {
      console.error('문단 생성 중 오류:', error);
      alert('문단 생성 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const generateParagraph = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/paragraphs');
      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error);
      }
      setParagraph(data.paragraph);
    } catch (error) {
      console.error('문단 생성 중 오류:', error);
      alert('문단 생성 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A192F]">
      <div className="max-w-6xl mx-auto p-6">
        {/* 1단계: 장르 선택 */}
        {currentStep === 'genre' && (
          <div className="text-center">
            <h2 className="text-4xl font-bold text-white mb-8">어떤 장르의 이야기를 만들고 싶으신가요?</h2>
            <p className="text-xl text-white mb-12">장르를 선택하면 AI가 해당 장르에 맞는 주제를 생성해드립니다</p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {Object.entries(genres).map(([genre, { emoji, description }]) => (
                <div
                  key={genre}
                  onClick={() => {
                    setSelectedGenre(genre);
                    setCurrentStep('topic');
                  }}
                  className="bg-[#2A4A7F] p-8 rounded-xl shadow-lg border border-[#3B5998] cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className="text-5xl mb-4 transform transition-transform group-hover:scale-110">{emoji}</div>
                  <h3 className="text-2xl font-bold mb-3 text-white">{genre}</h3>
                  <p className="text-white text-sm whitespace-pre-wrap">{description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2단계: 주제 생성 */}
        {currentStep === 'topic' && (
          <div className="text-center">
            <div className="flex items-center justify-center gap-4 mb-8">
              <span className="text-4xl">{genres[selectedGenre].emoji}</span>
              <h2 className="text-4xl font-bold text-white">{selectedGenre} 문단 생성</h2>
            </div>
            <p className="text-xl text-white mb-8">AI가 {selectedGenre} 장르에 맞는 흥미로운 문단을 생성해드립니다</p>
            
            <button
              onClick={() => generateTopic(true)}
              disabled={isLoading}
              className={`px-8 py-4 rounded-lg font-medium text-xl transition-all duration-300 ${
                isLoading
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white hover:scale-105'
              }`}
            >
              {isLoading ? '문단 생성 중...' : '문단 생성하기'}
            </button>
          </div>
        )}

        {/* 3단계: 글쓰기 */}
        {currentStep === 'writing' && paragraph && (
          <div>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <span className="text-3xl">{genres[selectedGenre].emoji}</span>
                <div>
                  <h2 className="text-3xl font-bold text-white">{selectedGenre} 이야기</h2>
                  <p className="text-white">생성된 문단으로 이야기를 이어가보세요</p>
                </div>
              </div>
              <button
                onClick={() => generateTopic(false)}
                disabled={isLoading}
                className={`px-4 py-2 rounded-lg ${
                  isLoading
                    ? 'bg-gray-500 text-gray-300 cursor-not-allowed'
                    : 'bg-gray-600 hover:bg-gray-700 text-white'
                }`}
              >
                {isLoading ? '생성 중...' : '문단 다시 생성'}
              </button>
            </div>

            <div className="bg-[#2A4A7F] rounded-xl p-8 mb-8 border border-[#3B5998]">
              <h3 className="text-xl font-bold text-white mb-4">생성된 문단</h3>
              <p className="text-white text-lg leading-relaxed whitespace-pre-wrap">
                {paragraph}
              </p>
            </div>

            <div className="flex justify-end mb-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-[#1E3A5F] rounded-lg">
                <span className="text-sm text-white">
                  {isDarkMode ? '다크모드' : '라이트모드'}
                </span>
                <button
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className={`w-12 h-6 rounded-full relative ${isDarkMode ? 'bg-blue-600' : 'bg-gray-300'} transition-colors duration-200`}
                >
                  <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform duration-200 ${isDarkMode ? 'translate-x-7' : 'translate-x-1'}`} />
                </button>
              </div>
            </div>

            <div className="mb-8">
              <div className={`${isDarkMode ? 'bg-[#1a1f2e]' : 'bg-white'} rounded-lg`}>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="여기에 이어질 내용을 작성해주세요..."
                  className={`w-full h-96 p-4 rounded-lg focus:outline-none transition-colors duration-200
                    ${isDarkMode ? 'bg-[#1a1f2e] text-white placeholder-white placeholder-opacity-50' : 'bg-white text-black placeholder-black placeholder-opacity-50'}`}
                />
                <div className={`mt-4 flex justify-between items-center text-sm px-4 pb-4 ${isDarkMode ? 'text-[#FFD700]' : 'text-[#B8860B]'}`}>
                  <div>
                    글자 수: {content.length} / 4,500
                  </div>
                  <div>
                    안내: 챕터 1개 = 3,500~4,500자, 기간 = 1주일
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <button
                onClick={() => {
                  if (content.length < 3500) {
                    alert('최소 3,500자 이상 작성해주세요.');
                    return;
                  }
                  if (content.length > 4500) {
                    alert('최대 4,500자까지 작성 가능합니다.');
                    return;
                  }
                  alert('제출되었습니다!');
                }}
                disabled={content.length < 3500 || content.length > 4500}
                className={`py-4 px-8 rounded-lg font-medium text-lg ${
                  content.length < 3500 || content.length > 4500
                    ? 'bg-gray-400 cursor-not-allowed text-gray-200'
                    : 'bg-green-600 hover:bg-green-700 text-white hover:scale-105'
                }`}
              >
                제출하기
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}