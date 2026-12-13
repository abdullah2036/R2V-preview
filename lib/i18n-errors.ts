/** English for the messages API routes return, so errors read naturally in either interface language. */
import { AUTH_ERRORS } from '@/lib/auth/messages';

const AUTH_EN: Record<keyof typeof AUTH_ERRORS, string> = {
  invalid: 'Check your details: your name, organization name and a valid email address',
  exists: 'This email is already registered. Sign in instead',
  rate: 'We just sent you a code. Wait a minute, then ask for a new one',
  email: "We couldn't send the email right now. Try again shortly",
  expired: 'That code has expired. Ask for a new one',
  attempts: 'Too many attempts. Ask for a new code',
  code: "That code isn't right. Check it and try again",
  team: 'Wrong email or password',
  not_found: "There's no account with this email. Check the spelling or create a new account",
  demo: "This is a demo account for presentations only and can't be signed into. Create your own account for free",
  team_account: 'This email belongs to a Reject2Value team account. Sign in through the team portal',
  team_invalid: 'Enter your name and a valid email address',
  weak: 'That password is too short: use at least 10 characters',
  team_exists: 'You already have a team portal account. Sign in',
  taken: 'This email is registered to a plant or company account. Use a different email for your team account',
  pending: "Your request is under review. We'll email you as soon as it's approved",
  mail_config: "We couldn't send the code because the platform's email isn't set up on the server yet. Contact the Reject2Value team",
};

const EXACT: Record<string, string> = {
  ...Object.fromEntries(Object.entries(AUTH_ERRORS).map(([k, ar]) => [ar, AUTH_EN[k as keyof typeof AUTH_ERRORS]])),
  'سجّل الدخول أولًا': 'Sign in first',
  'هذا الإجراء غير متاح لنوع حسابك': "This action isn't available for your account type",
  'حدث خطأ غير متوقع، حاول مرة أخرى': 'Something went wrong. Please try again',
  'طلب غير صالح': 'Invalid request',
  'إجراء غير معروف': 'Unknown action',
  'أدخل بريدًا إلكترونيًا صحيحًا': 'Enter a valid email address',
  'لا توجد صفوف': 'There are no rows',
  'السؤال قصير جدًا': 'That question is too short',
  'هذا الطلب لم يعد بانتظار الموافقة': 'This request is no longer awaiting approval',
  'هذا البريد صار مسجّلًا لحساب آخر، فرُفض الطلب': 'This email now belongs to another account, so the request was rejected',
  'الفرصة غير موجودة': "This opportunity doesn't exist",
  'العيّنة غير موجودة': "This sample doesn't exist",
  'الطلب غير موجود': "This request doesn't exist",
  'الصفقة غير موجودة': "This deal doesn't exist",
  'إبداء الاهتمام متاح لحسابات الشركات والمستثمرين': 'Expressing interest is for company and investor accounts',
  'هذا الإجراء لصاحب الفرصة فقط': 'Only the opportunity owner can do this',
  'لا يمكن تنفيذ هذا الإجراء في هذه المرحلة': "This action isn't possible at this stage",
  'توقيع الاتفاقية للشركة صاحبة الطلب فقط': 'Only the company that made the request can sign the NDA',
  'تنتظر الاتفاقية موافقة المحطة أولًا': 'The NDA is waiting for the plant to approve first',
  'اعتماد الصفقة لطرفيها فقط': 'Only the two parties can confirm the deal',
  'تُعتمد الصفقة بعد توقيع اتفاقية السرية': 'The deal can be confirmed once the NDA is signed',
  'الفرصة منشورة بالفعل': 'This opportunity is already published',
  'لم تطلب المحطة التحقق من هذه العيّنة بعد': "The plant hasn't requested verification for this sample yet",
  'أدخل نتيجة مخبرية واحدة على الأقل': 'Enter at least one lab result',
  'اعتمد نتائج المختبر قبل النشر': 'Approve the lab results before publishing',
  'حدّد المنطقة التي تظهر للشركات': 'Set the region companies will see',
  'مؤشر هذه العيّنة لا يسمح بالنشر (أقل من 70 أو فرق مخبري أعلى من ±15٪)': "This sample's score doesn't allow publishing (below 70, or a lab difference above ±15%)",
  'أدخل قيمة صفقة صحيحة': 'Enter a valid deal value',
  'لا توجد صفوف في الطلب': 'The request has no rows',
  'لا توجد صفوف صالحة للاستيراد': 'There are no valid rows to import',
  'تعذّر حفظ العيّنة الآن، أعد المحاولة': "We couldn't save the sample right now. Please try again",
  'نتيجة هذه العيّنة لا تسمح بالنشر حاليًا': "This sample's result doesn't allow publishing yet",
  'لا توجد قيم للمغنيسيوم في البيانات، أضف عمود المغنيسيوم': 'There are no magnesium values in the data. Add a magnesium column',
  'أضف التدفق اليومي (m³/d) لعيّنة واحدة على الأقل': 'Add the daily flow (m³/d) for at least one sample',
};

const PATTERNS: [RegExp, (...m: string[]) => string][] = [
  [/^فرق الحساس عن المختبر ([\d.,]+)٪ يتجاوز الحد الأقصى ±15٪، اطلب إعادة القياس$/, (_, n) => `The sensor differs from the lab by ${n}%, beyond the ±15% limit. Request a re-measurement`],
  [/^الحد الأقصى ([\d,]+) صف في الملف الواحد$/, (_, n) => `A file can have at most ${n} rows`],
];

const AR = /[؀-ۿ]/;

/** English for a user-facing server message; unknown text comes back unchanged. */
export function errorEn(msg: string): string {
  if (!AR.test(msg)) return msg;
  if (msg in EXACT) return EXACT[msg];
  for (const [re, fn] of PATTERNS) { const m = msg.match(re); if (m) return fn(...m); }
  return msg;
}
