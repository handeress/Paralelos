// Subir el número en cada cambio de la app para que el celular tome la versión nueva.
const CACHE = 'paralelos-v3', ENTRADA = 'paralelos-entrada';
const ARCHIVOS = ['./', 'index.html', 'manifest.json', 'icono-192.png', 'icono-512.png', 'uso.js', 'solicitudes.js', 'pdf.min.js', 'pdf.worker.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

// Solo borra versiones viejas de esta app: las demás apps comparten handeress.github.io.
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k.startsWith('paralelos-v') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Compartir → Paralelos (Android): lo recibido se guarda aquí y la app pregunta a qué proyecto va. Sirve sin señal.
async function recibir(req) {
  try {
    const f = await req.formData(), c = await caches.open(ENTRADA), t = Date.now();
    let n = 0;
    for (const a of f.getAll('archivos')) if (a && a.size) await c.put(`https://entrada.local/${t}-${n++}`, new Response(a, { headers: { 'x-nombre': encodeURIComponent(a.name || 'archivo'), 'x-tipo': a.type || '' } }));
    const tx = ['titulo', 'texto', 'url'].map(k => f.get(k)).filter(Boolean);
    if (tx.length && !n) await c.put(`https://entrada.local/${t}-texto`, new Response([...new Set(tx)].join('\n'), { headers: { 'x-texto': '1' } }));
    return Response.redirect('./?compartido=1', 303);
  } catch (err) { return Response.redirect('./?compartido=error', 303); }
}

// Primero lo guardado (funciona sin señal) y, si hay internet, actualiza por detrás.
self.addEventListener('fetch', e => {
  const req = e.request, u = new URL(req.url);
  if (u.origin !== location.origin) return;
  if (req.method === 'POST' && u.pathname.endsWith('/compartir')) return e.respondWith(recibir(req));
  if (req.method !== 'GET') return;
  e.respondWith(
    caches.open(CACHE).then(async c => {
      const guardado = await c.match(req, { ignoreSearch: true });
      const red = fetch(req).then(r => { if (r && r.ok) c.put(req, r.clone()); return r; }).catch(() => guardado);
      return guardado || red;
    })
  );
});
