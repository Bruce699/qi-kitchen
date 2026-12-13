const CACHE='qi-kitchen-0e45c5a418', files=["./","art/birthday-47820c10aa.webp","art/diner-c1b4523851.webp","art/family0-ebf95e11fc.webp","art/family1-33af28087f.webp","art/family2-6d08a8e255.webp","art/family3-b070bf80b2.webp","art/food0-9ded525f4f.webp","art/food1-ef721152ef.webp","art/food2-e26c9e3856.webp","art/food3-ac6aace50c.webp","art/food4-79f666e85c.webp","art/food5-afcc813b70.webp","art/food6-020a65f720.webp","art/food7-9abfdb0239.webp","art/garden-1ec981bafb.webp","art/guests0-6c94446429.webp","art/guests1-54446d16e2.webp","art/guests2-a951e83d3e.webp","art/guests3-c8a026ac0c.webp","art/harbor-a0eb497224.webp","art/kelp-1f0ad80de3.webp","art/logo-87daaf8d36.webp","art/portrait-979fa5fb86.webp"]
self.addEventListener('install', e=>e.waitUntil((async()=>{
  const cache=await caches.open(CACHE)
  await Promise.all(files.map(async name=>{
    const url=new URL(name,self.registration.scope).href
    const saved=name!=='./' && await caches.match(url)
    const res=saved||await fetch(url,{cache:name==='./'?'reload':'default'})
    if(!res.ok)throw Error('Asset not available')
    await cache.put(url,res)
  }))
  await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith('qi-kitchen-')&&key!==CACHE)await caches.delete(key)
  await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url)
  if(e.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE)
    return await cache.match(e.request.mode==='navigate'?self.registration.scope:e.request,{ignoreSearch:true})||fetch(e.request)
  })())
})
