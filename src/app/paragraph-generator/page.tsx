'use client';

import { useState } from 'react';

export default function ParagraphGenerator() {
  const [paragraph, setParagraph] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showGenres, setShowGenres] = useState(false);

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
        <button
          onClick={generateParagraph}
          disabled={isLoading}
          className={`py-3 px-6 rounded-lg text-white font-medium text-lg
            ${isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
        >
          {isLoading ? '생성 중...' : '랜덤 문단 생성하기'}
        </button>
        
        {paragraph && (
          <button
            onClick={generateParagraph}
            disabled={isLoading}
            className="py-3 px-6 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium text-lg"
          >
            ↻ 새로 생성
          </button>
        )}
      </div>

      {paragraph && (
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
                {/* 판타지 */}
                <div className="bg-[#2A4A7F] p-6 rounded-xl shadow-lg border border-[#3B5998] cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="text-3xl mb-3">✨</div>
                  <h3 className="text-xl font-bold mb-2 text-white">판타지</h3>
                  <p className="text-white text-sm">마법과 모험의<br/>세계</p>
                </div>

                {/* SF */}
                <div className="bg-[#2A4A7F] p-6 rounded-xl shadow-lg border border-[#3B5998] cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="text-3xl mb-3">🚀</div>
                  <h3 className="text-xl font-bold mb-2 text-white">SF</h3>
                  <p className="text-white text-sm">과학과 미래의<br/>가능성</p>
                </div>

                {/* 로맨스 */}
                <div className="bg-[#2A4A7F] p-6 rounded-xl shadow-lg border border-[#3B5998] cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="text-3xl mb-3">❤️</div>
                  <h3 className="text-xl font-bold mb-2 text-white">로맨스</h3>
                  <p className="text-white text-sm">사랑과 설렘의<br/>이야기</p>
                </div>

                {/* 스릴러 */}
                <div className="bg-[#2A4A7F] p-6 rounded-xl shadow-lg border border-[#3B5998] cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="text-3xl mb-3">🔎</div>
                  <h3 className="text-xl font-bold mb-2 text-white">스릴러</h3>
                  <p className="text-white text-sm">범죄와 반전의<br/>이야기</p>
                </div>

                {/* 일상 */}
                <div className="bg-[#2A4A7F] p-6 rounded-xl shadow-lg border border-[#3B5998] cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="text-3xl mb-3">☕</div>
                  <h3 className="text-xl font-bold mb-2 text-white">일상</h3>
                  <p className="text-white text-sm">평범한 삶과<br/>성장의 기록</p>
                </div>

                {/* 역사 */}
                <div className="bg-[#2A4A7F] p-6 rounded-xl shadow-lg border border-[#3B5998] cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="text-3xl mb-3">🏯</div>
                  <h3 className="text-xl font-bold mb-2 text-white">역사</h3>
                  <p className="text-white text-sm">시대극 이야기</p>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}