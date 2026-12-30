// Proyectos guiados. Los datos están en datos/NN-nombre.js y llegan ya evaluados.
// Usa faTexto, faBloques y faEditor de src/ampliadas.js.
const proyectos=datos
// Código superado, textos y casillas de cada proyecto.
let prHechos=leerSeccion('proyectos')||{}
const prEstado=id=>({codigo:{},ordenador:{},rubrica:{},...prHechos[id]})
function prGuardar(id,cambio){
  prHechos[id]={...prEstado(id),...cambio}
  return guardarSeccion('proyectos',prHechos)!==false
}
const prSuperados=id=>proyectos[id].pasos.filter((_,i)=>prEstado(id).codigo[i]!==undefined).length

// Une el código de los pasos anteriores a uno dado: el del lector si lo superó y, si no, el de referencia.
function prAnterior(id,hasta,propio=true){
  const {codigo}=prEstado(id)
  return proyectos[id].pasos.slice(0,hasta).map((p,i)=>(propio&&codigo[i]!==undefined?codigo[i]:p.solucion).trimEnd()+'\n\n\n').join('')
}

function listaProyectos(){
  const tarjeta=([id,p])=>{
    const n=prSuperados(id),total=p.pasos.length
    return `<a class="row pr-fila" href="#proyectos/${id}"><div><small>${faEscapar(p.ruta?'Ruta · '+p.ruta:'Proyecto adicional')} · ${p.horas} h</small><strong>${faEscapar(p.titulo)}</strong><p>${faTexto(p.resumen)}</p></div><span>${n===total?'✓ Pasos superados':n?`${n} de ${total} pasos`:`${total} pasos`} →</span></a>`
  }
  const todos=Object.entries(proyectos)
  main.innerHTML=`<h1>Proyectos guiados</h1><p>Recibes un encargo, lo construyes por pasos y cada paso se comprueba con pruebas. El código que superas se une al siguiente paso. Al final descargas el programa y lo terminas en tu ordenador.</p>
  <h2>El proyecto final de cada ruta</h2>${todos.filter(([,p])=>p.ruta).map(tarjeta).join('')}
  ${todos.some(([,p])=>!p.ruta)?`<h2>Para entender cómo funciona por dentro</h2>${todos.filter(([,p])=>!p.ruta).map(tarjeta).join('')}`:''}`
}
function paginaProyecto(id){
  const p=proyectos[id],e=prEstado(id),nPasos=p.pasos.length
  const fichasDe=l=>l.map(f=>`${progress[f]===true?'✓ ':''}${faEnlace(f)}`).join(' · ')
  const casilla=(grupo,i,texto)=>`<label class="pr-casilla"><input type="checkbox" data-grupo="${grupo}" data-i="${i}"${e[grupo][i]?' checked':''}> <span>${texto}</span></label>`
  const escrito=(campo,rotulo,filas)=>`<textarea class="pr-texto" data-campo="${campo}" rows="${filas}" aria-label="${rotulo}" placeholder="${rotulo}">${faEscapar(e[campo]||'')}</textarea><p class="pie" data-aviso="${campo}" role="status"></p>`
  const partes=[
    ['El encargo',faBloques(p.encargo)],
    ['Decide antes de programar',`${faBloques(p.decision.p)}${escrito('decision','Escribe tu decisión y el motivo',4)}`],
    ...p.pasos.map((s,i)=>[`Paso ${i+1}. ${s.t}`,`<p class="datos"><strong>Fichas de apoyo</strong> ${fichasDe(s.fichas)}</p>${faBloques(s.p)}<div id="pr-paso-${i}"></div>
      ${i?`<label class="pr-casilla"><input type="checkbox" data-propio="${i}" checked> <span>Usar mi código de los pasos superados. Si la quitas, se usa el de referencia.</span></label>`:''}
      <p class="veredicto" id="pr-ok-${i}" aria-live="polite">${e.codigo[i]!==undefined?'<span class="bien">✓ Paso superado.</span>':''}</p>
      <details><summary>Pista</summary><p>${faTexto(s.pista)}</p></details>
      <details><summary><strong>Ver una solución</strong></summary>${faBloques([{codigo:s.solucion},s.comentario])}</details>`]),
    ['Ponlo a funcionar',`${faBloques(p.demo.p)}<div id="pr-demo"></div>${faBloques(p.demo.observa)}
      <div class="actions"><button class="btn" id="pr-bajar">Descargar ${p.archivo}</button><small id="pr-bajado" role="status"></small></div>
      <p>El archivo une tus pasos superados. Los que falten llevan la solución de referencia.</p>`],
    ['En tu ordenador',`<p>Esta parte necesita archivos, red o procesos, que la página no tiene. Guarda <code>${p.archivo}</code> en una carpeta nueva y crea ahí los demás archivos. Necesitas Python 3.10 o posterior. En Windows, escribe <code>python</code> donde pone <code>python3</code>.</p>`+
      p.ordenador.map((o,i)=>`<h3>${faTexto(o.t)}</h3>${faBloques(o.p)}${o.src?`<p class="pr-archivo"><code>${o.archivo}</code> <button class="suave" data-copiar="${i}">Copiar</button></p>${faBloques([{codigo:o.src}])}`:''}${o.orden?`<p><strong>Ejecuta</strong></p>${faBloques([{codigo:o.orden}])}`:''}${faBloques(o.comprueba)}${casilla('ordenador',i,'Hecho y comprobado en mi ordenador')}`).join('')],
    ['Defiende tu trabajo',`<h3>Vuelve a tu decisión</h3><blockquote id="pr-decidido"></blockquote><details><summary><strong>Contrastar con una respuesta razonada</strong></summary>${faBloques(p.decision.respuesta)}</details>
      <h3>Escribe la memoria</h3>${faBloques(p.memoria)}${escrito('memoria','Memoria del proyecto',10)}
      <h3>Puntúate</h3><p>Marca solo lo que puedas enseñar a otra persona.</p>${p.rubrica.map(([t,n],i)=>casilla('rubrica',i,`${faTexto(t)} <b>(${n})</b>`)).join('')}<p class="veredicto" id="pr-nota" role="status"></p>`],
    ['Para seguir',faBloques([{lista:p.seguir}])]
  ]
  main.innerHTML=`<article class="fa pr"><a href="#proyectos">← Proyectos guiados</a><label>${faEscapar(p.ruta?'Ruta · '+p.ruta:'Proyecto adicional')} · ${p.horas} h</label>
  <h1>${faEscapar(p.titulo)}</h1>
  <aside class="clave"><label>Qué vas a construir</label><p>${faTexto(p.resumen)}</p></aside>
  <p class="datos"><strong>Antes de empezar, repasa</strong> ${fichasDe(p.requiere)}</p>
  <p class="datos" id="pr-avance" role="status"></p>
  <div class="indice" role="navigation" aria-label="Índice del proyecto">${partes.map(([t],i)=>`<button data-ir="${i}">${faEscapar(t)}</button>`).join('')}</div>
  ${partes.map(([t,html],i)=>`<section id="fa-${i}"><h2 tabindex="-1">${faEscapar(t)}</h2>${html}</section>`).join('')}
  </article>`

  const paradas=[]
  cleanup=()=>paradas.forEach(f=>f())
  function avance(){
    const n=prSuperados(id)
    $('#pr-avance').innerHTML=`<progress value="${n}" max="${nPasos}"></progress> ${n} de ${nPasos} pasos superados`
    p.pasos.forEach((_,i)=>main.querySelector(`[data-ir="${i+2}"]`).classList.toggle('pr-listo',prEstado(id).codigo[i]!==undefined))
  }
  function nota(){
    const {rubrica}=prEstado(id)
    $('#pr-nota').textContent=`Tu nota: ${p.rubrica.reduce((s,[,n],i)=>s+(rubrica[i]?n:0),0)} de 10.`
  }
  const decidido=()=>{$('#pr-decidido').textContent=prEstado(id).decision||'Todavía no has escrito tu decisión inicial.'}
  main.querySelectorAll('[data-ir]').forEach(b=>b.onclick=()=>{
    const s=$('#fa-'+b.dataset.ir)
    s.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})
    s.querySelector('h2').focus({preventScroll:true})
  })
  p.pasos.forEach((s,i)=>{
    const host=$('#pr-paso-'+i),propio=main.querySelector(`[data-propio="${i}"]`)
    paradas.push(faEditor(host,{codigo:s.plantilla,id:'proyecto-'+id+'-'+i,casos:s.casos,antes:()=>prAnterior(id,i,propio?.checked),alAprobar(codigo){
      const guardado=prGuardar(id,{codigo:{...prEstado(id).codigo,[i]:codigo}})
      $('#pr-ok-'+i).innerHTML='<span class="bien">✓ Paso superado.</span>'+(guardado?'':' No se ha podido guardar en este navegador.')
      avance()
    }}))
  })
  paradas.push(faEditor($('#pr-demo'),{codigo:p.demo.src,id:'proyecto-'+id+'-demo',antes:()=>prAnterior(id,nPasos)}))
  main.querySelectorAll('[data-campo]').forEach(t=>t.oninput=()=>{
    const ok=prGuardar(id,{[t.dataset.campo]:t.value})
    main.querySelector(`[data-aviso="${t.dataset.campo}"]`).textContent=ok?'Guardado en este navegador.':'No se ha podido guardar. Copia el texto antes de salir.'
    if(t.dataset.campo==='decision')decidido()
  })
  main.querySelectorAll('[data-grupo]').forEach(c=>c.onchange=()=>{
    prGuardar(id,{[c.dataset.grupo]:{...prEstado(id)[c.dataset.grupo],[c.dataset.i]:c.checked}})
    nota()
  })
  main.querySelectorAll('[data-copiar]').forEach(b=>b.onclick=async()=>{
    try{await navigator.clipboard.writeText(p.ordenador[b.dataset.copiar].src);b.textContent='Copiado'}
    catch{b.textContent='Selecciona el texto y cópialo'}
  })
  $('#pr-bajar').onclick=()=>{
    const url=URL.createObjectURL(new Blob([`"""${p.titulo}. Proyecto guiado del grado autodidacta de Informática."""\n\n`+prAnterior(id,nPasos).trimEnd()+'\n'],{type:'text/x-python'}))
    const a=document.createElement('a')
    a.href=url;a.download=p.archivo;a.click()
    setTimeout(()=>URL.revokeObjectURL(url),1000)
    const n=prSuperados(id)
    $('#pr-bajado').textContent=n===nPasos?'Descargado con todo tu código.':`Descargado con ${n} de ${nPasos} pasos tuyos.`
  }
  avance();nota();decidido()
}
const prEnlace=(id,texto)=>`<a class="row" href="#proyectos/${id}">${texto} →</a>`
seccion('proyectos',{
  menu:'Proyectos',
  orden:20,
  pintar:id=>Object.hasOwn(proyectos,id)?paginaProyecto(id):listaProyectos(),
  ruta(_,nombre){
    const p=Object.entries(proyectos).find(([,p])=>p.ruta===nombre)
    return p?prEnlace(p[0],'<strong>Proyecto guiado · '+faEscapar(p[1].titulo)+'</strong>'):''
  },
  ficha(id){
    const usos=Object.entries(proyectos).filter(([,p])=>p.pasos.some(s=>s.fichas.includes(id)))
    return usos.length?`<p class="datos"><strong>Aplícalo en un proyecto</strong> ${usos.map(([k,p])=>`<a href="#proyectos/${k}">${faEscapar(p.titulo)}</a>`).join(' · ')}</p>`:''
  }
})
