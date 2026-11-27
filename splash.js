// =====================================================================
// خلاص · Khlass — شاشة الافتتاح المتحركة (CSS + SVG فقط، بدون فيديو)
// أول فتح: النسخة الكاملة (~2.4 ث) · الفتحات التالية: نسخة قصيرة (< 1 ث)
// لا تؤخّر التطبيق (يُحمَّل خلفها) · لمسة واحدة تتجاوزها · prefers-reduced-motion: لا تظهر
// الاستعمال: <script src="splash.js" data-sub="tagline"></script> أول عنصر في <body> (بعد i18n.js)
// =====================================================================
(function(){
  'use strict';
  const me=document.currentScript,subKey=(me&&me.dataset.sub)||'tagline';
  try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return}catch(e){}
  let seen=null;try{seen=localStorage.getItem('kh_splash')}catch(e){}
  try{localStorage.setItem('kh_splash','1')}catch(e){}
  const k=seen?0.24:1;                                    // short version on later opens
  const t=window.I18N?I18N.t:(x=>x);
  const sub=t(subKey);
  const s=document.createElement('style');
  s.textContent=`#kh-splash{--k:${k};position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;
    background:radial-gradient(120% 90% at 100% 0%,#14946f 0%,#0B5A47 42%,#0B3D33 100%);color:#fff;transition:opacity .35s ease;cursor:pointer;
    font-family:"Readex Pro","IBM Plex Sans Arabic",system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
  #kh-splash.out{opacity:0;pointer-events:none}
  #kh-splash svg{width:104px;height:104px;overflow:visible;filter:drop-shadow(0 10px 30px rgba(0,0,0,.25))}
  #kh-splash .sq{transform-origin:32px 32px;animation:khPop calc(.45s*var(--k)) cubic-bezier(.2,.9,.3,1.35) both}
  #kh-splash .ck{stroke-dasharray:50;stroke-dashoffset:50;animation:khDraw calc(.55s*var(--k)) ease-out calc(.3s*var(--k)) forwards}
  #kh-splash .dt{transform-box:fill-box;transform-origin:center;animation:khDrop calc(.75s*var(--k)) cubic-bezier(.3,0,.4,1) calc(.7s*var(--k)) both}
  #kh-splash .br{direction:ltr;font-size:30px;font-weight:700;letter-spacing:.5px;white-space:nowrap}
  #kh-splash .ch{display:inline-block;opacity:0;transform:translateY(10px);animation:khIn calc(.3s*var(--k)) ease-out forwards}
  #kh-splash .ar{display:inline-block;font-family:"IBM Plex Sans Arabic","Readex Pro",sans-serif;clip-path:inset(0 0 0 100%);animation:khWipe calc(.5s*var(--k)) ease-out calc(1.45s*var(--k)) forwards}
  #kh-splash .sub{font-size:15px;opacity:0;color:#F7D488;animation:khFade calc(.4s*var(--k)) ease-out calc(1.85s*var(--k)) forwards}
  @keyframes khPop{from{transform:scale(.4);opacity:0}to{transform:scale(1);opacity:1}}
  @keyframes khDraw{to{stroke-dashoffset:0}}
  @keyframes khDrop{0%{transform:translateY(-80px);opacity:0}45%{transform:translateY(0);opacity:1}63%{transform:translateY(-14px)}78%{transform:translateY(0)}90%{transform:translateY(-4px)}100%{transform:translateY(0);opacity:1}}
  @keyframes khIn{to{opacity:1;transform:none}}
  @keyframes khWipe{to{clip-path:inset(0 0 0 0)}}
  @keyframes khFade{to{opacity:.95}}`;
  document.head.appendChild(s);
  const el=document.createElement('div');el.id='kh-splash';el.setAttribute('role','presentation');el.setAttribute('aria-hidden','true');
  const latin='Khlass'.split('').map((c,i)=>`<span class="ch" style="animation-delay:calc(${(1.0+i*.06).toFixed(2)}s*var(--k))">${c}</span>`).join('');
  el.innerHTML=`<svg viewBox="0 0 64 64"><defs><linearGradient id="khsg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#16B386"/><stop offset="1" stop-color="#0B3D33"/></linearGradient></defs>
    <rect class="sq" width="64" height="64" rx="18" fill="url(#khsg)" stroke="rgba(255,255,255,.18)"/>
    <path class="ck" d="M18 33l9 9 19-20" fill="none" stroke="#fff" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle class="dt" cx="48" cy="46" r="6" fill="#F2B33D"/></svg>
    <div class="br">${latin}<span class="ch" style="animation-delay:calc(1.4s*var(--k))">&nbsp;·&nbsp;</span><span class="ar">خلاص</span></div>
    <div class="sub">${String(sub).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}</div>`;
  const put=()=>{(document.body||document.documentElement).appendChild(el)};
  if(document.body)put();else document.addEventListener('DOMContentLoaded',put);
  let done=false;
  const end=()=>{if(done)return;done=true;el.classList.add('out');setTimeout(()=>{el.remove();s.remove()},400)};
  el.addEventListener('click',end);el.addEventListener('touchstart',end,{passive:true});
  setTimeout(end,seen?500:2200);                          // + 0.35 s fade: short < 1 s, full ≈ 2.5 s
})();
