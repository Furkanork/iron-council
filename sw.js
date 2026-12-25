// Offline support. Online: always fetch the newest files (and keep a copy).
// Offline: serve the last copy, so the app opens with no connection.
const CACHE = "iron-council-v36";
const REMCACHE = "iron-council-reminder"; // daily reminder state, written by the page (kept across updates)

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // Read index.html and store every script, stylesheet and icon it names.
    const res = await fetch("./", { cache: "no-cache" });
    const html = await res.clone().text();
    await cache.put("./", res);
    const urls = [...html.matchAll(/(?:src|href)="([^"#:]+)"/g)].map((m) => m[1]);
    // fonts named inside css/fonts.css
    try { const fc = await (await fetch("css/fonts.css", { cache: "no-cache" })).text(); for (const m of fc.matchAll(/url\(\.\.\/([^)]+)\)/g)) urls.push(m[1]); } catch {}
    await Promise.all(["manifest.webmanifest", "favicon.svg", ...urls].map((u) =>
      fetch(u, { cache: "no-cache" }).then((r) => r.ok && cache.put(u, r)).catch(() => {})));
    self.skipWaiting();
  })());
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE && k !== REMCACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(e.request);
      if (res.ok || res.type === "opaque") cache.put(e.request, res.clone());
      return res;
    } catch {
      return (await cache.match(e.request)) ||
             (await cache.match(e.request, { ignoreSearch: true })) ||
             (e.request.mode === "navigate" ? cache.match("./") : Response.error());
    }
  })());
});

// Daily reminder: an installed app on Android may be woken about twice a day (the browser picks the time).
// If the chosen hour has passed, today's oath isn't sworn and no reminder was shown today, show one.
const dayKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
async function checkReminder() {
  const cache = await caches.open(REMCACHE), r = await cache.match("state"); if (!r) return;
  const s = await r.json(), now = new Date(), day = dayKey(now);
  if (!s.on || s.sworn === day || s.shown === day) return;
  const [h, m] = String(s.time || "20:00").split(":").map(Number);
  if (now.getHours() * 60 + now.getMinutes() < h * 60 + m) return;
  s.shown = day; await cache.put("state", new Response(JSON.stringify(s), { headers: { "content-type": "application/json" } }));
  await self.registration.showNotification(s.title || "The Iron Council", { body: s.body || "Swear today's oath.", icon: "icons/icon-192.png", badge: "icons/icon-192.png", tag: "oath", data: { url: "./#/oath" } });
}
self.addEventListener("periodicsync", (e) => { if (e.tag === "oath-reminder") e.waitUntil(checkReminder()); });
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "./#/oath", self.registration.scope).href;
  e.waitUntil((async () => {
    for (const w of await self.clients.matchAll({ type: "window", includeUncontrolled: true })) {
      if (w.url.startsWith(self.registration.scope)) { await w.focus(); try { await w.navigate(url); } catch {} return; }
    }
    await self.clients.openWindow(url);
  })());
});
