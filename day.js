// =====================================================================
// خلاص · Khlass — قواعد يوم التحصيل (مشتركة بين تطبيق المحل وبوابة المحصّل)
// board(): ترتيب الدفع وهل يكفي المال — نفس قاعدة _day_board في supabase/4_collection_day.sql
// demo.*: نسخة تجريبية (localStorage) من دوال قاعدة البيانات، بنفس الأخطاء ونفس الشروط
// =====================================================================
(function(){
'use strict';
const ACTIVE=['waiting','called'];
const pad=n=>String(n).padStart(2,'0');
const isoDate=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const localDate=ts=>isoDate(new Date(ts));
const hhmm=d=>pad(d.getHours())+':'+pad(d.getMinutes());
const dow=iso=>new Date(iso+'T12:00:00').getDay();
const addDays=(iso,n)=>{const d=new Date(iso+'T12:00:00');d.setDate(d.getDate()+n);return isoDate(d)};
const todayIso=()=>isoDate(new Date());
const uid=()=>crypto.randomUUID?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g,()=>(Math.random()*16|0).toString(16));
const fail=code=>{throw new Error(code)};

// --- ترتيب الدفع والتوقع ---
// الأولوية (حسب الترتيب) ثم من لهم أولوية من أمس ثم الطابور بالأرقام.
// المتبقي = الميزانية − المدفوع اليوم − المحجوز للأولويات − المحجوز لمواعيد اليوم المتبقية.
function board({day,tickets,appts,bal,rank}){
  const exp=t=>t.requested_amount!=null?+t.requested_amount:Math.max(0,+bal(t.supplier_id)||0);
  const mine=(tickets||[]).filter(t=>t.day_id===day.id);
  const dayAppts=(appts||[]).filter(a=>localDate(a.starts_at)===day.date);
  const paid=mine.filter(t=>t.status==='served').reduce((s,t)=>s+ +(t.paid_amount||0),0)+dayAppts.filter(a=>a.status==='done').reduce((s,a)=>s+ +(a.paid_amount||0),0);
  const act=mine.filter(t=>ACTIVE.includes(t.status)).sort((a,b)=>((b.kind==='priority')-(a.kind==='priority'))||(a.kind==='priority'&&b.kind==='priority'?(rank(a.supplier_id)||0)-(rank(b.supplier_id)||0):0)||((b.carry_over?1:0)-(a.carry_over?1:0))||(a.number-b.number));
  const prioRes=act.filter(t=>t.kind==='priority').reduce((s,t)=>s+exp(t),0);
  const booked=dayAppts.filter(a=>a.status==='booked');
  const apptRes=booked.reduce((s,a)=>s+Math.max(0,+bal(a.supplier_id)||0),0);
  const known=day.budget!=null&&day.budget!=='';
  let rem=known?+day.budget-paid-prioRes-apptRes:null,cut=false;const start=rem;
  const rows=act.map((t,i)=>{const e=exp(t);let fits=null,give=e;
    if(!known)fits=null;
    else if(t.kind==='priority')fits='yes';
    else if(!cut&&e<=rem){fits='yes';rem-=e}
    else if(!cut&&rem>0){fits='partial';give=rem;cut=true;rem=0}
    else{fits='no';cut=true;give=0}
    return {t,pos:i+1,expected:e,fits,give}});
  return {known,budget:known?+day.budget:null,paid,prioRes,apptRes,remaining:start,left:rem,rows,appts:dayAppts};
}

// --- الرصيد (نفس قاعدة التطبيق) ---
function balance(D,sid){const s=D.suppliers.find(x=>x.id===sid);if(!s)return 0;
  return (+s.opening_balance||0)+D.invoices.filter(i=>i.supplier_id===sid&&!i.void).reduce((a,i)=>a+(i.kind==='return'?-i.amount:+i.amount),0)
    -D.payments.filter(p=>p.supplier_id===sid&&!p.void&&p.cheque_status!=='bounced').reduce((a,p)=>a+ +p.amount,0)}
const boardOf=(D,day)=>board({day,tickets:D.tickets,appts:D.appts,bal:sid=>balance(D,sid),rank:sid=>(D.suppliers.find(s=>s.id===sid)||{}).priority_rank||0});

// --- خانات المواعيد ---
function slots(settings,date,appts,shopId,now=new Date()){
  const st=settings;if(!st)return [];
  const taken=new Set((appts||[]).filter(a=>a.shop_id===shopId&&!['cancelled','rescheduled'].includes(a.status)).map(a=>new Date(a.starts_at).getTime()));
  const out=[],m=+st.slot_minutes||15;
  for(const w of st.appointment_windows||[]){if(+w.day!==dow(date))continue;
    const end=new Date(date+'T'+String(w.to).slice(0,5)+':00').getTime();
    for(let x=new Date(date+'T'+String(w.from).slice(0,5)+':00').getTime();x+m*6e4<=end;x+=m*6e4)if(x>now.getTime()&&!taken.has(x))out.push(new Date(x).toISOString())}
  return out.sort();
}
const apptsOn=(D,shopId,date)=>(D.appts||[]).filter(a=>a.shop_id===shopId&&!['cancelled','rescheduled'].includes(a.status)&&localDate(a.starts_at)===date);

// ======================= النسخة التجريبية (نفس دوال قاعدة البيانات) =======================
const nextNo=(D,dayId)=>D.tickets.filter(t=>t.day_id===dayId).reduce((m,t)=>Math.max(m,t.number),0)+1;
const shopActive=D=>D.shop&&D.shop.status==='active'&&D.shop.subscription_until>=todayIso();
function init(D){D.days=D.days||[];D.tickets=D.tickets||[];D.appts=D.appts||[];return D}
function ensure(D,date){init(D);let d=D.days.find(x=>x.date===date);if(d)return d;
  d={id:uid(),shop_id:D.shop.id,date,budget:null,queue_limit:(D.settings&&D.settings.daily_queue_limit)||10,status:'planned',day_token:uid().replace(/-/g,'').slice(0,24),opened_at:null,closed_at:null,created_at:new Date().toISOString()};
  D.days.push(d);
  const old=D.tickets.filter(t=>t.status==='no_money'&&t.carry_over&&!t.carried_to&&(D.days.find(x=>x.id===t.day_id)||{}).date<date)
    .sort((a,b)=>(D.days.find(x=>x.id===a.day_id).date).localeCompare(D.days.find(x=>x.id===b.day_id).date)||a.number-b.number);
  for(const r of old){if(D.tickets.some(t=>t.day_id===d.id&&t.supplier_id===r.supplier_id&&ACTIVE.includes(t.status)))continue;
    const n={...r,id:uid(),day_id:d.id,number:nextNo(D,d.id),status:'waiting',carry_over:true,carried_from:r.id,carried_to:null,paid_amount:null,payment_id:null,joined_at:new Date().toISOString(),called_at:null,served_at:null};
    D.tickets.push(n);r.carried_to=n.id}
  return d}
const memberWrite=D=>{if(!shopActive(D))fail('shop inactive')};
const getDay=(D,id)=>{const d=D.days.find(x=>x.id===id);if(!d)fail('bad day');if(d.status==='closed')fail('day closed');return d};
const queueCount=(D,dayId)=>D.tickets.filter(t=>t.day_id===dayId&&t.kind==='queue'&&t.status!=='cancelled').length;
const demo={
  prepare(D,date){memberWrite(D);return ensure(D,date||todayIso())},
  set(D,dayId,budget,limit){memberWrite(D);const d=getDay(D,dayId);if(budget!=null&&budget<0)fail('bad budget');
    if(budget!=null)d.budget=+budget;if(limit!=null)d.queue_limit=+limit;if(d.budget!=null){d.status='open';d.opened_at=d.opened_at||new Date().toISOString()}return d},
  ticketAdd(D,dayId,sid,cid,amount,note,by){memberWrite(D);const d=getDay(D,dayId);const s=D.suppliers.find(x=>x.id===sid);if(!s)fail('bad supplier');
    if(cid&&!D.links.some(l=>l.supplier_id===sid&&l.collector_id===cid&&l.status==='active'))fail('bad collector');
    const kind=s.collection_mode==='priority'?'priority':'queue';
    if(kind==='queue'&&queueCount(D,d.id)>=d.queue_limit)fail('queue full');
    if(D.tickets.some(t=>t.day_id===d.id&&t.supplier_id===sid&&ACTIVE.includes(t.status)))fail('already');
    const t={id:uid(),day_id:d.id,shop_id:D.shop.id,supplier_id:sid,collector_id:cid||null,number:nextNo(D,d.id),kind,status:'waiting',requested_amount:amount?+amount:null,paid_amount:null,payment_id:null,carry_over:false,note:note||null,created_by:by||null,joined_at:new Date().toISOString()};
    D.tickets.push(t);return t},
  ticketSet(D,id,status,paid,payment){memberWrite(D);const t=D.tickets.find(x=>x.id===id);if(!t)fail('bad ticket');getDay(D,t.day_id);
    if(['served','cancelled'].includes(t.status))fail('ticket final');
    if(status==='waiting'&&!['called','skipped','no_money','no_show'].includes(t.status))fail('bad status');
    if(status==='served'&&(paid==null||paid<0))fail('bad amount');
    if(status==='waiting'&&D.tickets.some(x=>x.day_id===t.day_id&&x.supplier_id===t.supplier_id&&ACTIVE.includes(x.status)&&x.id!==t.id))fail('already');
    t.status=status;if(status==='called')t.called_at=new Date().toISOString();if(status==='served'){t.served_at=new Date().toISOString();t.paid_amount=+paid;t.payment_id=payment||null}return t},
  apptSet(D,id,status,paid,payment){memberWrite(D);const a=D.appts.find(x=>x.id===id);if(!a)fail('bad appointment');if(a.status!=='booked')fail('appointment final');
    if(status==='done'&&(paid==null||paid<0))fail('bad amount');a.status=status;if(status==='done'){a.paid_amount=+paid;a.payment_id=payment||null}return a},
  close(D,dayId,carry){memberWrite(D);const d=getDay(D,dayId);const mode=(D.settings&&D.settings.carry_over)||'priority_next_day';
    const c=mode==='priority_next_day'?true:mode==='normal'?false:carry;if(c==null)fail('carry choice required');let n=0;
    for(const t of D.tickets)if(t.day_id===d.id&&ACTIVE.includes(t.status)){t.status='no_money';t.carry_over=c;n++}
    for(const a of apptsOn(D,D.shop.id,d.date))if(a.status==='booked')a.status='no_show';
    d.status='closed';d.closed_at=new Date().toISOString();return n},
  // --- المحصّل ---
  myLink(D,linkId,uidCol){const l=D.links.find(x=>x.id===linkId);const c=D.collectors.find(x=>x.id===(l&&l.collector_id));
    if(!l||!c||c.user_id!==uidCol||l.status!=='active')fail('link inactive');if(!shopActive(D))fail('shop inactive');return l},
  qrInfo(D,token,uidCol){init(D);const d=D.days.find(x=>x.day_token===token&&x.date===todayIso()&&x.status!=='closed');if(!d)return null;
    const c=D.collectors.find(x=>x.user_id===uidCol);const ls=D.links.filter(l=>c&&l.collector_id===c.id&&l.status==='active');if(!ls.length)return null;
    const st=D.settings||{};return {shop_id:D.shop.id,shop:D.shop.name,gps:!!st.gps_check&&st.gps_lat!=null,links:ls.map(l=>l.id)}},
  take(D,linkId,uidCol,o={}){init(D);const l=demo.myLink(D,linkId,uidCol),st=D.settings;if(!st)fail('no settings');
    const s=D.suppliers.find(x=>x.id===l.supplier_id),T=todayIso();if(s.collection_mode==='appointment')fail('use appointment');
    const kind=s.collection_mode==='priority'?'priority':'queue';if(!st.days.includes(dow(T)))fail('not today');
    if(kind==='queue'){if(st.queue_mode==='manual')fail('manual mode');
      if(st.queue_mode==='remote'&&hhmm(new Date())<String(st.queue_open_time).slice(0,5))fail('too early');
      if(st.queue_mode==='onsite_qr'){const d=D.days.find(x=>x.date===T);if(!d||!o.token||d.day_token!==o.token)fail('bad token');
        if(st.gps_check&&st.gps_lat!=null){if(o.lat==null)fail('gps required');if(meters(o.lat,o.lng,st.gps_lat,st.gps_lng)>150)fail('too far')}}}
    const d=ensure(D,T);if(d.status==='closed')fail('day closed');
    if(D.tickets.some(t=>t.day_id===d.id&&t.supplier_id===l.supplier_id&&ACTIVE.includes(t.status)))fail('already');
    if(kind==='queue'&&queueCount(D,d.id)>=d.queue_limit)fail('queue full');
    const t={id:uid(),day_id:d.id,shop_id:D.shop.id,supplier_id:l.supplier_id,collector_id:l.collector_id,number:nextNo(D,d.id),kind,status:'waiting',requested_amount:o.amount||null,paid_amount:null,payment_id:null,carry_over:false,note:null,created_by:uidCol,joined_at:new Date().toISOString()};
    D.tickets.push(t);const r=boardOf(D,d).rows.find(x=>x.t.id===t.id);return {id:t.id,number:t.number,kind,ahead:r?r.pos-1:0}},
  cancelTicket(D,id,uidCol){const t=D.tickets.find(x=>x.id===id);if(!t)fail('bad ticket');const c=D.collectors.find(x=>x.user_id===uidCol);
    const l=D.links.find(x=>c&&x.collector_id===c.id&&x.supplier_id===t.supplier_id);if(!l)fail('bad ticket');demo.myLink(D,l.id,uidCol);
    if(t.collector_id&&t.collector_id!==c.id)fail('bad ticket');if(!ACTIVE.includes(t.status))fail('ticket final');t.status='cancelled'},
  slots(D,linkId,uidCol,date){init(D);const l=demo.myLink(D,linkId,uidCol),st=D.settings;const T=todayIso();
    if(date<T||date>addDays(T,14)||!st)return {slots:[],full:false};
    const n=apptsOn(D,l.shop_id,date).length;if(n>=st.max_appointments_per_day)return {slots:[],full:true};
    return {full:false,minutes:st.slot_minutes,slots:slots(st,date,D.appts,l.shop_id)}},
  book(D,linkId,uidCol,starts){init(D);const l=demo.myLink(D,linkId,uidCol),st=D.settings;const s=D.suppliers.find(x=>x.id===l.supplier_id);
    if(s.collection_mode!=='appointment')fail('not appointment');if(!st)fail('no settings');const date=localDate(starts);
    if(date>addDays(todayIso(),14))fail('slot invalid');
    if(apptsOn(D,l.shop_id,date).length>=st.max_appointments_per_day)fail('appts full');
    if(D.appts.some(a=>a.shop_id===l.shop_id&&a.supplier_id===l.supplier_id&&a.status==='booked'&&localDate(a.starts_at)===date))fail('already');
    const x=new Date(starts).getTime();if(D.appts.some(a=>a.shop_id===l.shop_id&&new Date(a.starts_at).getTime()===x&&!['cancelled','rescheduled'].includes(a.status)))fail('slot taken');
    if(!slots(st,date,D.appts,l.shop_id).some(v=>new Date(v).getTime()===x))fail('slot invalid');
    const a={id:uid(),shop_id:l.shop_id,supplier_id:l.supplier_id,collector_id:l.collector_id,starts_at:new Date(x).toISOString(),ends_at:new Date(x+st.slot_minutes*6e4).toISOString(),status:'booked',paid_amount:null,created_at:new Date().toISOString()};
    D.appts.push(a);return a.id},
  cancelAppt(D,id,uidCol){const a=(D.appts||[]).find(x=>x.id===id);const c=D.collectors.find(x=>x.user_id===uidCol);if(!a||!c||a.collector_id!==c.id)fail('bad appointment');
    const l=D.links.find(x=>x.collector_id===c.id&&x.supplier_id===a.supplier_id);demo.myLink(D,l.id,uidCol);if(a.status!=='booked')fail('appointment final');a.status='cancelled'},
  // حالة اليوم لرابط (نفس شكل _link_today)
  linkToday(D,l){init(D);const st=D.settings,T=todayIso(),d=D.days.find(x=>x.date===T);let tk=null,b=null;
    if(d){tk=D.tickets.filter(t=>t.day_id===d.id&&t.supplier_id===l.supplier_id&&(!t.collector_id||t.collector_id===l.collector_id)).sort((a,b)=>(ACTIVE.includes(b.status)-ACTIVE.includes(a.status))||String(b.joined_at).localeCompare(String(a.joined_at)))[0]||null;
      if(tk&&ACTIVE.includes(tk.status))b=boardOf(D,d).rows.find(x=>x.t.id===tk.id)}
    return {date:T,now:hhmm(new Date()),is_day:!!st&&st.days.includes(dow(T)),
      day:d?{status:d.status,budget_set:d.budget!=null,queue_count:queueCount(D,d.id),queue_limit:d.queue_limit}:null,
      ticket:tk?{id:tk.id,number:tk.number,status:tk.status,kind:tk.kind,carry_over:tk.carry_over,paid:tk.paid_amount,ahead:b?b.pos-1:null,fits:b?b.fits:null}:null,
      appointments:D.appts.filter(a=>a.shop_id===l.shop_id&&a.supplier_id===l.supplier_id&&a.status==='booked'&&new Date(a.ends_at)>new Date()).sort((a,b)=>a.starts_at.localeCompare(b.starts_at)).map(a=>({id:a.id,starts_at:a.starts_at,ends_at:a.ends_at,status:a.status}))}}
};
function meters(a,b,c,d){const r=x=>x*Math.PI/180;return 2*6371000*Math.asin(Math.sqrt(Math.sin(r(c-a)/2)**2+Math.cos(r(a))*Math.cos(r(c))*Math.sin(r(d-b)/2)**2))}

// رسائل الأخطاء (رموز قاعدة البيانات ← مفتاح الترجمة)
const ERR=[['queue full','dqErrFull'],['already','dqErrAlready'],['day closed','dqErrClosed'],['not today','dqErrNotToday'],['too early','dqErrEarly'],['bad token','dqErrToken'],
  ['gps required','dqErrGps'],['too far','dqErrFar'],['manual mode','dqErrManual'],['use appointment','dqErrUseAppt'],['slot taken','dqErrTaken'],['slot invalid','dqErrSlot'],
  ['appts full','dqErrApptsFull'],['link inactive','cpBlocked'],['shop inactive','readOnly'],['carry choice required','dqErrCarry'],['ticket final','dqErrFinal'],['no settings','cpNoSettings'],['device','devBlockedT']];
function errKey(msg){const m=String(msg||'');const f=ERR.find(([c])=>m.includes(c));return f?f[1]:null}

window.KhDay={board,boardOf,balance,slots,demo,errKey,localDate,todayIso,addDays,dow,hhmm,ACTIVE};
})();
