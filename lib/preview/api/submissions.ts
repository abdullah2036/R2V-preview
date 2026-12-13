// Same handler as the platform's app/api/submissions/route.ts, run in the browser.
import { NextResponse } from '@/lib/preview/next-server';
import { route, readJson, requireRole } from '@/lib/auth/guard';
import { createSubmission, listSubmissions } from '@/lib/data/submissions';


export const POST = route(async (req: Request) => {
  const s = await requireRole('owner');
  const body = await readJson<{ rows: unknown; source?: string; fileName?: string }>(req);
  const source = body.source === 'manual' ? 'manual' : body.source === 'sensor' ? 'sensor' : 'excel';
  const { code, analysis } = await createSubmission(s.uid, { rows: body.rows, source, fileName: body.fileName?.slice(0, 200) });
  return NextResponse.json({ ok: true, code, rvi: analysis.rvi });
});

export const GET = route(async () => {
  const s = await requireRole('owner');
  const list = await listSubmissions(s.uid);
  return NextResponse.json({ ok: true, submissions: list.map(({ code, rvi, status, created_at, row_count }) => ({ code, rvi, status, created_at, row_count })) });
});
