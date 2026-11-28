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
      if(st.queue_mode==='onsite_qr'){const d=D.days.find(x=>x.date===T);if(!o.token||(o.token!==D.shop.door_code&&(!d||d.day_token!==o.token)))fail('bad token');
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
  ['appts full','dqErrApptsFull'],['cheque number required','enterChq'],['empty collection','ccErrEmpty'],['bad amount','ccErrAmount'],['bad ticket','dqErrFinal'],['collector not approved','trErrNotApproved'],['duplicate ref','dpErrRef'],['duplicate cheque','dpErrCheque'],['already closed','ccAlready'],['bad cheque transition','dqErrFinal'],['bad replacement','dqErrFinal'],['bad phone','trErrPhone'],['link inactive','cpBlocked'],['shop inactive','readOnly'],['carry choice required','dqErrCarry'],['ticket final','dqErrFinal'],['no settings','cpNoSettings'],['device','devBlockedT']];
function errKey(msg){const m=String(msg||'');const f=ERR.find(([c])=>m.includes(c));return f?f[1]:null}

// ======================= المرحلة 4: التحصيل مع الإرجاع (نسخة تجريبية من collection_create) =======================
demo.collect=function(D,a,by){memberWrite(D);init(D);D.collections=D.collections||[];
  const s=D.suppliers.find(x=>x.id===a.supplier);if(!s)fail('bad supplier');
  const pays=a.payments||[];if(pays.length>5)fail('bad payments');
  let tk=null,ap=null,col=a.collector||null;
  if(a.ticket){tk=D.tickets.find(t=>t.id===a.ticket&&t.supplier_id===s.id);if(!tk||!ACTIVE.includes(tk.status))fail('bad ticket');if((D.days.find(d=>d.id===tk.day_id)||{}).status==='closed')fail('day closed');col=col||tk.collector_id}
  if(a.appt){ap=D.appts.find(x=>x.id===a.appt&&x.supplier_id===s.id);if(!ap||ap.status!=='booked')fail('bad appointment');col=col||ap.collector_id}
  let paid=0;for(const p of pays){const m=p.method||'cash';if(!(+p.amount>0))fail('bad amount');if(!['cash','cheque','transfer','ccp'].includes(m))fail('bad method');if(m==='cheque'&&!String(p.cheque_no||'').trim())fail('cheque number required');if(m==='cheque'&&!p.duplicate_override&&demo.dupCheque(D,p.cheque_no,p.bank))fail('duplicate cheque');paid+=+p.amount}
  if(a.ret&&!a.ret.duplicate_override&&demo.dupRef(D,s.id,'return',a.ret.ref))fail('duplicate ref');
  const ret=a.ret?+a.ret.amount:0;if(a.ret&&!(ret>0))fail('bad amount');if(paid<=0&&ret<=0)fail('empty collection');
  const bal0=balance(D,s.id),T=todayIso(),yr=+T.slice(0,4),now=new Date().toISOString(),id=uid();
  D.receiptSeq=D.receiptSeq||{};const n=D.receiptSeq[yr]=(D.receiptSeq[yr]||0)+1;const no='C-'+yr+'-'+String(n).padStart(6,'0');
  if(col&&!D.links.some(l=>l.supplier_id===s.id&&l.collector_id===col&&l.status==='active'))fail('collector not approved');
  D.collections.push({id,confirm_token:uid().replace(/-/g,'').slice(0,24),shop_id:D.shop.id,supplier_id:s.id,collector_id:col,day_id:tk?tk.day_id:null,ticket_id:a.ticket||null,appointment_id:a.appt||null,receipt_no:no,receiver_name:a.receiver||null,signature:a.signature||null,
    total_paid:paid,total_returned:ret,balance_before:bal0,balance_after:bal0-paid-ret,note:a.note||null,created_by:by,created_at:now});
  let first=null;
  for(const p of pays){const m=p.method||'cash',r={id:uid(),confirm_token:uid().replace(/-/g,'').slice(0,24),shop_id:D.shop.id,supplier_id:s.id,invoice_id:null,amount:+p.amount,date:T,method:m,receiver_name:a.receiver||null,signature:a.signature||null,photo:null,note:a.note||null,void:false,collection_id:id,created_by:by,created_at:now,receipt_no:demo.nextDoc(D,'P'),duplicate_override:!!p.duplicate_override,photo_hash:p.photo_hash||null};
    if(m==='cheque')Object.assign(r,{cheque_no:String(p.cheque_no).trim(),bank:p.bank||null,cheque_due:p.cheque_due||T,cheque_status:'pending',cheque_status_at:now});D.payments.push(r);first=first||r}
  if(ret>0)D.invoices.push({id:uid(),shop_id:D.shop.id,supplier_id:s.id,kind:'return',ref:a.ret.ref||null,amount:ret,date:T,due_date:null,note:a.ret.note||null,photo:a.ret.photo||null,items:a.ret.items||null,ai:false,void:false,collection_id:id,created_by:by,created_at:now,receipt_no:demo.nextDoc(D,'R'),duplicate_override:!!a.ret.duplicate_override,photo_hash:a.ret.photo_hash||null});
  if(tk)Object.assign(tk,{status:'served',served_at:now,paid_amount:paid,payment_id:first&&first.id});
  if(ap)Object.assign(ap,{status:'done',paid_amount:paid,payment_id:first&&first.id});
  return {id,receipt_no:no,total_paid:paid,total_returned:ret,balance_before:bal0,balance_after:bal0-paid-ret}};
// a receipt in one shape for printing / verify / the collector (works on kh_demo and on the live S)
function receiptOf(D,id){const c=(D.collections||[]).find(x=>x.id===id);if(!c)return null;const s=D.suppliers.find(x=>x.id===c.supplier_id)||{},ri=D.invoices.find(i=>i.collection_id===id);
  const sig=c.signature||((D.payments.find(p=>p.collection_id===id&&p.signature)||{}).signature)||null;
  return {id,receipt_no:c.receipt_no,at:c.created_at,shop:{name:D.shop.name,city:D.shop.city,phone:D.shop.phone},supplier:s.name,supplier_id:c.supplier_id,supplier_phone:s.phone,collector_id:c.collector_id,receiver:c.receiver_name,signature:sig,signed:!!sig,
    total_paid:+c.total_paid,total_returned:+c.total_returned,balance_before:+c.balance_before,balance_after:+c.balance_after,
    payments:D.payments.filter(p=>p.collection_id===id).map(p=>({amount:+p.amount,method:p.method,cheque_no:p.cheque_no||null,bank:p.bank||null,cheque_due:p.cheque_due||null,void:!!p.void})),
    ret:ri?{ref:ri.ref,amount:+ri.amount,items:ri.items||null,void:!!ri.void}:null}}
demo.receipts=function(D,uidCol){const c=(D.collectors||[]).find(x=>x.user_id===uidCol);if(!c||!shopActive(D))return [];const lim=Date.now()-120*864e5;
  const sups=D.links.filter(l=>l.collector_id===c.id&&l.status==='active').map(l=>l.supplier_id);
  return (D.collections||[]).filter(x=>sups.includes(x.supplier_id)&&new Date(x.created_at)>lim).sort((a,b)=>b.created_at.localeCompare(a.created_at)).map(x=>{const r=receiptOf(D,x.id);r.signature=null;return r})};
demo.verify=function(D,id){const r=receiptOf(D,id);if(!r)return null;return {receipt_no:r.receipt_no,at:r.at,shop:r.shop.name,city:r.shop.city,supplier:r.supplier,receiver:r.receiver,total_paid:r.total_paid,total_returned:r.total_returned,voided:r.payments.some(p=>p.void)||!!(r.ret&&r.ret.void)}};
demo.doorInfo=function(D,code,uidCol){if(!D.shop||D.shop.door_code!==code)return null;const c=D.collectors.find(x=>x.user_id===uidCol);const ls=D.links.filter(l=>c&&l.collector_id===c.id&&l.status==='active');if(!ls.length)return null;
  const st=D.settings||{};return {shop_id:D.shop.id,shop:D.shop.name,gps:!!st.gps_check&&st.gps_lat!=null,links:ls.map(l=>l.id)}};

// ======================= المرحلة 6: أرقام الوصولات والتكرار (نسخة تجريبية من 7_money.sql) =======================
// BL-1234 = BL1234 = N°1234 = 1234
function normRef(v){return String(v||'').toUpperCase().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[ÉÈÊ]/g,'E').replace(/[^A-Z0-9]/g,'').replace(/^(FACTURE|FACT|BON|BL|NO|FA|AV|F|N|R)(?=[0-9])/,'').replace(/^0+(?=[0-9])/,'')}
demo.nextDoc=function(D,kind){D.docSeq=D.docSeq||{};const yr=todayIso().slice(0,4),k=kind+yr;D.docSeq[k]=(D.docSeq[k]||0)+1;return kind+'-'+yr+'-'+String(D.docSeq[k]).padStart(6,'0')};
// numbers for demo rows made before this phase (in the order they were recorded)
demo.backfillDocs=function(D){for(const [rows,kind,f] of [[D.payments,'P',()=>true],[D.invoices,'R',i=>i.kind==='return']]){
  rows.filter(x=>f(x)&&!x.receipt_no).sort((a,b)=>String(a.created_at).localeCompare(String(b.created_at))).forEach(x=>{const yr=String(x.created_at||todayIso()).slice(0,4);D.docSeq=D.docSeq||{};const k=kind+yr;D.docSeq[k]=(D.docSeq[k]||0)+1;x.receipt_no=kind+'-'+yr+'-'+String(D.docSeq[k]).padStart(6,'0')})}};
demo.dupCheque=(D,no,bank)=>!!normRef(no)&&(D.payments||[]).some(p=>p.method==='cheque'&&!p.void&&!p._pending&&normRef(p.cheque_no)===normRef(no)&&String(p.bank||'').trim().toUpperCase()===String(bank||'').trim().toUpperCase());
demo.dupRef=(D,sid,kind,ref)=>normRef(ref).length>=2&&(D.invoices||[]).some(i=>i.supplier_id===sid&&i.kind===kind&&!i.void&&!i._pending&&normRef(i.ref)===normRef(ref));

// ======================= ثقة المورد (نسخة تجريبية من 6_trust.sql) =======================
const tok24=()=>uid().replace(/-/g,'').slice(0,24);
// demo rows made before this phase have no link token yet
demo.ensureTokens=function(D){(D.collections||[]).forEach(c=>{if(!c.confirm_token)c.confirm_token=tok24()});(D.payments||[]).forEach(p=>{if(!p.confirm_token)p.confirm_token=tok24()});D.confirmations=D.confirmations||[];D.disputes=D.disputes||[]};
demo.suggestManager=function(D,linkId,uidCol,phone){const l=demo.myLink(D,linkId,uidCol);const ph=String(phone||'').replace(/[^0-9+ ]/g,'').slice(0,30);if(ph.replace(/\D/g,'').length<9)fail('bad phone');
  Object.assign(D.suppliers.find(s=>s.id===l.supplier_id),{manager_phone_suggested:ph,manager_suggested_by:l.collector_id,manager_suggested_at:new Date().toISOString()})};
demo.confirmGet=function(D,token){demo.ensureTokens(D);const c=(D.collections||[]).find(x=>x.confirm_token===token);const last=f=>D.confirmations.filter(f).sort((a,b)=>b.created_at.localeCompare(a.created_at))[0];
  if(c){const s=D.suppliers.find(x=>x.id===c.supplier_id)||{},ps=D.payments.filter(p=>p.collection_id===c.id),r=last(x=>x.collection_id===c.id);
    return {kind:'collection',shop:D.shop.name,city:D.shop.city,supplier:s.name,receipt_no:c.receipt_no,at:c.created_at,receiver:c.receiver_name,signed:!!c.signature,total_paid:+c.total_paid,total_returned:+c.total_returned,balance_after:+c.balance_after,
      payments:ps.map(p=>({amount:+p.amount,method:p.method,cheque_no:p.cheque_no||null,bank:p.bank||null,void:!!p.void})),voided:ps.some(p=>p.void),reply:r?{status:r.status,note:r.note,at:r.created_at}:null}}
  const p=D.payments.find(x=>x.confirm_token===token);if(!p)return null;const s=D.suppliers.find(x=>x.id===p.supplier_id)||{},r=last(x=>x.payment_id===p.id&&!x.collection_id);
  return {kind:'payment',shop:D.shop.name,city:D.shop.city,supplier:s.name,receipt_no:null,at:p.created_at,receiver:p.receiver_name,signed:!!p.signature,total_paid:+p.amount,total_returned:0,balance_after:null,
    payments:[{amount:+p.amount,method:p.method,cheque_no:p.cheque_no||null,bank:p.bank||null,void:!!p.void}],voided:!!p.void,reply:r?{status:r.status,note:r.note,at:r.created_at}:null}};
demo.confirmSet=function(D,token,status,note){demo.ensureTokens(D);if(!['received','missing'].includes(status))return false;const hr=Date.now()-36e5;
  const c=(D.collections||[]).find(x=>x.confirm_token===token);
  if(c){if(D.confirmations.filter(x=>x.collection_id===c.id&&new Date(x.created_at)>hr).length>=5)return false;const p=D.payments.find(x=>x.collection_id===c.id);
    D.confirmations.push({id:uid(),shop_id:c.shop_id,supplier_id:c.supplier_id,collection_id:c.id,payment_id:p?p.id:null,status,note:note?String(note).slice(0,500):null,seen:false,created_at:new Date().toISOString()});return true}
  const p=D.payments.find(x=>x.confirm_token===token);if(!p)return false;if(D.confirmations.filter(x=>x.payment_id===p.id&&new Date(x.created_at)>hr).length>=5)return false;
  D.confirmations.push({id:uid(),shop_id:p.shop_id||D.shop.id,supplier_id:p.supplier_id,collection_id:null,payment_id:p.id,status,note:note?String(note).slice(0,500):null,seen:false,created_at:new Date().toISOString()});return true};
demo.stmtDispute=function(D,shareToken,refTable,refId,reason,note){demo.ensureTokens(D);const s=D.suppliers.find(x=>x.share_token===shareToken);if(!s)return 'bad link';
  if(!['invoices','payments'].includes(refTable)||!['amount','not_received','duplicate','other'].includes(reason))return 'bad input';
  const row=(refTable==='invoices'?D.invoices:D.payments).find(x=>x.id===refId&&x.supplier_id===s.id&&!x.void);if(!row)return 'bad line';
  if(reason==='other'&&!String(note||'').trim())return 'note required';
  if(D.disputes.some(d=>d.ref_table===refTable&&d.ref_id===refId&&d.status==='open'))return 'already';
  if(D.disputes.filter(d=>d.supplier_id===s.id&&d.status==='open').length>=30)return 'too many';
  D.disputes.push({id:uid(),shop_id:D.shop.id,supplier_id:s.id,ref_table:refTable,ref_id:refId,reason,note:note?String(note).slice(0,500):null,status:'open',created_at:new Date().toISOString(),resolved_at:null,resolution_note:null});return 'ok'};
demo.stmtDisputes=function(D,shareToken){demo.ensureTokens(D);const s=D.suppliers.find(x=>x.share_token===shareToken);if(!s)return [];return D.disputes.filter(d=>d.supplier_id===s.id).sort((a,b)=>b.created_at.localeCompare(a.created_at))};

// ======================= الطباعة (حراري 80 / 58 مم أو A4) =======================
const escH=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nfP=n=>'⁦'+Math.round(+n||0).toLocaleString('fr-FR').replace(/[  ]/g,' ')+'⁩';
const dfP=iso=>iso?String(iso).slice(8,10)+'/'+String(iso).slice(5,7)+'/'+String(iso).slice(0,4):'';
const dtP=ts=>{const d=new Date(ts);return dfP(isoDate(d))+' '+hhmm(d)};
const PAGE={'80':'@page{size:80mm auto;margin:3mm}#print .doc{width:74mm;font-size:11px}','58':'@page{size:58mm auto;margin:2mm}#print .doc{width:54mm;font-size:9.5px}','a4':'@page{size:A4;margin:12mm}#print .doc{width:100%;font-size:13px}#print .rc{max-width:130mm;margin:0 auto}'};
const KhPrint={
  loadQr(){return window.qrcode?Promise.resolve():new Promise((ok,ko)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js';s.onload=ok;s.onerror=ko;document.head.appendChild(s)})},
  qr(text,cell=4){const q=qrcode(0,'M');q.addData(text);q.make();return q.createSvgTag({cellSize:cell,margin:1,scalable:true})},
  async qrOrEmpty(text,cell){try{await KhPrint.loadQr();return KhPrint.qr(text,cell)}catch(e){return ''}},
  // fills #print (created if missing) and opens the print dialog at the chosen size
  print(html,size){size=PAGE[size]?size:'80';let p=document.getElementById('print');if(!p){p=document.createElement('div');p.id='print';document.body.appendChild(p)}
    let st=document.getElementById('khp');if(!st){st=document.createElement('style');st.id='khp';document.head.appendChild(st)}
    st.textContent=`#print{display:none}@media print{body>*:not(#print){display:none!important}html,body{background:#fff!important;max-width:none!important;width:auto!important;margin:0!important;padding:0!important}#print{display:block!important;padding:0!important;color:#000;background:#fff}${PAGE[size]}
      #print .doc{font-family:"IBM Plex Sans Arabic","Readex Pro",system-ui,sans-serif;line-height:1.45}#print .c{text-align:center}#print .shop{font-size:1.35em}
      #print .t{text-align:center;font-weight:700;border:1.5px solid #000;border-radius:4px;padding:3px;margin:6px 0;font-size:1.15em}#print .h{font-weight:700;margin:8px 0 2px;border-bottom:1px solid #000}
      #print table{width:100%;border-collapse:collapse}#print td,#print th{padding:2px 0;vertical-align:top;text-align:start;border:0}#print td.n{text-align:end;white-space:nowrap;padding-inline-start:6px}
      #print tr.tot td{border-top:1px dashed #000;padding-top:4px}#print tr.v td{text-decoration:line-through}#print table.bal{margin-top:8px;border-top:1px solid #000}
      #print table.it th{font-size:.9em;border-bottom:1px solid #999}#print .rsig{margin-top:8px}#print .rsig img{max-width:100%;max-height:22mm;display:block;margin:2px auto}#print .rsig .line{border-bottom:1px solid #000;height:12mm}
      #print .stamp{border:3px solid #C22B30;color:#C22B30;font-weight:800;font-size:1.8em;text-align:center;transform:rotate(-8deg);margin:10px 8%;padding:4px;border-radius:6px;letter-spacing:2px}#print .qr svg{width:24mm;height:24mm;margin-top:8px}#print .ft{margin-top:6px;font-size:.85em;color:#333}
      #print .psheet h1{font-size:30px;margin:0}#print .psheet table td,#print .psheet table th{border-bottom:1px solid #999;padding:8px 6px;font-size:16px}#print .psheet .cut td{border-top:3px dashed #000;font-weight:700;text-align:center}}`;
    p.innerHTML=`<div class="doc">${html}</div>`;setTimeout(()=>window.print(),120)},
  // kind: pay = receipt of the payment · ret = receipt of the returned goods · all = both on one paper
  receipt(rc,kind,qrSvg){const t=I18N.t,M=t('methods'),cur=' '+t('cur');const ret=kind!=='pay'&&rc.ret,pay=kind!=='ret'&&rc.payments.length;
    const row=(a,b,cls='')=>`<tr class="${cls}"><td>${a}</td><td class="n">${b}</td></tr>`;
    let h=`<div class="rc"><div class="c"><b class="shop">${escH(rc.shop.name)}</b><div>${[escH(rc.shop.city||''),rc.shop.phone?String.fromCharCode(0x2066)+escH(rc.shop.phone)+String.fromCharCode(0x2069):''].filter(Boolean).join(' · ')}</div></div>
      <div class="t">${kind==='pay'?t('rcTitlePay'):kind==='ret'?t('rcTitleRet'):t('rcTitleAll')}</div>
      <table>${row(t('rcNo'),'⁦'+escH(rc.receipt_no)+'⁩')}${row(t('rcDate'),'⁦'+dtP(rc.at)+'⁩')}${row(t('rcSupplier'),escH(rc.supplier||''))}${rc.receiver?row(t('rcCollector'),escH(rc.receiver)):''}</table>`;
    if(pay)h+=`<div class="h">${t('rcPayments')}</div><table>${rc.payments.map(p=>row(escH(M[p.method]||p.method)+(p.cheque_no?' ⁦'+escH(p.cheque_no)+'⁩':'')+(p.bank?' · '+escH(p.bank):'')+(p.cheque_due?'<br><small>'+t('rcCashOn',dfP(p.cheque_due))+'</small>':'')+(p.void?' <b>('+t('rcVoid')+')</b>':''),nfP(p.amount),p.void?'v':'')).join('')}
      ${row('<b>'+t('rcTotalPaid')+'</b>','<b>'+nfP(rc.total_paid)+cur+'</b>','tot')}</table>`;
    if(ret)h+=`<div class="h">${t('rcReturn')}${rc.ret.ref?' · ⁦'+escH(rc.ret.ref)+'⁩':''}${rc.ret.void?' ('+t('rcVoid')+')':''}</div>
      ${(rc.ret.items||[]).length?`<table class="it"><tr><th>${t('rcItem')}</th><th>${t('rcQty')}</th><th>${t('rcReason')}</th></tr>${rc.ret.items.map(i=>`<tr><td>${escH(i.name)}</td><td>${nfP(i.qty)}</td><td>${escH(t('retReasons')[i.reason]||'')}</td></tr>`).join('')}</table>`:''}
      <table>${row('<b>'+t('rcTotalRet')+'</b>','<b>'+nfP(rc.ret.amount)+cur+'</b>','tot')}</table>`;
    if(rc.payments.every(p=>p.void)&&(!rc.ret||rc.ret.void))h+=`<div class="stamp">${t('rcVoidStamp')}</div>`;
    h+=`${rc.balance_before!=null?`<table class="bal">${row(t('rcBalBefore'),nfP(rc.balance_before)+cur)}${row('<b>'+t('rcBalAfter')+'</b>','<b>'+nfP(rc.balance_after)+cur+'</b>')}</table>`:''}
      <div class="rsig"><div>${t('rcSig')}${rc.receiver?' — '+escH(rc.receiver):''}</div>${rc.signature?`<img src="${escH(rc.signature)}">`:rc.signed?`<div>✍️ ${t('signedOk')}</div>`:'<div class="line"></div>'}</div>
      ${qrSvg?`<div class="c qr">${qrSvg}<div>${t('rcVerify')}</div></div>`:''}<div class="c ft">${t('rcFoot')}</div></div>`;
    return h}
};

window.KhDay={board,boardOf,balance,slots,demo,errKey,localDate,todayIso,addDays,dow,hhmm,ACTIVE,receiptOf,normRef};
window.KhPrint=KhPrint;

// ======================= الإشعارات الفورية (Web Push) — بعد ضغطة من المستعمل فقط =======================
const KhPush={
  supported(){return 'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window},
  iosNeedsInstall(){return /iPhone|iPad|iPod/.test(navigator.userAgent)&&!(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)&&!navigator.standalone},
  // off | on | denied | ios | no
  state(){if(KhPush.iosNeedsInstall())return 'ios';if(!KhPush.supported())return 'no';if(Notification.permission==='denied')return 'denied';
    let mark=null;try{mark=localStorage.getItem('kh_push')}catch(e){}return Notification.permission==='granted'&&mark?'on':'off'},
  u8(b64){const p='='.repeat((4-b64.length%4)%4);const s=atob((b64+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(s,c=>c.charCodeAt(0))},
  async save(sb,sub){const j=sub.toJSON();const {error}=await sb.from('push_subscriptions').upsert({endpoint:j.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth,lang:I18N.lang==='fr'?'fr':'ar',ua:navigator.userAgent.slice(0,180),last_seen:new Date().toISOString()},{onConflict:'endpoint'});
    if(error)throw error;try{localStorage.setItem('kh_push','1')}catch(e){}},
  async reg(){let r=await navigator.serviceWorker.getRegistration();if(!r)r=await navigator.serviceWorker.register('sw.js');return navigator.serviceWorker.ready},
  // a subscription made with an older key (keys were replaced) is dropped and made again with the current key
  sameKey(sub,key){try{const k=sub.options&&sub.options.applicationServerKey;if(!k)return true;const a=new Uint8Array(k),b=KhPush.u8(key);return a.length===b.length&&a.every((v,i)=>v===b[i])}catch(e){return true}},
  async fresh(reg,key){let sub=await reg.pushManager.getSubscription();if(sub&&!KhPush.sameKey(sub,key)){await sub.unsubscribe().catch(()=>{});sub=null}
    return sub||reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:KhPush.u8(key)})},
  async enable(sb,key){if(!key)throw new Error('no key');const perm=await Notification.requestPermission();if(perm!=='granted')throw new Error('denied');
    const reg=await KhPush.reg();await KhPush.save(sb,await KhPush.fresh(reg,key))},
  // on every start and language change: keep the subscription and its language up to date (never asks permission)
  async resync(sb,key){try{if(!sb||!KhPush.supported()||Notification.permission!=='granted')return;const reg=await navigator.serviceWorker.getRegistration();if(!reg)return;let sub=await reg.pushManager.getSubscription();if(!sub)return;
    if(key&&!KhPush.sameKey(sub,key))sub=await KhPush.fresh(reg,key);await KhPush.save(sb,sub)}catch(e){}},
  async test(sb){const {error}=await sb.rpc('push_test');if(error)throw error},
  // the card shown in «المزيد» (shop) and «حسابي» (collector)
  card(mode,key,fn){const st=mode!=='live'?'demo':!key?'nokey':KhPush.state();const t=I18N.t;
    const body={on:`<span class="grn" style="font-size:13px;font-weight:600">${t('pushOn')}</span>`,off:`<span class="mute" style="font-size:12.5px">${t('pushOffP')}</span>`,denied:`<span class="red" style="font-size:12.5px">${t('pushDenied')}</span>`,
      ios:`<span class="mute" style="font-size:12.5px">${t('pushIos')}</span>`,no:`<span class="mute" style="font-size:12.5px">${t('pushNo')}</span>`,demo:`<span class="mute" style="font-size:12.5px">${t('pushDemo')}</span>`,nokey:`<span class="mute" style="font-size:12.5px">${t('pushNoKey')}</span>`}[st];
    return `<div class="card" style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><div style="flex:1;min-width:180px"><b>🔔 ${t('pushT')}</b><div>${body}</div></div>
      ${st==='off'?`<button class="chip on" onclick="${fn}('enable')">${t('pushEnable')}</button>`:st==='on'?`<button class="chip" onclick="${fn}('test')">${t('pushTest')}</button>`:''}</div>`}
};
window.KhPush=KhPush;
})();
