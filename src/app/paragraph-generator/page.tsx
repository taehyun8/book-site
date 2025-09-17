'use client';

import { useState } from 'react';

export default function ParagraphGenerator() {
  const [paragraph, setParagraph] = useState('');
  const [isLoading, setIsLoading] = useState(false);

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
        <div className="bg-white shadow-lg rounded-lg p-6 max-w-3xl mx-auto">
          <p className="text-gray-800 text-lg leading-relaxed whitespace-pre-wrap">
            {paragraph}
          </p>
        </div>
      )}
    </div>
  );
}