import type { Metadata } from 'next';
import ChangelogContent from './ChangelogContent';
import { OG_IMAGE } from '@/lib/og-image';

export const metadata: Metadata = {
  title: 'Changelog | readoutkorea',
  description: 'Dated changes to the readoutkorea corpus and site.',
  alternates: { types: { 'application/rss+xml': 'https://readoutkorea.russkysong.com/feed.xml' } },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Changelog | readoutkorea',
    description: 'Dated changes to the readoutkorea corpus and site.',
  },
};

export default function ChangelogPage() {
  return <ChangelogContent />;
}
