import { SignupClient } from '@/components/screens/SignupClient';
import { safeNext } from '@/lib/auth/next';
import { titled } from '@/lib/i18n-meta';

export const generateMetadata = titled('ابدأ المعاينة', 'Start the preview');

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  return <SignupClient initialRole={sp.role === 'partner' ? 'partner' : 'owner'} next={safeNext(sp.next) ?? undefined} />;
}
