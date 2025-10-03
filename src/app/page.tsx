import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A192F]">
      {/* Hero Section with Role Selection */}
      <section className="px-4 py-20 text-center relative">
        <h1 className="text-6xl font-bold text-[#FFFFFF] mb-8 relative title-text">
          이어도사
        </h1>
        <p className="text-2xl text-[#FFFFFF] mb-12 max-w-2xl mx-auto leading-relaxed">
          당신의 이야기가 시작되는 곳
        </p>
        
        <div className="flex justify-center gap-8 mb-16">
          {/* Writer Card */}
          <Link href="/paragraph-generator" className="block">
            <div className="bg-[#2A4A7F] p-8 rounded-2xl shadow-lg border border-[#3B5998] w-96 cursor-pointer transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group">
              <div className="text-4xl mb-4 transform transition-transform group-hover:scale-110">✍️</div>
              <h2 className="text-2xl font-bold text-[#FFFFFF] mb-4">이야기를 만드는 사람</h2>
              <p className="text-[#FFFFFF]">당신의 상상력으로 새로운 세계를 창조하세요</p>
            </div>
          </Link>

          {/* Reader Card */}
          <Link href="/signup?role=reader" className="block">
            <div className="bg-[#2A4A7F] p-8 rounded-2xl shadow-lg border border-[#3B5998] w-96 cursor-pointer transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group">
              <div className="text-4xl mb-4 transform transition-transform group-hover:scale-110">📖</div>
              <h2 className="text-2xl font-bold text-[#FFFFFF] mb-4">이야기를 따라가는 사람</h2>
              <p className="text-[#FFFFFF]">수많은 이야기 속에서 당신만의 감동을 찾아보세요</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="px-4 py-16 bg-[#1E3A5F]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-[#FFFFFF] mb-4">장르별 이야기</h2>
          <p className="text-center text-[#FFFFFF] mb-12">다양한 장르의 이야기를 만들어보세요</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Link href="/stories/판타지" className="block">
                <div className="bg-[#2A4A7F] rounded-xl p-8 hover:shadow-xl border border-[#3B5998] transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                  <div className="text-4xl mb-4 transform transition-transform group-hover:scale-110">✨</div>
                  <h3 className="text-2xl font-bold mb-3 text-[#FFFFFF]">판타지</h3>
                  <p className="text-[#FFFFFF] whitespace-pre-line">마법과 모험의{'\n'}세계가 펼쳐지는{'\n'}이야기</p>
                </div>
              </Link>
              <Link href="/stories/SF" className="block">
                <div className="bg-[#2A4A7F] rounded-xl p-8 hover:shadow-xl border border-[#3B5998] transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                  <div className="text-4xl mb-4 transform transition-transform group-hover:scale-110">🚀</div>
                  <h3 className="text-2xl font-bold mb-3 text-[#FFFFFF]">SF</h3>
                  <p className="text-[#FFFFFF] whitespace-pre-line">과학과 미래의{'\n'}가능성을 탐험하는{'\n'}이야기</p>
                </div>
              </Link>
              <Link href="/stories/로맨스" className="block">
                <div className="bg-[#2A4A7F] rounded-xl p-8 hover:shadow-xl border border-[#3B5998] transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                  <div className="text-4xl mb-4 transform transition-transform group-hover:scale-110">❤️</div>
                  <h3 className="text-2xl font-bold mb-3 text-[#FFFFFF]">로맨스</h3>
                  <p className="text-[#FFFFFF] whitespace-pre-line">사랑과 설렘,{'\n'}관계 속에서{'\n'}피어나는 감정</p>
                </div>
              </Link>
              <Link href="/stories/스릴러" className="block">
                <div className="bg-[#2A4A7F] rounded-xl p-8 hover:shadow-xl border border-[#3B5998] transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                  <div className="text-4xl mb-4 transform transition-transform group-hover:scale-110">🔎</div>
                  <h3 className="text-2xl font-bold mb-3 text-[#FFFFFF]">스릴러/추리</h3>
                  <p className="text-[#FFFFFF] whitespace-pre-line">범죄·비밀·반전의{'\n'}긴장감을 주는{'\n'}이야기</p>
                </div>
              </Link>
              <Link href="/stories/일상" className="block">
                <div className="bg-[#2A4A7F] rounded-xl p-8 hover:shadow-xl border border-[#3B5998] transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                  <div className="text-4xl mb-4 transform transition-transform group-hover:scale-110">☕</div>
                  <h3 className="text-2xl font-bold mb-3 text-[#FFFFFF]">일상/드라마</h3>
                  <p className="text-[#FFFFFF] whitespace-pre-line">평범한 삶 속의{'\n'}갈등·성장·따뜻한{'\n'}순간들</p>
                </div>
              </Link>
              <Link href="/stories/역사" className="block">
                <div className="bg-[#2A4A7F] rounded-xl p-8 hover:shadow-xl border border-[#3B5998] transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                  <div className="text-4xl mb-4 transform transition-transform group-hover:scale-110">🏯</div>
                  <h3 className="text-2xl font-bold mb-3 text-[#FFFFFF]">역사/시대극</h3>
                  <p className="text-[#FFFFFF] whitespace-pre-line">과거 시대와{'\n'}역사 속 인물로{'\n'}풀어가는 이야기</p>
                </div>
              </Link>
            </div>
        </div>
      </section>

    </main>
  )
}