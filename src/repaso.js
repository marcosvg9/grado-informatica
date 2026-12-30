// ---------- Repaso espaciado, errores y rutas ----------
// fichas[id]=[nivel, día del último test que contó]. Los días son números enteros en hora local.
const rePlazos=[3,7,21,60],reAlDia=10
const reHoy=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/864e5)}
const reVence=([nivel,dia])=>dia+rePlazos[nivel]
// Calcula el estado de una ficha después de un test. Repetirla antes de tiempo no adelanta el siguiente nivel.
function reSiguiente(anterior,pasa,hoy){
  if(!pasa||!anterior)return [0,hoy]
  return hoy>=reVence(anterior)?[Math.min(rePlazos.length-1,anterior[0]+1),hoy]:anterior
}
function anotarTest(id,pasa,fallos,total){
  const r=leerSeccion('repaso').fichas||{},e=leerSeccion('errores')
  r[id]=reSiguiente(r[id],pasa,reHoy())
  for(let n=0;n<total;n++){if(fallos.includes(n))e[id+':'+n]=reHoy();else delete e[id+':'+n]}
  guardarSeccion('repaso',{fichas:r});guardarSeccion('errores',e)
}
// Las fichas completadas antes de que hubiera fechas entran poco a poco, ocho al día.
function sembrarRepaso(){
  const r=leerSeccion('repaso').fichas||{},nuevas=ids.filter(id=>progress[id]===true&&!r[id])
  if(!nuevas.length)return
  nuevas.forEach((id,i)=>{r[id]=[0,reHoy()-rePlazos[0]+Math.floor(i/8)]})
  guardarSeccion('repaso',{fichas:r})
}
function tocaHoy(){
  const r=leerSeccion('repaso').fichas||{},hoy=reHoy()
  return [...ids.filter(id=>progress[id]===false),...ids.filter(id=>progress[id]===true&&r[id]&&reVence(r[id])<=hoy).sort((a,b)=>reVence(r[a])-reVence(r[b]))]
}
const preguntasFalladas=()=>Object.entries(leerSeccion('errores')).filter(([k])=>/^\d\d\.\d\d:\d+$/.test(k)&&ids.includes(k.slice(0,5))).sort((a,b)=>a[1]-b[1]||a[0].localeCompare(b[0])).slice(0,10).map(([k])=>k)
function paginaRepaso(){
  const r=leerSeccion('repaso').fichas||{},hoy=reHoy(),toca=tocaHoy(),errores=Object.keys(leerSeccion('errores')).length
  const proximas=ids.filter(id=>progress[id]===true&&r[id]&&reVence(r[id])>hoy),en=d=>proximas.filter(id=>reVence(r[id])-hoy<=d).length
  const motivo=id=>progress[id]===false?'No superada':r[id][0]?`Vista hace ${hoy-r[id][1]} días`:'Primer repaso'
  main.innerHTML=`<article class="fa repaso"><h1>Repaso</h1>
  <p>Una ficha se completa con el 80 % de aciertos en su test. Después vuelve aquí a los ${rePlazos.slice(0,-1).join(', ')} y ${rePlazos.at(-1)} días. Si la fallas, empieza otra vez.</p>
  <h2>Hoy te toca</h2>
  ${toca.length?toca.slice(0,reAlDia).map(id=>`<a class="row" href="#${id}"><small>${id}</small><div>${title(id)}</div><span>${motivo(id)} →</span></a>`).join('')+(toca.length>reAlDia?`<p>Quedan ${toca.length-reAlDia} más. Con diez al día es suficiente.</p>`:''):`<p>${Object.keys(r).length?'Nada pendiente. Buen momento para una ficha nueva.':'Todavía no hay nada que repasar. Completa el test de una ficha y aparecerá aquí a los tres días.'}</p>`}
  <h2>Preguntas falladas</h2>
  ${errores?`<p>Tienes ${errores} ${errores===1?'pregunta fallada':'preguntas falladas'}. Al acertar una, sale de la lista.</p><p><a class="btn" href="#errores">Practicar ${Math.min(10,errores)===1?'la pregunta':Math.min(10,errores)+' preguntas'} →</a></p>`:'<p>Ninguna. Las que falles en los test de las fichas se guardan aquí.</p>'}
  ${proximas.length?`<h2>Próximos días</h2>${faTabla({cab:['Plazo','Fichas'],filas:[['Mañana',String(en(1))],['En los próximos 7 días',String(en(7))],['En los próximos 30 días',String(en(30))]]})}`:''}
  <h2>Todas las fichas</h2>${[[false,'Para repasar'],[undefined,'Sin intentar'],[true,'Completadas']].map(([estado,nombre])=>{
    const grupo=ids.filter(id=>progress[id]===estado)
    return `<details><summary><strong>${nombre}</strong><span>${grupo.length}</span></summary>${grupo.map(link).join('')||'<p>Ninguna.</p>'}</details>`
  }).join('')}</article>`
}
function paginaErrores(){
  const claves=preguntasFalladas().filter(k=>ampliadas[k.slice(0,5)]?.test[k.slice(6)])
  if(!claves.length){main.innerHTML='<article class="fa"><a href="#repaso">← Repaso</a><h1>Preguntas falladas</h1><p>No te queda ninguna.</p></article>';return}
  main.innerHTML=`<article class="fa"><a href="#repaso">← Repaso</a><h1>Preguntas falladas</h1><p>Responde y mira la explicación. Las que aciertes salen de la lista.</p>
  <div class="quiz">${claves.map((k,n)=>{
    const [p,opciones]=ampliadas[k.slice(0,5)].test[k.slice(6)]
    return `<h3>${n+1}. ${faTexto(p)}</h3>${faBarajar(opciones.map((_,i)=>i)).map(i=>`<button class="opcion" data-k="${k}" data-i="${i}">${faTexto(opciones[i])}</button>`).join('')}<div class="porque" role="status"></div>`
  }).join('')}</div><p id="er-fin" role="status"></p></article>`
  const botones=[...main.querySelectorAll('.opcion')];let quedan=claves.length,bien=0
  botones.forEach(b=>b.onclick=()=>{
    const k=b.dataset.k,[,,correcta,porque]=ampliadas[k.slice(0,5)].test[k.slice(6)],suyos=botones.filter(x=>x.dataset.k===k),ok=Number(b.dataset.i)===correcta
    suyos.forEach(x=>{x.disabled=true;x.style.opacity=1;if(Number(x.dataset.i)===correcta)x.classList.add('right')})
    if(!ok)b.classList.add('wrong')
    const e=leerSeccion('errores')
    if(ok){delete e[k];bien++}else e[k]=reHoy()
    guardarSeccion('errores',e)
    suyos.at(-1).nextElementSibling.innerHTML=`<p>${ok?'<span class="bien">✓ Correcto.</span>':'<span class="mal">Incorrecto.</span>'} ${faTexto(porque)} ${faEnlace(k.slice(0,5))}</p>`
    if(!--quedan){
      const resto=Object.keys(leerSeccion('errores')).length
      $('#er-fin').innerHTML=`<strong>${bien} de ${claves.length} aciertos.</strong> ${resto?`Quedan ${resto} en la lista. <button class="suave" id="er-otra">Practicar otra vez</button>`:'La lista está vacía.'}`
      if($('#er-otra'))$('#er-otra').onclick=render
    }
  })
}

const bloquesDeRuta=i=>i?routes[i][1].match(/\d\d/g):['01','09',...blocks.map(b=>b.id).filter(id=>!['01','09'].includes(id))]
const fichasDeRuta=i=>bloquesDeRuta(i).flatMap(b=>blocks.find(x=>x.id===b).topics.map(t=>t.id))
const rutaElegida=()=>{const {elegida}=leerSeccion('ruta');return routes.findIndex(r=>r[0]===elegida)}
// La siguiente ficha sale de la ruta elegida. Sin ruta, va en el orden del plan.
function siguienteFicha(){
  const i=rutaElegida()
  return (i<0?[]:fichasDeRuta(i)).find(id=>progress[id]!==true)||ids.find(id=>progress[id]!==true)
}
function paginaRutas(){
  const mia=rutaElegida()
  const horas=l=>Math.round(l.reduce((s,id)=>s+(resumen.minutos[id]||0),0)/60)
  main.innerHTML='<div class="rutas"><h1>Rutas de aprendizaje</h1><p>Elige una ruta y la portada te llevará siempre a su siguiente ficha. Puedes cambiarla cuando quieras sin perder nada.</p>'+routes.map(([nombre,,proyecto],i)=>{
    const todas=fichasDeRuta(i),quedan=todas.filter(id=>progress[id]!==true),hechas=todas.length-quedan.length
    return `<details${i===mia?' open':''}><summary><strong>${nombre}${i===mia?' <em>Tu ruta</em>':''}</strong><span>${hechas} de ${todas.length} fichas</span></summary>
    <p><progress value="${hechas}" max="${todas.length}" aria-label="${hechas} de ${todas.length} fichas"></progress> ${quedan.length?'Quedan unas '+horas(quedan)+' horas.':'✓ Todas las fichas completadas.'} Proyecto final · ${proyecto}</p>
    <p class="actions">${quedan.length?`<a class="btn" href="#${quedan[0]}">${hechas?'Continuar':'Empezar'} · ${quedan[0]} ${title(quedan[0])} →</a>`:''}<button class="suelto" data-ruta="${i}">${i===mia?'Dejar de seguirla':'Seguir esta ruta'}</button></p>
    ${bloquesDeRuta(i).map(id=>{const b=blocks.find(x=>x.id===id),n=b.topics.filter(t=>progress[t.id]===true).length;return `<a class="row" href="#b${id}">${id} · ${b.name}<span>${n}/${b.topics.length} →</span></a>`}).join('')}${anadidosFijos('ruta',i)}</details>`
  }).join('')+'</div>'
  main.querySelectorAll('[data-ruta]').forEach(b=>b.onclick=()=>{
    const i=Number(b.dataset.ruta),y=scrollY
    guardarSeccion('ruta',i===mia?{}:{elegida:routes[i][0]})
    paginaRutas();scrollTo(0,y);main.querySelector(`[data-ruta="${i}"]`).focus({preventScroll:true})
  })
}
