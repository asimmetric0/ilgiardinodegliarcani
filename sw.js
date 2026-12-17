// Il giardino degli arcani: copia offline dell'app.
// Cambia VERSIONE quando aggiorni i file, cosi' i telefoni scaricano la nuova copia.
const VERSIONE = "arcani-v1";
const BASE = ["./", "index.html", "manifest.webmanifest", "icons/icon.svg", "icons/apple-touch-icon.png", "icons/icon-192.png", "fonts/fonts.css", "fonts/almendra-400-latin-ext.woff2", "fonts/almendra-400-latin.woff2", "fonts/almendra-400i-latin-ext.woff2", "fonts/almendra-400i-latin.woff2", "fonts/almendra-700-latin-ext.woff2", "fonts/almendra-700-latin.woff2", "fonts/almendra-700i-latin-ext.woff2", "fonts/almendra-700i-latin.woff2", "fonts/spectral-400-latin-ext.woff2", "fonts/spectral-400-latin.woff2", "fonts/spectral-400i-latin-ext.woff2", "fonts/spectral-400i-latin.woff2", "fonts/spectral-500-latin-ext.woff2", "fonts/spectral-500-latin.woff2", "fonts/spectral-600-latin-ext.woff2", "fonts/spectral-600-latin.woff2", "data/bastoni.js", "data/coppe.js", "data/denari.js", "data/maggiori.js", "data/spade.js", "img/t/c01.jpg", "img/t/c02.jpg", "img/t/c03.jpg", "img/t/c04.jpg", "img/t/c05.jpg", "img/t/c06.jpg", "img/t/c07.jpg", "img/t/c08.jpg", "img/t/c09.jpg", "img/t/c10.jpg", "img/t/c11.jpg", "img/t/c12.jpg", "img/t/c13.jpg", "img/t/c14.jpg", "img/t/m00.jpg", "img/t/m01.jpg", "img/t/m02.jpg", "img/t/m03.jpg", "img/t/m04.jpg", "img/t/m05.jpg", "img/t/m06.jpg", "img/t/m07.jpg", "img/t/m08.jpg", "img/t/m09.jpg", "img/t/m10.jpg", "img/t/m11.jpg", "img/t/m12.jpg", "img/t/m13.jpg", "img/t/m14.jpg", "img/t/m15.jpg", "img/t/m16.jpg", "img/t/m17.jpg", "img/t/m18.jpg", "img/t/m19.jpg", "img/t/m20.jpg", "img/t/m21.jpg", "img/t/p01.jpg", "img/t/p02.jpg", "img/t/p03.jpg", "img/t/p04.jpg", "img/t/p05.jpg", "img/t/p06.jpg", "img/t/p07.jpg", "img/t/p08.jpg", "img/t/p09.jpg", "img/t/p10.jpg", "img/t/p11.jpg", "img/t/p12.jpg", "img/t/p13.jpg", "img/t/p14.jpg", "img/t/s01.jpg", "img/t/s02.jpg", "img/t/s03.jpg", "img/t/s04.jpg", "img/t/s05.jpg", "img/t/s06.jpg", "img/t/s07.jpg", "img/t/s08.jpg", "img/t/s09.jpg", "img/t/s10.jpg", "img/t/s11.jpg", "img/t/s12.jpg", "img/t/s13.jpg", "img/t/s14.jpg", "img/t/w01.jpg", "img/t/w02.jpg", "img/t/w03.jpg", "img/t/w04.jpg", "img/t/w05.jpg", "img/t/w06.jpg", "img/t/w07.jpg", "img/t/w08.jpg", "img/t/w09.jpg", "img/t/w10.jpg", "img/t/w11.jpg", "img/t/w12.jpg", "img/t/w13.jpg", "img/t/w14.jpg"];
const CARTE = ["img/c01.jpg", "img/c02.jpg", "img/c03.jpg", "img/c04.jpg", "img/c05.jpg", "img/c06.jpg", "img/c07.jpg", "img/c08.jpg", "img/c09.jpg", "img/c10.jpg", "img/c11.jpg", "img/c12.jpg", "img/c13.jpg", "img/c14.jpg", "img/m00.jpg", "img/m01.jpg", "img/m02.jpg", "img/m03.jpg", "img/m04.jpg", "img/m05.jpg", "img/m06.jpg", "img/m07.jpg", "img/m08.jpg", "img/m09.jpg", "img/m10.jpg", "img/m11.jpg", "img/m12.jpg", "img/m13.jpg", "img/m14.jpg", "img/m15.jpg", "img/m16.jpg", "img/m17.jpg", "img/m18.jpg", "img/m19.jpg", "img/m20.jpg", "img/m21.jpg", "img/p01.jpg", "img/p02.jpg", "img/p03.jpg", "img/p04.jpg", "img/p05.jpg", "img/p06.jpg", "img/p07.jpg", "img/p08.jpg", "img/p09.jpg", "img/p10.jpg", "img/p11.jpg", "img/p12.jpg", "img/p13.jpg", "img/p14.jpg", "img/s01.jpg", "img/s02.jpg", "img/s03.jpg", "img/s04.jpg", "img/s05.jpg", "img/s06.jpg", "img/s07.jpg", "img/s08.jpg", "img/s09.jpg", "img/s10.jpg", "img/s11.jpg", "img/s12.jpg", "img/s13.jpg", "img/s14.jpg", "img/w01.jpg", "img/w02.jpg", "img/w03.jpg", "img/w04.jpg", "img/w05.jpg", "img/w06.jpg", "img/w07.jpg", "img/w08.jpg", "img/w09.jpg", "img/w10.jpg", "img/w11.jpg", "img/w12.jpg", "img/w13.jpg", "img/w14.jpg"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSIONE).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSIONE) await caches.delete(k);
    await self.clients.claim();
    // le immagini grandi arrivano dopo, senza rallentare il primo avvio
    const c = await caches.open(VERSIONE);
    for (const u of CARTE) { if (!(await c.match(u))) { try { await c.add(u) } catch (_) {} } }
  })());
});

async function primaRete(req) {
  const c = await caches.open(VERSIONE);
  try {
    const r = await fetch(req);
    if (r.ok) c.put(req, r.clone());
    return r;
  } catch (_) {
    return (await c.match(req, { ignoreSearch: true })) || (await c.match("index.html"));
  }
}

async function primaCache(req) {
  const c = await caches.open(VERSIONE);
  const hit = await c.match(req);
  if (hit) return hit;
  try {
    const r = await fetch(req);
    if (r.ok) c.put(req, r.clone());
    return r;
  } catch (_) {
    // senza rete: se manca l'immagine grande, mostra la miniatura
    const m = new URL(req.url).pathname.match(/img\/([a-z]\d\d)\.jpg$/);
    if (m) { const t = await c.match("img/t/" + m[1] + ".jpg"); if (t) return t; }
    return Response.error();
  }
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  const stesso = u.origin === location.origin;
  if (!stesso) return;
  if (req.mode === "navigate" || (stesso && /\.(html|js|webmanifest)$/.test(u.pathname))) e.respondWith(primaRete(req));
  else e.respondWith(primaCache(req));
});
