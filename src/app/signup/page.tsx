'use client';

import { signIn } from 'next-auth/react';
import Image from 'next/image';
import { useState } from 'react';

export default function SignUp() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [nickname, setNickname] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('비밀번호가 일치하지 않습니다.');
      return;
    }
    // TODO: 회원가입 API 연동
  };

  return (
    <div className="min-h-[calc(100vh-72px)] flex items-center justify-center bg-white py-12">
      <div className="max-w-md w-full space-y-8 p-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-[var(--gold)] title-text">회원가입</h2>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[var(--gold)] serif-text">
                이메일
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-[var(--gold)]/20 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/20 focus:border-[var(--gold)]/40 serif-text"
                placeholder="example@email.com"
              />
            </div>
            <div>
              <label htmlFor="nickname" className="block text-sm font-medium text-[var(--gold)] serif-text">
                닉네임
              </label>
              <input
                id="nickname"
                name="nickname"
                type="text"
                required
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-[var(--gold)]/20 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/20 focus:border-[var(--gold)]/40 serif-text"
                placeholder="닉네임을 입력해주세요"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-[var(--gold)] serif-text">
                비밀번호
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-[var(--gold)]/20 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/20 focus:border-[var(--gold)]/40 serif-text"
                placeholder="비밀번호를 입력해주세요"
              />
            </div>
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-[var(--gold)] serif-text">
                비밀번호 확인
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-[var(--gold)]/20 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/20 focus:border-[var(--gold)]/40 serif-text"
                placeholder="비밀번호를 다시 입력해주세요"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-[var(--gold)] hover:bg-[var(--cream)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--gold)] transition-colors title-text"
          >
            가입하기
          </button>
        </form>

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[var(--gold)]/20"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-[var(--gold)]/60 serif-text">또는</span>
          </div>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => signIn('google')}
            className="w-full flex items-center justify-center px-4 py-3 border border-[var(--gold)]/20 rounded-lg shadow-sm text-sm font-medium text-[var(--gold)] bg-white hover:bg-[var(--gold)]/5 transition-colors title-text"
          >
            <Image
              src="/google.svg"
              alt="Google logo"
              width={20}
              height={20}
              className="mr-2"
            />
            Google로 계속하기
          </button>

          <button
            onClick={() => signIn('naver')}
            className="w-full flex items-center justify-center px-4 py-3 border border-[#2DB400] rounded-lg shadow-sm text-sm font-medium text-white bg-[#2DB400] hover:bg-[#2AA000] transition-colors title-text"
          >
            <Image
              src="/naver.svg"
              alt="Naver logo"
              width={20}
              height={20}
              className="mr-2"
            />
            네이버로 계속하기
          </button>

          <button
            onClick={() => signIn('kakao')}
            className="w-full flex items-center justify-center px-4 py-3 border border-[#FEE500] rounded-lg shadow-sm text-sm font-medium text-[#000000] bg-[#FEE500] hover:bg-[#FDD700] transition-colors title-text"
          >
            <Image
              src="/kakao.svg"
              alt="Kakao logo"
              width={20}
              height={20}
              className="mr-2"
            />
            카카오로 계속하기
          </button>

          <button
            onClick={() => signIn('apple')}
            className="w-full flex items-center justify-center px-4 py-3 border border-gray-900 rounded-lg shadow-sm text-sm font-medium text-white bg-gray-900 hover:bg-black transition-colors title-text"
          >
            <Image
              src="/apple.svg"
              alt="Apple logo"
              width={20}
              height={20}
              className="mr-2"
            />
            Apple로 계속하기
          </button>
        </div>
      </div>
    </div>
  );
}