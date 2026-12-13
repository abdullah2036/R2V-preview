'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { SignupView } from '@/components/views/SignupView';
import { useTour } from '@/components/hooks/useTour';
import { useLang } from '@/components/ui/lang';
import { homeFor } from '@/lib/auth/guard';
import { setRoleCookie } from '@/lib/preview/roles';

const base = "font-family: inherit; text-align: start; cursor: pointer; border-radius: 24px; padding: 30px; display: flex; flex-direction: column; gap: 10px; align-items: flex-start; ";
const ON = base + 'background: linear-gradient(180deg, rgba(255,255,255,0.06), rgba(7,221,185,0.08)); border: 2px solid #1971E5; box-shadow: 0 16px 34px rgba(25,113,229,0.2);';
const OFF = base + 'background: rgba(255,255,255,0.06); border: 2px solid rgba(122,219,231,0.2); box-shadow: none;';

const OWNER_PAGES = ['/upload', '/owner', '/offers', '/device'];

/** The preview has no accounts: the visitor picks a side and explores it with sample data. */
export function SignupClient({ initialRole, next }: { initialRole: 'owner' | 'partner'; next?: string }) {
  const { t } = useLang();
  const router = useRouter();
  const tour = useTour();
  const [role, setRole] = useState(initialRole);
  const [busy, setBusy] = useState(false);

  const isOwner = role === 'owner';
  const fits = (p?: string) => !!p && (isOwner ? true : !OWNER_PAGES.some((o) => p === o || p.startsWith(o + '/') || p.startsWith(o + '?')));
  const enter = (e?: React.SyntheticEvent) => {
    e?.preventDefault();
    if (busy) return;
    setBusy(true);
    setRoleCookie(role);
    router.replace(fits(next) && !next!.startsWith('/admin') ? next! : homeFor(role));
    router.refresh();
  };

  const v = {
    isOwner, isPartner: !isOwner, ownerStyle: isOwner ? ON : OFF, partnerStyle: isOwner ? OFF : ON,
    pickOwner: () => setRole('owner'), pickPartner: () => setRole('partner'),
    ...tour,
    tipText: t("اختر كيف تريد أن تستكشف المنصة: منشأة لديها رجيع، أو شركة ومستثمر، ثم اضغط «ادخل» لتستمر الجولة معك", "Choose how you'd like to explore, as a facility with brine or as a company or investor, then press “Enter” to continue the tour"),
    kicker: t("معاينة · بلا حساب", "Preview · no account needed"),
    heading: t("كيف تريد أن تستكشف المنصة؟", "How would you like to explore?"),
    showRoles: true, showForm: false, showCode: false, isSignup: true, altAlways: true,
    note: t("لا تسجيل ولا بريد هنا: تستكشف بيانات تجريبية، وما تغيّره يبقى في متصفحك فقط", "No sign-up and no email here: you explore sample data, and whatever you change stays in this browser only"),
    f: { name: '', org: '', email: '', phone: '' }, set: () => () => {},
    box: () => ({}), busy, error: '', errorAction: null,
    cta: busy ? t("لحظة…", "One moment…") : isOwner ? t("ادخل كمنشأة لديها رجيع", "Enter as a facility with brine") : t("ادخل كشركة أو مستثمر", "Enter as a company or investor"),
    altLabel: t("أو استكشف لوحة فريق Reject2Value", "Or explore the Reject2Value team console"),
    submit: enter,
    toggleMode: (e: React.MouseEvent) => { e.preventDefault(); router.push('/team'); },
  };
  return <SignupView v={v} />;
}
