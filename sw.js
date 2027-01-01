const base="/netkit-demo/",prefix="netkit:/netkit-demo/:",version=prefix+"2526a3527564a6ebcd2904237fff8b6c6a29fc30a2b599b9d372ac6b9d67be55",files=["/netkit-demo/license.txt","/netkit-demo/third-party-licenses.txt","/netkit-demo/font-licenses.txt","/netkit-demo/index.html","/netkit-demo/manifest.webmanifest","/netkit-demo/icon192.png","/netkit-demo/icon512.png","/netkit-demo/mask512.png","/netkit-demo/logo.svg","/netkit-demo/assets/DejaVuSans-CHjR2eXl.ttf","/netkit-demo/assets/html2canvas-BGG0Ll2B.js","/netkit-demo/assets/index-BBkWZmA0.css","/netkit-demo/assets/index-C1f6lt-y.js","/netkit-demo/assets/index.es-DPELK5v_.js","/netkit-demo/assets/inter-latin-wght-normal-CYcOjjCb.woff2","/netkit-demo/assets/jetbrains-mono-latin-500-normal-CarSPyk1.woff2","/netkit-demo/assets/pdf-DcuzNyBM.js","/netkit-demo/assets/purify.es-tjoRqKlB.js"];
/* global self, caches, base, prefix, version, files, URL, fetch */
self.addEventListener("install", (event) =>
  event.waitUntil(caches.open(version).then((c) => c.addAll(files))),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (
          (key.startsWith(prefix) ||
            (base === "/" && key.startsWith("netkit-"))) &&
          key !== version
        )
          await caches.delete(key);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin)
    return;
  const path = url.pathname === base ? base + "index.html" : url.pathname;
  if (files.includes(path))
    event.respondWith(
      caches
        .open(version)
        .then(async (c) => (await c.match(path)) ?? fetch(event.request)),
    );
});
