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
  isCompleted: boolean;
  progress?: number;
  isBookmarked?: boolean;
  rating?: number;
}

interface ReadingHistory {
  storyId: string;
  lastReadRound: number;
  lastReadAt: string;
  progress: number;
}

export default function ReaderDashboard() {
  const [recommendedStories, setRecommendedStories] = useState<Story[]>([]);
  const [readingHistory, setReadingHistory] = useState<ReadingHistory[]>([]);
  const [bookmarkedStories, setBookmarkedStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);

  // 임시 데이터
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
      views: 1247,
      isCompleted: false,
      progress: 67,
      isBookmarked: true,
      rating: 4.5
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
      views: 2156,
      isCompleted: true,
      progress: 100,
      isBookmarked: false,
      rating: 4.8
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
      views: 892,
      isCompleted: false,
      progress: 25,
      isBookmarked: true,
      rating: 4.2
    }
  ];

  useEffect(() => {
    // 추천 이야기 (인기순으로 정렬)
    const recommended = [...mockStories]
      .sort((a, b) => b.views - a.views)
      .slice(0, 3);
    
    // 읽던 이야기 (진행 중인 이야기)
    const reading = mockStories.filter(story => !story.isCompleted && story.progress && story.progress > 0);
    
    // 즐겨찾기
    const bookmarked = mockStories.filter(story => story.isBookmarked);

    setRecommendedStories(recommended);
    setReadingHistory(reading.map(story => ({
      storyId: story.id,
      lastReadRound: Math.floor((story.progress || 0) / 100 * story.rounds),
      lastReadAt: story.createdAt,
      progress: story.progress || 0
    })));
    setBookmarkedStories(bookmarked);
    setLoading(false);
  }, []);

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

      {/* 대시보드 메인 컨텐츠 */}
      <div className="px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* 환영 메시지 */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-white mb-4">독자 대시보드</h1>
            <p className="text-xl text-white">당신만의 이야기 여행을 시작하세요</p>
          </div>

          {/* 추천 이야기 섹션 */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">✨ 추천 이야기</h2>
              <Link href="/search" className="text-blue-400 hover:text-blue-300">
                더 보기 →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedStories.map((story) => (
                <div
                  key={story.id}
                  className="bg-[#2A4A7F] rounded-xl p-6 hover:shadow-xl border border-[#3B5998] transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded-full">
                      {story.genre}
                    </span>
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-400">⭐</span>
                      <span className="text-white text-sm">{story.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300">
                    {story.title}
                  </h3>
                  <p className="text-white text-sm mb-4 overflow-hidden" style={{
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    whiteSpace: 'normal',
                    wordBreak: 'break-word'
                  }}>
                    {story.content}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-300 mb-4">
                    <span>작성자: {story.author}</span>
                    <span>👁️ {story.views.toLocaleString()}</span>
                  </div>
                    <Link
                      href={`/stories/${story.id}/read`}
                      className="block w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm text-center"
                    >
                      읽기 시작하기
                    </Link>
                </div>
              ))}
            </div>
          </section>

          {/* 읽던 이야기 섹션 */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">📖 읽던 이야기</h2>
              <Link href="/reading-history" className="text-blue-400 hover:text-blue-300">
                전체 보기 →
              </Link>
            </div>
            {readingHistory.length === 0 ? (
              <div className="text-center py-12 bg-[#2A4A7F] rounded-xl border border-[#3B5998]">
                <div className="text-4xl mb-4">📚</div>
                <p className="text-white text-lg">아직 읽고 있는 이야기가 없어요</p>
                <p className="text-gray-300">새로운 이야기를 시작해보세요!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {readingHistory.map((history) => {
                  const story = mockStories.find(s => s.id === history.storyId);
                  if (!story) return null;
                  
                  return (
                    <div
                      key={history.storyId}
                      className="bg-[#2A4A7F] rounded-xl p-6 hover:shadow-xl border border-[#3B5998] transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs bg-green-600 text-white px-2 py-1 rounded-full">
                          {story.genre}
                        </span>
                        <span className="text-white text-sm">
                          {history.lastReadRound}/{story.rounds} 라운드
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300">
                        {story.title}
                      </h3>
                      <div className="mb-4">
                        <div className="flex justify-between text-sm text-gray-300 mb-1">
                          <span>진행률</span>
                          <span>{history.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${history.progress}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-300">
                          마지막 읽은 날: {history.lastReadAt}
                        </span>
                        <Link
                          href={`/stories/${story.id}/read`}
                          className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm"
                        >
                          계속 읽기
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* 즐겨찾기 섹션 */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">⭐ 즐겨찾기</h2>
              <Link href="/bookmarks" className="text-blue-400 hover:text-blue-300">
                전체 보기 →
              </Link>
            </div>
            {bookmarkedStories.length === 0 ? (
              <div className="text-center py-12 bg-[#2A4A7F] rounded-xl border border-[#3B5998]">
                <div className="text-4xl mb-4">⭐</div>
                <p className="text-white text-lg">즐겨찾기한 이야기가 없어요</p>
                <p className="text-gray-300">마음에 드는 이야기를 북마크해보세요!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {bookmarkedStories.map((story) => (
                  <div
                    key={story.id}
                    className="bg-[#2A4A7F] rounded-xl p-6 hover:shadow-xl border border-[#3B5998] transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs bg-purple-600 text-white px-2 py-1 rounded-full">
                        {story.genre}
                      </span>
                      <button className="text-yellow-400 hover:text-yellow-300">
                        ⭐
                      </button>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300">
                      {story.title}
                    </h3>
                    <p className="text-white text-sm mb-4 overflow-hidden" style={{
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      whiteSpace: 'normal',
                      wordBreak: 'break-word'
                    }}>
                      {story.content}
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-300 mb-4">
                      <span>작성자: {story.author}</span>
                      <span>👁️ {story.views.toLocaleString()}</span>
                    </div>
                    <Link
                      href={`/stories/${story.id}/read`}
                      className="block w-full px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm text-center"
                    >
                      다시 읽기
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* 빠른 액션 버튼들 */}
          <section className="text-center">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Link href="/stories" className="block">
                <div className="bg-[#2A4A7F] rounded-xl p-8 hover:shadow-xl border border-[#3B5998] transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                  <div className="text-4xl mb-4">🔍</div>
                  <h3 className="text-xl font-bold text-white mb-2">이야기 탐색</h3>
                  <p className="text-white text-sm">다양한 장르의 이야기를 찾아보세요</p>
                </div>
              </Link>
              
              <Link href="/search" className="block">
                <div className="bg-[#2A4A7F] rounded-xl p-8 hover:shadow-xl border border-[#3B5998] transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                  <div className="text-4xl mb-4">🔎</div>
                  <h3 className="text-xl font-bold text-white mb-2">고급 검색</h3>
                  <p className="text-white text-sm">키워드, 작가, 태그로 검색하세요</p>
                </div>
              </Link>
              
              <Link href="/reading-history" className="block">
                <div className="bg-[#2A4A7F] rounded-xl p-8 hover:shadow-xl border border-[#3B5998] transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                  <div className="text-4xl mb-4">📚</div>
                  <h3 className="text-xl font-bold text-white mb-2">읽기 히스토리</h3>
                  <p className="text-white text-sm">읽었던 모든 이야기를 확인하세요</p>
                </div>
              </Link>
              
              <Link href="/following" className="block">
                <div className="bg-[#2A4A7F] rounded-xl p-8 hover:shadow-xl border border-[#3B5998] transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                  <div className="text-4xl mb-4">👥</div>
                  <h3 className="text-xl font-bold text-white mb-2">팔로우</h3>
                  <p className="text-white text-sm">좋아하는 작가들을 팔로우하세요</p>
                </div>
              </Link>
              
              <Link href="/bookmarks" className="block">
                <div className="bg-[#2A4A7F] rounded-xl p-8 hover:shadow-xl border border-[#3B5998] transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                  <div className="text-4xl mb-4">⭐</div>
                  <h3 className="text-xl font-bold text-white mb-2">북마크</h3>
                  <p className="text-white text-sm">저장한 이야기들을 관리하세요</p>
                </div>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
