// Revisa la estructura de los TFG y ejecuta cada experimento con el Skulpt de la página.
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const linea=()=>readFileSync('index.html','utf8').split('\n').find(l=>l.startsWith('const workerSource='))
export default async ({datos,ids,assert})=>{
  const fuente=vm.runInNewContext(linea().replace('const workerSource=',''))
  const skulpt=codigo=>new Promise(resolve=>{
    const c={console,setImmediate,setTimeout,clearTimeout,Date,Math,postMessage:m=>{if(typeof m?.text==='string')resolve(m.text)}}
    c.self=c;c.window=c;c.globalThis=c
    vm.createContext(c);vm.runInContext(fuente,c);c.onmessage({data:codigo})
  })
  const {lineas,codigo,resultados}=datos
  assert.equal(new Set(lineas.map(l=>l.id)).size,lineas.length)
  for(const m of JSON.stringify(datos).matchAll(/\[\[(\d\d\.\d\d)\]\]/g))assert(ids.has(m[1]),m[1])
  for(const l of lineas){
    for(const k of ['num','titulo','area','objetivo','contexto'])assert(l[k]?.length,l.id+' sin '+k)
    assert.equal(l.guias.length,6,l.id);assert.equal(l.tribunal.length,3,l.id)
    for(const f of l.fichas)assert(ids.has(f),l.id+' '+f)
    for(const [,url] of l.fuentes)assert(url.startsWith('https://'),url)
    if(!l.cambio)continue
    const otro=codigo[l.id].replace(...l.cambio)
    assert.notEqual(otro,codigo[l.id],l.id+' no cambia en el contraste')
    for(const [i,c] of [codigo[l.id],otro].entries())
      assert.equal((await skulpt(c)).trim(),resultados[l.id][i].trim(),l.id+': la salida no coincide. Ejecuta actualizar.mjs y revisa las cifras citadas')
  }
}
