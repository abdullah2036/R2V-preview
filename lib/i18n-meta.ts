import type { Metadata } from 'next';

/** generateMetadata for a page whose title differs by interface language. */
export const titled = (ar: string, en: string, extra: Metadata = {}) =>
  async ({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> =>
    ({ ...extra, title: (await params).lang === 'en' ? en : ar });
