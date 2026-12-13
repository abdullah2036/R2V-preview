/** English for text the platform itself stored in Arabic (generated titles, regions, demo records, analysis notes).
 *  Text people typed in stays as they wrote it. Browser-safe. */

const EXACT: Record<string, string> = {
  // opportunity titles and products
  'مغنيسيوم قابل للاستخلاص بتدفق ثابت': 'Recoverable magnesium, steady flow',
  'مغنيسيوم عالي التركيز': 'High-concentration magnesium',
  'مياه ري بعد تحلية جزئية': 'Irrigation water from partial desalination',
  'كلوريد الصوديوم للصناعة': 'Industrial-grade sodium chloride',
  'استرداد المغنيسيوم': 'Magnesium recovery',
  'مغنيسيوم': 'Magnesium', 'كالسيوم': 'Calcium', 'كلوريد الصوديوم': 'Sodium chloride', 'مياه ري': 'Irrigation water',
  // regions
  'الساحل الغربي': 'West Coast', 'المنطقة الشرقية': 'Eastern Province', 'ينبع': 'Yanbu', 'الجبيل': 'Jubail', 'ضباء': 'Duba',
  'جازان': 'Jazan', 'الرياض': 'Riyadh', 'جدة': 'Jeddah', 'الدمام': 'Dammam', 'الخبر': 'Khobar', 'رابغ': 'Rabigh',
  'الشقيق': 'Shuqaiq', 'رأس الخير': 'Ras Al-Khair', 'الخفجي': 'Khafji', 'الوجه': 'Al Wajh', 'أملج': 'Umluj',
  'المنطقة الغربية': 'Western Region', 'المنطقة الجنوبية': 'Southern Region', 'الساحل الشرقي': 'East Coast',
  // demo organisations, people and roles
  'فريق Reject2Value': 'Reject2Value team',
  'شركة الكيماويات الوطنية': 'National Chemicals Co.', 'شركة التعدين العربية': 'Arabian Mining Co.',
  'صندوق الاستدامة للاستثمار': 'Sustainability Investment Fund', 'مجموعة الأعلاف الزراعية': 'Agri Feed Group',
  'جنى': 'Jana', 'سعد': 'Saad', 'نورة': 'Noura', 'ماجد': 'Majed', 'هاني': 'Hani', 'سلمان': 'Salman', 'أمل': 'Amal',
  'م. فهد': 'Eng. Fahad', 'م. سلطان': 'Eng. Sultan', 'ريم': 'Reem', 'عبدالله': 'Abdullah',
  'مشغّل المحطة': 'Plant operator', 'مديرة الاستدامة': 'Sustainability manager', 'مدير التشغيل': 'Operations manager',
  'مدير المحطة': 'Plant manager', 'مدير المشتريات': 'Procurement manager', 'مدير التوريد': 'Sourcing manager',
  'مديرة الاستثمار': 'Investment manager', 'مدير المزارع': 'Farms manager',
  'نبحث عن مصدر ثابت لأملاح المغنيسيوم، ونرغب في تجربة أولية لمدة ٣ أشهر': "We're looking for a steady source of magnesium salts and would like a 3-month initial trial",
  'مهتمون بتمويل وحدة استخلاص في الموقع مقابل حصة من الإنتاج': "We're interested in funding an on-site recovery unit in exchange for a share of the output",
  'نرغب في تجربة مياه الري لمزارع الأعلاف، بدءًا بكمية محدودة': "We'd like to trial the irrigation water on our feed farms, starting with a limited volume",
  'نحتاج مصدرًا محليًا ثابتًا للمغنيسيوم بعقد سنوي': 'We need a steady local source of magnesium on an annual contract',
  // opportunity figures
  'التركيز': 'Concentration', 'الكمية اليومية': 'Daily volume', 'الملوحة': 'Salinity',
  'منخفضة': 'Low', 'متوسطة': 'Medium', 'مرتفعة': 'High', 'منخفض': 'Low', 'متوسط': 'Medium', 'مرتفع': 'High',
  'دقة ISE · يُعالج بالتحقق المخبري': 'ISE accuracy · addressed by lab verification',
  'اشتراطات الري · تجارب ميدانية قبل الاستخدام': 'Irrigation rules · field trials before use',
  'عينات-المحطة.xlsx': 'plant-samples.xlsx',
  // analysis notes
  'تركيز المغنيسيوم ': 'Magnesium concentration of ',
  '، قريب من تركيزه في مياه البحر': ', close to seawater levels',
  '، أعلى من مياه البحر بنحو النصف': ', about half again above seawater',
  '، أي نحو ضعف مياه البحر': ', roughly double seawater',
  '، أي أكثر من ضعف مياه البحر': ', more than double seawater',
  'تدفق ثابت ': 'Steady flow of ', 'تدفق متذبذب ': 'Fluctuating flow of ',
  'الحد النظري ': 'A theoretical maximum of ', ' مغنيسيوم يوميًا': ' of magnesium a day',
  'مياه ري بعد تحلية جزئية بملوحة ': 'Irrigation water after partial desalination at ',
  'نحو ': 'About ', ' يوميًا من مياه الري': ' of irrigation water a day',
  // FAO classes
  'دون قيود حسب معايير FAO': 'No restrictions under FAO guidelines',
  'قيود خفيفة إلى متوسطة': 'Slight to moderate restrictions',
  'قيود شديدة حسب معايير FAO': 'Severe restrictions under FAO guidelines',
};

const PATTERNS: [RegExp, (...m: string[]) => string][] = [
  [/^محطة تحلية · (.+)$/, (_, r) => `${en(r)} Desalination Plant`],
  [/^ يوميًا خلال ([\d,]+) (?:يوم|أيام|يومًا)$/, (_, n) => ` a day over ${n} ${n === '1' ? 'day' : 'days'}`],
  [/^ · (.+)$/, (_, s) => ` · ${en(s)}`],
  [/^([\d.,]+) طن$/, (_, n) => `${n} t`],
  [/^مياه ري · RVI (\d+)$/, (_, n) => `Irrigation water · RVI ${n}`],
  [/^مغنيسيوم · RVI (\d+)$/, (_, n) => `Magnesium · RVI ${n}`],
  [/^مختبر: (.+)$/, (_, s) => `Lab: ${s}`],
  [/^فرق قراءات الحساس عن نتيجة المختبر ([\d.,]+)٪، وهو أعلى من الحد المقبول ±15٪$/, (_, n) => `The sensor readings differ from the lab result by ${n}%, more than the accepted ±15%`],
];

/** English for platform-generated Arabic text; anything unknown comes back unchanged. */
export function en(s: string): string;
export function en(s: string | null | undefined): string | null | undefined;
export function en(s: string | null | undefined) {
  if (!s) return s;
  if (s in EXACT) return EXACT[s];
  for (const [re, fn] of PATTERNS) { const m = s.match(re); if (m) return fn(...m); }
  return s;
}

/** Analysis reasons are stored as parts; translate the text parts. */
export type ReasonPart = { t?: string; b?: string; ltr?: string };
export const reasonPartsEn = (parts: ReasonPart[]): ReasonPart[] =>
  parts.map((p) => (p.t !== undefined ? { t: en(p.t) } : p.b !== undefined ? { b: en(p.b) } : p));
