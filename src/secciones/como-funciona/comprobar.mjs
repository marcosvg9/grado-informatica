export default ({datos,ids,assert})=>{
  const grupos=['internet','dispositivos','ia','economia']
  for(const [id,a] of Object.entries(datos)){
    assert(/^[a-z0-9-]+$/.test(id)&&grupos.includes(a.grupo)&&Number.isInteger(a.orden),id)
    for(const k of ['titulo','corto','actores','pasos','porque','codigo','ejercicio','test','practica','fichas','fuentes'])assert(a[k]?.length||typeof a[k]==='object',id+' sin '+k)
    assert(a.actores.length>=2&&a.actores.length<=4&&a.pasos.length>=5,id)
    for(const [de,hasta,rotulo,texto] of a.pasos)assert(a.actores[de]&&a.actores[hasta]&&rotulo&&texto,id+' '+rotulo)
    assert(a.codigo.src&&a.codigo.t&&a.ejercicio.sol&&a.ejercicio.pista&&a.ejercicio.r!==undefined,id)
    for(const f of [...a.fichas,...[...JSON.stringify(a).matchAll(/\[\[(\d\d\.\d\d)\]\]/g)].map(m=>m[1])])assert(ids.has(f),id+' enlaza '+f)
    for(const [p,o,i,r] of a.test){assert(p&&r&&o[i],id);assert.equal(new Set(o).size,o.length,id)}
    for(const [t,u] of a.practica)assert(t&&/^[a-z0-9-]+(\/[a-z0-9-]+)?$/.test(u),id+' '+u)
    for(const [t,u] of a.fuentes)assert(t&&u.startsWith('https://'),id+' '+u)
    assert(!/—|–/.test(JSON.stringify(a)),id+' tiene una raya larga')
  }
  const lugares=Object.values(datos).map(a=>a.grupo+a.orden)
  assert.equal(new Set(lugares).size,lugares.length,'Dos artículos comparten sitio')
}
