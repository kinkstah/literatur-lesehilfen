
const V="lesehilfen-10904c7038", DATEIEN=["./", "index.html", "proust.html", "buddenbrooks.html", "zauberberg.html", "musil.html", "jahrestage.html", "stechlin.html", "effi-briest.html", "schlafwandler.html", "gruener-heinrich.html", "wilhelm-meister.html", "faust.html", "nachsommer.html", "himmel-und-erde.html", "soll-und-haben.html", "ulysses.html", "moby-dick.html", "sound-and-fury.html", "tom-sawyer.html", "onkel-tom.html", "karamasow.html", "karamazov-fr.html", "odyssee.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-512-maskable.png", "apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(DATEIEN)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=="lesehilfen-schriften").map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET") return;
  if(u.origin===location.origin){
    
    e.respondWith(fetch(e.request).then(r=>{ if(r.ok){const k=r.clone(); caches.open(V).then(c=>c.put(e.request,k));} return r; })
      .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))));
  } else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open("lesehilfen-schriften").then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{c.put(e.request,n.clone());return n;}))));
  }
});
