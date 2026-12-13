/** Brand-styled emails (navy / teal / gold, drop mark + wordmark), each written in Arabic (RTL) and English (LTR).
 *  Delivery picks the recipient's language. */
import type { SentMail } from './send';
import type { Lang } from '@/lib/i18n';
import { en as dataEn } from '@/lib/i18n-data';

const appUrl = () => (process.env.APP_URL || 'http://localhost:3000').replace(/\/$/, '');
const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

interface Block { subject: string; title: string; lines: string[]; code?: string; cta?: { label: string; href: string }; facts?: [string, string][] }

const CHROME = {
  ar: {
    tagline: 'لرجيعك قيمة، دعنا نقيسها', codeLabel: 'الرمز',
    footer: 'هذه رسالة آلية من منصة Reject2Value، لا تُظهر اسم أي محطة قبل موافقتها وتوقيع اتفاقية السرية.',
    font: "'IBM Plex Sans Arabic',Tahoma,Arial,sans-serif",
  },
  en: {
    tagline: "Your brine has value. Let's measure it.", codeLabel: 'Code',
    footer: "This is an automated message from Reject2Value. We never show a plant's name before it approves and the NDA is signed.",
    font: "'IBM Plex Sans','Segoe UI',Arial,sans-serif",
  },
} as const;

function layout(b: Block, lang: Lang): { html: string; text: string } {
  const c = CHROME[lang];
  const dir = lang === 'en' ? 'ltr' : 'rtl', align = lang === 'en' ? 'left' : 'right';
  const facts = b.facts?.length
    ? `<table role="presentation" width="100%" style="border-collapse:collapse;margin:8px 0 4px">${b.facts
        .map(([k, v]) => `<tr><td style="padding:8px 0;color:#4A5B78;font-size:14px;width:40%">${esc(k)}</td><td style="padding:8px 0;color:#0A1640;font-size:15px;font-weight:600">${esc(v)}</td></tr>`)
        .join('')}</table>`
    : '';
  const code = b.code
    ? `<div dir="ltr" style="margin:18px 0;text-align:center"><span style="display:inline-block;padding:14px 26px;border-radius:14px;background:#F3F7FD;border:1px solid #DCE6F7;font-family:'Courier New',monospace;font-size:34px;font-weight:700;letter-spacing:10px;color:#0C1975">${esc(b.code)}</span></div>`
    : '';
  const cta = b.cta
    ? `<div style="margin:22px 0 6px"><a href="${esc(b.cta.href)}" style="display:inline-block;padding:13px 26px;border-radius:14px;background:#1971E5;color:#FFFFFF;text-decoration:none;font-weight:700;font-size:16px">${esc(b.cta.label)}</a></div>`
    : '';
  const html = `<!doctype html><html lang="${lang}" dir="${dir}"><body style="margin:0;padding:0;background:#F3F7FD">
<table role="presentation" width="100%" style="background:#F3F7FD;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" style="max-width:560px;border-collapse:separate;border-spacing:0;background:#FFFFFF;border-radius:20px;overflow:hidden;box-shadow:0 16px 40px rgba(12,25,117,0.10);font-family:${c.font};direction:${dir};text-align:${align}">
<tr><td style="background:#0C1975;background-image:radial-gradient(circle at 20% 40%,#1C3F86 0%,#15307E 32%,#0C1975 60%,#08115A 100%);padding:22px 26px">
<span dir="ltr" style="font-family:Alexandria,Arial,sans-serif;font-weight:700;font-size:20px;letter-spacing:0.03em;color:#FFFFFF">REJECT<span style="color:#E8B04B">2</span>VALUE</span>
<div style="color:#B8CBEB;font-size:14px;margin-top:4px">${esc(c.tagline)}</div></td></tr>
<tr><td style="padding:26px 26px 8px"><h1 style="margin:0 0 12px;font-family:Alexandria,${c.font};font-size:22px;color:#0C1975">${esc(b.title)}</h1>
${b.lines.map((l) => `<p style="margin:0 0 10px;font-size:16px;line-height:1.8;color:#0A1640">${esc(l)}</p>`).join('')}
${code}${facts}${cta}</td></tr>
<tr><td style="padding:16px 26px 24px;color:#8FA6D0;font-size:13px;line-height:1.7;border-top:1px solid #EEF3FB">${esc(c.footer)}</td></tr>
</table></td></tr></table></body></html>`;
  const text = [b.title, '', ...b.lines, b.code ? `\n${c.codeLabel}: ${b.code}\n` : '', ...(b.facts || []).map(([k, v]) => `${k}: ${v}`), b.cta ? `\n${b.cta.label}: ${b.cta.href}` : '']
    .filter((x) => x !== undefined).join('\n');
  return { html, text };
}

/** Both versions; Arabic is the default the rest of the code sees. */
const mail = (to: string, ar: Block, en: Block): SentMail => ({
  to, subject: ar.subject, ...layout(ar, 'ar'),
  en: { subject: en.subject, ...layout(en, 'en') },
});

const q = (s: string) => `«${s}»`, qe = (s: string) => `“${s}”`;

export interface Contact { org: string; name: string; phone: string; email: string }
const contactFacts = (c: Contact, en: boolean): [string, string][] => (en
  ? [['Organization', dataEn(c.org)], ['Contact', dataEn(c.name)], ['Mobile', c.phone || '—'], ['Email', c.email]]
  : [['الجهة', c.org], ['جهة التواصل', c.name], ['الجوال', c.phone || '—'], ['البريد', c.email]]);

export const tpl = {
  code(to: string, purpose: 'signup' | 'login' | 'team' | 'team_signup', code: string): SentMail {
    const what = purpose === 'signup' ? 'تأكيد إنشاء حسابك' : purpose === 'team' ? 'دخول بوابة الفريق'
      : purpose === 'team_signup' ? 'تأكيد طلب حساب الفريق' : 'تسجيل الدخول';
    const whatEn = purpose === 'signup' ? 'account confirmation' : purpose === 'team' ? 'team portal sign-in'
      : purpose === 'team_signup' ? 'team account request' : 'sign-in';
    return mail(to, {
      subject: `${code} رمز ${what} في Reject2Value`,
      title: `رمز ${what}`,
      lines: ['أدخل هذا الرمز في الصفحة المفتوحة لديك، وهو صالح لمدة ١٠ دقائق.', 'إن لم تطلب هذا الرمز فتجاهل الرسالة، ولن يتغير شيء في حسابك.'],
      code,
    }, {
      subject: `${code} is your Reject2Value ${whatEn} code`,
      title: `Your ${whatEn} code`,
      lines: ['Enter this code on the page you have open. It is valid for 10 minutes.', "If you didn't ask for this code, ignore this email. Nothing will change on your account."],
      code,
    });
  },
  welcome(to: string, name: string, role: 'owner' | 'partner'): SentMail {
    return mail(to, {
      subject: 'أهلًا بك في Reject2Value',
      title: `أهلًا ${name}`,
      lines: role === 'owner'
        ? ['تم إنشاء حساب منشأتك. ارفع أول ملف عيّنات لتعرف مؤشر قيمة رجيعك RVI والمسار الأجدى له.', 'اسم جهتك لا يظهر لأي طرف قبل موافقتك وتوقيع اتفاقية السرية.']
        : ['تم إنشاء حسابك. تصفّح الفرص الموثّقة مخبريًا وأبدِ اهتمامك دون أي رسوم، ولا تُدفع عمولة النجاح إلا عند إتمام الصفقة.'],
      cta: role === 'owner' ? { label: 'أضف أول عيّنة', href: `${appUrl()}/upload` } : { label: 'تصفّح الفرص', href: `${appUrl()}/market` },
    }, {
      subject: 'Welcome to Reject2Value',
      title: `Welcome, ${name}`,
      lines: role === 'owner'
        ? ["Your plant's account is ready. Upload your first sample file to see your brine's RVI score and the path that pays off best.", "Your organization's name stays hidden from everyone until you approve and an NDA is signed."]
        : ['Your account is ready. Browse lab-verified opportunities and express interest at no cost. The success fee is only paid when a deal closes.'],
      cta: role === 'owner' ? { label: 'Add your first sample', href: `${appUrl()}/upload` } : { label: 'Browse opportunities', href: `${appUrl()}/market` },
    });
  },
  verificationRequestedOwner(to: string, code: string): SentMail {
    const cta = `${appUrl()}/owner?s=${encodeURIComponent(code)}`;
    return mail(to, {
      subject: `وصل طلب التحقق للعيّنة ${code}`,
      title: 'وصل طلبك إلى فريق Reject2Value',
      lines: [`نتحقق من العيّنة ${code} مخبريًا خلال ٣ إلى ٥ أيام، ثم نعرضها فرصةً دون اسم محطتك.`, 'سنبلغك فور نشر الفرصة.'],
      cta: { label: 'اطّلع على النتيجة', href: cta },
    }, {
      subject: `Verification request received for sample ${code}`,
      title: 'Your request reached the Reject2Value team',
      lines: [`We will lab-verify sample ${code} within 3 to 5 days, then list it as an opportunity without your plant's name.`, 'We will let you know as soon as it goes live.'],
      cta: { label: 'View the result', href: cta },
    });
  },
  verificationRequestedTeam(to: string, code: string, org: string, rvi: number, product: string): SentMail {
    const cta = `${appUrl()}/admin/verify/${encodeURIComponent(code)}`;
    return mail(to, {
      subject: `طلب تحقق جديد: ${code} · RVI ${rvi}`,
      title: 'عيّنة جديدة بانتظار التحقق المخبري',
      lines: [`طلبت ${org} التحقق من العيّنة ${code} ونشرها.`],
      facts: [['المسار المقترح', product], ['RVI أولي', String(rvi)]],
      cta: { label: 'ابدأ التحقق', href: cta },
    }, {
      subject: `New verification request: ${code} · RVI ${rvi}`,
      title: 'A new sample is waiting for lab verification',
      lines: [`${dataEn(org)} asked us to verify and publish sample ${code}.`],
      facts: [['Suggested path', dataEn(product)], ['Preliminary RVI', String(rvi)]],
      cta: { label: 'Start verifying', href: cta },
    });
  },
  published(to: string, oppCode: string, title: string): SentMail {
    const cta = `${appUrl()}/offers`;
    return mail(to, {
      subject: `نُشرت فرصتك ${oppCode}`,
      title: 'نُشرت الفرصة دون اسم محطتك',
      lines: [`اعتمد فريقنا نتائج المختبر ونشر الفرصة ${q(title)} في سوق الفرص.`, 'سنبلغك فور ورود أي اهتمام من الشركات.'],
      cta: { label: 'تابع العروض', href: cta },
    }, {
      subject: `Your opportunity ${oppCode} is live`,
      title: "Published without your plant's name",
      lines: [`Our team approved the lab results and listed ${qe(dataEn(title))} in the marketplace.`, 'We will tell you as soon as a company shows interest.'],
      cta: { label: 'Follow your offers', href: cta },
    });
  },
  remeasure(to: string, code: string, diffPct: number | null): SentMail {
    const cta = `${appUrl()}/upload`;
    const d = diffPct === null ? null : diffPct.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    return mail(to, {
      subject: `مطلوب إعادة القياس للعيّنة ${code}`,
      title: 'نحتاج إعادة القياس قبل النشر',
      lines: [
        d ? `فرق قراءات الحساس عن نتيجة المختبر للعيّنة ${code} بلغ ${d}٪، وهو أعلى من الحد المقبول ±15٪.` : `يحتاج فريقنا إلى قياس جديد للعيّنة ${code} قبل اعتماد النتائج.`,
        'أعد أخذ العيّنة أو تحقق من معايرة الحساس، ثم ارفع البيانات الجديدة.',
      ],
      cta: { label: 'أضف عيّنة جديدة', href: cta },
    }, {
      subject: `Sample ${code} needs a re-measurement`,
      title: 'We need a new measurement before publishing',
      lines: [
        d ? `The sensor readings for sample ${code} differ from the lab result by ${d}%, more than the accepted ±15%.` : `Our team needs a new measurement of sample ${code} before approving the results.`,
        'Take the sample again or check the sensor calibration, then upload the new data.',
      ],
      cta: { label: 'Add a new sample', href: cta },
    });
  },
  newOpportunity(to: string, oppCode: string, title: string, region: string, rvi: number, score: number): SentMail {
    const cta = `${appUrl()}/market/${encodeURIComponent(oppCode)}`;
    return mail(to, {
      subject: `فرصة جديدة تطابق اهتماماتك: ${oppCode}`,
      title: 'فرصة موثّقة مخبريًا تطابق اهتماماتك',
      lines: [`${title} · ${region}`, 'هوية المحطة مخفية حتى توقيع اتفاقية السرية.'],
      facts: [['مؤشر RVI', String(rvi)], ['نسبة التطابق', `${score}٪`]],
      cta: { label: 'اطّلع على الفرصة', href: cta },
    }, {
      subject: `A new opportunity matches your interests: ${oppCode}`,
      title: 'A lab-verified opportunity that matches your interests',
      lines: [`${dataEn(title)} · ${dataEn(region)}`, "The plant's identity stays hidden until the NDA is signed."],
      facts: [['RVI score', String(rvi)], ['Match', `${score}%`]],
      cta: { label: 'View the opportunity', href: cta },
    });
  },
  newInterest(to: string, oppCode: string, message: string): SentMail {
    const cta = `${appUrl()}/offers`;
    return mail(to, {
      subject: `اهتمام جديد بفرصتك ${oppCode}`,
      title: 'جهة جديدة مهتمة بفرصتك',
      lines: [`جهة موثّقة لدى Reject2Value أبدت اهتمامها بالفرصة ${oppCode}.`, message ? q(message) : '', 'وافق لنرسل اتفاقية السرية، وتبقى هويتك مخفية حتى توقيعها.'].filter(Boolean),
      cta: { label: 'راجع العروض', href: cta },
    }, {
      subject: `New interest in your opportunity ${oppCode}`,
      title: 'A new company is interested in your opportunity',
      lines: [`A company verified by Reject2Value has expressed interest in ${oppCode}.`, message ? qe(dataEn(message)) : '', 'Approve it and we will send the NDA. Your identity stays hidden until it is signed.'].filter(Boolean),
      cta: { label: 'Review offers', href: cta },
    });
  },
  interestApproved(to: string, oppCode: string): SentMail {
    const cta = `${appUrl()}/market/${encodeURIComponent(oppCode)}`;
    return mail(to, {
      subject: `وافقت المحطة: اتفاقية السرية جاهزة · ${oppCode}`,
      title: 'اتفاقية السرية جاهزة للتوقيع',
      lines: [`وافقت المحطة على اهتمامك بالفرصة ${oppCode}.`, 'وقّع الاتفاقية لتظهر لك هوية المحطة ويبدأ التفاوض.'],
      cta: { label: 'راجع ووقّع', href: cta },
    }, {
      subject: `The plant approved: your NDA is ready · ${oppCode}`,
      title: 'Your NDA is ready to sign',
      lines: [`The plant approved your interest in ${oppCode}.`, "Sign the NDA to see the plant's identity and start negotiating."],
      cta: { label: 'Review and sign', href: cta },
    });
  },
  interestDeclined(to: string, oppCode: string): SentMail {
    const cta = `${appUrl()}/market`;
    return mail(to, {
      subject: `تحديث على اهتمامك بالفرصة ${oppCode}`,
      title: 'اعتذرت المحطة عن هذه الفرصة',
      lines: ['شكرًا لاهتمامك، يمكنك تصفّح فرص موثّقة أخرى في السوق.'],
      cta: { label: 'فرص أخرى', href: cta },
    }, {
      subject: `An update on your interest in ${oppCode}`,
      title: 'The plant declined this opportunity',
      lines: ['Thank you for your interest. There are other verified opportunities waiting in the marketplace.'],
      cta: { label: 'Other opportunities', href: cta },
    });
  },
  ndaSigned(to: string, oppCode: string, counterpart: Contact, forOwner: boolean): SentMail {
    const cta = `${appUrl()}${forOwner ? '/offers' : `/market/${encodeURIComponent(oppCode)}`}`;
    return mail(to, {
      subject: `تم توقيع اتفاقية السرية · ${oppCode}`,
      title: 'تم كشف الهوية ويمكن بدء التفاوض',
      lines: [forOwner ? 'وقّعت الشركة اتفاقية السرية، وهذه بياناتها:' : 'وقّعت اتفاقية السرية، وهذه بيانات المحطة:'],
      facts: contactFacts(counterpart, false),
      cta: { label: 'افتح الصفقة', href: cta },
    }, {
      subject: `NDA signed · ${oppCode}`,
      title: 'Identities shared. You can start negotiating',
      lines: [forOwner ? 'The company signed the NDA. Here are their details:' : "You signed the NDA. Here are the plant's details:"],
      facts: contactFacts(counterpart, true),
      cta: { label: 'Open the deal', href: cta },
    });
  },
  dealPending(to: string, oppCode: string, byOwner: boolean): SentMail {
    const cta = `${appUrl()}/offers`;
    const who = byOwner ? 'المحطة' : 'الشريك', whoEn = byOwner ? 'The plant' : 'Your partner';
    return mail(to, {
      subject: `${who} اعتمد الصفقة · ${oppCode}`,
      title: 'بانتظار اعتمادك للصفقة',
      lines: [`اعتمد ${who} الصفقة على الفرصة ${oppCode}، وتكتمل الصفقة باعتمادك.`],
      cta: { label: 'افتح الصفقة', href: cta },
    }, {
      subject: `${whoEn} confirmed the deal · ${oppCode}`,
      title: 'The deal is waiting for your confirmation',
      lines: [`${whoEn} confirmed the deal on ${oppCode}. It closes once you confirm too.`],
      cta: { label: 'Open the deal', href: cta },
    });
  },
  dealDone(to: string, oppCode: string): SentMail {
    return mail(to, {
      subject: `تمت الصفقة · ${oppCode}`,
      title: 'تمت الصفقة',
      lines: [`اعتمد الطرفان الصفقة على الفرصة ${oppCode}.`, 'يتابع فريق Reject2Value معكم العقد وجدول التسليم وأول دفعة.'],
    }, {
      subject: `Deal closed · ${oppCode}`,
      title: 'Deal closed',
      lines: [`Both sides confirmed the deal on ${oppCode}.`, 'The Reject2Value team will follow up with you on the contract, delivery schedule and first payment.'],
    });
  },
  dealTeam(to: string, oppCode: string, owner: string, partner: string): SentMail {
    const cta = `${appUrl()}/admin`;
    return mail(to, {
      subject: `صفقة مكتملة: ${oppCode}`,
      title: 'صفقة جديدة · عمولة مستحقة',
      lines: [`${owner} ↔ ${partner}`, 'أدخل قيمة الصفقة في مسار الصفقات لحساب العمولة.'],
      cta: { label: 'مسار الصفقات', href: cta },
    }, {
      subject: `Deal closed: ${oppCode}`,
      title: 'New deal · fee due',
      lines: [`${dataEn(owner)} ↔ ${dataEn(partner)}`, 'Enter the deal value in the deal pipeline to calculate the fee.'],
      cta: { label: 'Deal pipeline', href: cta },
    });
  },
  matchSent(to: string, oppCode: string, title: string, region: string, rvi: number, score: number): SentMail {
    return tpl.newOpportunity(to, oppCode, title, region, rvi, score);
  },
  faqQuestion(to: string, question: string): SentMail {
    return mail(to, {
      subject: 'سؤال جديد من زائر الموقع',
      title: 'سؤال لم يجد البوت إجابته',
      lines: [q(question), 'راجع الأسئلة الشائعة وأضف الإجابة إن تكرر السؤال.'],
    }, {
      subject: 'A new question from a site visitor',
      title: "A question the assistant couldn't answer",
      lines: [qe(question), 'Check the FAQ and add an answer if the question comes up again.'],
    });
  },
  teamRequest(to: string, name: string, email: string): SentMail {
    const cta = `${appUrl()}/admin/team`;
    return mail(to, {
      subject: `طلب انضمام إلى بوابة الفريق: ${name}`,
      title: 'طلب حساب جديد في بوابة الفريق',
      lines: [`طلب ${name} حسابًا في بوابة الفريق، وأكّد بريده برمز التحقق.`, 'لن يتمكن من الدخول قبل أن يوافق عليه أحد أعضاء الفريق. إن لم تعرفه فارفض الطلب.'],
      facts: [['الاسم', name], ['البريد', email]],
      cta: { label: 'راجع الطلب', href: cta },
    }, {
      subject: `Team portal request: ${name}`,
      title: 'New team portal account request',
      lines: [`${name} asked for a team portal account and confirmed their email with a code.`, "They can't sign in until a team member approves them. If you don't know them, reject the request."],
      facts: [['Name', name], ['Email', email]],
      cta: { label: 'Review the request', href: cta },
    });
  },
  teamApproved(to: string, name: string): SentMail {
    const cta = `${appUrl()}/team`;
    return mail(to, {
      subject: 'تم تفعيل حسابك في بوابة الفريق',
      title: `أهلًا ${name}`,
      lines: ['وافق فريق Reject2Value على طلبك. ادخل من بوابة الفريق ببريدك وكلمة المرور التي اخترتها، ثم برمز التحقق الذي يصلك.'],
      cta: { label: 'ادخل بوابة الفريق', href: cta },
    }, {
      subject: 'Your team portal account is active',
      title: `Welcome, ${name}`,
      lines: ['The Reject2Value team approved your request. Sign in to the team portal with your email and the password you chose, then the verification code we send you.'],
      cta: { label: 'Go to the team portal', href: cta },
    });
  },
  teamDeclined(to: string, name: string): SentMail {
    return mail(to, {
      subject: 'بخصوص طلبك في بوابة الفريق',
      title: `مرحبًا ${name}`,
      lines: ['لم تتم الموافقة على طلب حساب الفريق. إن كان ذلك خطأً فتواصل مع مدير المنصة.'],
    }, {
      subject: 'About your team portal request',
      title: `Hello ${name}`,
      lines: ["Your team account request wasn't approved. If you think that's a mistake, contact the platform manager."],
    });
  },
};
