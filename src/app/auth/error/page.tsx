'use client';

import { useSearchParams } from 'next/navigation';

export default function AuthError() {
  const searchParams = useSearchParams();
  const error = searchParams.get('error');

  return (
    <div className="min-h-[calc(100vh-72px)] flex items-center justify-center bg-white py-12">
      <div className="max-w-md w-full space-y-8 p-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-red-600 title-text">로그인 오류</h2>
          <p className="mt-2 text-sm text-gray-600 serif-text">
            {error === 'AccessDenied' && '접근이 거부되었습니다.'}
            {error === 'Configuration' && '설정 오류가 발생했습니다.'}
            {error === 'OAuthSignin' && '소셜 로그인 중 오류가 발생했습니다.'}
            {error === 'OAuthCallback' && '소셜 로그인 콜백 중 오류가 발생했습니다.'}
            {error === 'OAuthCreateAccount' && '계정 생성 중 오류가 발생했습니다.'}
            {error === 'EmailCreateAccount' && '이메일 계정 생성 중 오류가 발생했습니다.'}
            {error === 'Callback' && '콜백 처리 중 오류가 발생했습니다.'}
            {!error && '알 수 없는 오류가 발생했습니다.'}
          </p>
        </div>
        <div className="mt-4 text-center">
          <button
            onClick={() => window.location.href = '/signup'}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-[var(--gold)] hover:bg-[var(--cream)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--gold)] transition-colors title-text"
          >
            로그인 페이지로 돌아가기
          </button>
        </div>
      </div>
    </div>
  );
}
