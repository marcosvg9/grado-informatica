// ---------- Carga por partes ----------
// La web publicada reparte el contenido en archivos y los pide cuando hacen falta. build.mjs rellena partes con sus direcciones.
// En la versión de un solo archivo partes está vacío y nada falta.
const pedidas={},llegadas=new Set()
const falta=parte=>Object.hasOwn(partes,parte)&&!llegadas.has(parte)
function cargar(parte){
  if(!falta(parte))return Promise.resolve()
  return pedidas[parte]||=new Promise((bien,mal)=>{
    const s=document.createElement('script')
    s.src=partes[parte].url
    s.onload=()=>{llegadas.add(parte);bien()}
    s.onerror=()=>{delete pedidas[parte];s.remove();mal(Error('No se ha podido descargar '+parte))}
    document.head.append(s)
  })
}
// Uso sin conexión. sw.js responde con lo guardado y aquí se guarda todo de una vez.
const conPartes=()=>Object.keys(partes).length>0&&'serviceWorker' in navigator&&'caches' in window&&(location.protocol==='https:'||location.hostname==='localhost')
async function guardarTodo(avisar=()=>{}){
  await navigator.serviceWorker.ready
  const almacen=await caches.open('informatica-partes'),urls=Object.values(partes).map(p=>new URL(p.url,location.href.split('#')[0]).href)
  let hechas=0
  for(const url of urls){
    if(!await almacen.match(url)){
      const r=await fetch(url)
      if(!r.ok)throw Error('No se ha podido descargar una parte.')
      await almacen.put(url,r)
    }
    avisar(++hechas,urls.length)
  }
}
function prepararSinConexion(){
  if(!conPartes())return
  navigator.serviceWorker.register('sw.js').catch(()=>{})
  // Si ya se pidió, completa las partes que hayan cambiado con una actualización.
  if(leerSeccion('sinconexion').activo)setTimeout(()=>guardarTodo().catch(()=>{}),4000)
}
