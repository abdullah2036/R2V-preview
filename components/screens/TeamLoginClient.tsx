'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { TeamLoginView } from '@/components/views/TeamLoginView';
import { useLang } from '@/components/ui/lang';
import { setRoleCookie } from '@/lib/preview/roles';

/** The preview has no team accounts: one tap opens the team console with sample data. */
export function TeamLoginClient() {
  const { t } = useLang();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const v = {
    title: t("لوحة الفريق", "Team console"), signup: false, done: false, busy, error: '',
    intro: t("هنا يراجع فريق Reject2Value العيّنات ويعتمد نتائج المختبر وينشر الفرص ويتابع الصفقات. في المعاينة تدخلها مباشرة ببيانات تجريبية.", "This is where the Reject2Value team reviews samples, approves lab results, publishes opportunities and follows deals. In the preview you go straight in, with sample data."),
    cta: busy ? t("لحظة…", "One moment…") : t("ادخل لوحة الفريق", "Enter the team console"),
    submit: (e?: React.SyntheticEvent) => {
      e?.preventDefault();
      if (busy) return;
      setBusy(true);
      setRoleCookie('admin');
      router.replace('/admin');
      router.refresh();
    },
    note: t("على المنصة الحقيقية تدخل اللوحة بكلمة مرور ورمز على بريد العمل، وتُفعَّل الحسابات بموافقة أحد أعضاء الفريق", "On the real platform the console needs a password and a code sent to your work email, and accounts are activated once a team member approves them"),
    altHref: '/signup', altLabel: t("أو استكشف كمنشأة أو شركة", "Or explore as a facility or a company"),
  };
  return <TeamLoginView v={v} />;
}
