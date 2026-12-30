'use client';

import dynamic from 'next/dynamic';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLocale } from '@/lib/locale-context';
import { PolicyTable } from '@/components/PolicyTable';
import TrackerOverview from '@/components/TrackerOverview';
import EpistemicBanner from '@/components/EpistemicBanner';
import PageHeader from '@/components/PageHeader';
import { usePatternList } from '@/lib/use-pattern-list';
import { ListSkeleton } from '@/components/SkeletonCard';
import type { LawEntry } from '@/lib/law-index';

function TabLoading({ label }: { label: string }) {
  return (
    <ListSkeleton label={label} className="min-h-[400px]" />
  );
}

// Tab-gated heavy views — loaded on demand so recharts stays out of first load.
const IdeaOrigins = dynamic(() => import('@/components/BodyGrid').then(m => m.IdeaOrigins), {
  ssr: false,
  loading: () => <TabLoading label="Loading chart…" />,
});

const PatternTimeline = dynamic(() => import('@/components/PatternTimeline').then(m => m.PatternTimeline), {
  ssr: false,
  loading: () => <TabLoading label="Loading timeline…" />,
});

const MinistryOrigins = dynamic(() => import('@/components/BodyGrid').then(m => m.MinistryOrigins), {
  ssr: false,
  loading: () => <TabLoading label="Loading chart…" />,
});

type TrackerTab = 'overview' | 'database' | 'map' | 'network' | 'timeline';

const TABS: Array<{ id: TrackerTab; labelEn: string; labelKo: string }> = [
  { id: 'database', labelEn: 'List', labelKo: '목록' },
  { id: 'timeline', labelEn: 'Timeline', labelKo: '타임라인' },
  { id: 'overview', labelEn: 'Overview', labelKo: '개요' },
  { id: 'map', labelEn: 'Where ideas came from', labelKo: '어디에서 왔나' },
  { id: 'network', labelEn: 'Global bodies and ministries', labelKo: '국제기구와 부처' },
];

function TabIntro({ titleEn, titleKo, descEn, descKo }: { titleEn: string; titleKo: string; descEn: string; descKo: string }) {
  const { isEnglish } = useLocale();
  return (
    <div className="mb-6">
      <h2 className="section-title">{isEnglish ? titleEn : titleKo}</h2>
      <p className="mt-1 max-w-2xl text-sm text-ink-500">{isEnglish ? descEn : descKo}</p>
    </div>
  );
}

/** The address decides the view, so a view can be linked to and survives going back. */
function ViewFromAddress({ onView }: { onView: (view: TrackerTab) => void }) {
  const asked = useSearchParams().get('view');
  useEffect(() => {
    onView(TABS.find((t) => t.id === asked)?.id ?? 'database');
  }, [asked, onView]);
  return null;
}

export default function TrackerContent({ laws }: { laws: LawEntry[] }) {
  const { isEnglish } = useLocale();
  const { patterns, loading } = usePatternList();
  const [activeTab, setActiveTab] = useState<TrackerTab>('database');

  const [category, setCategory] = useState<string>();

  const open = (view: TrackerTab) => {
    const params = new URLSearchParams();
    const area = new URLSearchParams(window.location.search).get('category');
    if (view !== 'database') params.set('view', view);
    if (area) params.set('category', area);
    window.history.replaceState({}, '', params.size ? `/tracker?${params}` : '/tracker');
    setCategory(area ?? undefined);
    setActiveTab(view);
  };

  const browse = (id: string) => {
    window.history.replaceState({}, '', `/tracker?category=${id}`);
    setCategory(id);
    setActiveTab('database');
  };

  return (
    <div className="pb-16 sm:pb-20">
      <Suspense fallback={null}>
        <ViewFromAddress onView={setActiveTab} />
      </Suspense>
      <PageHeader crumb={isEnglish ? 'All patterns' : '전체 패턴'} title={isEnglish ? 'All patterns' : '전체 패턴'}>
        <p>
          {isEnglish
            ? `${loading ? 'All' : `All ${patterns.length}`} recorded cases in which wording or concepts from a global body reappear in a Korean statute, rule or plan.`
            : `글로벌 기관의 문구나 개념이 한국 법령·규칙·계획에 다시 나타난 ${loading ? '' : `${patterns.length}건의 `}기록입니다.`}
        </p>
      </PageHeader>

      <div className="page">
        <div className="mb-6 flex gap-x-6 overflow-x-auto border-b border-ink-800 scrollbar-hide" role="tablist" aria-label={isEnglish ? 'Ways to view the patterns' : '보기 방식'}>
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => open(tab.id)}
              className="tab min-h-[44px]"
            >
              {isEnglish ? tab.labelEn : tab.labelKo}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && <TrackerOverview onBrowse={browse} />}

        {activeTab === 'database' && (
          <>
            <EpistemicBanner compact dismissKey="pe-tracker-epistemic-v1" />
            <Suspense fallback={<TabLoading label="Loading database…" />}>
              <PolicyTable seedCategory={category} laws={laws} />
            </Suspense>
          </>
        )}

        {activeTab === 'map' && (
          <section>
            <TabIntro
              titleEn="Where ideas came from"
              titleKo="어디에서 왔나"
              descEn="Which global bodies stand behind each topic. The numbers are patterns, and red marks the main body in a topic. Select a number to see its patterns."
              descKo="주제마다 어느 국제기구가 바탕이 되었는지 보여줍니다. 숫자는 패턴 수이고, 빨간색은 그 주제의 중심 기구입니다. 숫자를 선택하면 패턴이 나옵니다."
            />
            <IdeaOrigins />
          </section>
        )}

        {activeTab === 'network' && (
          <section>
            <TabIntro
              titleEn="Global bodies and ministries"
              titleKo="국제기구와 부처"
              descEn="Which global bodies appear in the patterns of each Korean ministry. The numbers are patterns, and red marks the main body for a ministry. Select a number to see its patterns."
              descKo="한국 부처마다 어느 국제기구와 이어지는지 보여줍니다. 숫자는 패턴 수이고, 빨간색은 그 부처의 중심 기구입니다. 숫자를 선택하면 패턴이 나옵니다."
            />
            <MinistryOrigins />
          </section>
        )}

        {activeTab === 'timeline' && <PatternTimeline />}
      </div>
    </div>
  );
}
