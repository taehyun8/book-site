'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Topic {
  id: string;
  title: string;
  content: string;
  genre: string;
  createdAt: string;
  participants: number;
  rounds: number;
  views: number;
}

const genreInfo = {
  '판타지': { emoji: '✨', description: '마법과 모험의 세계' },
  'SF': { emoji: '🚀', description: '과학과 미래의 가능성' },
  '로맨스': { emoji: '❤️', description: '사랑과 설렘의 이야기' },
  '스릴러': { emoji: '🔎', description: '범죄와 반전의 이야기' },
  '일상': { emoji: '☕', description: '평범한 삶과 성장의 기록' },
  '역사': { emoji: '🏯', description: '시대극 이야기' }
};

export default function GenreTopics({ params }: { params: { genre: string } }) {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [sortBy, setSortBy] = useState<'latest' | 'popular'>('latest');

  const genre = decodeURIComponent(params.genre);
  const genreData = genreInfo[genre as keyof typeof genreInfo];

  // 주제 생성 함수
  const generateTopic = async () => {
    try {
      setIsGenerating(true);
      const response = await fetch('/api/topics', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ genre })
      });
      
      if (!response.ok) {
        throw new Error('주제 생성에 실패했습니다.');
      }
      
      const newTopic = await response.json();
      setTopics(prev => [newTopic, ...prev]);
    } catch (error) {
      console.error('주제 생성 중 오류:', error);
      alert('주제 생성 중 오류가 발생했습니다.');
    } finally {
      setIsGenerating(false);
    }
  };

  // 임시 데이터 (실제로는 API에서 가져올 데이터)
  const mockTopics: Topic[] = [
    {
      id: '1',
      title: '마법사의 여행',
      content: '어느 날 마법사가 나타났다. 그는 마을 사람들에게 말했다. "위험이 다가오고 있다..."',
      genre: '판타지',
      createdAt: '2024-10-01',
      participants: 5,
      rounds: 3,
      views: 1247
    },
    {
      id: '2',
      title: '우주의 신비',
      content: '먼 우주에서 온 신호가 지구에 도달했다. 과학자들은 그 의미를 해독하려고 노력했다...',
      genre: 'SF',
      createdAt: '2024-09-28',
      participants: 8,
      rounds: 5,
      views: 2156
    },
    {
      id: '3',
      title: '사랑의 편지',
      content: '그녀는 매일 같은 시간에 우체통을 확인했다. 오늘도 편지가 있을까...',
      genre: '로맨스',
      createdAt: '2024-09-25',
      participants: 4,
      rounds: 2,
      views: 892
    }
  ];

  useEffect(() => {
    // 장르에 맞는 주제 필터링
    const filteredTopics = mockTopics.filter(topic => topic.genre === genre);
    
    // 정렬
    const sortedTopics = [...filteredTopics].sort((a, b) => {
      if (sortBy === 'latest') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      } else {
        return b.views - a.views;
      }
    });
    
    setTopics(sortedTopics);
    setLoading(false);
  }, [genre, sortBy]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A192F] flex items-center justify-center">
        <div className="text-white text-xl">로딩 중...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A192F]">
      {/* 헤더 */}
      <div className="bg-[#1E3A5F] px-4 py-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-white">
            ← 이어도사
          </Link>
          <div className="flex gap-4">
            <button className="text-white px-4 py-2 rounded-lg bg-[#2A4A7F] hover:bg-[#3B5998]">
              로그인
            </button>
            <button className="text-white px-4 py-2 rounded-lg bg-yellow-500 hover:bg-yellow-600">
              회원가입
            </button>
          </div>
        </div>
      </div>

      {/* 장르 정보 */}
      <div className="px-4 py-8">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-6xl mb-4">{genreData?.emoji}</div>
          <h1 className="text-4xl font-bold text-white mb-4">{genre} 주제</h1>
          <p className="text-xl text-white mb-8">{genreData?.description}</p>
          
          {/* 주제 생성 버튼 */}
          <div className="mb-8">
            <button
              onClick={generateTopic}
              disabled={isGenerating}
              className={`px-8 py-4 rounded-lg font-medium text-lg transition-all duration-300 ${
                isGenerating
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white hover:scale-105'
              }`}
            >
              {isGenerating ? '주제 생성 중...' : '새 주제 생성하기'}
            </button>
          </div>
          
          {/* 정렬 옵션 */}
          <div className="flex justify-center gap-4 mb-8">
            <button
              onClick={() => setSortBy('latest')}
              className={`px-6 py-3 rounded-lg font-medium ${
                sortBy === 'latest'
                  ? 'bg-blue-600 text-white'
                  : 'bg-[#2A4A7F] text-white hover:bg-[#3B5998]'
              }`}
            >
              최신순
            </button>
            <button
              onClick={() => setSortBy('popular')}
              className={`px-6 py-3 rounded-lg font-medium ${
                sortBy === 'popular'
                  ? 'bg-blue-600 text-white'
                  : 'bg-[#2A4A7F] text-white hover:bg-[#3B5998]'
              }`}
            >
              인기순
            </button>
          </div>
        </div>
      </div>

      {/* 주제 목록 */}
      <div className="px-4 pb-8">
        <div className="max-w-6xl mx-auto">
          {topics.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">📝</div>
              <h2 className="text-2xl font-bold text-white mb-4">아직 주제가 없어요</h2>
              <p className="text-white mb-8">첫 번째 주제를 생성해보세요!</p>
              <button
                onClick={generateTopic}
                disabled={isGenerating}
                className={`px-8 py-4 rounded-lg font-medium text-lg transition-all duration-300 ${
                  isGenerating
                    ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 text-white hover:scale-105'
                }`}
              >
                {isGenerating ? '주제 생성 중...' : '주제 생성하기'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topics.map((topic) => (
                <div
                  key={topic.id}
                  className="bg-[#2A4A7F] rounded-xl p-6 hover:shadow-xl border border-[#3B5998] transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
                >
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300">
                    {topic.title}
                  </h3>
                  <p className="text-white text-sm mb-4 overflow-hidden" style={{
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    whiteSpace: 'normal',
                    wordBreak: 'break-word'
                  }}>
                    {topic.content}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-300">
                    <span>장르: {topic.genre}</span>
                    <span>{topic.createdAt}</span>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#3B5998]">
                    <div className="flex items-center gap-3 text-xs text-gray-300">
                      <span>👥 {topic.participants}명 참여</span>
                      <span>👁️ {topic.views.toLocaleString()}회 조회</span>
                    </div>
                    <Link
                      href={`/stories/${topic.id}/read`}
                      className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs"
                    >
                      시작하기
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
