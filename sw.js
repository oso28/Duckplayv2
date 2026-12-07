importScripts("/assets/ultra/bundle.js");
importScripts("/assets/ultra/config.js");
importScripts(__uv$config.sw);

const uv = new UVServiceWorker();

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  if (url.origin === location.origin &&
      url.pathname.startsWith("/a/")) {
    event.respondWith(uv.fetch(event));
  }
});
