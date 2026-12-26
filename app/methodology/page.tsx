import type { Metadata } from 'next';
import MethodologyContent from './MethodologyContent';
import { gradeStats } from '@/lib/grade-stats';
import { OG_IMAGE } from '@/lib/og-image';

export const metadata: Metadata = {
  title: 'How we grade | readoutkorea',
  description: 'The three tests behind readoutkorea’s tiers A to D, what each test does not show, and how corrections are made.',
  openGraph: {
    images: [OG_IMAGE],
    title: 'How we grade | readoutkorea',
    description: 'The three tests behind readoutkorea’s tiers A to D, and what each does not show.',
  },
};

export default function MethodologyPage() {
  return <MethodologyContent stats={gradeStats()} />;
}
