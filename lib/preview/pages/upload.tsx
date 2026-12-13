// Same data loading as the platform's app/[lang]/upload/page.tsx, run in the browser.
import { UploadClient } from '@/components/screens/UploadClient';
import { pageSession } from '@/lib/auth/guard';
import { userVals } from '@/components/ui/user';
import { serverLang } from '@/lib/i18n-server';

export default async function Page() {
  const s = await pageSession('owner');
  return <UploadClient user={userVals(s, await serverLang())} />;
}
