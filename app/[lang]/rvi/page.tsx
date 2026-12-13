import { RVIView } from '@/components/views/RVIView';
import { titled } from '@/lib/i18n-meta';

export const generateMetadata = titled('كيف نحسب RVI', 'How RVI works');

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  return <RVIView v={{ lang: (await params).lang }} />;
}
