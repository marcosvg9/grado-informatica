export default ({datos,ids,assert})=>{
  const areas=['numeros','seguridad','despliegues','personas','datos']
  for(const [id,c] of Object.entries(datos)){
    assert(/^[a-z0-9-]+$/.test(id),id)
    assert(areas.includes(c.area)&&Number.isInteger(c.anio),id)
    for(const k of ['titulo','fecha','pregunta','resumen','datos','situacion','decide','cronologia','causa','codigo','ejercicios','informe','cambios','respuesta','test','fichas','fuentes'])assert(c[k]?.length||typeof c[k]==='object',id+' sin '+k)
    assert(c.codigo.src&&c.ejercicios.length>=2&&c.test.length>=4&&c.fuentes.length>=2,id)
    for(const f of [...c.fichas,...[...JSON.stringify(c).matchAll(/\[\[(\d\d\.\d\d)\]\]/g)].map(m=>m[1])])assert(ids.has(f),id+' enlaza '+f)
    for(const fila of c.cronologia.filas)assert.equal(fila.length,c.cronologia.cab.length,id)
    for(const [p,o,i,r] of c.test){assert(p&&r&&o[i],id);assert.equal(new Set(o).size,o.length,id)}
    for(const [t,u] of c.fuentes)assert(t&&u.startsWith('https://'),id+' '+u)
    assert(!/—|–/.test(JSON.stringify(c)),id+' tiene una raya larga')
  }
}
