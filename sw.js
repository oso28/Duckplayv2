importScripts("/assets/ultra/bundle.js");
importScripts("/assets/ultra/config.js");
importScripts(__uv$config.sw);

const uv = new UVServiceWorker();

self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  if (
    url.origin === self.location.origin &&
    url.pathname.startsWith("/a/")
  ) {
    event.respondWith(uv.fetch(event));
  }
});
