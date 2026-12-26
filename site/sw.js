// Com internet, usa sempre a versão nova do site. Sem internet, abre a última guardada (contas e mesas precisam de internet).
// Guarda sem o ?v= para não acumular uma cópia por versão. versao.json fica de fora: é a conferência de versão do comum.js.
const GUARDA = 'uda', ARQUIVOS = ['./', 'js/base.css', 'js/globo.css', 'js/supabase.js', 'js/comum.js', 'js/brasa.js', 'js/globo.js', 'js/three.min.js'];
const semBusca = u => u.split(/[?#]/)[0];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(GUARDA).then(c => c.addAll(ARQUIVOS))); });
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  const u = semBusca(e.request.url);
  if (e.request.method !== 'GET' || !u.startsWith(registration.scope) || u.endsWith('/versao.json')) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copia = r.clone(); e.waitUntil(caches.open(GUARDA).then(c => c.put(u, copia))); } return r; })
    .catch(async () => await caches.match(u) || Response.error()));
});
