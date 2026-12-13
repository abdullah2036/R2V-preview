import { Screen } from '@/components/preview/Screen';
import { titled } from '@/lib/i18n-meta';

export const generateMetadata = titled('نتيجة التحليل', 'Analysis results');
export const dynamic = 'force-dynamic';

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  return <Screen id="owner" search={await searchParams} stamp={Date.now()} />;
}
