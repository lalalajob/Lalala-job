/* LA LA LA JOB — Service Worker résilient (Stratégie réseau prioritaire)
 * Compatible GitHub Pages (/Lalala-job/), Safari iPhone et Android Chrome.
 * Ne bloque jamais le démarrage et ne supprime jamais les données utilisateur.
 */
const CACHE_PREFIX = "lalalajob-shell-";
const CACHE_NAME = "lalalajob-shell-v2";
const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

const OFFLINE_HTML = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="theme-color" content="#041426" />
  <title>LA LA LA JOB — Connexion temporairement interrompue</title>
  <style>
    body{margin:0;min-height:100vh;min-height:100svh;min-height:100dvh;display:flex;align-items:center;justify-content:center;background:#041426;color:#EAF2FF;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;padding:calc(20px + env(safe-area-inset-top,0px)) 20px calc(20px + env(safe-area-inset-bottom,0px));box-sizing:border-box;text-align:center}
    .box{max-width:420px;width:100%;background:#092340;border:1.5px solid #D4AF37;border-radius:18px;padding:22px}
    h1{margin:0 0 10px;font-size:20px;color:#F5C451}
    p{margin:0 0 18px;font-size:14px;line-height:1.5;color:#9CB8D8}
    button{min-height:48px;padding:10px 20px;border:none;border-radius:12px;background:#F5C451;color:#041426;font-size:15px;font-weight:800;cursor:pointer}
  </style>
</head>
<body>
  <div class="box">
    <h1>LA LA LA JOB</h1>
    <p>La connexion réseau est temporairement indisponible. Vos données enregistrées sur cet appareil sont conservées.</p>
    <button type="button" onclick="window.location.reload()">Réessayer</button>
  </div>
</body>
</html>`;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(
          SHELL_ASSETS.map((asset) =>
            fetch(asset, { cache: "no-store" })
              .then((response) => {
                if (response && response.ok && response.type !== "opaque") {
                  return cache.put(asset, response.clone());
                }
              })
              .catch(() => {})
          )
        )
      )
      .catch(() => {})
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
            .map((key) => caches.delete(key).catch(() => false))
        )
      )
      .catch(() => {})
      .then(() => self.clients.claim())
  );
});

function offlineFallbackResponse() {
  return new Response(OFFLINE_HTML, {
    status: 503,
    statusText: "Offline",
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }
  });
}

async function networkFirstHtml(request) {
  let cache = null;
  try {
    cache = await caches.open(CACHE_NAME);
  } catch (_) {}

  try {
    const networkResponse = await fetch(request, { cache: "no-store" });
    if (networkResponse && networkResponse.ok) {
      if (cache) {
        try {
          await cache.put("./index.html", networkResponse.clone());
        } catch (_) {}
      }
      return networkResponse;
    }
    // If server returns an error (e.g. 5xx), try cached shell before returning error response
    if (networkResponse && networkResponse.status >= 500 && cache) {
      const cached = (await cache.match(request)) || (await cache.match("./index.html"));
      if (cached) return cached;
    }
    return networkResponse;
  } catch (_) {
    if (cache) {
      try {
        const cached = (await cache.match(request)) || (await cache.match("./index.html")) || (await cache.match("./"));
        if (cached) return cached;
      } catch (_) {}
    }
    return offlineFallbackResponse();
  }
}

async function networkFirstAsset(request) {
  let cache = null;
  try {
    cache = await caches.open(CACHE_NAME);
  } catch (_) {}

  try {
    const networkResponse = await fetch(request);
    if (networkResponse && networkResponse.ok && networkResponse.type !== "opaque" && cache) {
      try {
        await cache.put(request, networkResponse.clone());
      } catch (_) {}
    }
    return networkResponse;
  } catch (_) {
    if (cache) {
      try {
        const cached = await cache.match(request);
        if (cached) return cached;
      } catch (_) {}
    }
    return new Response("", { status: 504, statusText: "Network Unavailable" });
  }
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (!req || req.method !== "GET") return;

  let url;
  try {
    url = new URL(req.url);
  } catch (_) {
    return;
  }
  if (url.origin !== self.location.origin) return;

  const accept = (req.headers.get("accept") || "").toLowerCase();
  const isHtml =
    req.mode === "navigate" ||
    req.destination === "document" ||
    accept.includes("text/html");

  if (isHtml) {
    event.respondWith(networkFirstHtml(req));
    return;
  }

  event.respondWith(networkFirstAsset(req));
});
