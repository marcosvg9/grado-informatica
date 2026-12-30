// Registro de secciones. Cada una vive en src/secciones/<nombre>/ y build.mjs la incluye sola.
// Las instrucciones están en src/secciones/LEEME.md.
const secciones={}
function seccion(id,opciones){
  if(secciones[id])throw Error('Sección repetida: '+id)
  secciones[id]={id,orden:100,...opciones}
}
const seccionesEnOrden=()=>Object.values(secciones).sort((a,b)=>a.orden-b.orden)
// Junta lo que cada sección quiere añadir en un sitio: 'bloque', 'ruta' o 'ficha'.
const anadidos=(sitio,...datos)=>seccionesEnOrden().map(s=>s[sitio]?.(...datos)||'').join('')
// Progreso propio de una sección. No toca el de las fichas.
function leerSeccion(id){
  try{return JSON.parse(localStorage.getItem(key+'-'+id))||{}}catch{return {}}
}
function guardarSeccion(id,valor){
  try{localStorage.setItem(key+'-'+id,JSON.stringify(valor));return true}catch{return false}
}
