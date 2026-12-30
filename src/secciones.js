// Registro de secciones. Cada una vive en src/secciones/<nombre>/ y build.mjs la incluye sola.
// Las instrucciones están en src/secciones/LEEME.md.
const secciones={}
function seccion(id,opciones){
  if(secciones[id])throw Error('Sección repetida: '+id)
  secciones[id]={id,orden:100,...opciones}
}
// resumen lo calcula build.mjs: menú, archivo y sitios donde aparece cada sección, sin tener que cargarla.
const menuSecciones=()=>Object.entries(resumen.secciones).map(([id,s])=>({id,...s})).sort((a,b)=>a.orden-b.orden)
const anadidosFijos=(sitio,cual)=>menuSecciones().map(s=>s[sitio]?.[cual]||'').join('')
const seccionesEnOrden=()=>Object.values(secciones).sort((a,b)=>a.orden-b.orden)
// Junta lo que añaden a una ficha las secciones ya cargadas. Lo de bloques y rutas está en resumen.
const anadidos=(sitio,...datos)=>seccionesEnOrden().map(s=>s[sitio]?.(...datos)||'').join('')
// Progreso propio de una sección. No toca el de las fichas.
function leerSeccion(id){
  try{return JSON.parse(localStorage.getItem(key+'-'+id))||{}}catch{return {}}
}
function guardarSeccion(id,valor){
  try{localStorage.setItem(key+'-'+id,JSON.stringify(valor));return true}catch{return false}
}
