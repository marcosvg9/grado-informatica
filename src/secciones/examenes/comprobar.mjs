export default ({datos,ids,assert})=>{
  for(const [b,e] of Object.entries(datos)){
    assert(e.test.length===20&&e.problemas.length>=6&&e.programas.length>=2,b)
    for(const [ficha,pregunta,opciones,motivo] of e.test){
      assert(ids.has(ficha)&&ficha.startsWith(b)&&pregunta&&motivo,ficha)
      assert.equal(new Set(opciones).size,4,ficha)
    }
    for(const p of e.problemas)assert(ids.has(p.f)&&p.p&&p.sol&&['number','string'].includes(typeof p.r),p.f)
    for(const p of e.programas)assert(ids.has(p.ficha)&&p.plantilla&&p.solucion&&p.casos.length>=5,p.ficha)
  }
}
