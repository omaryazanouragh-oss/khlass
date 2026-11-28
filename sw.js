const C='khlass-v14';
const SHELL=['./','./index.html','./statement.html','./i18n.js','./day.js','./admin.html','./collector.html','./verify.html','./confirm.html','./splash.js','./xlsx.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.hostname.endsWith('supabase.co'))return;
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok&&(u.origin===location.origin||/cdn\.jsdelivr\.net|fonts\.(gstatic|googleapis)\.com/.test(u.hostname))){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})))});

// الإشعارات الفورية: عرض الإشعار، والضغط عليه يفتح الصفحة المعنية (أو يركّز نافذة التطبيق المفتوحة)
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={title:'Khlass · خلاص',body:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.title||'Khlass · خلاص',{body:d.body||'',icon:'./icon-192.png',badge:'./icon-192.png',tag:d.tag||d.id||undefined,renotify:!!d.tag,vibrate:[120,60,120],dir:'auto',data:{url:d.url||'./'}})
    .then(()=>clients.matchAll({type:'window',includeUncontrolled:true})).then(cs=>cs.forEach(c=>c.postMessage({type:'notif'}))))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{const page=url.split('#')[0];
    for(const c of cs){if(c.url.split('#')[0]===page&&'focus' in c){c.postMessage({type:'notif',url});return c.navigate?c.navigate(url).then(w=>(w||c).focus()):c.focus()}}
    return clients.openWindow(url)}))});
