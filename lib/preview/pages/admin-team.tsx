// Same data loading as the platform's app/[lang]/admin/team/page.tsx, run in the browser.
import { TeamAdminClient } from '@/components/screens/TeamAdminClient';
import { pageSession } from '@/lib/auth/guard';
import { teamData } from '@/lib/auth/team';

export default async function Page() {
  const s = await pageSession('admin');
  const origin = window.location.origin;
  return <TeamAdminClient data={await teamData()} me={s.uid} signupUrl={`${origin}/team/signup`} />;
}
