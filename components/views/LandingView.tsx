/* Landing screen: markup and scoped styles; motion and values come from the screen container. */
/* eslint-disable */
import Link from 'next/link';
import { cssText } from '@/components/ui/cssText';
import { Sea } from '@/components/ui/Sea';
import { LangToggle, useLang } from '@/components/ui/lang';

/** The opening shape of the morph (the drop), as drawn before the first station change. */
export const DROP_D = 'M200 40 C200 40 90 180 90 250 A110 110 0 0 0 310 250 C310 180 200 40 200 40 Z';

export const landingCss = ".pg-landing{margin:0;background:#030822}\n.pg-landing a{color:#7ADBE7}.pg-landing a:hover{color:#fff}\n.pg-landing.rv{font-family:'IBM Plex Sans Arabic','Segoe UI',Tahoma,sans-serif;color:#fff;overflow:hidden;background:linear-gradient(180deg,#040b30 0%,#061451 18%,#08185c 36%,#071552 54%,#061048 72%,#040b33 88%,#03092a 100%)}\n.pg-landing .wrap{max-width:1296px;margin:0 auto;padding-left:max(20px,4vw);padding-right:max(20px,4vw)}\n.pg-landing .nav{position:absolute;top:0;left:0;right:0;z-index:20}\n.pg-landing .nav-in{display:flex;align-items:center;justify-content:space-between;gap:20px;padding-block:22px}\n.pg-landing .nav-links{display:flex;gap:30px;font-size:16px}\n.pg-landing .nav-links a{color:#C9D8F2;text-decoration:none}.pg-landing .nav-links a:hover{color:#fff}\n/* hero ocean */\n.pg-landing .hero{min-height:900px;overflow:hidden;background:transparent}\n.pg-landing .ocean{position:absolute;inset:0;width:100%;height:100%;display:block;z-index:0;-webkit-mask-image:linear-gradient(180deg,#000 0,#000 62%,transparent 100%);mask-image:linear-gradient(180deg,#000 0,#000 62%,transparent 100%)}\n.pg-landing .caust-fallback{position:absolute;inset:0;z-index:0;background:radial-gradient(circle at 50% 30%,#1356bd,#06164f 60%,#02061a)}\n.pg-landing .hero .rise{z-index:2}\n.pg-landing .hero-in{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;gap:18px;text-align:center}\n.pg-landing .hero-t{font-size:clamp(64px,11.2vw,168px) !important;line-height:1.05 !important;max-width:6em;text-shadow:0 12px 70px rgba(2,6,26,.55)}\n.pg-landing .hero .lead{color:#F3F8FF;font-weight:500;font-size:clamp(19px,2.05vw,27px);line-height:1.75;max-width:720px;text-shadow:0 1px 3px rgba(2,6,26,.9),0 4px 26px rgba(2,6,26,.85)}\n/* hero */\n.pg-landing .s1{position:relative;min-height:900px;padding-block:120px 150px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:radial-gradient(circle at 50% 58%,rgba(40,90,210,.45) 0,rgba(20,50,150,.18) 34%,transparent 62%)}\n.pg-landing .title{margin:0;font-family:'Alexandria',sans-serif;font-weight:800;font-size:clamp(44px,7.4vw,108px);line-height:1.15;letter-spacing:-.01em;text-wrap:balance}\n.pg-landing .title span{background:linear-gradient(90deg,#07DDB9,#3FBFFF 25%,#7ADBE7 50%,#3FBFFF 75%,#07DDB9);-webkit-background-clip:text;background-clip:text;color:transparent}\n.pg-landing .lead{margin:0;font-size:clamp(16px,1.5vw,20px);line-height:1.9;color:#AFC3E6;max-width:640px;text-wrap:balance}\n/* motion */\n.pg-landing .title span{background-size:200% 100%;animation:shine 6s linear infinite}\n@keyframes shine{from{background-position:0 0}to{background-position:200% 0}}\n.pg-landing .rev{opacity:0;transform:translateY(40px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1)}\n.pg-landing .rev.on{opacity:1;transform:none}\n.pg-landing .score{animation:breathe 3.2s ease-in-out infinite}\n@keyframes breathe{50%{box-shadow:0 0 140px rgba(63,191,255,.55)}}\n.pg-landing .conv{position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#7ADBE7;box-shadow:0 0 12px 3px rgba(122,219,231,.7);animation:conv 3s cubic-bezier(.5,0,.2,1) infinite;opacity:0}\n@keyframes conv{0%{opacity:0;transform:translate(var(--x),var(--y)) scale(1.4)}15%{opacity:1}85%{opacity:1}100%{opacity:0;transform:translate(0,0) scale(.3)}}\n/* reset gradient-span rules for word spans */\n.pg-landing .title .bw,.pg-landing .h3.end .kw{background:none;-webkit-background-clip:border-box;background-clip:border-box;color:inherit;padding:0;margin:0;line-height:inherit}\n.pg-landing .title .bw{animation:bwIn 1.8s cubic-bezier(.2,.7,.2,1) forwards}\n.pg-landing .h3.end .kw{animation:none}\n.pg-landing .h3.end .kw.grad>span{background:linear-gradient(90deg,#07DDB9,#3FBFFF 25%,#7ADBE7 50%,#3FBFFF 75%,#07DDB9);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 6s linear infinite}\n/* blurry words */\n.pg-landing .bw{display:inline-block;opacity:0;filter:blur(18px);transform:translateY(22px) scale(1.04);animation:bwIn 1.8s cubic-bezier(.2,.7,.2,1) forwards}\n.pg-landing .bw.sm{filter:blur(10px);transform:translateY(10px);animation-duration:1.4s}\n@keyframes bwIn{to{opacity:1;filter:blur(0);transform:none}}\n/* morph section */\n.pg-landing .morph-sec{display:flex;align-items:center;gap:clamp(24px,5vw,80px);margin-top:70px;min-height:460px}\n.pg-landing .mtxt{flex:1 1 0;min-width:0;position:relative;min-height:330px}\n.pg-landing .tx{position:absolute;inset:0 0 auto 0;opacity:0;filter:blur(12px);transform:translateY(18px);transition:opacity 1s ease,filter 1s ease,transform 1s cubic-bezier(.2,.7,.2,1);pointer-events:none}\n.pg-landing .tx.on{opacity:1;filter:blur(0);transform:none;transition-delay:.45s}\n.pg-landing .tx small{display:block;font-size:16px;color:#7ADBE7;letter-spacing:.04em}\n.pg-landing .tx.gold small{color:#E8B04B}\n.pg-landing .tx b{display:block;font-family:'Alexandria',sans-serif;font-weight:800;font-size:clamp(38px,4.6vw,64px);line-height:1.2;margin:10px 0 16px}\n.pg-landing .tx p{margin:0;font-size:clamp(19px,1.8vw,24px);line-height:1.9;color:#D6E6FF;max-width:520px}\n.pg-landing .tx mark{color:#fff;background:linear-gradient(90deg,rgba(232,176,75,.55),rgba(232,176,75,.55)) no-repeat 100% 88%/0% 38%;padding:0 4px;transition:background-size 1.3s cubic-bezier(.3,.7,.2,1)}\n.pg-landing .tx.on mark{background-size:100% 38%;transition-delay:1.4s}\n.pg-landing .pills{position:absolute;bottom:0;inset-inline-start:0;display:flex;gap:18px}\n.pg-landing .pill{appearance:none;border:0;padding:0;width:120px;min-height:52px;background:none;cursor:pointer;display:flex;flex-direction:column;align-items:stretch;justify-content:center;gap:10px;font:600 15px 'IBM Plex Sans Arabic',sans-serif;color:rgba(255,255,255,.45);text-align:start;transition:color .4s}\n.pg-landing .pill.on{color:#fff}\n.pg-landing .pill:hover{color:#BFF4FF}\n.pg-landing .pill i{display:block;width:100%;height:5px;border-radius:5px;background:linear-gradient(270deg,#7ADBE7 var(--f,0%),rgba(255,255,255,.2) var(--f,0%))}\n.pg-landing .pill:focus-visible{outline:2px solid #E8B04B;outline-offset:2px;border-radius:6px}\n.pg-landing .mshape{flex:0 1 460px;min-width:0;position:relative}\n.pg-landing .arrowb{position:absolute;top:50%;width:56px;height:56px;margin-top:-28px;padding:0;border-radius:50%;appearance:none;border:1px solid rgba(122,219,231,.35);background:rgba(4,11,48,.6);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);cursor:pointer;display:grid;place-items:center;z-index:3;transition:background .3s,border-color .3s,transform .3s}\n.pg-landing .arrowb:hover{background:rgba(25,113,229,.4);border-color:#7ADBE7;transform:scale(1.06)}\n.pg-landing .arrowb:focus-visible{outline:2px solid #E8B04B;outline-offset:3px}\n.pg-landing .arrowb.nx{left:-8px}.pg-landing .arrowb.pv{right:-8px}\n.pg-landing .mshape .arrowb svg{display:block;width:46px;height:46px;transform:rotate(-90deg);overflow:visible}\n.pg-landing .nr-bg{fill:none;stroke:rgba(255,255,255,.18);stroke-width:4}\n.pg-landing .nr-fg{fill:none;stroke:#7ADBE7;stroke-width:4;stroke-linecap:round;stroke-dasharray:1 1}\n.pg-landing .nr-ar{fill:none;stroke:#fff;stroke-width:3.5;stroke-linecap:round;stroke-linejoin:round;transform:rotate(90deg);transform-origin:32px 32px}\n.pg-landing .mshape svg{display:block;width:100%;height:auto;overflow:visible}\n.pg-landing .shp{filter:drop-shadow(0 0 40px rgba(63,191,255,.45))}\n.pg-landing .det{transition:opacity .8s ease}\n/* minerals 3D stack */\n.pg-landing .fan{perspective:1300px}\n/* kinetic final */\n.pg-landing .kin .kw{display:inline-block;opacity:0;filter:blur(14px);transform:translate(var(--x),var(--y)) rotate(var(--r)) scale(.6);transition:opacity 1.4s ease,filter 1.4s ease,transform 1.6s cubic-bezier(.16,.84,.24,1)}\n.pg-landing .kin.on .kw{opacity:1;filter:blur(0);transform:none}\n.pg-landing .kw.grad>span{background:linear-gradient(90deg,#07DDB9,#3FBFFF 25%,#7ADBE7 50%,#3FBFFF 75%,#07DDB9);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 6s linear infinite;display:inline-block;padding:.06em .04em .26em;margin-bottom:-.2em;line-height:1.25}\n.pg-landing .s4{position:relative;background:transparent;padding-block:110px 90px;text-align:center;overflow:hidden}\n.pg-landing .s4 .eyb{font-size:16px;color:#7ADBE7;letter-spacing:.04em}\n.pg-landing .s4 h2{margin:22px 0 0;font-family:'Alexandria',sans-serif;font-weight:800;font-size:clamp(34px,5vw,68px);line-height:1.2}\n.pg-landing .fan{position:relative;display:flex;justify-content:center;align-items:flex-end;gap:clamp(8px,1.6vw,22px);margin:56px auto 0;max-width:1060px}\n.pg-landing .mc{position:relative;flex:0 1 190px;min-width:0;aspect-ratio:.74;container-type:inline-size;transform:translateX(calc(var(--k) * -1 * (min(190px,17vw) + 22px))) translateY(calc(var(--a) * -14px)) translateZ(calc(var(--a) * -90px)) rotateX(22deg);opacity:0;transition:transform 1.7s cubic-bezier(.22,.8,.25,1),opacity .9s ease}\n.pg-landing .mc.mid{transform:translateY(30px) rotateX(22deg)}\n.pg-landing .fan.on .mc{opacity:1;transform:none}\n.pg-landing .mc .face{display:flex;width:100%;height:100%;box-sizing:border-box;border-radius:12cqw;padding:10cqw 10cqw 11cqw;display:flex;flex-direction:column;justify-content:space-between;text-align:start;color:#fff;box-shadow:0 30px 60px rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.18);transition:transform .35s ease}\n.pg-landing .mc .z,.pg-landing .mc .sy,.pg-landing .mc .nm{display:block}\n.pg-landing .mc .z{font-family:'Alexandria',sans-serif;font-size:9cqw;opacity:.7;direction:ltr;text-align:left}\n.pg-landing .mc .sy{font-family:'Alexandria',sans-serif;font-weight:800;font-size:34cqw;line-height:1;direction:ltr;text-align:left;margin-top:auto;margin-bottom:6cqw}\n.pg-landing .mc .nm{font-size:11cqw;font-weight:700;padding-top:6cqw;border-top:1px solid rgba(255,255,255,.25)}\n.pg-landing .mc.mid{z-index:3}.pg-landing .mc.mid .face{box-shadow:0 40px 90px rgba(25,113,229,.55)}\n.pg-landing button.mc{appearance:none;background:none;border:0;padding:0;cursor:pointer;font:inherit;color:inherit;perspective:1000px}\n.pg-landing button.mc:focus-visible{outline:2px solid #E8B04B;outline-offset:6px;border-radius:14px}\n.pg-landing .flip{display:block;position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .9s cubic-bezier(.3,.7,.2,1)}\n.pg-landing .mc.z2{z-index:2}\n.pg-landing .mc.fl,.pg-landing .mc.fl.z2{z-index:6}\n.pg-landing .mc.fl .flip{transform:rotateY(180deg)}\n@media (hover:hover){.pg-landing .fan.on .mc:hover{z-index:6}.pg-landing .mc:hover .flip{transform:rotateY(180deg)}}\n.pg-landing .face,.pg-landing .back{position:absolute;inset:0;-webkit-backface-visibility:hidden;backface-visibility:hidden}\n.pg-landing .back{text-align:center !important;align-items:center;transform:rotateY(180deg);border-radius:12cqw;padding:10cqw;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;text-align:right;background:#F5F8FD;color:#0C1975;box-shadow:0 30px 60px rgba(0,0,0,.45);border:2px solid #E8B04B}\n.pg-landing .back small{font-size:9cqw;color:#1766CE;font-weight:600}\n.pg-landing .back b{text-wrap:balance;font-size:10.5cqw;line-height:1.35;font-weight:800}\n.pg-landing .back .sy2{font-family:'Alexandria',sans-serif;font-weight:800;font-size:17cqw;direction:ltr;text-align:center;color:#1971E5}\n.pg-landing .tap{margin-top:22px;font-size:clamp(17px,1.6vw,20px);color:#7ADBE7}\n.pg-landing .s4 .s4-sub{margin:22px auto 0}\n.pg-landing .s4 p{margin:46px auto 0;max-width:680px;font-size:clamp(18px,1.9vw,23px);line-height:1.9;color:#AFC3E6;text-wrap:balance}\n.pg-landing .hint{display:flex;flex-direction:column;align-items:center;gap:12px;font-size:15px;font-weight:600;letter-spacing:.02em;color:#E3EEFF;text-shadow:0 2px 12px rgba(2,6,26,.9);margin-top:90px}\n.pg-landing .mouse{width:24px;height:38px;border:2px solid rgba(227,238,255,.92);border-radius:13px;position:relative;box-shadow:0 0 18px rgba(122,219,231,.35)}\n.pg-landing .mouse::after{content:\"\";position:absolute;left:50%;top:8px;width:3px;height:8px;margin-left:-1.5px;border-radius:2px;width:3.5px;background:#BFF4FF;animation:wheel 1.8s ease-in-out infinite}\n@keyframes wheel{0%{opacity:0;transform:translateY(0)}30%{opacity:1}100%{opacity:0;transform:translateY(12px)}}\n/* under the surface */\n.pg-landing .s2{position:relative;background:transparent;padding-block:40px 120px}\n.pg-landing .say{margin:46px auto 0;text-align:center;font-size:clamp(22px,2.6vw,36px);font-weight:700;line-height:1.6;max-width:760px;text-wrap:balance}\n.pg-landing .s2{overflow:hidden}\n.pg-landing .deepsea{position:absolute;inset:0;width:100%;height:100%;z-index:0;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 28%,#000 72%,transparent 100%);mask-image:linear-gradient(180deg,transparent 0,#000 28%,#000 72%,transparent 100%);opacity:.85}\n.pg-landing .s2 .rise{z-index:2}\n@media (max-width:760px){.pg-landing .pills{gap:10px}.pg-landing .pill{width:96px;font-size:13px;text-align:center}.pg-landing .mtxt{min-height:330px}.pg-landing .morph-sec{flex-direction:column-reverse;margin-top:40px;gap:10px;min-height:0}.pg-landing .mshape{flex:none;width:72%;max-width:300px}.pg-landing .mtxt{width:100%;min-height:290px}.pg-landing .pills{right:auto;left:50%;transform:translateX(-50%)}.pg-landing .tx{text-align:center}.pg-landing .tx p{margin-inline:auto}}\n.pg-landing .rise{position:absolute;bottom:0;width:6px;height:6px;border-radius:50%;background:#7ADBE7;box-shadow:0 0 14px 3px rgba(122,219,231,.6);animation:rise 9s linear infinite;opacity:0}\n@keyframes rise{0%{transform:translateY(0);opacity:0}10%{opacity:1}100%{transform:translateY(-900px);opacity:0}}\n/* final */\n.pg-landing .s3{position:relative;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:28px;padding-block:100px 56px;background:radial-gradient(circle at 50% 40%,rgba(30,70,190,.35) 0,rgba(15,40,128,.15) 36%,transparent 62%)}\n.pg-landing .score{position:relative;width:360px;height:360px;max-width:86vw;max-height:86vw;border-radius:50%;display:grid;place-items:center;box-shadow:0 0 90px rgba(63,191,255,.35)}\n.pg-landing .score-in{width:84%;height:84%;border-radius:50%;background:#071146;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}\n.pg-landing .score-in .num{display:block;color:#fff;font-family:'Alexandria',sans-serif;font-weight:800;font-size:152px;line-height:.9;letter-spacing:-.05em}\n.pg-landing .score-in .lbl{font-size:18px;color:#7ADBE7;letter-spacing:.06em}\n.pg-landing .h3{margin:0;font-family:'Alexandria',sans-serif;font-weight:800;font-size:clamp(34px,4.6vw,64px);line-height:1.25;text-wrap:balance}\n.pg-landing .h3.end{font-size:clamp(34px,4.6vw,66px);line-height:1.3}\n.pg-landing .h3.end span,.pg-landing .title span{display:inline-block;padding:.06em .04em .26em;margin-bottom:-.2em;line-height:1.25}\n.pg-landing .h3.end span{background:linear-gradient(90deg,#07DDB9,#3FBFFF 25%,#7ADBE7 50%,#3FBFFF 75%,#07DDB9);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 6s linear infinite}\n.pg-landing .cta-row{display:flex;gap:14px;flex-wrap:wrap;justify-content:center;margin-top:8px}\n.pg-landing .cta{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:0 30px;border-radius:999px;font-size:17px;font-weight:700;text-decoration:none}\n.pg-landing .cta.p{background:#E8B04B;color:#0C1975;box-shadow:0 0 0 0 rgba(232,176,75,.5);animation:pulse 2.2s infinite}\n.pg-landing .cta.p:hover{color:#0C1975;filter:brightness(1.06)}\n.pg-landing .cta.s{border:1.5px solid rgba(255,255,255,.45);color:#fff}\n.pg-landing .cta.s:hover{background:rgba(255,255,255,.08);color:#fff}\n@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(232,176,75,.5)}100%{box-shadow:0 0 0 18px rgba(232,176,75,0)}}\n.pg-landing .fine{font-size:13.5px;color:#7F95C2}\n.pg-landing .foot{border-top:1px solid rgba(255,255,255,.08);padding-block:24px;font-size:14px;color:#7F95C2;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}\n@media (max-width:560px){\n .pg-landing .mc,.pg-landing .mc.mid{transform:translateY(40px) rotateX(18deg)}\n .pg-landing .fan{flex-wrap:wrap;max-width:330px;row-gap:12px}\n .pg-landing .mc{flex:0 0 calc((100% - 24px) / 3)}\n .pg-landing .mc.e-K{order:0 !important}.pg-landing .mc.e-Mg{order:1 !important}.pg-landing .mc.e-Na{order:2 !important}.pg-landing .mc.e-Ca{order:3 !important}.pg-landing .mc.e-Li{order:4 !important}\n}\n@media (max-width:760px){\n .pg-landing .nav-links{display:none}\n .pg-landing .s1{min-height:760px;padding-block:110px 120px}\n .pg-landing .s3{min-height:0;padding-block:80px 40px}\n .pg-landing .cta{flex:1 1 0;min-width:140px;padding:0 14px;font-size:16px;white-space:nowrap}\n .pg-landing .score{width:290px;height:290px}\n .pg-landing .score-in .num{font-size:120px}\n .pg-landing .cta-row{width:100%;max-width:400px;flex-direction:row;flex-wrap:nowrap;align-self:center}\n}\n@property --f{syntax:\"<percentage>\";inherits:false;initial-value:0%}\n.pg-landing .pill i.run{animation:pf 4.4s linear forwards}@keyframes pf{from{--f:0%}to{--f:100%}}\n.pg-landing .nr-fg.run{animation:nr 4.4s linear forwards}@keyframes nr{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n.pg-landing .score{animation:none}\n.pg-landing .score::after{content:\"\";position:absolute;inset:0;border-radius:50%;box-shadow:0 0 140px rgba(63,191,255,.55);opacity:0;animation:breatheO 3.2s ease-in-out infinite;pointer-events:none}@keyframes breatheO{50%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.pg-landing .bw,.pg-landing .title .bw{animation:none;opacity:1;filter:none;transform:none}.pg-landing .rise,.pg-landing .conv,.pg-landing .score::after,.pg-landing .cta.p,.pg-landing .mouse::after,.pg-landing .pill i.run,.pg-landing .nr-fg.run{animation:none}.pg-landing .kin .kw,.pg-landing .tx,.pg-landing .mc,.pg-landing .rev{transition:none}}\n.pg-landing .title .bw,.pg-landing .kin .kw,.pg-landing .h3.end .kw{padding:.12em .06em .34em;margin:-.12em -.06em -.34em}\n.pg-landing[dir=ltr] .hero-t{font-size:clamp(36px,6.1vw,93px) !important;line-height:1.02 !important;max-width:none;text-wrap:nowrap}\n.pg-landing[dir=ltr] .hero-t .lg{font-size:1.767em}\n.pg-landing[dir=ltr] .pill i{background:linear-gradient(90deg,#7ADBE7 var(--f,0%),rgba(255,255,255,.2) var(--f,0%))}\n.pg-landing[dir=ltr] .tx mark{background-position:0 88%}\n.pg-landing[dir=ltr] .arrowb.nx{left:auto;right:-8px}.pg-landing[dir=ltr] .arrowb.pv{right:auto;left:-8px}\n.pg-landing[dir=ltr] .nr-ar{transform:scaleY(-1) rotate(90deg)}\n.pg-landing[dir=ltr] .mc{transform:translateX(calc(var(--k) * (min(190px,17vw) + 22px))) translateY(calc(var(--a) * -14px)) translateZ(calc(var(--a) * -90px)) rotateX(22deg)}\n.pg-landing[dir=ltr] .mc.mid{transform:translateY(30px) rotateX(22deg)}\n@media (max-width:560px){.pg-landing[dir=ltr] .mc,.pg-landing[dir=ltr] .mc.mid{transform:translateY(40px) rotateX(18deg)}}\n.pg-landing[dir=ltr] .fan.on .mc{transform:none}";

export function LandingView({ v }: { v: any }) {
  const { t, dir, en } = useLang();
  return (
    <>
      {landingCss && <style href="pg-landing" precedence="medium">{landingCss}</style>}
      <div className="pg-landing rv" dir={dir}>
      <header className="nav">
        <nav className="wrap nav-in" aria-label={t("الرئيسية", "Main")}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
            <svg width="26" height="33" viewBox="0 0 64 80" aria-hidden="true">
              <defs>
                <linearGradient id="lgN" x1="0.2" y1="0" x2="0.6" y2="1">
                  <stop offset="0" stopColor="#7ADBE7" />
                  <stop offset="0.35" stopColor="#3FBFFF" />
                  <stop offset="0.7" stopColor="#1971E5" />
                  <stop offset="1" stopColor="#07DDB9" />
                </linearGradient>
              </defs>
              <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#lgN)" />
            </svg>
            <span dir="ltr" style={{ fontFamily: "'Alexandria',sans-serif", fontWeight: "700", fontSize: "19px", color: "#fff" }}>REJECT<span style={{ color: "#E8B04B" }}>2</span>VALUE</span>
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: "28px" }}>
          <div className="nav-links">
            <Link href="/rvi">{t("كيف نحسب RVI", "How RVI works")}</Link>
            <Link href="/market">{t("سوق الفرص", "Marketplace")}</Link>
            <Link href="/pricing">{t("الأسعار", "Pricing")}</Link>
          </div>
          <LangToggle />
          </div>
        </nav>
      </header>
      <section className="s1 hero" id="s1">
        <Sea className="ocean" variant="hero" target="s1" onFail={v.seaFailed} />
        <div className="caust-fallback" aria-hidden="true" style={{ opacity: v.fallbackOp }} />
        <span className="rise" style={{ right: "14%", width: "6px", height: "6px", animationDuration: "8s" }} />
        <span className="rise" style={{ right: "31%", width: "4px", height: "4px", animationDuration: "10s", animationDelay: "-3s" }} />
        <span className="rise" style={{ right: "52%", width: "7px", height: "7px", animationDuration: "9s", animationDelay: "-5s", background: "#ffe3a6", boxShadow: "0 0 16px 4px rgba(232,176,75,.8)" }} />
        <span className="rise" style={{ right: "70%", width: "5px", height: "5px", animationDuration: "11s", animationDelay: "-2s" }} />
        <span className="rise" style={{ right: "86%", width: "4px", height: "4px", animationDuration: "8.5s", animationDelay: "-6s", background: "#b9fff1" }} />
        <div className="wrap hero-in" ref={v.heroRef}>
          <h1 className="title hero-t">
            {t(["ما", "تحت", "السطح"], ["Beneath", "the", "Surface"]).flatMap((w, i) => [i ? (en && i === 1 ? <br key="br" /> : " ") : null, <span key={i} className={en && !i ? "bw lg" : "bw"} style={{ animationDelay: `${[0.3, 0.65, 1][i]}s` }}>{w}</span>])}
          </h1>
          <p className="lead" style={{ marginTop: "44px" }}>
            {t(["معادن", "في", "الرجيع", "الملحي", "تنتظر", "من", "يقرؤها"], ["Minerals", "hidden", "in", "desalination", "brine,", "waiting", "to", "be", "read"]).flatMap((w, i, all) => [i ? " " : null, <span key={i} className="bw sm" style={{ animationDelay: `${(1.6 + (0.9 * i) / (all.length - 1)).toFixed(2)}s` }}>{w}</span>])}
          </p>
        </div>
        <div className="hint" style={{ position: "relative", zIndex: "3" }}><span className="mouse" />{t("مرّر لتكتشف", "Scroll to explore")}</div>
      </section>
      <section className="s2" id="s2">
        <Sea className="ocean deepsea" variant="deep" />
        {" "}
        <span className="rise" style={{ right: "12%", animationDelay: "0s" }} />
        <span className="rise" style={{ right: "28%", animationDelay: "2.5s", background: "#07DDB9" }} />
        <span className="rise" style={{ right: "46%", animationDelay: "5s" }} />
        <span className="rise" style={{ right: "63%", animationDelay: "1.2s", background: "#E8B04B", boxShadow: "0 0 14px 3px rgba(232,176,75,.6)" }} />
        <span className="rise" style={{ right: "80%", animationDelay: "3.7s" }} />
        <span className="rise" style={{ right: "92%", animationDelay: "6.3s", background: "#07DDB9" }} />
        <div className="wrap" style={{ position: "relative", zIndex: "3" }}>
          <p className={`say rev ${v.sayOn}`} id="say">{t("من البحر إلى المعدن، في ثلاث محطات", "From seawater to minerals, in three stages")}</p>
          <div className="morph-sec" id="journey">
            <div className="mtxt">
              <div className={`tx ${v.tx0}`}>
                <small>{t("المحطة الأولى · السطح", "Stage one · The surface")}</small>
                <b>{t("مياه البحر", "Seawater")}</b>
                <p>{t("تدخل محطات التحلية، لتصل ", "Desalination plants turn it into ")}<mark>{t("عذبةً", "fresh water")}</mark>{t(" إلى كل بيت", " for every home")}</p>
              </div>
              <div className={`tx ${v.tx1}`}>
                <small>{t("المحطة الثانية · التحلية", "Stage two · Desalination")}</small>
                <b>{t("رجيع أشد تركيزًا", "Concentrated brine")}</b>
                <p>{t("وفي أثناء تحليتها، يتكوّن رجيع ملحي ", "Along the way it leaves behind a brine far ")}<mark>{t("أشد تركيزًا", "more concentrated")}</mark>{t(" من مياه البحر", " than the sea")}</p>
              </div>
              <div className={`tx gold ${v.tx2}`}>
                <small>{t("المحطة الثالثة · العمق", "Stage three · The depths")}</small>
                <b>{t("معادن تنتظر", "Untapped minerals")}</b>
                <p>{t("يُعامل اليوم عبئًا، ويحمل ", "Treated as waste today, it carries ")}<mark>{t("معادن قابلة للاستخلاص", "recoverable minerals")}</mark></p>
              </div>
              <div className="pills" role="tablist" aria-label={t("المحطات", "Stages")}>
                <button type="button" className={`pill ${v.pl0}`} onClick={v.go0}><span>{t("١ · السطح", "1 · Surface")}</span><i key={v.cycle} {...v.pill(0)} /></button>
                {" "}
                <button type="button" className={`pill ${v.pl1}`} onClick={v.go1}><span>{t("٢ · التحلية", "2 · Desalination")}</span><i key={v.cycle} {...v.pill(1)} /></button>
                {" "}
                <button type="button" className={`pill ${v.pl2}`} onClick={v.go2}><span>{t("٣ · العمق", "3 · Depths")}</span><i key={v.cycle} {...v.pill(2)} /></button>
              </div>
            </div>
            <div className="mshape">
              <svg viewBox="0 0 400 400" aria-hidden="true">
                <defs>
                  <linearGradient id="shB" x1=".2" y1="0" x2=".7" y2="1">
                    <stop offset="0" stopColor="#9BE8F2" />
                    <stop offset=".5" stopColor="#2F8BEF" />
                    <stop offset="1" stopColor="#0F2FA0" />
                  </linearGradient>
                  <linearGradient id="shG" x1=".2" y1="0" x2=".7" y2="1">
                    <stop offset="0" stopColor="#FFF1C9" />
                    <stop offset=".5" stopColor="#E8B04B" />
                    <stop offset="1" stopColor="#8A5A12" />
                  </linearGradient>
                </defs>
                <circle cx="200" cy="210" r="170" fill="none" stroke="rgba(122,219,231,.12)" strokeWidth="1.5" />
                <circle cx="200" cy="210" r="140" fill="none" stroke="rgba(122,219,231,.08)" strokeWidth="1" strokeDasharray="4 8" />
                <path ref={v.shapeB} d={DROP_D} fill="url(#shB)" className="shp" />
                <path ref={v.shapeG} d={DROP_D} fill="url(#shG)" style={{ opacity: 0 }} />
                <g className="det" style={cssText(v.det0)}><ellipse cx="160" cy="215" rx="16" ry="30" fill="rgba(255,255,255,.55)" /></g>
                <g className="det" style={cssText(v.det1)} fill="none" stroke="rgba(255,255,255,.75)" strokeWidth="3" strokeLinecap="round">
                  <path d="M120 250 H145 M120 280 H145 M170 250 H190 M170 280 H190 M225 250 H250 M225 280 H250 M282 170 H300 M282 210 H300 M282 250 H300" />
                </g>
                <g className="det" style={cssText(v.det2)} fill="none" stroke="rgba(255,255,255,.8)" strokeWidth="3" strokeLinejoin="round"><path d="M80 140 L200 210 L320 140 M200 210 V340" /></g>
              </svg>
              <button type="button" className="arrowb nx" onClick={v.goNext} aria-label={t("المحطة التالية", "Next stage")}>
                <svg viewBox="0 0 64 64" aria-hidden="true">
                  <circle cx="32" cy="32" r="28" className="nr-bg" />
                  <circle key={v.cycle} cx="32" cy="32" r="28" pathLength="1" {...v.ring} />
                  <path d="M38 22 L28 32 L38 42" className="nr-ar" />
                </svg>
              </button>
              {" "}
              <button type="button" className="arrowb pv" onClick={v.goPrev} aria-label={t("المحطة السابقة", "Previous stage")}>
                <svg viewBox="0 0 64 64" aria-hidden="true">
                  <circle cx="32" cy="32" r="28" className="nr-bg" />
                  <path d="M26 22 L36 32 L26 42" className="nr-ar" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="s4" id="s4">
        <div className="wrap">
          <span className="eyb">{t("ماذا يحمل الرجيع؟", "What's in the brine?")}</span>
          <h2>{t("معادن لها سوق", "Minerals with a market")}</h2>
          <p className="s4-sub">{t("لكل معدن تركيزه، ولكل تركيز قيمة نقيسها بدقة", "Each mineral has its own concentration, and each concentration a value we measure precisely")}</p>
          <div className={`fan ${v.fanOn}`} id="fan">
            <button type="button" className={`mc e-Li ${v.c0}`} onClick={v.t0} aria-label={t("الليثيوم: اضغط لمعرفة استخداماته", "Lithium: tap to see its uses")} style={{ "--k": "-2", "--a": "2", transitionDelay: ".8s", order: "4" } as React.CSSProperties}>
              <span className="flip">
                <span className="face" style={{ background: "linear-gradient(160deg,#7ADBE7,#1971E5)" }}>
                  <span className="z">3</span>
                  <span className="sy">Li</span>
                  <span className="nm">{t("الليثيوم", "Lithium")}</span>
                </span>
                <span className="back">
                  <small>{t("يدخل في", "Used in")}</small>
                  <b>{t("بطاريات الجوالات والسيارات الكهربائية", "Phone and electric car batteries")}</b>
                  <span className="sy2">Li</span>
                </span>
              </span>
            </button>
            {" "}
            <button type="button" className={`mc e-Ca z2 ${v.c1}`} onClick={v.t1} aria-label={t("الكالسيوم: اضغط لمعرفة استخداماته", "Calcium: tap to see its uses")} style={{ "--k": "-1", "--a": "1", transitionDelay: ".4s", order: "3" } as React.CSSProperties}>
              <span className="flip">
                <span className="face" style={{ background: "linear-gradient(160deg,#3FBFFF,#1C3F86)" }}>
                  <span className="z">20</span>
                  <span className="sy">Ca</span>
                  <span className="nm">{t("الكالسيوم", "Calcium")}</span>
                </span>
                <span className="back"><small>{t("يدخل في", "Used in")}</small><b>{t("مواد البناء ومعالجة المياه", "Building materials and water treatment")}</b><span className="sy2">Ca</span></span>
              </span>
            </button>
            {" "}
            <button type="button" className={`mc e-K ${v.c2}`} onClick={v.t2} aria-label={t("البوتاسيوم: اضغط لمعرفة استخداماته", "Potassium: tap to see its uses")} style={{ "--k": "2", "--a": "2", transitionDelay: ".8s", order: "0" } as React.CSSProperties}>
              <span className="flip">
                <span className="face" style={{ background: "linear-gradient(160deg,#07DDB9,#1766CE)" }}>
                  <span className="z">19</span>
                  <span className="sy">K</span>
                  <span className="nm">{t("البوتاسيوم", "Potassium")}</span>
                </span>
                <span className="back">
                  <small>{t("يدخل في", "Used in")}</small>
                  <b>{t("الأسمدة الزراعية وتغذية المحاصيل", "Fertilizers and crop nutrition")}</b>
                  <span className="sy2">K</span>
                </span>
              </span>
            </button>
            {" "}
            <button type="button" className={`mc e-Na z2 ${v.c3}`} onClick={v.t3} aria-label={t("الصوديوم: اضغط لمعرفة استخداماته", "Sodium: tap to see its uses")} style={{ "--k": "1", "--a": "1", transitionDelay: ".4s", order: "1" } as React.CSSProperties}>
              <span className="flip">
                <span className="face" style={{ background: "linear-gradient(160deg,#1766CE,#0C1975)" }}>
                  <span className="z">11</span>
                  <span className="sy">Na</span>
                  <span className="nm">{t("الصوديوم", "Sodium")}</span>
                </span>
                <span className="back"><small>{t("يدخل في", "Used in")}</small><b>{t("صناعة الكلور والصودا الكاوية", "Chlorine and caustic soda")}</b><span className="sy2">Na</span></span>
              </span>
            </button>
            {" "}
            <button type="button" className={`mc e-Mg mid ${v.c4}`} onClick={v.t4} aria-label={t("المغنيسيوم: اضغط لمعرفة استخداماته", "Magnesium: tap to see its uses")} style={{ "--k": "0", "--a": "0", transitionDelay: ".1s", order: "2" } as React.CSSProperties}>
              <span className="flip">
                <span className="face" style={{ background: "linear-gradient(160deg,#1971E5,#0C1975)", borderColor: "rgba(232,176,75,.7)" }}>
                  <span className="z">12</span>
                  <span className="sy">Mg</span>
                  <span className="nm">{t("المغنيسيوم", "Magnesium")}</span>
                </span>
                <span className="back">
                  <small>{t("يدخل في", "Used in")}</small>
                  <b>{t("السبائك الخفيفة والأسمدة الزراعية", "Lightweight alloys and fertilizers")}</b>
                  <span className="sy2">Mg</span>
                </span>
              </span>
            </button>
          </div>
          <p className="tap">{t("المس البطاقة لتكتشف أين يدخل كل معدن", "Tap a card to see where each mineral is used")}</p>
        </div>
      </section>
      <section className="s3" id="s3">
        <div className="wrap" style={{ display: "flex", justifyContent: "center", marginBottom: "14px" }}>
          <h2 className={`h3 end kin ${v.endOn}`} id="endT">
            <span className="kw" style={{ "--x": "-260px", "--y": "-120px", "--r": "-14deg", transitionDelay: ".0s" } as React.CSSProperties}>{t("من", "From")}</span>
            {" "}
            <span className="kw" style={{ "--x": "220px", "--y": "-160px", "--r": "10deg", transitionDelay: ".18s" } as React.CSSProperties}>{t("قطرة", "drop")}</span>
            {" "}
            <span className="kw grad" style={{ "--x": "-180px", "--y": "140px", "--r": "8deg", transitionDelay: ".36s" } as React.CSSProperties}><span>{t("إلى قيمة", "to value")}</span></span>
          </h2>
        </div>
        <div style={{ position: "relative" }}>
          <span className="conv" style={{ "--x": "-340px", "--y": "-180px" } as React.CSSProperties} />
          <span className="conv" style={{ "--x": "320px", "--y": "-220px", animationDelay: ".5s" } as React.CSSProperties} />
          <span className="conv" style={{ "--x": "-280px", "--y": "200px", animationDelay: "1s", background: "#07DDB9" } as React.CSSProperties} />
          <span className="conv" style={{ "--x": "300px", "--y": "160px", animationDelay: "1.5s" } as React.CSSProperties} />
          <span className="conv" style={{ "--x": "0px", "--y": "-300px", animationDelay: "2s", background: "#E8B04B", boxShadow: "0 0 12px 3px rgba(232,176,75,.7)" } as React.CSSProperties} />
          <span className="conv" style={{ "--x": "-120px", "--y": "280px", animationDelay: "2.5s" } as React.CSSProperties} />
          <div className="score" id="score" ref={v.scoreRef} style={{ background: "conic-gradient(#07DDB9 0deg, #3FBFFF 0deg, rgba(255,255,255,.1) 0deg 360deg)" }} role="img" aria-label={t("مثال لمؤشر قيمة الرجيع", "Example brine value index")}>
            <div className="score-in"><b className="num" ref={v.numRef}>0</b><span className="lbl">RVI / 100</span></div>
          </div>
        </div>
        <div className="wrap" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "18px" }}>
          <div className="cta-row">
            <Link className="cta p" href="/signup">{t("ابدأ الاستكشاف", "Start exploring")}</Link>
            <a className="cta s" href="https://reject2value.vercel.app/signup">{t("أنشئ حسابك على المنصة", "Create your account on the platform")}</a>
          </div>
          <span className="fine">{t("الرقم توضيحي من بيانات تجريبية", "Illustrative figure based on sample data")}</span>
        </div>
      </section>
      <footer className="wrap foot">
        <span dir="ltr">REJECT2VALUE · HydroNova</span>
        <span>{t("منصة استثمارية لتحويل الرجيع الملحي إلى قيمة", "An investment platform that turns desalination brine into value")}</span>
      </footer>
    </div>
    </>
  );
}
