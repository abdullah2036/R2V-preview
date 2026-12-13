// Same data loading as the platform's app/[lang]/owner/page.tsx, run in the browser.
import { redirect } from 'next/navigation';
import { OwnerClient } from '@/components/screens/OwnerClient';
import { pageSession } from '@/lib/auth/guard';
import { userVals } from '@/components/ui/user';
import { serverLang } from '@/lib/i18n-server';
import { getSubmission } from '@/lib/data/submissions';
import { offersPreview, pendingOffersCount, partnerCount, opportunityForSubmission, remeasureReason } from '@/lib/data/owner';

export default async function Page({ searchParams }: { searchParams: Promise<{ s?: string }> }) {
  const session = await pageSession('owner');
  const { s: code } = await searchParams;
  const sub = await getSubmission(session.uid, code ?? null);
  if (!sub) redirect(code ? '/owner' : '/upload');
  const [offers, badge, partners, opp, reason] = await Promise.all([
    offersPreview(session.uid), pendingOffersCount(session.uid), partnerCount(),
    opportunityForSubmission(sub.id), sub.status === 'remeasure' ? remeasureReason(sub.id) : Promise.resolve(null),
  ]);
  return (
    <OwnerClient
      user={userVals(session, await serverLang())}
      data={{
        code: sub.code, createdAt: new Date(sub.created_at).toISOString(), status: sub.status, analysis: sub.analysis,
        oppCode: opp?.code ?? null, remeasureReason: reason, partners, offers, offersBadge: badge,
      }}
    />
  );
}
