// Uygulama dosyalarını saklar: internet yokken de açılır. Önce ağ, olmazsa kayıtlı kopya.
const C = "battaniye-v1";
self.addEventListener("install", e => e.waitUntil(caches.open(C).then(c => c.addAll(["./", "index.html", "manifest.json", "icon-180.png", "icon-192.png", "icon-512.png"]))));
self.addEventListener("fetch", e => {
  if (new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
