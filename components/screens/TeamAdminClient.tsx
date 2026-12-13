'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { TeamAdminView } from '@/components/views/TeamAdminView';
import { postJson } from '@/components/ui/api';
import type { TeamData } from '@/lib/auth/team';
import { useLang } from '@/components/ui/lang';

const FMT_OPTS: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Riyadh' };
const FMT_AR = new Intl.DateTimeFormat('ar', FMT_OPTS), FMT_EN = new Intl.DateTimeFormat('en-GB', FMT_OPTS);

export function TeamAdminClient({ data, me, signupUrl }: { data: TeamData; me: string; signupUrl: string }) {
  const { t, en } = useLang();
  const fmt = en ? FMT_EN : FMT_AR;
  const router = useRouter();
  const [pending, setPending] = useState(data.pending);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const decide = async (id: string, name: string, approve: boolean) => {
    if (busy) return;
    if (approve && !window.confirm(t(`قبول ${name} في الفريق؟ سيتمكن من دخول لوحة الوسيط وكل بيانات المنصة.`, `Approve ${name} for the team? They will get access to the broker console and all platform data.`))) return;
    setBusy(true); setError('');
    const r = await postJson(`/api/admin/team/${encodeURIComponent(id)}/${approve ? 'approve' : 'reject'}`);
    setBusy(false);
    if (!r.ok) setError(r.error || t("تعذّر تنفيذ الطلب", "Couldn't complete the request"));
    setPending((list) => list.filter((p) => p.id !== id));
    router.refresh();
  };

  const v = {
    busy, error, signupUrl,
    pending: pending.map((p) => ({
      ...p, when: fmt.format(new Date(p.created_at)),
      approve: () => decide(p.id, p.name, true), reject: () => decide(p.id, p.name, false),
    })),
    members: data.members.map((m) => ({
      ...m, me: m.id === me, initial: m.name.trim().charAt(0) || '؟',
      seen: m.last_login_at ? t(`آخر دخول ${fmt.format(new Date(m.last_login_at))}`, `Last signed in ${fmt.format(new Date(m.last_login_at))}`) : t("لم يدخل بعد", "Hasn't signed in yet"),
    })),
  };
  return <TeamAdminView v={v} />;
}
