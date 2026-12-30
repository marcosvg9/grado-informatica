// Guarda la página inicial y las partes que se van abriendo. build.mjs rellena la lista y la versión.
const VERSION='/*VERSION*/',ALMACEN='informatica-partes',PARTES=[/*PARTES*/]
const direccion=ruta=>new URL(ruta,self.registration.scope).href
const FIJOS=['./','manifest.webmanifest','iconos/icono.svg','iconos/icono-192.png']
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const almacen=await caches.open(ALMACEN)
  await almacen.addAll(FIJOS.map(f=>new Request(direccion(f),{cache:'reload'})))
  await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  // Quita las partes que ya no usa la versión actual.
  const almacen=await caches.open(ALMACEN),vigentes=new Set([...FIJOS,...PARTES].map(direccion))
  for(const r of await almacen.keys())if(!vigentes.has(r.url))await almacen.delete(r)
  await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
  const {request}=e,url=request.url.split('#')[0].split('?')[0]
  if(request.method!=='GET')return
  if(url===direccion('./')||url===direccion('index.html'))e.respondWith(inicio(request))
  else if(url.startsWith(direccion('partes/'))||FIJOS.map(direccion).includes(url))e.respondWith(guardada(url,request))
})
// La página inicial se pide a la red. Si no contesta en cuatro segundos, sale la guardada.
async function inicio(request){
  const copia=await caches.match(direccion('./'))
  const red=fetch(request)
  red.catch(()=>{})
  if(!copia)return red
  const plazo=new Promise(r=>setTimeout(r,4000))
  try{
    const r=await Promise.race([red,plazo])
    return r?.ok?r:copia
  }catch{return copia}
}
// Una parte no cambia nunca: si cambia el contenido, cambia el nombre.
async function guardada(url,request){
  const almacen=await caches.open(ALMACEN),copia=await almacen.match(url)
  if(copia)return copia
  const r=await fetch(request)
  if(r.ok)await almacen.put(url,r.clone())
  return r
}
