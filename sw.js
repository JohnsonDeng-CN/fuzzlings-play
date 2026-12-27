// 离线缓存：带指纹的文件内容永远不变，存下来直接用；首页每次先问网络，断网才用旧的。
const CACHE = 'fuzzlings-1';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('fuzzlings-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function store(request, response) {
  if (response.status !== 200) return;
  const cache = await caches.open(CACHE);
  const { origin, pathname } = new URL(request.url);
  await cache.put(request, response);
  // 同一个文件的旧版本不留着占地方
  for (const old of await cache.keys()) {
    const url = new URL(old.url);
    if (url.origin === origin && url.pathname === pathname && old.url !== request.url) await cache.delete(old);
  }
}

// 第一次打开时，页面比这里先跑起来；把已经下好的文件补存一份
self.addEventListener('message', (e) => {
  if (!Array.isArray(e.data?.keep)) return;
  e.waitUntil(
    Promise.all(
      e.data.keep.map(async (url) => {
        const request = new Request(url);
        if (await caches.match(request)) return;
        const response = await fetch(request, { cache: 'force-cache' });
        await store(request, response);
      }),
    ).catch(() => {}),
  );
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin) return;
  const fixed = url.searchParams.has('v') || url.pathname.includes('/assets/');
  if (fixed) {
    e.respondWith(
      caches.match(request).then(async (hit) => {
        if (hit) return hit;
        const response = await fetch(request);
        e.waitUntil(store(request, response.clone()));
        return response;
      }),
    );
  } else {
    e.respondWith(
      fetch(request)
        .then((response) => {
          e.waitUntil(store(request, response.clone()));
          return response;
        })
        .catch(async () => (await caches.match(request)) ?? Response.error()),
    );
  }
});
