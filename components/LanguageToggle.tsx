'use client';

import { useLocale } from '@/lib/locale-context';

/** Names the other language, in that language. */
export function LanguageToggle() {
  const { isEnglish, setLocale } = useLocale();
  return (
    <button
      type="button"
      lang={isEnglish ? 'ko' : 'en'}
      onClick={() => setLocale(isEnglish ? 'bilingual' : 'english')}
      className="shrink-0 whitespace-nowrap py-2 text-[0.9375rem] text-ink-400"
    >
      {isEnglish ? '한국어' : 'English'}
    </button>
  );
}
