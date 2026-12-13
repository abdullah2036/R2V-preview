import { TeamLoginClient } from '@/components/screens/TeamLoginClient';
import { titled } from '@/lib/i18n-meta';

export const generateMetadata = titled('لوحة الفريق', 'Team console', { robots: { index: false, follow: false } });

export default function Page() {
  return <TeamLoginClient />;
}
