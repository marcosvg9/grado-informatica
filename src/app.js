const $=s=>document.querySelector(s)
const main=$('main')
const topics=blocks.flatMap(b=>b.topics)
const ids=Object.keys({...fichas,...ampliadas}).sort()
const title=id=>topics.find(t=>t.id===id).name
let progress={}, warning='', query='', pendingOnly=false
try {progress=JSON.parse(localStorage.getItem(key))||{}}catch{warning='No se pudo leer el progreso.'}
function save(){
  try{localStorage.setItem(key,JSON.stringify(progress))}
  catch{warning='El progreso solo se conserva en esta sesión.'}
  header()
}
function header(){
  const n=ids.filter(id=>progress[id]===true).length
  $('header').innerHTML=`<nav><a href="#plan" class="brand"><b>&lt;/&gt;</b> Informática</a>
  <div class="menu">${[['plan','Plan de estudios'],['rutas','Rutas'],['lab','Laboratorio'],['repaso','Repaso'],...seccionesEnOrden().map(s=>[s.id,s.menu])].map(([id,label])=>`<a href="#${id}" class="${(location.hash||'#plan').split('/')[0]==='#'+id?'active':''}">${label}</a>`).join('')}</div>
  <a class="meter" href="#progreso" aria-label="Mi progreso: ${n} de ${ids.length} fichas completadas">${n} / ${ids.length} <progress value="${n}" max="${ids.length}"></progress></a></nav>${warning}`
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
    ${rows.map(t=>link(t.id)).join('')}${anadidos('bloque',b)}</details>`
  }).join('')||'<p>Has completado todas las fichas. <a href="#repaso">Ir al repaso →</a></p>'
  $('#count').textContent=count+(count===1?' tema':' temas')
}
let verTodos=''
function resultados(q){
  const todos=buscar(indiceBusqueda,q).filter(r=>!pendingOnly||ids.includes(r.href)&&progress[r.href]!==true),visibles=verTodos===q?todos:todos.slice(0,30)
  $('#list').innerHTML=(visibles.map(r=>{
    const [seccion]=r.href.split('/'),ficha=ids.includes(r.href)
    const tipo=ficha?r.href:{casos:'Caso',proyectos:'Proyecto'}[seccion]||seccion
    return `<a class="row resultado" href="#${r.href}"><small>${tipo}</small><div>${faEscapar(r.titulo)}${r.apartado?`<em>${faTexto(r.apartado)}</em>`:''}</div><span>${ficha&&progress[r.href]===true?'✓ Completado':ficha&&progress[r.href]===false?'Repasar':'Abrir'} →</span></a>`
  }).join('')||'<p>No hay resultados. Prueba con menos palabras o desactiva el filtro.</p>')+(visibles.length<todos.length?`<p><button class="suelto" id="mas">Ver los ${todos.length} resultados</button></p>`:'')
  if($('#mas'))$('#mas').onclick=()=>{verTodos=q;list()}
  $('#count').textContent=todos.length+(todos.length===1?' resultado':' resultados')
}
function link(id){
  return `<a class="row" href="#${id}"><small>${id}</small>${title(id)}<span>${progress[id]===true?'✓ Completado':progress[id]===false?'Repasar':'Estudiar'} →</span></a>`
}
function plan(){
  const next=ids.find(id=>progress[id]!==true)
  main.innerHTML=`<section class="hero"><div><label>Grado autodidacta · ${blocks.length} bloques</label>
  <h1>Informática e Ingeniería<br>del Software</h1>
  <a class="btn" href="#${next||'repaso'}">${next?'Estudiar · '+next+' '+title(next):'Repasar las fichas'} →</a></div>
  <aside><label>Laboratorio · Un byte</label><div id="bits"></div><a href="#lab">Experimentar con bits ↗</a></aside></section>
  <div class="tools"><input type="search" aria-label="Buscar temas" placeholder="Buscar en todas las fichas, casos y proyectos…"><label><input type="checkbox"> Solo pendientes</label><span id="count" aria-live="polite"></span></div><div id="list"></div>`
  bits(42)
  const search=$('input[type=search]'),filter=$('input[type=checkbox]')
  search.value=query
  filter.checked=pendingOnly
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
function lesson(id){
  if(ampliadas[id])return fichaAmpliada(id)
  const [idea,practice,question,opts,correct,why,code]=fichas[id]
  const next=ids[ids.indexOf(id)+1]
  main.innerHTML=`<article>${back}<label>Ficha ${id} · ${blocks.find(b=>b.id===id.slice(0,2)).name}</label>
  <h1>${title(id)}</h1><p>${idea}</p><h2>Práctica</h2><p>${practice}</p>
  ${code?'<section id="editor"></section>':''}${id==='01.03'?'<aside id="bits"></aside>':''}
  <section class="quiz"><label>Comprueba lo aprendido</label><h3>${question}</h3>
  ${opts.map(o=>`<button>${o}</button>`).join('')}<p role="status">${progress[id]===true?'✓ Ficha completada.':''}</p></section>
  <a class="btn" href="#${next||'repaso'}">${next?'Siguiente · '+title(next):'Ir al repaso'} →</a></article>`
  if(furtherReading[id]){
    const [label,url]=furtherReading[id]
    $('.quiz').insertAdjacentHTML('beforebegin',`<p><a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a></p>`)
  }
  if(owasp[id])$('.quiz').insertAdjacentHTML('beforebegin',`<p><a href="https://cheatsheetseries.owasp.org/cheatsheets/${owasp[id]}_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">Guía de OWASP · ${title(id)} ↗</a></p>`)
  if(code)editor(code,id)
  const lab=labFor(id)
  if(lab) $('.quiz').insertAdjacentHTML('beforebegin', '<a href="#'+lab+'">Abrir simulador →</a>')
  if($('#bits'))bits(0)
  document.querySelectorAll('.quiz button').forEach((btn,i)=>btn.onclick=()=>{
    progress[id]=i===correct
    save()
    document.querySelectorAll('.quiz button').forEach(b=>b.className='')
    btn.className=i===correct?'right':'wrong'
    $('[role=status]').textContent=(i===correct?'✓ Ficha completada. ':'Vuelve a intentarlo. ')+why
  })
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
function pintarPagina(){
  cleanup()
  cleanup=()=>{}
  const page=location.hash.slice(1)
  header()
  const [first,...rest]=page.split('/')
  if(page==='progreso')paginaProgreso()
  else if(Object.hasOwn(secciones,first))secciones[first].pintar(rest.join('/'))
  else if(ids.includes(page)){
    lesson(page)
    const extra=anadidos('ficha',page)
    if(extra)$('article').lastElementChild.insertAdjacentHTML('beforebegin',extra)
  }
  else if(['lab','python','texto','orden',...Object.keys(hardware)].includes(page))labs(page)
  else if(page==='rutas'){
    main.innerHTML='<h1>Rutas de aprendizaje</h1><p>Elige una ruta para explorar sus bloques y su proyecto final.</p>'+routes.map(([name,order,project],i)=>`<details><summary><strong>${name}</strong></summary><p>Proyecto final · ${project}</p>${(i?order.match(/\d\d/g):['01','09',...blocks.map(b=>b.id).filter(id=>!['01','09'].includes(id))]).map(id=>`<a class="row" href="#b${id}">${id} · ${blocks[Number(id)-1].name} →</a>`).join('')}${anadidos('ruta',i,name)}</details>`).join('')
  }else if(page==='repaso'){
    main.innerHTML='<h1>Repaso</h1><p>Una ficha se completa con cuatro aciertos de cinco en su test. Si no llegas al repetirlo, vuelve a la lista de repaso. El progreso se guarda en este navegador.</p>'+[[false,'Para repasar'],[undefined,'Sin intentar'],[true,'Completadas']].map(([state,name])=>{
      const group=ids.filter(id=>progress[id]===state)
      return `<h2>${name} · ${group.length}</h2>${group.map(link).join('')}`
    }).join('')
  }else{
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
}
window.onhashchange=render
render()
