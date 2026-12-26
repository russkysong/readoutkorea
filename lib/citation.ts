export const SITE_URL = 'https://readoutkorea.russkysong.com';

/** The reader's own date, in both forms. */
const dateEn = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const dateIso = (d: Date) => d.toLocaleDateString('en-CA');

export type Citation = { prose: string; bibtex: string };

export function siteCitation(accessed: Date): Citation {
  return {
    prose: `readoutkorea. Global policy language in Korean law. ${SITE_URL}/ (accessed ${dateEn(accessed)}).`,
    bibtex: `@misc{readoutkorea,
  title        = {readoutkorea: How global policy language enters Korean law},
  author       = {{russkysong}},
  howpublished = {\\url{${SITE_URL}/}},
  year         = {${accessed.getFullYear()}},
  note         = {Recorded patterns with primary sources; accessed ${dateIso(accessed)}}
}`,
  };
}

export function patternCitation(p: { id: string; title: string; dateText?: string }, accessed: Date): Citation {
  const year = p.dateText?.match(/\d{4}/)?.[0] ?? String(accessed.getFullYear());
  const key = `readoutkorea-${p.id}`.replace(/[^a-zA-Z0-9-]/g, '');
  const title = p.title.replace(/[{}]/g, '');
  return {
    prose: `readoutkorea. “${title}”. Pattern ${p.id}. ${SITE_URL}/pattern/${p.id} (accessed ${dateEn(accessed)}).`,
    bibtex: `@misc{${key},
  title        = {${title}},
  author       = {{readoutkorea}},
  howpublished = {\\url{${SITE_URL}/pattern/${p.id}}},
  year         = {${year}},
  note         = {Pattern ${p.id}; accessed ${dateIso(accessed)}. Check the primary sources before reuse}
}`,
  };
}
