import { Screen } from '@/components/preview/Screen';
import { titled } from '@/lib/i18n-meta';

export const generateMetadata = titled('التحقق المخبري', 'Lab verification', { robots: { index: false, follow: false } });
export const dynamic = 'force-dynamic';

export default async function Page({ params, searchParams }: { params: Promise<Record<string, string>>; searchParams: Promise<Record<string, string | undefined>> }) {
  return <Screen id="admin-verify" params={await params} search={await searchParams} stamp={Date.now()} />;
}
