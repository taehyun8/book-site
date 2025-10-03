'use client';

import { useState } from 'react';

export default function ParagraphGenerator() {
  const [paragraph, setParagraph] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showGenres, setShowGenres] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState('');
  const [content, setContent] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  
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
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-center gap-4 mb-8">
        {!paragraph ? (
          <button
            onClick={generateParagraph}
            disabled={isLoading}
            className={`py-3 px-6 rounded-lg text-white font-medium text-lg
              ${isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
          >
            {isLoading ? '생성 중...' : '문단 생성하기'}
          </button>
        ) : (
          <button
            onClick={generateParagraph}
            disabled={isLoading}
            className="py-3 px-6 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium text-lg"
          >
            ↻ 다시 생성
          </button>
        )}
      </div>

      {paragraph && !selectedGenre && (
        <>
          <div className="bg-white shadow-lg rounded-lg p-6 max-w-3xl mx-auto mb-8">
            <p className="text-gray-800 text-lg leading-relaxed whitespace-pre-wrap">
              {paragraph}
            </p>
          </div>
          
          <div className="flex justify-center">
            <button
              onClick={() => setShowGenres(true)}
              className="py-4 px-8 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium text-xl transition-all duration-300 transform hover:scale-105"
            >
              장르 선택하기
            </button>
          </div>

          {showGenres && (
            <div className="mt-8">
              <div className="grid grid-cols-2 gap-6 max-w-4xl mx-auto">
                {Object.entries(genres).map(([genre, { emoji }]) => (
                  <div
                    key={genre}
                    onClick={() => {
                      setSelectedGenre(genre);
                      setShowGenres(false);
                    }}
                    className="bg-[#2A4A7F] p-6 rounded-xl shadow-lg border border-[#3B5998] cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="text-3xl mb-3">{emoji}</div>
                    <h3 className="text-xl font-bold mb-2 text-white">{genre}</h3>
                    <p className="text-white text-sm whitespace-pre-wrap">{genres[genre].description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {selectedGenre && paragraph && (
        <div className="mt-8">
          <div className="bg-white shadow-lg rounded-lg p-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">{genres[selectedGenre].emoji}</span>
              <h2 className="text-xl font-bold text-black">{selectedGenre}</h2>
            </div>
            <p className="text-gray-800 text-lg leading-relaxed whitespace-pre-wrap">
              {paragraph}
            </p>
          </div>

          <div className="flex justify-end mb-2">
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow">
              <span className="text-sm text-gray-600">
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
          <div className="p-8 mb-8">
            <div className={`${isDarkMode ? 'bg-[#1a1f2e]' : 'bg-white'} rounded-lg`}>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="여기에 이어질 내용을 작성해주세요..."
                style={{
                  '::placeholder': {
                    color: isDarkMode ? '#ffffff80' : '#00000080'
                  }
                }}
                className={`w-full h-96 p-4 rounded-lg focus:outline-none transition-colors duration-200 placeholder-${isDarkMode ? 'white' : 'black'} placeholder-opacity-50
                  ${isDarkMode ? 'bg-[#1a1f2e] text-white' : 'bg-white text-black'}`}
              />
              <div className={`mt-4 flex justify-between items-center text-sm ${isDarkMode ? 'text-[#FFD700]' : 'text-[#B8860B]'}`}>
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
              className={`py-3 px-6 rounded-lg font-medium text-lg ${
                content.length < 3500 || content.length > 4500
                  ? 'bg-gray-400 cursor-not-allowed text-gray-200'
                  : 'bg-green-600 hover:bg-green-700 text-white'
              }`}
            >
              제출하기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}