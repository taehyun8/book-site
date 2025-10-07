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
  tags: string[];
  rating: number;
  isCompleted: boolean;
}

interface SearchFilters {
  keyword: string;
  genre: string;
  author: string;
  tags: string[];
  minParticipants: number;
  maxParticipants: number;
  minRounds: number;
  maxRounds: number;
  isCompleted: boolean | null;
  sortBy: 'latest' | 'popular' | 'rating' | 'participants';
}

const genres = [
  '판타지', 'SF', '로맨스', '스릴러', '일상', '역사'
];

const popularTags = [
  '모험', '마법', '사랑', '우정', '성장', '미스터리', 
  '액션', '감동', '유머', '드라마', '판타지', 'SF'
];

export default function SearchPage() {
  const [stories, setStories] = useState<Story[]>([]);
  const [filteredStories, setFilteredStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({
    keyword: '',
    genre: '',
    author: '',
    tags: [],
    minParticipants: 0,
    maxParticipants: 100,
    minRounds: 0,
    maxRounds: 50,
    isCompleted: null,
    sortBy: 'latest'
  });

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
      tags: ['모험', '마법', '판타지'],
      rating: 4.5,
      isCompleted: false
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
      tags: ['SF', '우주', '과학'],
      rating: 4.8,
      isCompleted: true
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
      tags: ['사랑', '로맨스', '감동'],
      rating: 4.2,
      isCompleted: false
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
      views: 3421,
      tags: ['마법', '학교', '모험', '판타지'],
      rating: 4.7,
      isCompleted: true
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
      views: 1876,
      tags: ['시간여행', 'SF', '미래'],
      rating: 4.3,
      isCompleted: false
    }
  ];

  useEffect(() => {
    setStories(mockStories);
    setFilteredStories(mockStories);
  }, []);

  useEffect(() => {
    performSearch();
  }, [filters]);

  const performSearch = () => {
    setLoading(true);
    
    let results = [...stories];

    // 키워드 검색
    if (filters.keyword) {
      const keyword = filters.keyword.toLowerCase();
      results = results.filter(story => 
        story.title.toLowerCase().includes(keyword) ||
        story.content.toLowerCase().includes(keyword) ||
        story.author.toLowerCase().includes(keyword)
      );
    }

    // 장르 필터
    if (filters.genre) {
      results = results.filter(story => story.genre === filters.genre);
    }

    // 작가 필터
    if (filters.author) {
      results = results.filter(story => 
        story.author.toLowerCase().includes(filters.author.toLowerCase())
      );
    }

    // 태그 필터
    if (filters.tags.length > 0) {
      results = results.filter(story => 
        filters.tags.some(tag => story.tags.includes(tag))
      );
    }

    // 참여자 수 필터
    results = results.filter(story => 
      story.participants >= filters.minParticipants &&
      story.participants <= filters.maxParticipants
    );

    // 라운드 수 필터
    results = results.filter(story => 
      story.rounds >= filters.minRounds &&
      story.rounds <= filters.maxRounds
    );

    // 완성도 필터
    if (filters.isCompleted !== null) {
      results = results.filter(story => story.isCompleted === filters.isCompleted);
    }

    // 정렬
    results.sort((a, b) => {
      switch (filters.sortBy) {
        case 'latest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'popular':
          return b.views - a.views;
        case 'rating':
          return b.rating - a.rating;
        case 'participants':
          return b.participants - a.participants;
        default:
          return 0;
      }
    });

    setFilteredStories(results);
    setLoading(false);
  };

  const handleFilterChange = (key: keyof SearchFilters, value: any) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleTagToggle = (tag: string) => {
    setFilters(prev => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag]
    }));
  };

  const clearFilters = () => {
    setFilters({
      keyword: '',
      genre: '',
      author: '',
      tags: [],
      minParticipants: 0,
      maxParticipants: 100,
      minRounds: 0,
      maxRounds: 50,
      isCompleted: null,
      sortBy: 'latest'
    });
  };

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
          {/* 검색 헤더 */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-4">고급 검색</h1>
            <p className="text-xl text-white">원하는 이야기를 정확하게 찾아보세요</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* 필터 사이드바 */}
            <div className="lg:col-span-1">
              <div className="bg-[#2A4A7F] rounded-xl p-6 border border-[#3B5998] sticky top-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-white">필터</h2>
                  <button
                    onClick={clearFilters}
                    className="text-blue-400 hover:text-blue-300 text-sm"
                  >
                    초기화
                  </button>
                </div>

                {/* 키워드 검색 */}
                <div className="mb-6">
                  <label className="block text-white font-medium mb-2">키워드</label>
                  <input
                    type="text"
                    value={filters.keyword}
                    onChange={(e) => handleFilterChange('keyword', e.target.value)}
                    placeholder="제목, 내용, 작가 검색..."
                    className="w-full p-3 bg-[#1E3A5F] text-white rounded-lg border border-[#3B5998] focus:border-blue-500 focus:outline-none"
                  />
                </div>

                {/* 장르 선택 */}
                <div className="mb-6">
                  <label className="block text-white font-medium mb-2">장르</label>
                  <select
                    value={filters.genre}
                    onChange={(e) => handleFilterChange('genre', e.target.value)}
                    className="w-full p-3 bg-[#1E3A5F] text-white rounded-lg border border-[#3B5998] focus:border-blue-500 focus:outline-none"
                  >
                    <option value="">전체</option>
                    {genres.map(genre => (
                      <option key={genre} value={genre}>{genre}</option>
                    ))}
                  </select>
                </div>

                {/* 작가 검색 */}
                <div className="mb-6">
                  <label className="block text-white font-medium mb-2">작가</label>
                  <input
                    type="text"
                    value={filters.author}
                    onChange={(e) => handleFilterChange('author', e.target.value)}
                    placeholder="작가명 입력..."
                    className="w-full p-3 bg-[#1E3A5F] text-white rounded-lg border border-[#3B5998] focus:border-blue-500 focus:outline-none"
                  />
                </div>

                {/* 태그 선택 */}
                <div className="mb-6">
                  <label className="block text-white font-medium mb-2">태그</label>
                  <div className="flex flex-wrap gap-2">
                    {popularTags.map(tag => (
                      <button
                        key={tag}
                        onClick={() => handleTagToggle(tag)}
                        className={`px-3 py-1 rounded-full text-sm transition-colors ${
                          filters.tags.includes(tag)
                            ? 'bg-blue-600 text-white'
                            : 'bg-[#1E3A5F] text-gray-300 hover:bg-[#3B5998]'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 참여자 수 범위 */}
                <div className="mb-6">
                  <label className="block text-white font-medium mb-2">참여자 수</label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={filters.minParticipants}
                      onChange={(e) => handleFilterChange('minParticipants', parseInt(e.target.value) || 0)}
                      className="w-full p-2 bg-[#1E3A5F] text-white rounded border border-[#3B5998] text-sm"
                      placeholder="최소"
                    />
                    <span className="text-white self-center">~</span>
                    <input
                      type="number"
                      value={filters.maxParticipants}
                      onChange={(e) => handleFilterChange('maxParticipants', parseInt(e.target.value) || 100)}
                      className="w-full p-2 bg-[#1E3A5F] text-white rounded border border-[#3B5998] text-sm"
                      placeholder="최대"
                    />
                  </div>
                </div>

                {/* 완성도 */}
                <div className="mb-6">
                  <label className="block text-white font-medium mb-2">완성도</label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="isCompleted"
                        checked={filters.isCompleted === null}
                        onChange={() => handleFilterChange('isCompleted', null)}
                        className="mr-2"
                      />
                      <span className="text-white">전체</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="isCompleted"
                        checked={filters.isCompleted === true}
                        onChange={() => handleFilterChange('isCompleted', true)}
                        className="mr-2"
                      />
                      <span className="text-white">완성된 이야기</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="isCompleted"
                        checked={filters.isCompleted === false}
                        onChange={() => handleFilterChange('isCompleted', false)}
                        className="mr-2"
                      />
                      <span className="text-white">진행 중인 이야기</span>
                    </label>
                  </div>
                </div>

                {/* 정렬 */}
                <div>
                  <label className="block text-white font-medium mb-2">정렬</label>
                  <select
                    value={filters.sortBy}
                    onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                    className="w-full p-3 bg-[#1E3A5F] text-white rounded-lg border border-[#3B5998] focus:border-blue-500 focus:outline-none"
                  >
                    <option value="latest">최신순</option>
                    <option value="popular">인기순</option>
                    <option value="rating">평점순</option>
                    <option value="participants">참여자순</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 검색 결과 */}
            <div className="lg:col-span-3">
              {/* 검색 결과 헤더 */}
              <div className="flex items-center justify-between mb-6">
                <div className="text-white">
                  <span className="text-2xl font-bold">{filteredStories.length}</span>
                  <span className="text-gray-300">개의 이야기를 찾았습니다</span>
                </div>
                {loading && (
                  <div className="text-blue-400">검색 중...</div>
                )}
              </div>

              {/* 검색 결과 목록 */}
              {filteredStories.length === 0 ? (
                <div className="text-center py-16">
                  <div className="text-6xl mb-4">🔍</div>
                  <h2 className="text-2xl font-bold text-white mb-4">검색 결과가 없습니다</h2>
                  <p className="text-gray-300 mb-8">다른 검색어나 필터를 시도해보세요</p>
                  <button
                    onClick={clearFilters}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                  >
                    필터 초기화
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredStories.map((story) => (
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
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        whiteSpace: 'normal',
                        wordBreak: 'break-word'
                      }}>
                        {story.content}
                      </p>
                      
                      <div className="flex flex-wrap gap-1 mb-4">
                        {story.tags.map(tag => (
                          <span key={tag} className="text-xs bg-[#1E3A5F] text-gray-300 px-2 py-1 rounded">
                            #{tag}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between text-xs text-gray-300 mb-4">
                        <span>작성자: {story.author}</span>
                        <span>{story.createdAt}</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-xs text-gray-300">
                          <span>👥 {story.participants}명</span>
                          <span>📖 {story.rounds}라운드</span>
                          <span>👁️ {story.views.toLocaleString()}</span>
                          {story.isCompleted && (
                            <span className="text-green-400">✅ 완성</span>
                          )}
                        </div>
                        <Link
                          href={`/stories/${story.id}/read`}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm"
                        >
                          읽기
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
