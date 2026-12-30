// ---------- Mi progreso y copia de seguridad ----------
// La copia guarda todas las claves de la web, también las de secciones que se añadan después.
const esNuestra=k=>k===key||k.startsWith(key+'-')
function crearCopia(almacen){
  const datos={}
  for(let i=0;i<almacen.length;i++){const k=almacen.key(i);if(esNuestra(k))datos[k]=almacen.getItem(k)}
  return {web:'grado-informatica',version:1,fecha:new Date().toISOString(),datos}
}
function leerCopia(texto){
  let c
  try{c=JSON.parse(texto)}catch{throw Error('El archivo no es una copia de esta web.')}
  if(c?.web!=='grado-informatica'||!c.datos||typeof c.datos!=='object')throw Error('El archivo no es una copia de esta web.')
  if(c.version!==1)throw Error('La copia es de una versión más nueva de la web. Recarga la página y prueba otra vez.')
  const claves=Object.keys(c.datos)
  if(!claves.every(k=>esNuestra(k)&&typeof c.datos[k]==='string'))throw Error('La copia está dañada.')
  // Todo menos los borradores de código es JSON.
  for(const k of claves)if(!k.startsWith(key+'-codigo-')){
    let v
    try{v=JSON.parse(c.datos[k])}catch{throw Error('La copia está dañada.')}
    if(!v||typeof v!=='object')throw Error('La copia está dañada.')
  }
  return c
}
// Sustituye lo guardado por la copia. Si no cabe, deja todo como estaba.
function aplicarCopia(almacen,copia){
  const antes=crearCopia(almacen).datos
  const poner=datos=>{
    for(const k of Object.keys(crearCopia(almacen).datos))almacen.removeItem(k)
    for(const [k,v] of Object.entries(datos))almacen.setItem(k,v)
  }
  try{poner(copia.datos)}catch(e){poner(antes);throw Error('No hay espacio en este navegador para la copia. No se ha cambiado nada.')}
}
function resumenCopia(datos){
  const leer=k=>{try{return JSON.parse(datos[key+k])||{}}catch{return {}}}
  const n=Object.values(leer('')).filter(v=>v===true).length,ex=(leer('-examenes').intentos||[]).length,cod=Object.keys(datos).filter(k=>k.startsWith(key+'-codigo-')).length
  return `${n} ${n===1?'ficha completada':'fichas completadas'}, ${ex} ${ex===1?'examen':'exámenes'} y ${cod} ${cod===1?'programa guardado':'programas guardados'}`
}
function paginaProgreso(){
  const hechas=ids.filter(id=>progress[id]===true).length
  const areas=[...new Set(blocks.map(b=>b.area))]
  main.innerHTML=`<article class="fa progreso"><h1>Mi progreso</h1>
  <p>Llevas <strong>${hechas} de ${ids.length}</strong> fichas completadas.</p>
  ${areas.map(a=>`<h2>${a}</h2>${blocks.filter(b=>b.area===a).map(b=>{
    const n=b.topics.filter(t=>progress[t.id]===true).length
    return `<a class="row" href="#b${b.id}"><small>${b.id}</small><div>${b.name}</div><progress value="${n}" max="${b.topics.length}" aria-label="${n} de ${b.topics.length}"></progress><span>${n} de ${b.topics.length}</span></a>`
  }).join('')}`).join('')}
  <h2 id="copia">Copia de seguridad</h2>
  <p>Todo lo que haces se guarda solo en este navegador. Si borras sus datos o cambias de ordenador, se pierde. Descarga una copia de vez en cuando. También sirve para pasar tu progreso a otro dispositivo.</p>
  <section class="caja"><h3>Descargar</h3><p>Ahora tienes ${resumenCopia(crearCopiaSegura().datos)}.</p><div class="actions"><button class="btn" id="copia-bajar">Descargar copia</button></div><p id="copia-fecha" class="datos" role="status">${textoUltimaCopia()}</p></section>
  <section class="caja"><h3>Recuperar</h3><p>Elige un archivo que hayas descargado antes desde aquí.</p><input type="file" id="copia-archivo" accept=".json,application/json" aria-label="Archivo de la copia"><div id="copia-plan" role="status"></div></section>
  ${conPartes()?`<h2>Sin conexión</h2><section class="caja"><p>${leerSeccion('sinconexion').activo?'La web está guardada en este dispositivo y se actualiza sola cuando hay conexión.':`Guarda la web en este dispositivo para estudiar sin Internet. Ocupa unos ${Math.round(Object.values(partes).reduce((s,p)=>s+p.bytes,0)/1e6)} MB.`} En el menú del navegador también puedes instalarla como una aplicación.</p><div class="actions"><button class="btn" id="sin-red">${leerSeccion('sinconexion').activo?'Comprobar ahora':'Guardar para usar sin conexión'}</button><a href="completa.html" download="informatica-completa.html">Descargar en un solo archivo</a></div><p id="sin-red-estado" role="status"></p></section>`:''}</article>`
  if($('#sin-red'))$('#sin-red').onclick=async e=>{
    const b=e.currentTarget,estado=$('#sin-red-estado')
    b.disabled=true
    try{
      await guardarTodo((n,total)=>{estado.textContent=`Guardando ${n} de ${total}…`})
      guardarSeccion('sinconexion',{activo:true})
      estado.textContent='✓ Todo guardado. Ya puedes abrirla sin Internet.'
    }catch{estado.textContent='No se ha podido guardar todo. Comprueba la conexión y el espacio libre.'}
    b.disabled=false
  }
  $('#copia-bajar').onclick=()=>{
    const hoy=new Date(),url=URL.createObjectURL(new Blob([JSON.stringify(crearCopiaSegura())],{type:'application/json'})),a=document.createElement('a')
    a.href=url;a.download=`informatica-copia-${hoy.getFullYear()}-${String(hoy.getMonth()+1).padStart(2,'0')}-${String(hoy.getDate()).padStart(2,'0')}.json`;a.click()
    setTimeout(()=>URL.revokeObjectURL(url),1000)
    guardarSeccion('copia',{fecha:Date.now()})
    $('#copia-fecha').textContent=textoUltimaCopia()
  }
  $('#copia-archivo').onchange=async e=>{
    const archivo=e.target.files[0],plan=$('#copia-plan')
    if(!archivo)return
    try{
      const copia=leerCopia(await archivo.text())
      plan.innerHTML=`<p>La copia es del <strong>${new Date(copia.fecha).toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'})}</strong> y tiene ${resumenCopia(copia.datos)}.</p><p>Sustituirá a lo que hay ahora en este navegador: ${resumenCopia(crearCopiaSegura().datos)}.</p><div class="actions"><button class="btn">Sustituir por la copia</button></div>`
      plan.querySelector('button').onclick=()=>{
        try{aplicarCopia(localStorage,copia);location.reload()}
        catch(x){plan.innerHTML=`<p class="mal">${faEscapar(x.message)}</p>`}
      }
    }catch(x){plan.innerHTML=`<p class="mal">${faEscapar(x.message)}</p>`}
  }
}
function crearCopiaSegura(){try{return crearCopia(localStorage)}catch{return {web:'grado-informatica',version:1,fecha:new Date().toISOString(),datos:{}}}}
function textoUltimaCopia(){
  const {fecha}=leerSeccion('copia')
  return fecha?'Última copia: '+new Date(fecha).toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'})+'.':'Todavía no has descargado ninguna.'
}
