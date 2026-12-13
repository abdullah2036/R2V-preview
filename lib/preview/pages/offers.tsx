// Same data loading as the platform's app/[lang]/offers/page.tsx, run in the browser.
import { OffersClient } from '@/components/screens/OffersClient';
import { pageSession } from '@/lib/auth/guard';
import { userVals } from '@/components/ui/user';
import { serverLang } from '@/lib/i18n-server';
import { ownerOffers } from '@/lib/data/deals';

export default async function Page({ searchParams }: { searchParams: Promise<{ o?: string }> }) {
  const s = await pageSession('owner');
  const { o } = await searchParams;
  return <OffersClient user={userVals(s, await serverLang())} initial={await ownerOffers(s.uid)} focus={o ?? null} />;
}
