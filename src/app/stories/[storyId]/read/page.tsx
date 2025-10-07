'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Round {
  id: string;
  roundNumber: number;
  content: string;
  author: string;
  createdAt: string;
  likes: number;
  comments: number;
}

interface Story {
  id: string;
  title: string;
  genre: string;
  description: string;
  author: string;
  createdAt: string;
  participants: number;
  totalRounds: number;
  views: number;
  isCompleted: boolean;
  rounds: Round[];
}

interface Comment {
  id: string;
  content: string;
  author: string;
  createdAt: string;
  likes: number;
}

export default function StoryReading({ params }: { params: { storyId: string } }) {
  const [story, setStory] = useState<Story | null>(null);
  const [currentRound, setCurrentRound] = useState(0);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  // 임시 데이터
  const mockStory: Story = {
    id: params.storyId,
    title: '마법사의 여행',
    genre: '판타지',
    description: '어느 날 마법사가 나타나 마을에 위험이 다가온다고 경고한다. 마을 사람들은 그를 믿을지 말지 고민한다...',
    author: '김작가',
    createdAt: '2024-10-01',
    participants: 5,
    totalRounds: 3,
    views: 1247,
    isCompleted: false,
    rounds: [
      {
        id: '1',
        roundNumber: 1,
        content: '어느 날 마법사가 나타났다. 그는 마을 사람들에게 말했다. "위험이 다가오고 있다. 곧 어둠의 군단이 이 마을을 침공할 것이다." 마을 사람들은 그의 말을 믿지 않았다. 하지만 마법사는 계속해서 경고했다.',
        author: '김작가',
        createdAt: '2024-10-01',
        likes: 15,
        comments: 3
      },
      {
        id: '2',
        roundNumber: 2,
        content: '마을 사람들은 마법사의 말을 무시했다. "그는 미쳤다"고 말하며 일상으로 돌아갔다. 하지만 그날 밤, 마을 밖에서 이상한 소리가 들렸다. 어둠 속에서 빛나는 눈들이 마을을 향해 다가오고 있었다.',
        author: '이작가',
        createdAt: '2024-10-02',
        likes: 23,
        comments: 7
      },
      {
        id: '3',
        roundNumber: 3,
        content: '마법사는 마을 사람들을 깨웠다. "이제 믿으시겠습니까?" 그는 지팡이를 들어 마을을 보호하는 결계를 만들기 시작했다. 마을 사람들은 이제 그를 믿고 도움을 요청했다.',
        author: '박작가',
        createdAt: '2024-10-03',
        likes: 31,
        comments: 12
      }
    ]
  };

  const mockComments: Comment[] = [
    {
      id: '1',
      content: '와 정말 재미있는 이야기네요! 다음 라운드가 기대됩니다.',
      author: '독자1',
      createdAt: '2024-10-01',
      likes: 5
    },
    {
      id: '2',
      content: '마법사의 캐릭터가 정말 매력적이에요. 더 자세한 배경이 궁금합니다.',
      author: '독자2',
      createdAt: '2024-10-01',
      likes: 3
    }
  ];

  useEffect(() => {
    setStory(mockStory);
    setComments(mockComments);
    setLoading(false);
  }, [params.storyId]);

  const handleNextRound = () => {
    if (story && currentRound < story.rounds.length - 1) {
      setCurrentRound(currentRound + 1);
    }
  };

  const handlePrevRound = () => {
    if (currentRound > 0) {
      setCurrentRound(currentRound - 1);
    }
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment: Comment = {
        id: Date.now().toString(),
        content: newComment,
        author: '현재 사용자',
        createdAt: new Date().toISOString().split('T')[0],
        likes: 0
      };
      setComments([...comments, comment]);
      setNewComment('');
    }
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A192F] flex items-center justify-center">
        <div className="text-white text-xl">로딩 중...</div>
      </div>
    );
  }

  if (!story) {
    return (
      <div className="min-h-screen bg-[#0A192F] flex items-center justify-center">
        <div className="text-white text-xl">이야기를 찾을 수 없습니다.</div>
      </div>
    );
  }

  const currentRoundData = story.rounds[currentRound];
  const progress = ((currentRound + 1) / story.totalRounds) * 100;

  return (
    <div className="min-h-screen bg-[#0A192F]">
      {/* 헤더 */}
      <div className="bg-[#1E3A5F] px-4 py-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/reader-dashboard" className="text-2xl font-bold text-white">
            ← 독자 대시보드
          </Link>
          <div className="flex gap-4">
            <button 
              onClick={handleBookmark}
              className={`px-4 py-2 rounded-lg transition-colors ${
                isBookmarked 
                  ? 'bg-yellow-500 text-white' 
                  : 'bg-[#2A4A7F] text-white hover:bg-[#3B5998]'
              }`}
            >
              {isBookmarked ? '⭐ 북마크됨' : '⭐ 북마크'}
            </button>
            <button className="text-white px-4 py-2 rounded-lg bg-[#2A4A7F] hover:bg-[#3B5998]">
              공유
            </button>
          </div>
        </div>
      </div>

      {/* 이야기 정보 */}
      <div className="px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#2A4A7F] rounded-xl p-8 mb-8 border border-[#3B5998]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm bg-blue-600 text-white px-3 py-1 rounded-full">
                {story.genre}
              </span>
              <div className="flex items-center gap-4 text-sm text-gray-300">
                <span>👥 {story.participants}명 참여</span>
                <span>👁️ {story.views.toLocaleString()}회 조회</span>
                <span>📖 {story.totalRounds}라운드</span>
              </div>
            </div>
            
            <h1 className="text-3xl font-bold text-white mb-4">{story.title}</h1>
            <p className="text-white text-lg mb-6">{story.description}</p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-white">작성자: {story.author}</span>
                <span className="text-gray-300">|</span>
                <span className="text-gray-300">{story.createdAt}</span>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={handleLike}
                  className={`p-2 rounded-lg transition-colors ${
                    isLiked 
                      ? 'bg-red-500 text-white' 
                      : 'bg-gray-600 text-white hover:bg-gray-500'
                  }`}
                >
                  ❤️ {isLiked ? '좋아요!' : '좋아요'}
                </button>
              </div>
            </div>
          </div>

          {/* 진행률 표시 */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-300 mb-2">
              <span>진행률</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-3">
              <div 
                className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>라운드 {currentRound + 1} / {story.totalRounds}</span>
              <span>{story.isCompleted ? '완료' : '진행 중'}</span>
            </div>
          </div>

          {/* 라운드 네비게이션 */}
          <div className="flex justify-between items-center mb-8">
            <button
              onClick={handlePrevRound}
              disabled={currentRound === 0}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                currentRound === 0
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  : 'bg-[#2A4A7F] text-white hover:bg-[#3B5998]'
              }`}
            >
              ← 이전 라운드
            </button>
            
            <div className="flex gap-2">
              {story.rounds.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentRound(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentRound
                      ? 'bg-blue-600'
                      : index < currentRound
                      ? 'bg-green-500'
                      : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>
            
            <button
              onClick={handleNextRound}
              disabled={currentRound === story.rounds.length - 1}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                currentRound === story.rounds.length - 1
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  : 'bg-[#2A4A7F] text-white hover:bg-[#3B5998]'
              }`}
            >
              다음 라운드 →
            </button>
          </div>

          {/* 현재 라운드 내용 */}
          <div className="bg-[#2A4A7F] rounded-xl p-8 mb-8 border border-[#3B5998]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">
                라운드 {currentRoundData.roundNumber}
              </h2>
              <div className="flex items-center gap-4 text-sm text-gray-300">
                <span>작성자: {currentRoundData.author}</span>
                <span>|</span>
                <span>{currentRoundData.createdAt}</span>
              </div>
            </div>
            
            <div className="prose prose-invert max-w-none">
              <p className="text-white text-lg leading-relaxed whitespace-pre-wrap">
                {currentRoundData.content}
              </p>
            </div>
            
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#3B5998]">
              <div className="flex items-center gap-6 text-sm text-gray-300">
                <span>❤️ {currentRoundData.likes}개 좋아요</span>
                <span>💬 {currentRoundData.comments}개 댓글</span>
              </div>
              <button
                onClick={() => setShowComments(!showComments)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm"
              >
                {showComments ? '댓글 숨기기' : '댓글 보기'}
              </button>
            </div>
          </div>

          {/* 댓글 섹션 */}
          {showComments && (
            <div className="bg-[#2A4A7F] rounded-xl p-8 border border-[#3B5998]">
              <h3 className="text-xl font-bold text-white mb-6">댓글 ({comments.length})</h3>
              
              {/* 댓글 작성 */}
              <div className="mb-8">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="이 라운드에 대한 의견을 남겨보세요..."
                  className="w-full p-4 bg-[#1E3A5F] text-white rounded-lg border border-[#3B5998] resize-none"
                  rows={3}
                />
                <div className="flex justify-end mt-2">
                  <button
                    onClick={handleAddComment}
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm"
                  >
                    댓글 작성
                  </button>
                </div>
              </div>
              
              {/* 댓글 목록 */}
              <div className="space-y-4">
                {comments.map((comment) => (
                  <div key={comment.id} className="bg-[#1E3A5F] rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-medium">{comment.author}</span>
                      <span className="text-gray-400 text-sm">{comment.createdAt}</span>
                    </div>
                    <p className="text-white mb-2">{comment.content}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-300">
                      <button className="hover:text-red-400">❤️ {comment.likes}</button>
                      <button className="hover:text-blue-400">답글</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
