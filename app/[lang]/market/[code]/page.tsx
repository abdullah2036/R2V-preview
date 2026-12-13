import type { Metadata } from 'next';
import { Screen } from '@/components/preview/Screen';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ code: string; lang: string }> }): Promise<Metadata> {
  const { code, lang } = await params;
  return { title: `${lang === 'en' ? 'Opportunity' : 'فرصة'} ${decodeURIComponent(code)}` };
}

export default async function Page({ params, searchParams }: { params: Promise<Record<string, string>>; searchParams: Promise<Record<string, string | undefined>> }) {
  const { lang: _lang, ...p } = await params;
  return <Screen id="opportunity" params={p} search={await searchParams} stamp={Date.now()} />;
}
