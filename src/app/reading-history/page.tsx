'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface ReadingHistory {
  id: string;
  storyId: string;
  title: string;
  genre: string;
  author: string;
  lastReadAt: string;
  progress: number;
  totalRounds: number;
  currentRound: number;
  isCompleted: boolean;
  timeSpent: number; // 분 단위
  bookmarked: boolean;
  rating?: number;
}

interface ReadingStats {
  totalStories: number;
  completedStories: number;
  totalTimeSpent: number;
  averageRating: number;
  favoriteGenre: string;
  readingStreak: number;
}

export default function ReadingHistory() {
  const [history, setHistory] = useState<ReadingHistory[]>([]);
  const [stats, setStats] = useState<ReadingStats | null>(null);
  const [filter, setFilter] = useState<'all' | 'reading' | 'completed' | 'bookmarked'>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'progress' | 'title' | 'time'>('recent');
  const [loading, setLoading] = useState(true);

  // 임시 데이터
  const mockHistory: ReadingHistory[] = [
    {
      id: '1',
      storyId: '1',
      title: '마법사의 여행',
      genre: '판타지',
      author: '김작가',
      lastReadAt: '2024-10-07',
      progress: 67,
      totalRounds: 3,
      currentRound: 2,
      isCompleted: false,
      timeSpent: 45,
      bookmarked: true,
      rating: 4.5
    },
    {
      id: '2',
      storyId: '2',
      title: '우주의 신비',
      genre: 'SF',
      author: '이작가',
      lastReadAt: '2024-10-05',
      progress: 100,
      totalRounds: 5,
      currentRound: 5,
      isCompleted: true,
      timeSpent: 120,
      bookmarked: false,
      rating: 4.8
    },
    {
      id: '3',
      storyId: '3',
      title: '사랑의 편지',
      genre: '로맨스',
      author: '박작가',
      lastReadAt: '2024-10-03',
      progress: 25,
      totalRounds: 2,
      currentRound: 1,
      isCompleted: false,
      timeSpent: 15,
      bookmarked: true,
      rating: 4.2
    },
    {
      id: '4',
      storyId: '4',
      title: '마법학교의 비밀',
      genre: '판타지',
      author: '최작가',
      lastReadAt: '2024-09-28',
      progress: 100,
      totalRounds: 7,
      currentRound: 7,
      isCompleted: true,
      timeSpent: 180,
      bookmarked: true,
      rating: 4.7
    },
    {
      id: '5',
      storyId: '5',
      title: '시간 여행자의 일기',
      genre: 'SF',
      author: '정작가',
      lastReadAt: '2024-09-25',
      progress: 50,
      totalRounds: 4,
      currentRound: 2,
      isCompleted: false,
      timeSpent: 30,
      bookmarked: false,
      rating: 4.3
    }
  ];

  useEffect(() => {
    setHistory(mockHistory);
    calculateStats(mockHistory);
    setLoading(false);
  }, []);

  const calculateStats = (historyData: ReadingHistory[]) => {
    const totalStories = historyData.length;
    const completedStories = historyData.filter(h => h.isCompleted).length;
    const totalTimeSpent = historyData.reduce((sum, h) => sum + h.timeSpent, 0);
    const averageRating = historyData
      .filter(h => h.rating)
      .reduce((sum, h) => sum + (h.rating || 0), 0) / 
      historyData.filter(h => h.rating).length;
    
    // 가장 많이 읽은 장르 계산
    const genreCount: { [key: string]: number } = {};
    historyData.forEach(h => {
      genreCount[h.genre] = (genreCount[h.genre] || 0) + 1;
    });
    const favoriteGenre = Object.entries(genreCount)
      .sort(([,a], [,b]) => b - a)[0]?.[0] || '없음';

    setStats({
      totalStories,
      completedStories,
      totalTimeSpent,
      averageRating: averageRating || 0,
      favoriteGenre,
      readingStreak: 7 // 임시 데이터
    });
  };

  const getFilteredHistory = () => {
    let filtered = [...history];

    switch (filter) {
      case 'reading':
        filtered = filtered.filter(h => !h.isCompleted);
        break;
      case 'completed':
        filtered = filtered.filter(h => h.isCompleted);
        break;
      case 'bookmarked':
        filtered = filtered.filter(h => h.bookmarked);
        break;
      default:
        break;
    }

    // 정렬
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'recent':
          return new Date(b.lastReadAt).getTime() - new Date(a.lastReadAt).getTime();
        case 'progress':
          return b.progress - a.progress;
        case 'title':
          return a.title.localeCompare(b.title);
        case 'time':
          return b.timeSpent - a.timeSpent;
        default:
          return 0;
      }
    });

    return filtered;
  };

  const formatTime = (minutes: number) => {
    if (minutes < 60) {
      return `${minutes}분`;
    }
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}시간 ${remainingMinutes}분`;
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 100) return 'bg-green-500';
    if (progress >= 75) return 'bg-blue-500';
    if (progress >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A192F] flex items-center justify-center">
        <div className="text-white text-xl">로딩 중...</div>
      </div>
    );
  }

  const filteredHistory = getFilteredHistory();

  return (
    <div className="min-h-screen bg-[#0A192F]">
      {/* 헤더 */}
      <div className="bg-[#1E3A5F] px-4 py-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/reader-dashboard" className="text-2xl font-bold text-white">
            ← 독자 대시보드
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

      <div className="px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* 페이지 헤더 */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-white mb-4">읽기 히스토리</h1>
            <p className="text-xl text-white">당신의 독서 여정을 확인해보세요</p>
          </div>

          {/* 통계 카드 */}
          {stats && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <div className="bg-[#2A4A7F] rounded-xl p-6 border border-[#3B5998]">
                <div className="text-3xl mb-2">📚</div>
                <div className="text-2xl font-bold text-white">{stats.totalStories}</div>
                <div className="text-gray-300">총 읽은 이야기</div>
              </div>
              
              <div className="bg-[#2A4A7F] rounded-xl p-6 border border-[#3B5998]">
                <div className="text-3xl mb-2">✅</div>
                <div className="text-2xl font-bold text-white">{stats.completedStories}</div>
                <div className="text-gray-300">완성한 이야기</div>
              </div>
              
              <div className="bg-[#2A4A7F] rounded-xl p-6 border border-[#3B5998]">
                <div className="text-3xl mb-2">⏰</div>
                <div className="text-2xl font-bold text-white">{formatTime(stats.totalTimeSpent)}</div>
                <div className="text-gray-300">총 읽은 시간</div>
              </div>
              
              <div className="bg-[#2A4A7F] rounded-xl p-6 border border-[#3B5998]">
                <div className="text-3xl mb-2">🔥</div>
                <div className="text-2xl font-bold text-white">{stats.readingStreak}일</div>
                <div className="text-gray-300">연속 읽기</div>
              </div>
            </div>
          )}

          {/* 필터 및 정렬 */}
          <div className="bg-[#2A4A7F] rounded-xl p-6 mb-8 border border-[#3B5998]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex gap-2">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filter === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-[#1E3A5F] text-gray-300 hover:bg-[#3B5998]'
                  }`}
                >
                  전체
                </button>
                <button
                  onClick={() => setFilter('reading')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filter === 'reading'
                      ? 'bg-blue-600 text-white'
                      : 'bg-[#1E3A5F] text-gray-300 hover:bg-[#3B5998]'
                  }`}
                >
                  읽는 중
                </button>
                <button
                  onClick={() => setFilter('completed')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filter === 'completed'
                      ? 'bg-blue-600 text-white'
                      : 'bg-[#1E3A5F] text-gray-300 hover:bg-[#3B5998]'
                  }`}
                >
                  완성
                </button>
                <button
                  onClick={() => setFilter('bookmarked')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filter === 'bookmarked'
                      ? 'bg-blue-600 text-white'
                      : 'bg-[#1E3A5F] text-gray-300 hover:bg-[#3B5998]'
                  }`}
                >
                  북마크
                </button>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-white text-sm">정렬:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-3 py-2 bg-[#1E3A5F] text-white rounded-lg border border-[#3B5998] text-sm"
                >
                  <option value="recent">최근 읽은 순</option>
                  <option value="progress">진행률 순</option>
                  <option value="title">제목 순</option>
                  <option value="time">읽은 시간 순</option>
                </select>
              </div>
            </div>
          </div>

          {/* 히스토리 목록 */}
          <div className="space-y-6">
            {filteredHistory.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">📖</div>
                <h2 className="text-2xl font-bold text-white mb-4">읽기 히스토리가 없습니다</h2>
                <p className="text-gray-300 mb-8">새로운 이야기를 시작해보세요!</p>
                <Link
                  href="/stories"
                  className="inline-block px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium text-lg"
                >
                  이야기 탐색하기
                </Link>
              </div>
            ) : (
              filteredHistory.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#2A4A7F] rounded-xl p-6 hover:shadow-xl border border-[#3B5998] transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded-full">
                          {item.genre}
                        </span>
                        {item.bookmarked && (
                          <span className="text-yellow-400">⭐</span>
                        )}
                        {item.isCompleted && (
                          <span className="text-green-400">✅</span>
                        )}
                        {item.rating && (
                          <div className="flex items-center gap-1">
                            <span className="text-yellow-400">⭐</span>
                            <span className="text-white text-sm">{item.rating}</span>
                          </div>
                        )}
                      </div>
                      
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300">
                        {item.title}
                      </h3>
                      
                      <div className="flex items-center gap-4 text-sm text-gray-300 mb-4">
                        <span>작성자: {item.author}</span>
                        <span>|</span>
                        <span>마지막 읽은 날: {item.lastReadAt}</span>
                        <span>|</span>
                        <span>읽은 시간: {formatTime(item.timeSpent)}</span>
                      </div>
                    </div>
                  </div>

                  {/* 진행률 바 */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-300 mb-2">
                      <span>진행률: {item.progress}%</span>
                      <span>라운드 {item.currentRound}/{item.totalRounds}</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full transition-all duration-500 ${getProgressColor(item.progress)}`}
                        style={{ width: `${item.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* 액션 버튼들 */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button className="text-gray-400 hover:text-white transition-colors">
                        📝 리뷰 작성
                      </button>
                      <button className="text-gray-400 hover:text-white transition-colors">
                        📤 공유
                      </button>
                      <button className="text-gray-400 hover:text-white transition-colors">
                        🗑️ 히스토리에서 삭제
                      </button>
                    </div>
                    
                    <Link
                      href={`/stories/${item.storyId}/read`}
                      className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium"
                    >
                      {item.isCompleted ? '다시 읽기' : '계속 읽기'}
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
