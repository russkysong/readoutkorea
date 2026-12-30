import { SOURCE_REPO } from '@/lib/source-repo';
import { T } from '@/components/T';
import { COUNTS_ON } from '@/lib/usage-counts';

const LINKS = [
  { href: 'https://russkysong.com/', label: 'russkysong.com', labelKo: 'russkysong.com' },
  { href: SOURCE_REPO, label: 'Source', labelKo: '소스 코드' },
  { href: `${SOURCE_REPO}/blob/main/SECURITY.md`, label: 'Security', labelKo: '보안' },
];

const linkClass = 'hover:text-ink-100 hover:underline underline-offset-4';

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-ink-800">
      <div className="page py-6 flex flex-col gap-2 text-sm text-ink-500 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-6">
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <T en={l.label} ko={l.labelKo} />
            </a>
          ))}
          <a href="mailto:admin@russkysong.com" className={linkClass}>admin@russkysong.com</a>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <span>
            {COUNTS_ON
              ? <T en="No cookies. Visits are counted with Cloudflare Web Analytics, and feature use with PostHog." ko="쿠키를 쓰지 않습니다. 방문 수는 Cloudflare Web Analytics로, 기능 사용 횟수는 PostHog로 셉니다." />
              : <T en="No cookies. Cookie-free Cloudflare Web Analytics." ko="쿠키를 쓰지 않습니다. 방문 수는 Cloudflare Web Analytics로 셉니다." />}
          </span>
          <span>© 2026 russkysong · MIT</span>
        </div>
      </div>
    </footer>
  );
}
