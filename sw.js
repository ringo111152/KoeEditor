const C='koeeditor-v2',FILES=['./','index.html','manifest.webmanifest'];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>skipWaiting()));
self.onactivate=e=>e.waitUntil(clients.claim());
// 通信優先、失敗したらキャッシュ。VOICEVOXへの通信は対象外
self.onfetch=e=>{
 const u=new URL(e.request.url);
 if(e.request.method!='GET'||(u.origin!=location.origin&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request)));
};
