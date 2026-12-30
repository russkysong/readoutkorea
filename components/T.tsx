'use client';

import type { ReactNode } from 'react';
import { useLocale } from '@/lib/locale-context';

/** One piece of text in the reader's language, for pages that render on the server. */
export function T({ en, ko }: { en: ReactNode; ko: ReactNode }) {
  const { isEnglish } = useLocale();
  return <>{isEnglish ? en : ko}</>;
}
