/**
 * Demo data so every screen has something real on it: plants, partners, the four opportunities from the
 * design (OPP-009/014/017/021), samples at every pipeline stage, interests at every deal stage and one closed
 * deal. Everything goes through the same code paths as real users (analysis, lab approval, publishing, deal
 * transitions). Demo rows are flagged is_demo and use the reserved .invalid email TLD, so nothing is ever
 * emailed to them; `npm run seed -- --reset` removes them.
 */
import { query, one } from '@/lib/db';
import { setMailTransport } from '@/lib/email/send';
import { createSubmission, requestVerification, getSubmissionByCode } from './submissions';
import { approveLab, publish, saveLab, setDealValue } from './pipeline';
import { expressInterest, transition } from './deals';
import { tdsOf, type SampleRow } from '@/lib/ai/analyze';
import type { Session } from '@/lib/auth/session';

const DAY = 86400000;
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) - 0.5;

function rows(n: number, base: Partial<Record<'mg' | 'ca' | 'na' | 'cl' | 'so4' | 'ec' | 'flow', number>>, startDaysAgo: number): SampleRow[] {
  const t0 = Date.now() - startDaysAgo * DAY;
  return Array.from({ length: n }, (_, i) => ({
    sampleId: `RK-${1001 + i}`,
    sampledAt: new Date(t0 + Math.floor((i * 30) / n) * DAY).toISOString().slice(0, 10),
    mg: base.mg ? Math.round(base.mg * (1 + rnd() * 0.04)) : null,
    ca: base.ca ? Math.round(base.ca * (1 + rnd() * 0.04)) : null,
    na: base.na ? Math.round(base.na * (1 + rnd() * 0.03)) : null,
    cl: base.cl ? Math.round(base.cl * (1 + rnd() * 0.03)) : null,
    so4: base.so4 ? Math.round(base.so4 * (1 + rnd() * 0.03)) : null,
    ec: base.ec ? Math.round(base.ec * (1 + rnd() * 0.012) * 10) / 10 : null,
    flow: base.flow ? Math.round((base.flow * (1 + rnd() * 0.025)) / 10) * 10 : null,
  }));
}

async function demoUser(email: string, name: string, org: string, role: Session['role'], daysAgo: number, phone = '', title = ''): Promise<Session> {
  const u = await one<{ id: string }>(
    `insert into users (email, name, org_name, role, phone, job_title, is_demo, created_at) values ($1, $2, $3, $4, $5, $6, true, $7)
     on conflict (email) do update set is_demo = true returning id`,
    [email, name, org, role, phone, title, new Date(Date.now() - daysAgo * DAY).toISOString()]);
  return { uid: u!.id, role, name, org };
}

async function backdate(table: 'opportunities' | 'interests' | 'submissions', col: string, where: string, value: unknown, daysAgo: number) {
  await query(`update ${table} set ${col} = $2 where ${where} = $1`, [value, new Date(Date.now() - daysAgo * DAY).toISOString()]);
}

async function build() {
  // demo broker for lab decisions: no password, so it can never sign in
  const ADMIN = (await demoUser('team@reject2value.demo.invalid', 'جنى', 'فريق Reject2Value', 'admin', 130)).uid;
  // plants
  const west = await demoUser('west-coast@plants.demo.invalid', 'سعد', 'محطة تحلية · الساحل الغربي', 'owner', 120, '0500000001', 'مشغّل المحطة');
  const east = await demoUser('eastern@plants.demo.invalid', 'نورة', 'محطة تحلية · المنطقة الشرقية', 'owner', 110, '0500000002', 'مديرة الاستدامة');
  const yanbu = await demoUser('yanbu@plants.demo.invalid', 'ماجد', 'محطة تحلية · ينبع', 'owner', 40, '0500000003', 'مدير التشغيل');
  const jubail = await demoUser('jubail@plants.demo.invalid', 'هاني', 'محطة تحلية · الجبيل', 'owner', 100, '0500000004', 'مدير المحطة');
  const duba = await demoUser('duba@plants.demo.invalid', 'سلمان', 'محطة تحلية · ضباء', 'owner', 25, '0500000005');
  const jazan = await demoUser('jazan@plants.demo.invalid', 'أمل', 'محطة تحلية · جازان', 'owner', 30, '0500000006');
  // partners
  const chem = await demoUser('procurement@chem.demo.invalid', 'م. فهد', 'شركة الكيماويات الوطنية', 'partner', 90, '0550000001', 'مدير المشتريات');
  const mine = await demoUser('sourcing@mining.demo.invalid', 'م. سلطان', 'شركة التعدين العربية', 'partner', 95, '0550000002', 'مدير التوريد');
  const fund = await demoUser('deals@fund.demo.invalid', 'ريم', 'صندوق الاستدامة للاستثمار', 'partner', 60, '0550000003', 'مديرة الاستثمار');
  const agri = await demoUser('farms@agri.demo.invalid', 'عبدالله', 'مجموعة الأعلاف الزراعية', 'partner', 50, '0550000004', 'مدير المزارع');

  const make = async (owner: Session, base: Parameters<typeof rows>[1], daysAgo: number, n = 30) =>
    (await createSubmission(owner.uid, { rows: rows(n, base, daysAgo + 30), source: 'excel', fileName: 'عينات-المحطة.xlsx', isDemo: true, createdAt: new Date(Date.now() - daysAgo * DAY) })).code;

  // OPP-014 · magnesium · West Coast (the design's hero opportunity)
  const c14 = await make(west, { mg: 2640, ca: 820, ec: 98.6, flow: 12000 }, 22);
  await requestVerification(west.uid, c14);
  await approveLab(c14, { mg: 2700, ca: 832, ec: 97.9, recoveryPct: 85 }, ADMIN);
  await publish(c14, 'الساحل الغربي', ADMIN, { oppCode: 'OPP-014' });
  await backdate('opportunities', 'published_at', 'code', 'OPP-014', 12);

  // OPP-021 · irrigation water · Eastern Province (brackish plant)
  const c21 = await make(east, { mg: 120, ca: 400, na: 2500, cl: 4200, so4: 1500, ec: 16, flow: 20000 }, 26);
  await requestVerification(east.uid, c21);
  await approveLab(c21, { mg: 125, ca: 410, ec: 15.8, recoveryPct: null }, ADMIN);
  await publish(c21, 'المنطقة الشرقية', ADMIN, { oppCode: 'OPP-021' });
  await backdate('opportunities', 'published_at', 'code', 'OPP-021', 16);

  // OPP-009 · sodium chloride for industry · Yanbu
  const c09 = await make(yanbu, { mg: 2350, ca: 720, ec: 104, flow: 15000 }, 30);
  await requestVerification(yanbu.uid, c09);
  const a09 = (await approveLab(c09, { mg: 2380, ca: 728, ec: 103.2, recoveryPct: 82 }, ADMIN)).analysis;
  await publish(c09, 'ينبع', ADMIN, {
    oppCode: 'OPP-009', product: 'nacl', title: 'كلوريد الصوديوم للصناعة',
    figures: { k1: 'الملوحة', v1: `${Math.round(tdsOf(a09) / 1000)} g/L` },
  });
  await backdate('opportunities', 'published_at', 'code', 'OPP-009', 9);

  // OPP-017 · high-concentration magnesium · Jubail — closed deal
  const c17 = await make(jubail, { mg: 2480, ca: 760, ec: 99.5, flow: 14000 }, 45);
  await requestVerification(jubail.uid, c17);
  await approveLab(c17, { mg: 2520, ca: 770, ec: 98.8, recoveryPct: 86 }, ADMIN);
  await publish(c17, 'الجبيل', ADMIN, { oppCode: 'OPP-017', title: 'مغنيسيوم عالي التركيز' });
  await backdate('opportunities', 'published_at', 'code', 'OPP-017', 34);

  // deal rooms at every stage
  const i1 = await expressInterest(chem, 'OPP-014', 'نبحث عن مصدر ثابت لأملاح المغنيسيوم، ونرغب في تجربة أولية لمدة ٣ أشهر');
  await transition(i1.id, west, 'approve');                                   // NDA waiting for the company
  await expressInterest(fund, 'OPP-014', 'مهتمون بتمويل وحدة استخلاص في الموقع مقابل حصة من الإنتاج');   // waiting for the plant
  await expressInterest(agri, 'OPP-021', 'نرغب في تجربة مياه الري لمزارع الأعلاف، بدءًا بكمية محدودة');   // waiting for the plant
  const i4 = await expressInterest(mine, 'OPP-017', 'نحتاج مصدرًا محليًا ثابتًا للمغنيسيوم بعقد سنوي');
  await transition(i4.id, jubail, 'approve');
  await transition(i4.id, mine, 'sign');
  await transition(i4.id, mine, 'confirm');
  await transition(i4.id, jubail, 'confirm');                                 // closed deal
  await setDealValue(i4.id, 400000);                                          // 5 % → 20,000 SAR
  await query(`update opportunities set views = v from (values ('OPP-014', 128), ('OPP-021', 64), ('OPP-009', 31), ('OPP-017', 96)) as t(c, v) where code = c`);

  // samples still in the broker's pipeline
  const cDuba = await make(duba, { mg: 2580, ca: 800, ec: 97.8, flow: 10000 }, 3);
  await requestVerification(duba.uid, cDuba);                                 // new, waiting for the lab
  const cJazan = await make(jazan, { mg: 2450, ca: 780, ec: 98.2, flow: 11000 }, 6);
  await requestVerification(jazan.uid, cJazan);
  await saveLab(cJazan, { mg: 2170, ca: 760, ec: 97.5, recoveryPct: null }); // 13 % off: needs review
  await backdate('submissions', 'requested_at', 'code', cJazan, 3);
  void getSubmissionByCode;
}

/** Seed once per database. With `force`, seed whenever no demo records exist (CLI). Returns true if it seeded. */
export async function seedDemo(opts: { force?: boolean; build?: () => Promise<void> } = {}): Promise<boolean> {
  if (await one(`select 1 from users where is_demo limit 1`)) return false;
  const marked = await query(`insert into schema_migrations (name) values ('demo_seed') on conflict do nothing returning name`);
  if (!marked.length && !opts.force) return false;
  setMailTransport(async () => true); // seeding never emails anyone
  try {
    await (opts.build ?? build)();
  } catch (e) {
    // leave nothing half-done, and let the next server start try again
    await resetDemo();
    await query(`delete from schema_migrations where name = 'demo_seed'`);
    throw e;
  } finally {
    setMailTransport(null);
  }
  return true;
}

export async function resetDemo(): Promise<void> {
  await query(`delete from opportunities where is_demo`);
  await query(`delete from users where is_demo`);
}

/** Auto-seed on server start (instrumentation.ts) unless AUTO_SEED=false. */
export async function seedIfNeeded(): Promise<void> {
  if (process.env.AUTO_SEED === 'false') return;
  const did = await seedDemo();
  if (did) console.log('[seed] demo data created (set AUTO_SEED=false to disable, `npm run seed -- --reset` to remove)');
}
