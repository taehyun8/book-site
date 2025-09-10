import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#E8DCC4] to-white">
      {/* Hero Section with Role Selection */}
      <section className="px-4 py-20 text-center relative">
        <h1 className="text-6xl font-bold text-[#5C3317] mb-8 relative title-text">
          이어도사
        </h1>
        <p className="text-2xl text-[#8B4513] mb-12 max-w-2xl mx-auto leading-relaxed">
          당신의 이야기가 시작되는 곳
        </p>
        
        <div className="flex justify-center gap-8 mb-16">
          {/* Writer Card */}
          <Link href="/signup?role=writer" className="block">
            <div className="bg-white p-8 rounded-2xl shadow-lg w-96 cursor-pointer transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group">
              <div className="text-4xl mb-4 transform transition-transform group-hover:scale-110">✍️</div>
              <h2 className="text-2xl font-bold text-[#5C3317] mb-4">이야기를 만드는 사람</h2>
              <p className="text-[#8B4513]">당신의 상상력으로 새로운 세계를 창조하세요</p>
            </div>
          </Link>

          {/* Reader Card */}
          <Link href="/signup?role=reader" className="block">
            <div className="bg-white p-8 rounded-2xl shadow-lg w-96 cursor-pointer transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group">
              <div className="text-4xl mb-4 transform transition-transform group-hover:scale-110">📖</div>
              <h2 className="text-2xl font-bold text-[#5C3317] mb-4">이야기를 따라가는 사람</h2>
              <p className="text-[#8B4513]">수많은 이야기 속에서 당신만의 감동을 찾아보세요</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="px-4 py-16 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-[#5C3317] mb-4">장르별 이야기</h2>
          <p className="text-center text-[#8B4513] mb-12">다양한 장르의 이야기를 만들어보세요</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#F5EFE6] rounded-xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
              <div className="text-4xl mb-4 transform transition-transform group-hover:scale-110">🗡️</div>
              <h3 className="text-2xl font-bold mb-3 text-[#5C3317]">판타지</h3>
              <p className="text-[#8B4513]">마법과 모험이 가득한 세계에서 펼쳐지는 영웅들의 이야기를 만들어보세요</p>
            </div>
            <div className="bg-[#F5EFE6] rounded-xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
              <div className="text-4xl mb-4 transform transition-transform group-hover:scale-110">💝</div>
              <h3 className="text-2xl font-bold mb-3 text-[#5C3317]">로맨스</h3>
              <p className="text-[#8B4513]">두근거리는 설렘과 달콤한 사랑의 순간을 함께 그려보세요</p>
            </div>
            <div className="bg-[#F5EFE6] rounded-xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
              <div className="text-4xl mb-4 transform transition-transform group-hover:scale-110">🔍</div>
              <h3 className="text-2xl font-bold mb-3 text-[#5C3317]">미스터리</h3>
              <p className="text-[#8B4513]">숨겨진 비밀과 수수께끼를 풀어가는 긴장감 넘치는 추리를 시작하세요</p>
            </div>
            <div className="bg-[#F5EFE6] rounded-xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
              <div className="text-4xl mb-4 transform transition-transform group-hover:scale-110">🌏</div>
              <h3 className="text-2xl font-bold mb-3 text-[#5C3317]">SF</h3>
              <p className="text-[#8B4513]">미래 세계와 과학 기술이 만들어내는 새로운 가능성을 상상해보세요</p>
            </div>
            <div className="bg-[#F5EFE6] rounded-xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
              <div className="text-4xl mb-4 transform transition-transform group-hover:scale-110">😱</div>
              <h3 className="text-2xl font-bold mb-3 text-[#5C3317]">호러</h3>
              <p className="text-[#8B4513]">공포와 서스펜스가 가득한 으스스한 이야기의 세계로 초대합니다</p>
            </div>
            <div className="bg-[#F5EFE6] rounded-xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
              <div className="text-4xl mb-4 transform transition-transform group-hover:scale-110">✨</div>
              <h3 className="text-2xl font-bold mb-3 text-[#5C3317]">기타</h3>
              <p className="text-[#8B4513]">자유로운 상상력으로 당신만의 특별한 장르를 만들어보세요</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* For Writers */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-[#5C3317] mb-6 flex items-center gap-2">
                <span className="text-2xl">✍️</span> 작가를 위한 기능
              </h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-[#8B4513]">•</span>
                  <p className="text-[#5C3317]">자유로운 장르와 주제로 새로운 이야기 시작</p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#8B4513]">•</span>
                  <p className="text-[#5C3317]">다른 작가들과 실시간 협업 스토리텔링</p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#8B4513]">•</span>
                  <p className="text-[#5C3317]">작품 통계와 독자 반응 실시간 확인</p>
                </li>
              </ul>
            </div>
            {/* For Readers */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-[#5C3317] mb-6 flex items-center gap-2">
                <span className="text-2xl">📖</span> 독자를 위한 기능
              </h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-[#8B4513]">•</span>
                  <p className="text-[#5C3317]">다양한 장르의 연재 중인 작품 구독</p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#8B4513]">•</span>
                  <p className="text-[#5C3317]">이야기의 전개 방향에 대한 의견 제시</p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#8B4513]">•</span>
                  <p className="text-[#5C3317]">좋아하는 작품과 작가 팔로우 기능</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}