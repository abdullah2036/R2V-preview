// Same data loading as the platform's app/[lang]/admin/page.tsx, run in the browser.
import { AdminClient } from '@/components/screens/AdminClient';
import { pageSession } from '@/lib/auth/guard';
import { userVals } from '@/components/ui/user';
import { serverLang } from '@/lib/i18n-server';
import { pipelineData } from '@/lib/data/pipeline';

export default async function Page() {
  const s = await pageSession('admin');
  return <AdminClient user={userVals(s, await serverLang())} data={await pipelineData(await serverLang())} />;
}
