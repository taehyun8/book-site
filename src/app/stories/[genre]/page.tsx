'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Story {
  id: string;
  title: string;
  content: string;
  genre: string;
  author: string;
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

export default function GenreStories({ params }: { params: { genre: string } }) {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<'latest' | 'popular'>('latest');

  const genre = decodeURIComponent(params.genre);
  const genreData = genreInfo[genre as keyof typeof genreInfo];

  // 임시 데이터 (실제로는 API에서 가져올 데이터)
  const mockStories: Story[] = [
    {
      id: '1',
      title: '마법사의 여행',
      content: '어느 날 마법사가 나타났다. 그는 마을 사람들에게 말했다. "위험이 다가오고 있다..."',
      genre: '판타지',
      author: '김작가',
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
      author: '이작가',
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
      author: '박작가',
      createdAt: '2024-09-25',
      participants: 4,
      rounds: 2,
      views: 892
    },
    {
      id: '4',
      title: '마법학교의 비밀',
      content: '어둠의 마법사가 학교에 침입했다. 학생들은 위험에 처했고, 누군가가 구해야 한다...',
      genre: '판타지',
      author: '최작가',
      createdAt: '2024-09-20',
      participants: 12,
      rounds: 7,
      views: 3421
    },
    {
      id: '5',
      title: '시간 여행자의 일기',
      content: '미래에서 온 여행자가 과거를 바꾸려 한다. 하지만 시간의 흐름을 바꾸는 것은 위험하다...',
      genre: 'SF',
      author: '정작가',
      createdAt: '2024-09-15',
      participants: 6,
      rounds: 4,
      views: 1876
    },
    {
      id: '6',
      title: '카페에서 만난 사랑',
      content: '비 오는 날, 우연히 같은 카페에서 만난 두 사람. 운명적인 만남이 시작된다...',
      genre: '로맨스',
      author: '한작가',
      createdAt: '2024-09-10',
      participants: 3,
      rounds: 2,
      views: 1563
    }
  ];

  useEffect(() => {
    // 장르에 맞는 이야기 필터링
    const filteredStories = mockStories.filter(story => story.genre === genre);
    
    // 정렬
    const sortedStories = [...filteredStories].sort((a, b) => {
      if (sortBy === 'latest') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      } else {
        return b.views - a.views;
      }
    });
    
    setStories(sortedStories);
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
          <h1 className="text-4xl font-bold text-white mb-4">{genre} 이야기</h1>
          <p className="text-xl text-white mb-8">{genreData?.description}</p>
          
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

      {/* 이야기 목록 */}
      <div className="px-4 pb-8">
        <div className="max-w-6xl mx-auto">
          {stories.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">📝</div>
              <h2 className="text-2xl font-bold text-white mb-4">아직 이야기가 없어요</h2>
              <p className="text-white mb-8">첫 번째 이야기를 시작해보세요!</p>
              <Link
                href="/paragraph-generator"
                className="inline-block px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium text-lg"
              >
                이야기 시작하기
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {stories.map((story) => (
                <div
                  key={story.id}
                  className="bg-[#2A4A7F] rounded-xl p-6 hover:shadow-xl border border-[#3B5998] transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
                >
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300">
                    {story.title}
                  </h3>
                  <p className="text-white text-sm mb-4 overflow-hidden" style={{
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    whiteSpace: 'normal',
                    wordBreak: 'break-word'
                  }}>
                    {story.content}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-300">
                    <span>작성자: {story.author}</span>
                    <span>{story.createdAt}</span>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#3B5998]">
                    <div className="flex items-center gap-4 text-xs text-gray-300">
                      <span>👥 {story.participants}명 참여</span>
                      <span>📖 {story.rounds}라운드</span>
                      <span>👁️ {story.views.toLocaleString()}회 조회</span>
                    </div>
                    <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm">
                      읽기
                    </button>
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
