'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Author {
  id: string;
  name: string;
  avatar?: string;
  bio: string;
  followers: number;
  stories: number;
  isFollowing: boolean;
  lastActivity: string;
  genres: string[];
  rating: number;
}

interface RecentStory {
  id: string;
  title: string;
  genre: string;
  createdAt: string;
  views: number;
  likes: number;
}

export default function Following() {
  const [authors, setAuthors] = useState<Author[]>([]);
  const [recentStories, setRecentStories] = useState<RecentStory[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'following' | 'suggestions'>('all');

  // 임시 데이터
  const mockAuthors: Author[] = [
    {
      id: '1',
      name: '김작가',
      bio: '판타지와 SF를 좋아하는 작가입니다. 마법과 과학의 경계를 탐험하는 이야기를 씁니다.',
      followers: 1234,
      stories: 15,
      isFollowing: true,
      lastActivity: '2024-10-07',
      genres: ['판타지', 'SF'],
      rating: 4.5
    },
    {
      id: '2',
      name: '이작가',
      bio: '로맨스와 일상 드라마를 전문으로 하는 작가입니다. 따뜻한 이야기를 전하고 싶어요.',
      followers: 856,
      stories: 23,
      isFollowing: true,
      lastActivity: '2024-10-06',
      genres: ['로맨스', '일상'],
      rating: 4.7
    },
    {
      id: '3',
      name: '박작가',
      bio: '스릴러와 미스터리를 좋아하는 작가입니다. 독자들을 긴장시켜드리겠습니다.',
      followers: 2103,
      stories: 8,
      isFollowing: false,
      lastActivity: '2024-10-05',
      genres: ['스릴러', '미스터리'],
      rating: 4.8
    },
    {
      id: '4',
      name: '최작가',
      bio: '역사와 시대극을 다루는 작가입니다. 과거의 이야기를 현대적으로 재해석합니다.',
      followers: 567,
      stories: 12,
      isFollowing: false,
      lastActivity: '2024-10-04',
      genres: ['역사', '시대극'],
      rating: 4.3
    }
  ];

  const mockRecentStories: RecentStory[] = [
    {
      id: '1',
      title: '마법사의 새로운 모험',
      genre: '판타지',
      createdAt: '2024-10-07',
      views: 456,
      likes: 23
    },
    {
      id: '2',
      title: '카페에서 만난 사랑',
      genre: '로맨스',
      createdAt: '2024-10-06',
      views: 789,
      likes: 45
    },
    {
      id: '3',
      title: '어둠의 비밀',
      genre: '스릴러',
      createdAt: '2024-10-05',
      views: 1234,
      likes: 67
    }
  ];

  useEffect(() => {
    setAuthors(mockAuthors);
    setRecentStories(mockRecentStories);
    setLoading(false);
  }, []);

  const handleFollowToggle = (authorId: string) => {
    setAuthors(authors.map(author => 
      author.id === authorId 
        ? { ...author, isFollowing: !author.isFollowing }
        : author
    ));
  };

  const getFilteredAuthors = () => {
    switch (filter) {
      case 'following':
        return authors.filter(author => author.isFollowing);
      case 'suggestions':
        return authors.filter(author => !author.isFollowing);
      default:
        return authors;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A192F] flex items-center justify-center">
        <div className="text-white text-xl">로딩 중...</div>
      </div>
    );
  }

  const filteredAuthors = getFilteredAuthors();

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
            <h1 className="text-4xl font-bold text-white mb-4">팔로우</h1>
            <p className="text-xl text-white">좋아하는 작가들을 팔로우하고 최신 소식을 받아보세요</p>
          </div>

          {/* 필터 탭 */}
          <div className="flex justify-center mb-8">
            <div className="bg-[#2A4A7F] rounded-xl p-2 border border-[#3B5998]">
              <button
                onClick={() => setFilter('all')}
                className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                  filter === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                전체
              </button>
              <button
                onClick={() => setFilter('following')}
                className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                  filter === 'following'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                팔로우 중
              </button>
              <button
                onClick={() => setFilter('suggestions')}
                className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                  filter === 'suggestions'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                추천 작가
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* 작가 목록 */}
            <div className="lg:col-span-2">
              <div className="space-y-6">
                {filteredAuthors.map((author) => (
                  <div
                    key={author.id}
                    className="bg-[#2A4A7F] rounded-xl p-6 hover:shadow-xl border border-[#3B5998] transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                          {author.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white">{author.name}</h3>
                          <div className="flex items-center gap-4 text-sm text-gray-300">
                            <span>👥 {author.followers.toLocaleString()}명 팔로워</span>
                            <span>📚 {author.stories}개 이야기</span>
                            <span>⭐ {author.rating}</span>
                          </div>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => handleFollowToggle(author.id)}
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                          author.isFollowing
                            ? 'bg-red-600 hover:bg-red-700 text-white'
                            : 'bg-blue-600 hover:bg-blue-700 text-white'
                        }`}
                      >
                        {author.isFollowing ? '팔로우 취소' : '팔로우'}
                      </button>
                    </div>
                    
                    <p className="text-white mb-4">{author.bio}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {author.genres.map(genre => (
                        <span key={genre} className="text-xs bg-[#1E3A5F] text-gray-300 px-2 py-1 rounded">
                          {genre}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-gray-300">
                      <span>마지막 활동: {author.lastActivity}</span>
                      <Link
                        href={`/authors/${author.id}`}
                        className="text-blue-400 hover:text-blue-300"
                      >
                        작가 페이지 보기 →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 사이드바 */}
            <div className="lg:col-span-1">
              {/* 최근 활동 */}
              <div className="bg-[#2A4A7F] rounded-xl p-6 mb-8 border border-[#3B5998]">
                <h3 className="text-xl font-bold text-white mb-4">최근 활동</h3>
                <div className="space-y-4">
                  {recentStories.map((story) => (
                    <div key={story.id} className="bg-[#1E3A5F] rounded-lg p-4">
                      <h4 className="text-white font-medium mb-1">{story.title}</h4>
                      <div className="flex items-center justify-between text-xs text-gray-300">
                        <span>{story.genre}</span>
                        <div className="flex items-center gap-2">
                          <span>👁️ {story.views}</span>
                          <span>❤️ {story.likes}</span>
                        </div>
                      </div>
                      <div className="text-xs text-gray-400 mt-1">{story.createdAt}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 통계 */}
              <div className="bg-[#2A4A7F] rounded-xl p-6 border border-[#3B5998]">
                <h3 className="text-xl font-bold text-white mb-4">내 팔로우 현황</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-white">
                    <span>팔로우 중인 작가</span>
                    <span className="font-bold">
                      {authors.filter(a => a.isFollowing).length}명
                    </span>
                  </div>
                  <div className="flex justify-between text-white">
                    <span>총 팔로워</span>
                    <span className="font-bold">
                      {authors.filter(a => a.isFollowing).reduce((sum, a) => sum + a.followers, 0).toLocaleString()}명
                    </span>
                  </div>
                  <div className="flex justify-between text-white">
                    <span>총 이야기</span>
                    <span className="font-bold">
                      {authors.filter(a => a.isFollowing).reduce((sum, a) => sum + a.stories, 0)}개
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
