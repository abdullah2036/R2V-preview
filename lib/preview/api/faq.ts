// Same handler as the platform's app/api/faq/route.ts, run in the browser.
import { NextResponse } from '@/lib/preview/next-server';
import { route, readJson } from '@/lib/auth/guard';
import { query } from '@/lib/db';
import { sendLater, teamEmail } from '@/lib/email/send';
import { tpl } from '@/lib/email/templates';

/** Questions the landing-page bot could not answer: saved and forwarded to the team. */
export const POST = route(async (req: Request) => {
  const { question } = await readJson<{ question: string }>(req);
  const q = String(question ?? '').trim().slice(0, 400);
  if (q.length < 2) return NextResponse.json({ ok: false, error: 'السؤال قصير جدًا' }, { status: 400 });
  const recent = await query<{ c: number }>(`select count(*)::int as c from faq_questions where created_at > now() - interval '1 minute'`);
  if ((recent[0]?.c ?? 0) > 20) return NextResponse.json({ ok: true });
  await query(`insert into faq_questions (question) values ($1)`, [q]);
  const lastHour = await query<{ c: number }>(`select count(*)::int as c from faq_questions where created_at > now() - interval '1 hour'`);
  if ((lastHour[0]?.c ?? 0) <= 10) await sendLater(tpl.faqQuestion(teamEmail(), q)); // at most 10 emails an hour
  return NextResponse.json({ ok: true });
});
