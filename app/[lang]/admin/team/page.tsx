import { Screen } from '@/components/preview/Screen';
import { titled } from '@/lib/i18n-meta';

export const generateMetadata = titled('أعضاء الفريق', 'Team members', { robots: { index: false, follow: false } });
export const dynamic = 'force-dynamic';

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  return <Screen id="admin-team" search={await searchParams} stamp={Date.now()} />;
}
