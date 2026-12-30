import Link from 'next/link';
import { T } from '@/components/T';

export default function NotFound() {
  return (
    <div className="page py-16 sm:py-24">
      <p className="mb-3 text-ink-500">404</p>
      <h1 className="page-title"><T en="Page not found" ko="페이지를 찾을 수 없습니다" /></h1>
      <p className="mt-4 max-w-xl text-readable text-ink-400">
        <T en="This address does not exist or has moved. Search for a pattern above, or start from one of these pages." ko="없는 주소이거나 옮겨진 페이지입니다. 위에서 패턴을 검색하거나 아래 페이지에서 시작하세요." />
      </p>
      <p className="mt-6 flex gap-x-6">
        <Link href="/" className="text-link"><T en="Home" ko="홈" /></Link>
        <Link href="/tracker" className="text-link"><T en="All patterns" ko="전체 패턴" /></Link>
      </p>
    </div>
  );
}
