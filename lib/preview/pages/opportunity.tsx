// Same data loading as the platform's app/[lang]/market/[code]/page.tsx, run in the browser.
import { notFound } from 'next/navigation';
import { after } from '@/lib/preview/next-server';
import { OppClient } from '@/components/screens/OppClient';
import { getSession } from '@/lib/auth/guard';
import { userVals, visitorVals } from '@/components/ui/user';
import { serverLang } from '@/lib/i18n-server';
import { getOpportunity, countView } from '@/lib/data/deals';

export default async function Page({ params }: { params: Promise<{ code: string }> }) {
  const code = decodeURIComponent((await params).code);
  const s = await getSession();
  const o = await getOpportunity(code, s);
  if (!o) notFound();
  // count the view after the page has been sent, so it never delays it
  if (!o.isOwner && s?.role !== 'admin') after(() => countView(code).catch(() => {}));
  const user = s ? userVals(s, await serverLang()) : visitorVals(await serverLang());
  return <OppClient user={user} signedIn={!!s} role={s?.role ?? null} initial={o} />;
}
