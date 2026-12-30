import { createElement, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import EchoEvidenceBriefSSR from '@/components/EchoEvidenceBriefSSR';
import PatternDetailClient from '@/app/pattern/[id]/PatternDetailClient';
import { archivedSnapshot, getEnrichedPattern } from '@/lib/pattern-enrichment';
import { buildEchoEvidenceBrief } from '@/lib/echo-evidence-brief';
import { calculateEchoStrength } from '@/lib/pattern-relationships';
import { LocaleProvider } from '@/lib/locale-context';

function withLocale(ui: ReactElement) {
  return createElement(LocaleProvider, null, ui);
}

describe('pattern detail render (real EnrichedPattern)', () => {
  it('groups multiple WHO sources as global independently of the origin count', () => {
    const pattern = getEnrichedPattern('who-abortion-care-medical-1')!;
    const { container } = render(withLocale(createElement(PatternDetailClient, { id: pattern.id, pattern })));
    const aside = container.querySelector('aside')!;
    const globalGroup = within(aside).getByText('Global').parentElement!;
    const koreanGroup = within(aside).getByText('Korean').parentElement!;
    expect(within(globalGroup).getByRole('link', { name: /WHO Recommendations/ })).toBeInTheDocument();
    expect(within(koreanGroup).queryByRole('link', { name: /WHO Recommendations/ })).not.toBeInTheDocument();
    expect(within(koreanGroup).getByRole('link', { name: /NHRCK recommendation/ })).toBeInTheDocument();
  });
  it.each([['un-crc-1', 'A'], ['cedaw-gender-1', 'A'], ['imo-ghg-shipping-1', 'C']])('shows the grade of %s, which has matched wording but no similarity score', (id, tier) => {
    const pattern = getEnrichedPattern(id)!;
    expect(pattern.confidenceTier).toBe(tier);
    const { container } = render(withLocale(createElement(PatternDetailClient, { id, pattern })));
    expect(container.textContent).toContain(`Tier ${tier}`);
    expect(container.textContent).not.toContain('No matched wording has been recorded');
  });
  it('shows grade D, with the reason, when no wording is matched', () => {
    const pattern = getEnrichedPattern('un-plastics-1')!;
    const { container } = render(withLocale(createElement(PatternDetailClient, { id: pattern.id, pattern })));
    expect(container.textContent).toContain('Tier D');
    expect(container.textContent).toContain('No matched wording has been recorded');
  });
  it('links the CEDAW pattern to the Framework Act on Gender Equality and its archived copy', () => {
    const pattern = getEnrichedPattern('cedaw-gender-1')!;
    const { container } = render(withLocale(createElement(PatternDetailClient, { id: pattern.id, pattern })));
    const links = [...container.querySelectorAll('a')].map((a) => decodeURIComponent(a.getAttribute('href') ?? ''));
    expect(links).toContain('https://www.law.go.kr/법령/양성평등기본법');
    expect(decodeURIComponent(archivedSnapshot(pattern.koreanSource)!)).toMatch(/\/법령\/양성평등기본법$/);
    expect(links.some((l) => l.includes('정보통신망'))).toBe(false);
  });
  it('EchoEvidenceBriefSSR emits verbatim quotes in static HTML for cbdc-1', () => {
    const pattern = getEnrichedPattern('cbdc-1')!;
    const brief = buildEchoEvidenceBrief(pattern);
    expect(brief.hasContent).toBe(true);
    expect(brief.globalQuote!.quote.length).toBeGreaterThanOrEqual(100);

    const html = renderToStaticMarkup(createElement(EchoEvidenceBriefSSR, { pattern }));
    expect(html).toContain('data-ssr-echo-brief="true"');
    expect(html).toContain('the BIS is pleased to provide advice to the Bank of Korea');
    expect(html).toContain('예금 토큰과 같은 다양한 민간 디지털 통화');
  });

  it('EchoEvidenceBriefSSR includes X discourse section for cbdc-1 (discovery only)', () => {
    const pattern = getEnrichedPattern('cbdc-1')!;
    const html = renderToStaticMarkup(createElement(EchoEvidenceBriefSSR, { pattern }));
    expect(html).toContain('X / discourse discovery leads');
    expect(html).toContain('not tier evidence');
  });

  it('PatternDetailClient renders server brief slot without line-clamp-6', () => {
    const pattern = getEnrichedPattern('cbdc-1')!;
    const ssrBrief = createElement(EchoEvidenceBriefSSR, { pattern });
    const { container } = render(
      withLocale(
        createElement(PatternDetailClient, {
          id: 'cbdc-1',
          pattern,
          evidenceBrief: ssrBrief,
          echoStrength: calculateEchoStrength(pattern),
          categoryLabelEn: 'Finance',
          categoryLabelKo: '금융',
        }),
      ),
    );

    expect(container.innerHTML).not.toContain('line-clamp-6');
    const scoped = within(screen.getByTestId('echo-evidence-brief'));
    expect(scoped.getByRole('heading', { name: /Echo Evidence Brief/i })).toBeInTheDocument();
    expect(scoped.getByText(/the BIS is pleased to provide advice to the Bank of Korea/i)).toBeInTheDocument();
    expect(scoped.getAllByText(/예금 토큰/i).length).toBeGreaterThanOrEqual(1);
  });
});
