import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--navy)] wave-pattern">
      {/* Hero Section */}
      <section className="px-4 py-20 text-center relative">
        <div className="absolute inset-0 opacity-10 wave-pattern"></div>
        <h1 className="text-6xl font-bold text-[var(--gold)] mb-8 relative">
          이어도사
        </h1>
        <p className="text-2xl text-[var(--cream)] mb-12 max-w-2xl mx-auto leading-relaxed">
          함께 만드는 이야기,<br/>
          우리들의 협업 스토리텔링 플랫폼
        </p>
        <Link 
          href="/create-book"
          className="bg-[var(--gold)] text-[var(--navy)] px-10 py-4 rounded-md text-lg font-semibold hover:bg-[var(--copper)] transition-colors inline-flex items-center gap-2"
        >
          프롤로그 쓰기
        </Link>
      </section>

      {/* Current Books Section */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-[var(--gold)] mb-12">
            진행 중인 이야기
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border border-[var(--gold)] bg-[var(--navy)]/50 rounded-lg p-8 hover:bg-[var(--navy)]/70 transition-all cursor-pointer">
              <h3 className="text-xl font-semibold mb-3 text-[var(--gold)]">바람의 검</h3>
              <p className="text-[var(--cream)] mb-2">유현우</p>
              <div className="text-sm text-[var(--copper)]">
                참여자: 4/10 • 2장까지 진행됨
              </div>
            </div>
            <div className="border border-[var(--gold)] bg-[var(--navy)]/50 rounded-lg p-8 hover:bg-[var(--navy)]/70 transition-all cursor-pointer">
              <h3 className="text-xl font-semibold mb-3 text-[var(--gold)]">끝없는 여정</h3>
              <p className="text-[var(--cream)] mb-2">김민경</p>
              <div className="text-sm text-[var(--copper)]">
                참여자: 7/10 • 5장까지 진행됨
              </div>
            </div>
            <div className="border border-[var(--gold)] bg-[var(--navy)]/50 rounded-lg p-8 hover:bg-[var(--navy)]/70 transition-all cursor-pointer">
              <h3 className="text-xl font-semibold mb-3 text-[var(--gold)]">별의 찬시</h3>
              <p className="text-[var(--cream)] mb-2">박성호</p>
              <div className="text-sm text-[var(--copper)]">
                참여자: 2/10 • 1장까지 진행됨
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-[var(--gold)] mb-12">
            이야기 만들기
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="text-4xl font-bold text-[var(--copper)] mb-4">01</div>
              <h3 className="text-xl font-semibold mb-3 text-[var(--gold)]">프롤로그 작성</h3>
              <p className="text-[var(--cream)]">
                첫 번째 이야기를 시작하세요.<br/>다른 작가들이 이어갈 수 있습니다.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[var(--copper)] mb-4">02</div>
              <h3 className="text-xl font-semibold mb-3 text-[var(--gold)]">협업 스토리텔링</h3>
              <p className="text-[var(--cream)]">
                다른 작가들과 함께<br/>이야기를 발전시켜 나갑니다.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[var(--copper)] mb-4">03</div>
              <h3 className="text-xl font-semibold mb-3 text-[var(--gold)]">완성된 이야기</h3>
              <p className="text-[var(--cream)]">
                모든 작가들의 협업으로<br/>하나의 완성된 이야기가 됩니다.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}