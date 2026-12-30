// Estructura de los proyectos. El código se ejecuta aparte, con ejecutar.mjs.
export default ({datos,routes,ids,assert})=>{
  const rutas=routes.map(r=>r[0]),con=Object.values(datos).map(p=>p.ruta).filter(Boolean)
  assert.equal(new Set(con).size,con.length,'Hay una ruta con dos proyectos')
  for(const [id,p] of Object.entries(datos)){
    for(const k of ['titulo','resumen','horas','archivo','requiere','encargo','decision','pasos','demo','ordenador','memoria','rubrica','seguir'])assert(p[k],id+' sin '+k)
    assert(!p.ruta||rutas.includes(p.ruta),id+' tiene una ruta desconocida')
    assert.equal(p.rubrica.reduce((s,r)=>s+r[1],0),10,'La rúbrica de '+id+' no suma 10')
    for(const f of [...p.requiere,...p.pasos.flatMap(s=>s.fichas),...[...JSON.stringify(p).matchAll(/\[\[(\d\d\.\d\d)\]\]/g)].map(m=>m[1])])assert(ids.has(f),id+' enlaza '+f)
    for(const s of p.pasos)assert(s.t&&s.plantilla&&s.solucion&&s.casos.length&&s.pista&&s.comentario,id+' '+s.t)
  }
}
