import { PricingView } from '@/components/views/PricingView';
import { titled } from '@/lib/i18n-meta';

export const generateMetadata = titled('الأسعار والباقات', 'Pricing and plans');

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  return <PricingView v={{ lang: (await params).lang }} />;
}
