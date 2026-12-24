// 電波がない現場でも開けるように、アプリの画面だけを端末に控えておく（写真は扱わない）
const C='daicho-c3549ad17b',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
// 図面のPDFを開く部品（pdf.js）の控え。入れるのはアプリの画面側で行い、ここでは使うだけ
const D='daichopdf-6.5.438';
// 1個ずつ最後まで読んでから控える。失敗したら3回までやり直し、全部そろったときだけ新しい版に切り替える
const get=async(u,n=3)=>{try{const r=await fetch(u,{cache:'reload'});if(!r.ok)throw new Error(u+' '+r.status);return new Response(await r.arrayBuffer(),{headers:{'content-type':r.headers.get('content-type')||''}})}catch(e){if(n<2)throw e;await new Promise(k=>setTimeout(k,800));return get(u,n-1)}};
self.addEventListener('install',e=>e.waitUntil((async()=>{const a=await Promise.all(F.map(u=>get(u))),c=await caches.open(C);for(let i=0;i<F.length;i++)await c.put(F[i],a[i]);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^daicho(pdf)?-/.test(x)&&x!==C&&x!==D).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// 部品は数が多いので、URLがそのまま一致するものだけを探す（ignoreSearch を付けると全件を調べて遅くなる）
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const p=u.pathname.includes('/pdfjs/');e.respondWith(caches.open(p?D:C).then(c=>c.match(e.request,{ignoreSearch:!p})).then(r=>r||fetch(e.request)))});
