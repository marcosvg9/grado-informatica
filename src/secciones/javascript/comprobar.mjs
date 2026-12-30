// Ejecuta cada ejemplo y cada reto con el motor de la página.
export default async ({datos,ids,assert})=>{
  // Algunas plantillas dejan promesas rechazadas sin atender. En el navegador no pasa nada y Node se pararía.
  const ignorar=()=>{}
  process.on('unhandledRejection',ignorar)
  const correr=(codigo,casos)=>new Promise(postMessage=>{
    const self={}
    new Function('self','postMessage',datos.motor)(self,postMessage)
    self.onmessage({data:{codigo,casos}})
  })
  assert.equal(new Set(datos.lecciones.map(l=>l.id)).size,datos.lecciones.length)
  for(const l of datos.lecciones){
    for(const f of l.fichas)assert(ids.has(f),l.id+' '+f)
    const e=await correr(l.src)
    assert(!e.error,l.id+' '+e.text)
    assert.equal(e.text.trimEnd(),l.salida,l.id)
    for(const r of l.retos){
      const n=r.casos.length,todo=`@@${n}/${n}`
      const s=await correr(r.solucion,r.casos),p=await correr(r.plantilla,r.casos)
      assert(s.text.includes(todo),l.id+' · '+r.t+'\n'+s.text)
      assert(!p.error&&!p.text.includes(todo),l.id+' · la plantilla ya pasa o falla: '+r.t+'\n'+p.text)
    }
  }
  process.off('unhandledRejection',ignorar)
}
