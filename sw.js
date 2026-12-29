const base="/netkit-demo/",prefix="netkit:/netkit-demo/:",version=prefix+"45c23abeeac4c84fd4593a6672e053aa0fcb5b7ebf13b85e68527a4d414d26f2",files=["/netkit-demo/license.txt","/netkit-demo/third-party-licenses.txt","/netkit-demo/font-licenses.txt","/netkit-demo/index.html","/netkit-demo/manifest.webmanifest","/netkit-demo/icon192.png","/netkit-demo/icon512.png","/netkit-demo/mask512.png","/netkit-demo/logo.svg","/netkit-demo/assets/DejaVuSans-CHjR2eXl.ttf","/netkit-demo/assets/html2canvas-D9IhF-iH.js","/netkit-demo/assets/index-BWGA4QJB.js","/netkit-demo/assets/index-DAJyrBry.css","/netkit-demo/assets/index.es-CjzRuvFs.js","/netkit-demo/assets/inter-latin-wght-normal-CYcOjjCb.woff2","/netkit-demo/assets/jetbrains-mono-latin-500-normal-CarSPyk1.woff2","/netkit-demo/assets/pdf-D0NAyYbr.js","/netkit-demo/assets/purify.es-tjoRqKlB.js"];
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
