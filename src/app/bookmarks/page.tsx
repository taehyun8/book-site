'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Bookmark {
  id: string;
  storyId: string;
  title: string;
  content: string;
  genre: string;
  author: string;
  createdAt: string;
  bookmarkedAt: string;
  participants: number;
  rounds: number;
  views: number;
  rating: number;
  isCompleted: boolean;
  progress?: number;
  tags: string[];
  notes?: string;
}

export default function Bookmarks() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [filteredBookmarks, setFilteredBookmarks] = useState<Bookmark[]>([]);
  const [filter, setFilter] = useState<'all' | 'reading' | 'completed' | 'favorites'>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'title' | 'rating' | 'bookmarked'>('recent');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [loading, setLoading] = useState(true);

  const genres = ['판타지', 'SF', '로맨스', '스릴러', '일상', '역사'];

  // 임시 데이터
  const mockBookmarks: Bookmark[] = [
    {
      id: '1',
      storyId: '1',
      title: '마법사의 여행',
      content: '어느 날 마법사가 나타났다. 그는 마을 사람들에게 말했다. "위험이 다가오고 있다..."',
      genre: '판타지',
      author: '김작가',
      createdAt: '2024-10-01',
      bookmarkedAt: '2024-10-05',
      participants: 5,
      rounds: 3,
      views: 1247,
      rating: 4.5,
      isCompleted: false,
      progress: 67,
      tags: ['모험', '마법', '판타지'],
      notes: '정말 재미있는 이야기! 마법사의 캐릭터가 매력적이다.'
    },
    {
      id: '2',
      storyId: '2',
      title: '우주의 신비',
      content: '먼 우주에서 온 신호가 지구에 도달했다. 과학자들은 그 의미를 해독하려고 노력했다...',
      genre: 'SF',
      author: '이작가',
      createdAt: '2024-09-28',
      bookmarkedAt: '2024-10-02',
      participants: 8,
      rounds: 5,
      views: 2156,
      rating: 4.8,
      isCompleted: true,
      progress: 100,
      tags: ['SF', '우주', '과학'],
      notes: '완성도가 높은 SF 이야기. 추천!'
    },
    {
      id: '3',
      storyId: '3',
      title: '사랑의 편지',
      content: '그녀는 매일 같은 시간에 우체통을 확인했다. 오늘도 편지가 있을까...',
      genre: '로맨스',
      author: '박작가',
      createdAt: '2024-09-25',
      bookmarkedAt: '2024-10-01',
      participants: 4,
      rounds: 2,
      views: 892,
      rating: 4.2,
      isCompleted: false,
      progress: 25,
      tags: ['사랑', '로맨스', '감동'],
      notes: '따뜻한 로맨스 이야기'
    },
    {
      id: '4',
      storyId: '4',
      title: '마법학교의 비밀',
      content: '어둠의 마법사가 학교에 침입했다. 학생들은 위험에 처했고, 누군가가 구해야 한다...',
      genre: '판타지',
      author: '최작가',
      createdAt: '2024-09-20',
      bookmarkedAt: '2024-09-25',
      participants: 12,
      rounds: 7,
      views: 3421,
      rating: 4.7,
      isCompleted: true,
      progress: 100,
      tags: ['마법', '학교', '모험', '판타지'],
      notes: '완성된 판타지 이야기. 정말 재미있었다!'
    }
  ];

  useEffect(() => {
    setBookmarks(mockBookmarks);
    setLoading(false);
  }, []);

  useEffect(() => {
    filterAndSortBookmarks();
  }, [bookmarks, filter, sortBy, searchQuery, selectedGenre]);

  const filterAndSortBookmarks = () => {
    let filtered = [...bookmarks];

    // 검색어 필터
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(bookmark =>
        bookmark.title.toLowerCase().includes(query) ||
        bookmark.content.toLowerCase().includes(query) ||
        bookmark.author.toLowerCase().includes(query) ||
        bookmark.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // 장르 필터
    if (selectedGenre) {
      filtered = filtered.filter(bookmark => bookmark.genre === selectedGenre);
    }

    // 상태 필터
    switch (filter) {
      case 'reading':
        filtered = filtered.filter(bookmark => !bookmark.isCompleted);
        break;
      case 'completed':
        filtered = filtered.filter(bookmark => bookmark.isCompleted);
        break;
      case 'favorites':
        filtered = filtered.filter(bookmark => bookmark.rating >= 4.5);
        break;
      default:
        break;
    }

    // 정렬
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'recent':
          return new Date(b.bookmarkedAt).getTime() - new Date(a.bookmarkedAt).getTime();
        case 'title':
          return a.title.localeCompare(b.title);
        case 'rating':
          return b.rating - a.rating;
        case 'bookmarked':
          return new Date(b.bookmarkedAt).getTime() - new Date(a.bookmarkedAt).getTime();
        default:
          return 0;
      }
    });

    setFilteredBookmarks(filtered);
  };

  const handleRemoveBookmark = (bookmarkId: string) => {
    setBookmarks(bookmarks.filter(b => b.id !== bookmarkId));
  };

  const handleUpdateNotes = (bookmarkId: string, notes: string) => {
    setBookmarks(bookmarks.map(b => 
      b.id === bookmarkId ? { ...b, notes } : b
    ));
  };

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
            <h1 className="text-4xl font-bold text-white mb-4">즐겨찾기</h1>
            <p className="text-xl text-white">북마크한 이야기들을 관리하세요</p>
          </div>

          {/* 검색 및 필터 */}
          <div className="bg-[#2A4A7F] rounded-xl p-6 mb-8 border border-[#3B5998]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {/* 검색 */}
              <div>
                <label className="block text-white font-medium mb-2">검색</label>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="제목, 내용, 작가 검색..."
                  className="w-full p-3 bg-[#1E3A5F] text-white rounded-lg border border-[#3B5998] focus:border-blue-500 focus:outline-none"
                />
              </div>

              {/* 장르 필터 */}
              <div>
                <label className="block text-white font-medium mb-2">장르</label>
                <select
                  value={selectedGenre}
                  onChange={(e) => setSelectedGenre(e.target.value)}
                  className="w-full p-3 bg-[#1E3A5F] text-white rounded-lg border border-[#3B5998] focus:border-blue-500 focus:outline-none"
                >
                  <option value="">전체</option>
                  {genres.map(genre => (
                    <option key={genre} value={genre}>{genre}</option>
                  ))}
                </select>
              </div>

              {/* 상태 필터 */}
              <div>
                <label className="block text-white font-medium mb-2">상태</label>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value as any)}
                  className="w-full p-3 bg-[#1E3A5F] text-white rounded-lg border border-[#3B5998] focus:border-blue-500 focus:outline-none"
                >
                  <option value="all">전체</option>
                  <option value="reading">읽는 중</option>
                  <option value="completed">완성</option>
                  <option value="favorites">즐겨찾기</option>
                </select>
              </div>

              {/* 정렬 */}
              <div>
                <label className="block text-white font-medium mb-2">정렬</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="w-full p-3 bg-[#1E3A5F] text-white rounded-lg border border-[#3B5998] focus:border-blue-500 focus:outline-none"
                >
                  <option value="recent">최근 북마크</option>
                  <option value="title">제목 순</option>
                  <option value="rating">평점 순</option>
                  <option value="bookmarked">북마크 순</option>
                </select>
              </div>
            </div>

            {/* 결과 카운트 */}
            <div className="text-white">
              <span className="font-medium">{filteredBookmarks.length}</span>개의 북마크를 찾았습니다
            </div>
          </div>

          {/* 북마크 목록 */}
          <div className="space-y-6">
            {filteredBookmarks.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">⭐</div>
                <h2 className="text-2xl font-bold text-white mb-4">북마크한 이야기가 없습니다</h2>
                <p className="text-gray-300 mb-8">마음에 드는 이야기를 북마크해보세요!</p>
                <Link
                  href="/stories"
                  className="inline-block px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium text-lg"
                >
                  이야기 탐색하기
                </Link>
              </div>
            ) : (
              filteredBookmarks.map((bookmark) => (
                <div
                  key={bookmark.id}
                  className="bg-[#2A4A7F] rounded-xl p-6 hover:shadow-xl border border-[#3B5998] transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded-full">
                          {bookmark.genre}
                        </span>
                        {bookmark.isCompleted && (
                          <span className="text-green-400 text-sm">✅ 완성</span>
                        )}
                        <div className="flex items-center gap-1">
                          <span className="text-yellow-400">⭐</span>
                          <span className="text-white text-sm">{bookmark.rating}</span>
                        </div>
                        <span className="text-gray-400 text-sm">
                          북마크: {bookmark.bookmarkedAt}
                        </span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300">
                        {bookmark.title}
                      </h3>
                      
                      <p className="text-white text-sm mb-4 overflow-hidden" style={{
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        whiteSpace: 'normal',
                        wordBreak: 'break-word'
                      }}>
                        {bookmark.content}
                      </p>
                      
                      <div className="flex flex-wrap gap-1 mb-4">
                        {bookmark.tags.map(tag => (
                          <span key={tag} className="text-xs bg-[#1E3A5F] text-gray-300 px-2 py-1 rounded">
                            #{tag}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-gray-300 mb-4">
                        <span>작성자: {bookmark.author}</span>
                        <span>|</span>
                        <span>👥 {bookmark.participants}명</span>
                        <span>📖 {bookmark.rounds}라운드</span>
                        <span>👁️ {bookmark.views.toLocaleString()}</span>
                      </div>

                      {/* 진행률 (읽는 중인 경우) */}
                      {!bookmark.isCompleted && bookmark.progress && (
                        <div className="mb-4">
                          <div className="flex justify-between text-sm text-gray-300 mb-1">
                            <span>진행률</span>
                            <span>{bookmark.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-700 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${bookmark.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      )}

                      {/* 노트 */}
                      {bookmark.notes && (
                        <div className="bg-[#1E3A5F] rounded-lg p-3 mb-4">
                          <div className="text-sm text-gray-300 mb-1">📝 내 노트:</div>
                          <div className="text-white text-sm">{bookmark.notes}</div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 액션 버튼들 */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button className="text-gray-400 hover:text-white transition-colors text-sm">
                        📝 노트 수정
                      </button>
                      <button className="text-gray-400 hover:text-white transition-colors text-sm">
                        📤 공유
                      </button>
                      <button 
                        onClick={() => handleRemoveBookmark(bookmark.id)}
                        className="text-red-400 hover:text-red-300 transition-colors text-sm"
                      >
                        🗑️ 북마크 해제
                      </button>
                    </div>
                    
                    <Link
                      href={`/stories/${bookmark.storyId}/read`}
                      className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium"
                    >
                      {bookmark.isCompleted ? '다시 읽기' : '계속 읽기'}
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
