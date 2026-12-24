// Peli toimii myös ilman nettiä: verkosta kun voi, muuten tallennettu kopio.
const V = new URL(location.href).searchParams.get("v") || "0";
const PELI = "pohjola-" + V, KARTTA = "pohjola-kartta";
const PERUS = ["./", "main.js?v=" + V, "data.json", "roads.json", "map.png", "maa.png", "peramies.webp",
  "puut_kesa.webp", "puut_syksy.webp", "puut_talvi.webp", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png",
  "tietosuoja.html", "vk/i.json",
  ...[500, 600, 700].flatMap(w => [`fontit/barlow-latin-${w}.woff2`, `fontit/barlow-latin-ext-${w}.woff2`])];
self.addEventListener("install", e => e.waitUntil((async () => {
  const c = await caches.open(PELI);
  await c.addAll(PERUS.map(u => new Request(u, { cache: "no-cache" }))); // kaikki tai ei mitään: versiot eivät sekoitu
  await self.skipWaiting();
})()));
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("pohjola-") && k !== PELI && k !== KARTTA) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || u.pathname.endsWith("/v.txt")) return;
  const pala = /\/vk\/[^/]+\.json$/.test(u.pathname) && !u.pathname.endsWith("/i.json");
  e.respondWith((async () => {
    try {
      const v = await fetch(r);
      if (pala && v.ok) { const k = v.clone(); e.waitUntil(caches.open(KARTTA).then(c => c.put(r, k)).catch(() => {})); }
      return v;
    } catch (virhe) {
      const c = await caches.open(pala ? KARTTA : PELI);
      const v = await c.match(r, { ignoreSearch: true }) || (r.mode === "navigate" && await c.match("./"));
      if (v) return v;
      throw virhe;
    }
  })());
});
