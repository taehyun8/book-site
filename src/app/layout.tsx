import type { Metadata } from 'next'
import './globals.css'
import Link from 'next/link'
import { Providers } from './providers'

export const metadata: Metadata = {
  title: '이어도사 - 협업 스토리텔링 플랫폼',
  description: '함께 만드는 이야기, 우리들의 협업 스토리텔링 플랫폼',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className="pt-[72px]">
        <Providers>
          <nav className="fixed top-0 w-full bg-white border-b border-[var(--gold)]/10 z-50 shadow-md backdrop-blur-sm bg-white/90">
            <div className="max-w-7xl mx-auto px-6 py-4">
              <div className="flex justify-between items-center">
                <Link href="/" className="flex items-center space-x-2">
                  <span className="text-2xl font-bold text-[var(--gold)] title-text hover:text-[var(--cream)] transition-colors">이어도사</span>
                </Link>
                <div className="flex items-center space-x-4">
                  <Link href="/login" className="text-[var(--gold)] hover:text-[var(--cream)] transition-colors title-text font-medium">
                    로그인
                  </Link>
                  <Link href="/signup" className="bg-[var(--gold)] text-white px-4 py-2 rounded-lg hover:bg-[var(--cream)] transition-colors title-text font-medium">
                    회원가입
                  </Link>
                </div>
              </div>
            </div>
          </nav>
          {children}
          <footer className="border-t border-[var(--gold)]/30">
            <div className="max-w-7xl mx-auto px-6 py-8">
              <div className="text-center text-[var(--cream)]/70">
                <p className="serif-text">© 2024 이어도사. All rights reserved.</p>
              </div>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  )
}