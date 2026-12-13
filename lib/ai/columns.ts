/**
 * Smart reading of plant spreadsheets: finds the header row, maps Arabic/English column names to platform
 * fields, converts units from the header (µS/cm, m³/h, g/L), parses numbers written as text (thousands
 * separators, Arabic digits) and flags rows that need attention. Runs in the browser and on the server.
 */

export type Field =
  | 'sample_id' | 'date' | 'mg' | 'ca' | 'na' | 'k' | 'cl' | 'so4' | 'hco3'
  | 'ec' | 'feed_ec' | 'ph' | 'temp' | 'recovery' | 'flow' | 'notes' | 'lab_name';

export const FIELD_LABELS: Record<Field, string> = {
  sample_id: 'رقم العيّنة', date: 'تاريخ أخذ العيّنة', mg: 'مغنيسيوم', ca: 'كالسيوم', na: 'صوديوم', k: 'بوتاسيوم',
  cl: 'كلوريد', so4: 'كبريتات', hco3: 'بيكربونات', ec: 'الموصلية', feed_ec: 'موصلية مياه التغذية', ph: 'الرقم الهيدروجيني',
  temp: 'درجة الحرارة', recovery: 'نسبة الاسترداد', flow: 'التدفق اليومي', notes: 'ملاحظات', lab_name: 'اسم المختبر',
};
export const FIELD_LABELS_EN: Record<Field, string> = {
  sample_id: 'Sample ID', date: 'Sampling date', mg: 'Magnesium', ca: 'Calcium', na: 'Sodium', k: 'Potassium',
  cl: 'Chloride', so4: 'Sulfate', hco3: 'Bicarbonate', ec: 'Conductivity', feed_ec: 'Feed water conductivity', ph: 'pH',
  temp: 'Temperature', recovery: 'Recovery rate', flow: 'Daily flow', notes: 'Notes', lab_name: 'Lab name',
};
/** English for the row checks below. */
export const ROW_MESSAGES_EN: Record<string, string> = {
  'قيمة سالبة، صحّحها أو استبعد الصف': 'Negative value. Fix it or leave the row out',
  'أدخل قيمة المغنيسيوم أو احذف الصف': 'Enter a magnesium value or remove the row',
  'يبدو أن الوحدة g/L، هل نحوّلها إلى mg/L؟': 'This looks like g/L. Convert it to mg/L?',
};
export const CORE_FIELDS: Field[] = ['sample_id', 'date', 'mg', 'ca', 'ec', 'flow'];
export const NUMERIC_FIELDS: Field[] = ['mg', 'ca', 'na', 'k', 'cl', 'so4', 'hco3', 'ec', 'feed_ec', 'ph', 'temp', 'recovery', 'flow'];

/** Template columns (downloadable template + sample file). */
export const TEMPLATE_HEADERS = ['Sample ID', 'Date', 'Mg (mg/L)', 'Ca (mg/L)', 'EC (mS/cm)', 'Flow m3/d', 'Notes', 'Lab name',
  'Na (mg/L)', 'Cl (mg/L)', 'SO4 (mg/L)', 'pH', 'Temp (C)', 'Feed EC (mS/cm)', 'Recovery (%)'];

const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩', FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';

function arabicNorm(s: string): string {
  return s
    .replace(/[ً-ٰٟـ]/g, '')
    .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
}

const UNIT_RE = /(mg\s*\/\s*l|ppm|m\s*s\s*\/\s*cm|[µμu]\s*s\s*\/\s*cm|d\s*s\s*\/\s*m|m[3³]\s*\/\s*(d|day|h|hr|hour)|ملغم?\s*\/\s*لتر|م[3³]\s*\/\s*(يوم|ساعه)|%|٪|°\s*[cf])/gi;

/** Header -> comparable key: lowercase, no units/parentheses/diacritics, Arabic "ال" stripped. */
export function headerKey(h: unknown): string {
  let s = String(h ?? '').toLowerCase();
  s = s.replace(/\([^)]*\)|\[[^\]]*\]/g, ' ');
  s = arabicNorm(s).replace(UNIT_RE, ' ');
  s = s.replace(/[^a-z0-9؀-ۿ+]+/g, ' ').trim();
  return s.split(/\s+/).map((w) => (w.length > 3 && w.startsWith('ال') ? w.slice(2) : w)).join(' ');
}

const SYN: [Field, string[]][] = [
  ['feed_ec', ['feed ec', 'ec feed', 'feed conductivity', 'feed cond', 'موصليه تغذيه', 'موصليه مياه تغذيه', 'ec تغذيه']],
  ['sample_id', ['sample id', 'sampleid', 'sample', 'sample no', 'sample number', 'sample code', 'id', 'رقم عينه', 'عينه', 'رمز عينه', 'رقم']],
  ['date', ['date', 'sampling date', 'sample date', 'datetime', 'time', 'تاريخ', 'تاريخ اخذ عينه', 'تاريخ عينه', 'يوم']],
  ['mg', ['mg', 'mg2+', 'mg2', 'magnesium', 'mg ise', 'مغنيسيوم', 'ماغنسيوم', 'مغنيزيوم']],
  ['ca', ['ca', 'ca2+', 'ca2', 'calcium', 'كالسيوم']],
  ['na', ['na', 'na+', 'sodium', 'صوديوم']],
  ['k', ['k', 'k+', 'potassium', 'بوتاسيوم']],
  ['cl', ['cl', 'cl-', 'chloride', 'كلوريد', 'كلورايد']],
  ['so4', ['so4', 'so42-', 'sulfate', 'sulphate', 'كبريتات']],
  ['hco3', ['hco3', 'hco3-', 'bicarbonate', 'بيكربونات']],
  ['ec', ['ec', 'reject ec', 'ec reject', 'conductivity', 'cond', 'electrical conductivity', 'موصليه', 'توصيليه', 'موصليه رجيع', 'توصيل كهربائي']],
  ['ph', ['ph', 'reject ph', 'رقم هيدروجيني', 'اس هيدروجيني', 'حموضه']],
  ['temp', ['temp', 'temperature', 't', 'درجه حراره', 'حراره']],
  ['recovery', ['recovery', 'recovery rate', 'نسبه استرداد', 'استرداد']],
  ['flow', ['flow', 'reject flow', 'flowrate', 'flow rate', 'daily flow', 'تدفق', 'تدفق يومي', 'تدفق رجيع', 'كميه يوميه']],
  ['notes', ['notes', 'note', 'comment', 'comments', 'remarks', 'ملاحظات', 'ملاحظه']],
];
const SYN_KEYS: [Field, Set<string>][] = SYN.map(([f, list]) => [f, new Set(list.map(headerKey))]);

function matchHeader(h: unknown): Field | null {
  const k = headerKey(h);
  if (!k) return null;
  for (const [f, keys] of SYN_KEYS) if (keys.has(k)) return f;
  return null;
}

export interface Mapping { mapping: (Field | null)[]; matched: number; total: number }

export function mapColumns(headers: unknown[]): Mapping {
  const used = new Set<Field>();
  const mapping = headers.map((h) => {
    const f = matchHeader(h);
    if (!f || used.has(f)) return null;
    used.add(f);
    return f;
  });
  return { mapping, matched: mapping.filter(Boolean).length, total: headers.filter((h) => String(h ?? '').trim()).length };
}

/** "2,640" · "٢٬٦٤٠" · "98,6" · 2640 -> number; blanks and placeholders -> null. */
export function toNumber(v: unknown): number | null {
  if (typeof v === 'number') return Number.isFinite(v) ? v : null;
  if (v === null || v === undefined) return null;
  let s = String(v).trim();
  if (!s || /^(-|—|n\/?a|na|null|فارغ[هة]?|لا يوجد)$/i.test(s)) return null;
  s = s.replace(/[٠-٩]/g, (d) => String(AR_DIGITS.indexOf(d))).replace(/[۰-۹]/g, (d) => String(FA_DIGITS.indexOf(d)));
  s = s.replace(/٫/g, '.').replace(/[٬\s ]/g, '');
  if (/^-?\d+,\d{1,2}$/.test(s)) s = s.replace(',', '.');
  else s = s.replace(/,/g, '');
  s = s.replace(/[^\d.eE+-]/g, '');
  if (!s || !/\d/.test(s)) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

/** Date cell (Date, Excel serial, ISO or dd/mm/yyyy text) -> YYYY-MM-DD, else null. */
export function toDate(v: unknown): string | null {
  if (v instanceof Date && !Number.isNaN(v.getTime())) return v.toISOString().slice(0, 10);
  if (typeof v === 'number' && v > 20000 && v < 80000) {
    return new Date(Math.round((v - 25569) * 86400 * 1000)).toISOString().slice(0, 10);
  }
  const s = String(v ?? '').trim();
  if (!s) return null;
  let m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/);
  if (m) return `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`;
  m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})/);
  if (m) return `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
  const t = Date.parse(s);
  return Number.isNaN(t) ? null : new Date(t).toISOString().slice(0, 10);
}

function unitFactor(field: Field, header: string): number {
  const h = String(header).toLowerCase();
  if (field === 'ec' || field === 'feed_ec') return /[µμu]\s*s\s*\/\s*cm|micro|ميكرو/.test(h) ? 0.001 : 1;
  if (field === 'flow') return /m[3³]\s*\/\s*(h|hr|hour)|\/\s*ساع/.test(h) ? 24 : 1;
  if (['mg', 'ca', 'na', 'k', 'cl', 'so4', 'hco3'].includes(field)) return /(^|[^m])g\s*\/\s*l/.test(h.replace(/mg\s*\/\s*l/g, '')) ? 1000 : 1;
  return 1;
}

export type RowStatus = 'valid' | 'warning' | 'error';
export interface ParsedRow {
  line: number;
  values: Partial<Record<Field, number | string | null>>;
  status: RowStatus;
  message?: string;
  fix?: Partial<Record<Field, number>>;
}
export interface ParsedSheet extends Mapping {
  headerRow: number;
  headers: string[];
  rows: ParsedRow[];
  counts: Record<RowStatus, number>;
  notes: string[];
}

const isBlank = (row: unknown[]) => !row || row.every((c) => c === null || c === undefined || String(c).trim() === '');
const median = (xs: number[]) => {
  if (!xs.length) return NaN;
  const s = [...xs].sort((a, b) => a - b);
  return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};

/**
 * Parse a sheet given as rows of cells. `overrides` maps a column index to a field (or null to ignore),
 * for columns the user mapped by hand.
 */
export function parseSheet(sheet: unknown[][], overrides: Record<number, Field | null> = {}): ParsedSheet {
  let headerRow = -1;
  for (let i = 0; i < Math.min(sheet.length, 15); i++) {
    const row = sheet[i] || [];
    if (isBlank(row)) continue;
    const m = mapColumns(row);
    if (m.matched >= 2 && m.mapping.some((f) => f === 'mg' || f === 'ec' || f === 'flow')) { headerRow = i; break; }
  }
  if (headerRow < 0) headerRow = sheet.findIndex((r) => !isBlank(r || []));
  const headers = (sheet[headerRow] || []).map((h) => String(h ?? '').trim());
  const base = mapColumns(headers);
  const mapping = headers.map((_, i) => (i in overrides ? overrides[i] : base.mapping[i]));
  const notes: string[] = [];
  const factors = mapping.map((f, i) => (f ? unitFactor(f, headers[i]) : 1));
  mapping.forEach((f, i) => {
    if (!f) return;
    if (factors[i] === 0.001) notes.push(`الموصلية في عمود «${headers[i]}» بوحدة µS/cm، حوّلناها تلقائيًا إلى mS/cm`);
    if (factors[i] === 24) notes.push(`التدفق في عمود «${headers[i]}» بالساعة، حوّلناه تلقائيًا إلى m³ يوميًا`);
    if (factors[i] === 1000) notes.push(`عمود «${headers[i]}» بوحدة g/L، حوّلناه تلقائيًا إلى mg/L`);
  });

  const rows: ParsedRow[] = [];
  for (let r = headerRow + 1; r < sheet.length; r++) {
    const cells = sheet[r] || [];
    if (isBlank(cells)) continue;
    const values: ParsedRow['values'] = {};
    mapping.forEach((f, i) => {
      if (!f) return;
      const cell = cells[i];
      if (f === 'date') values.date = toDate(cell);
      else if (f === 'sample_id' || f === 'notes' || f === 'lab_name') values[f] = cell === undefined || cell === null ? null : String(cell).trim() || null;
      else {
        let n = toNumber(cell);
        if (n !== null) n *= factors[i];
        if (f === 'recovery' && n !== null && n > 1) n /= 100;
        values[f] = n;
      }
    });
    rows.push({ line: r + 1, values, status: 'valid' });
  }

  // per-column medians to spot rows entered in g/L among mg/L rows
  const med: Partial<Record<Field, number>> = {};
  for (const f of ['mg', 'ca', 'na', 'cl', 'so4'] as Field[]) {
    med[f] = median(rows.map((x) => x.values[f]).filter((v): v is number => typeof v === 'number' && v > 0));
  }
  for (const row of rows) {
    const v = row.values;
    const negative = NUMERIC_FIELDS.some((f) => typeof v[f] === 'number' && (v[f] as number) < 0);
    if (negative) { row.status = 'error'; row.message = 'قيمة سالبة، صحّحها أو استبعد الصف'; continue; }
    if (typeof v.mg !== 'number') { row.status = 'error'; row.message = 'أدخل قيمة المغنيسيوم أو احذف الصف'; continue; }
    const fix: Partial<Record<Field, number>> = {};
    for (const f of ['mg', 'ca', 'na', 'cl', 'so4'] as Field[]) {
      const x = v[f], m = med[f];
      if (typeof x === 'number' && m && Number.isFinite(m) && x > 0 && x < m / 50) {
        const scaled = Math.round(x * 1000 * 1000) / 1000;
        if (scaled > m / 2 && scaled < m * 2) fix[f] = scaled;
      }
    }
    if (Object.keys(fix).length) { row.status = 'warning'; row.fix = fix; row.message = 'يبدو أن الوحدة g/L، هل نحوّلها إلى mg/L؟'; }
  }
  const counts = { valid: 0, warning: 0, error: 0 } as Record<RowStatus, number>;
  for (const r of rows) counts[r.status]++;
  return { headerRow, headers, mapping, matched: mapping.filter(Boolean).length, total: base.total, rows, counts, notes };
}

/** Apply the suggested unit fixes; drop rows that still have errors. */
export function applyFixes(rows: ParsedRow[]): ParsedRow[] {
  return rows
    .filter((r) => r.status !== 'error')
    .map((r) => (r.fix ? { ...r, values: { ...r.values, ...r.fix }, status: 'valid' as const, fix: undefined, message: undefined } : r));
}
