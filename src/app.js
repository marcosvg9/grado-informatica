const $=s=>document.querySelector(s)
const main=$('main')
const topics=blocks.flatMap(b=>b.topics)
const ids=topics.map(t=>t.id).sort()
const title=id=>topics.find(t=>t.id===id).name
let progress={}, warning='', query='', pendingOnly=false
try {progress=JSON.parse(localStorage.getItem(key))||{}}catch{warning='No se pudo leer el progreso.'}
function save(){
  try{localStorage.setItem(key,JSON.stringify(progress))}
  catch{warning='El progreso solo se conserva en esta sesión.'}
  header()
}
const oscuro=()=>document.documentElement.dataset.tema==='oscuro'
function ponerTema(si){
  if(si)document.documentElement.dataset.tema='oscuro'
  else delete document.documentElement.dataset.tema
  header()
}
$('header').addEventListener('click',e=>{
  if(!e.target.closest('.tema'))return
  const tema=oscuro()?'claro':'oscuro'
  guardarSeccion('tema',{tema});ponerTema(tema==='oscuro')
  $('.tema').focus()
})
// Mientras no se elija uno, sigue al del sistema.
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',e=>{if(!leerSeccion('tema').tema)ponerTema(e.matches)})
$('.saltar').onclick=e=>{e.preventDefault();main.focus();main.scrollIntoView()}
function header(){
  const n=ids.filter(id=>progress[id]===true).length
  $('header').innerHTML=`<nav><a href="#plan" class="brand"><b>&lt;/&gt;</b> Informática</a>
  <div class="menu">${[['plan','Plan de estudios'],['rutas','Rutas'],['lab','Laboratorio'],['repaso','Repaso'+(tocaHoy().length?' · '+tocaHoy().length:'')],...menuSecciones().map(s=>[s.id,s.menu])].map(([id,label])=>`<a href="#${id}" class="${(location.hash||'#plan').split('/')[0]==='#'+id?'active':''}">${label}</a>`).join('')}</div>
  <a class="meter" href="#progreso" aria-label="Mi progreso: ${n} de ${ids.length} fichas completadas">${n} / ${ids.length} <progress value="${n}" max="${ids.length}"></progress></a>
  <button class="tema" aria-label="Cambiar a tema ${oscuro()?'claro':'oscuro'}" title="Tema ${oscuro()?'claro':'oscuro'}">${oscuro()?'☀':'☾'}</button></nav>${warning}`
  // En el móvil el menú va en una línea que se desliza. Deja a la vista el apartado actual.
  const menu=$('.menu'),activo=menu.querySelector('.active')
  if(activo&&menu.scrollWidth>menu.clientWidth)menu.scrollLeft=activo.offsetLeft-menu.offsetLeft-40
}
function list(){
  const q=query.trim()
  if(q)return resultados(q)
  let prev='',count=0
  $('#list').innerHTML=blocks.map(b=>{
    const rows=b.topics.filter(t=>!pendingOnly||progress[t.id]!==true)
    if(!rows.length)return ''
    count+=rows.length
    const heading=prev===b.area?'':`<h2>${b.area}</h2>`
    prev=b.area
    const completed=b.topics.filter(t=>progress[t.id]===true).length
    return heading+`<details id="b${b.id}" ${pendingOnly||b.id==='01'||b.id==='09'?'open':''}>
    <summary><small>${b.id}</small><strong>${b.name}</strong><span>${completed}/${b.topics.length} completados</span></summary>
    ${rows.map(t=>link(t.id)).join('')}${pendingOnly?'':anadidosFijos('bloque',b.id)}</details>`
  }).join('')||'<p>Has completado todas las fichas. <a href="#repaso">Ir al repaso →</a></p>'
  $('#count').textContent=count+(count===1?' tema':' temas')
}
let verTodos=''
function resultados(q){
  if(falta('buscar')){
    $('#list').innerHTML='<p role="status">Preparando el buscador…</p>'
    cargar('buscar').then(()=>{if($('#list')&&query.trim())list()},()=>{if($('#list'))$('#list').innerHTML='<p>El buscador no se ha podido descargar. Comprueba la conexión y escribe otra vez.</p>'})
    return
  }
  const todos=buscar(indiceBusqueda,q).filter(r=>!pendingOnly||ids.includes(r.href)&&progress[r.href]!==true),visibles=verTodos===q?todos:todos.slice(0,30)
  $('#list').innerHTML=(visibles.map(r=>{
    const [seccion]=r.href.split('/'),ficha=ids.includes(r.href)
    const tipo=ficha?r.href:{casos:'Caso',proyectos:'Proyecto'}[seccion]||resumen.secciones[seccion]?.menu||seccion
    return `<a class="row resultado" href="#${r.href}"><small>${tipo}</small><div>${faEscapar(r.titulo)}${r.apartado?`<em>${faTexto(r.apartado)}</em>`:''}</div><span>${ficha&&progress[r.href]===true?'✓ Completado':ficha&&progress[r.href]===false?'Repasar':'Abrir'} →</span></a>`
  }).join('')||'<p>No hay resultados. Prueba con menos palabras o desactiva el filtro.</p>')+(visibles.length<todos.length?`<p><button class="suelto" id="mas">Ver los ${todos.length} resultados</button></p>`:'')
  if($('#mas'))$('#mas').onclick=()=>{verTodos=q;list()}
  $('#count').textContent=todos.length+(todos.length===1?' resultado':' resultados')
}
function link(id){
  return `<a class="row" href="#${id}"><small>${id}</small>${title(id)}<span>${progress[id]===true?'✓ Completado':progress[id]===false?'Repasar':'Estudiar'} →</span></a>`
}
function plan(){
  const next=siguienteFicha(),hoy=tocaHoy().length
  main.innerHTML=`<section class="hero"><div><label>Grado autodidacta · ${blocks.length} bloques</label>
  <h1>Informática e Ingeniería<br>del Software</h1>
  <a class="btn" href="#${next||'repaso'}">${next?'Estudiar · '+next+' '+title(next):'Repasar las fichas'} →</a>${hoy?`<p class="hoy"><a href="#repaso">Hoy te toca repasar ${hoy} ${hoy===1?'ficha':'fichas'} →</a></p>`:''}</div>
  <aside><label>Laboratorio · Un byte</label><div id="bits"></div><a href="#lab">Experimentar con bits ↗</a></aside></section>
  <div class="tools"><input type="search" aria-label="Buscar temas" placeholder="Buscar en todas las fichas, casos y proyectos…"><label><input type="checkbox"> Solo pendientes</label><span id="count" aria-live="polite"></span></div><div id="list"></div>`
  bits(42)
  const search=$('input[type=search]'),filter=$('input[type=checkbox]')
  search.value=query
  filter.checked=pendingOnly
  search.onfocus=()=>{if(falta('buscar'))cargar('buscar').catch(()=>{})}
  search.oninput=()=>{query=search.value;list()}
  filter.onchange=()=>{pendingOnly=filter.checked;list()}
  list()
}
function bits(value){
  const weights=[128,64,32,16,8,4,2,1]
  $('#bits').innerHTML=`<div class="digits">${weights.map(w=>`<button aria-label="Bit de peso ${w}"></button>`).join('')}</div><output></output>`
  const keys=[...document.querySelectorAll('.digits button')]
  function update(){
    keys.forEach((button,i)=>{
      const w=weights[i],on=!!(value&w)
      button.setAttribute('aria-pressed',String(on))
      button.innerHTML=`${+on}<sub>${w}</sub>`
      button.onclick=()=>{value^=w;update()}
    })
    $('#bits output').textContent=value+' decimal  ·  0x'+value.toString(16).toUpperCase().padStart(2,'0')
    if($('#reto'))$('#reto').textContent=value===173?'✓ Correcto. 128 + 32 + 8 + 4 + 1 = 173.':'Reto · Representa el número 173.'
  }
  update()
}
const back='<a href="#plan">← Plan de estudios</a>'
function labFor(id){
  return experimentLinks[id]||{'01.03':'lab','01.04':'texto','05.03':'lab','12.04':'orden'}[id]||
    (/^05[.]0[4567]$/.test(id)?'circuitos':/^06[.]0[1-6]$/.test(id)?'cpu':/^11[.]0[24]$/.test(id)?'memoria':null)
}
// El título de la pestaña sigue al de la página.
function titular(){
  const h=main.querySelector('h1'),id=location.hash.slice(1),inicio='Informática · Grado autodidacta'
  document.title=!h||$('.hero')?inicio:(ids.includes(id)?id+' ':'')+h.textContent.trim()+' · Informática'
}
function render(){
  pintarPagina()
  titular()
}
// Lo que necesita cada página antes de pintarse. En la versión de un solo archivo ya está todo.
function necesita(page){
  const [first]=page.split('/')
  if(ids.includes(page))return ['b'+page.slice(0,2)]
  if(first==='errores')return [...new Set(preguntasFalladas().map(k=>'b'+k.slice(0,2)))]
  return Object.hasOwn(resumen.secciones,first)?[resumen.secciones[first].parte]:[]
}
function pintarPagina(){
  cleanup()
  cleanup=()=>{}
  const page=location.hash.slice(1),faltan=necesita(page).filter(falta)
  header()
  if(faltan.length){
    main.innerHTML='<p class="cargando" role="status">Cargando…</p>'
    Promise.all(faltan.map(cargar)).then(()=>{if(location.hash.slice(1)===page)render()},()=>{if(location.hash.slice(1)===page)sinCarga()})
    return
  }
  const [first,...rest]=page.split('/')
  if(page==='progreso')paginaProgreso()
  else if(page==='repaso')paginaRepaso()
  else if(page==='errores')paginaErrores()
  else if(page==='rutas')paginaRutas()
  else if(Object.hasOwn(secciones,first))secciones[first].pintar(rest.join('/'))
  else if(ids.includes(page)){
    fichaAmpliada(page)
    $('article').lastElementChild.insertAdjacentHTML('beforebegin','<div id="anadidos"></div>')
    const hueco=$('#anadidos'),suyas=Object.values(resumen.secciones).filter(s=>s.fichas.includes(page)).map(s=>s.parte)
    const poner=()=>{hueco.innerHTML=anadidos('ficha',page)}
    if(suyas.some(falta))Promise.all(suyas.filter(falta).map(cargar)).then(poner,()=>{})
    else poner()
  }
  else if(['lab','python','texto','orden',...Object.keys(hardware)].includes(page))labs(page)
  else{
    const block=blocks.find(b=>'b'+b.id===page||b.topics.some(t=>t.id===page))
    if(block){query='';pendingOnly=false}
    plan()
    if(block){
      const el=$('#b'+block.id)
      el.open=true
      el.scrollIntoView()
      return
    }
  }
  scrollTo(0,0)
  // Deja listo el intérprete mientras se lee, para que el primer programa no espere.
  if((ids.includes(page)||['proyectos','examenes','tfg'].includes(first)&&rest.length)&&falta('python')&&!navigator.connection?.saveData){
    const espera=setTimeout(()=>cargar('python').catch(()=>{}),1500),otra=cleanup
    cleanup=()=>{clearTimeout(espera);otra()}
  }
}
function sinCarga(){
  main.innerHTML='<article><h1>No se ha podido abrir</h1><p>Puede que no haya conexión o que la web se haya actualizado mientras la tenías abierta. Tu progreso sigue guardado.</p><p><button class="btn">Recargar la página</button></p></article>'
  main.querySelector('button').onclick=()=>location.reload()
}
window.onhashchange=render
sembrarRepaso()
render()
prepararSinConexion()
