import { Screen } from '@/components/preview/Screen';
import { titled } from '@/lib/i18n-meta';

export const generateMetadata = titled('العروض على فرصك', 'Offers on your opportunities');
export const dynamic = 'force-dynamic';

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  return <Screen id="offers" search={await searchParams} stamp={Date.now()} />;
}
