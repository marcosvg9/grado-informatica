// Casos reales. El contenido está en datos/*.js y el progreso en la clave propia de la sección.
const ordenados=Object.entries(datos).sort(([,a],[,b])=>a.anio-b.anio)
const areas=[
  ['numeros','Números, fechas y unidades'],
  ['seguridad','Seguridad y criptografía'],
  ['despliegues','Despliegues, redes y nube'],
  ['personas','Personas y sistemas críticos'],
  ['datos','Datos, privacidad y contratos']
]
let area='',texto=''
const leer=id=>leerSeccion('casos')[id]||{}
let aviso=''
function anotar(id,cambios){
  const todo=leerSeccion('casos')
  todo[id]={...todo[id],...cambios}
  aviso=guardarSeccion('casos',todo)?'Guardado en este navegador.':'No se ha podido guardar en este navegador.'
  return aviso
}
const estado=id=>{
  const p=leer(id)
  return p.hecho?'✓ Estudiado':p.hipotesis||p.decision||p.ejercicios||p.hecho===false?'En curso':'Estudiar'
}
const tarjeta=([id,c])=>`<a class="caso-tarjeta" href="#casos/${id}"><small>${c.anio}</small><strong>${faTexto(c.titulo)}</strong><span>${faTexto(c.pregunta)}</span><em>${estado(id)} →</em></a>`

function biblioteca(){
  const hechos=ordenados.filter(([id])=>leer(id).hecho).length
  main.innerHTML=`<div class="casos"><h1>Casos reales</h1>
  <p>${ordenados.length} fallos y accidentes documentados. En cada uno decides con lo que se sabía entonces, reproduces el fallo con código y comparas tu respuesta con el informe. Llevas ${hechos} de ${ordenados.length}.</p>
  <div class="tools"><input type="search" aria-label="Buscar un caso" placeholder="Buscar por nombre, año o tema…"><label>Área <select aria-label="Área"><option value="">Todas</option>${areas.map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select></label><span id="caso-cuenta" aria-live="polite"></span></div>
  <div id="caso-lista"></div></div>`
  const campo=$('.casos input'),filtro=$('.casos select')
  campo.value=texto;filtro.value=area
  function pintarLista(){
    texto=campo.value;area=filtro.value
    const q=norm(texto.trim())
    const visibles=ordenados.filter(([,c])=>(!area||c.area===area)&&norm([c.titulo,c.anio,c.pregunta,c.resumen,...c.fichas.map(title)].join(' ')).includes(q))
    $('#caso-cuenta').textContent=visibles.length+(visibles.length===1?' caso':' casos')
    $('#caso-lista').innerHTML=areas.map(([k,n])=>{
      const suyos=visibles.filter(([,c])=>c.area===k)
      return suyos.length?`<h2>${n}</h2><div class="caso-rejilla">${suyos.map(tarjeta).join('')}</div>`:''
    }).join('')||'<p>No hay coincidencias. Prueba otro término o cambia el área.</p>'
  }
  campo.oninput=filtro.onchange=pintarLista
  pintarLista()
}

function expediente(id){
  const c=datos[id],p=leer(id),i=ordenados.findIndex(([x])=>x===id),siguiente=ordenados[i+1]
  const cuadro=(cual,rotulo)=>`<label class="caso-rotulo" for="caso-${cual}">${rotulo}</label><textarea class="caso-notas" id="caso-${cual}" data-nota="${cual}" maxlength="5000" rows="5"></textarea><p class="pie" role="status"></p>`
  const partes=[
    ['La decisión',faBloques(c.situacion)+cuadro('hipotesis',faTexto(c.decide))],
    ['Qué pasó',faTabla(c.cronologia)+faBloques(c.despues)],
    ['La causa',c.causa.map(s=>`<h3>${faTexto(s.t)}</h3>${faBloques(s.p)}`).join('')],
    ['Reprodúcelo',`<h3>${faTexto(c.codigo.t)}</h3>${faBloques(c.codigo.p)}<div id="caso-codigo"></div>${faBloques(c.codigo.observa)}`],
    ['Las cifras',c.ejercicios.map((e,n)=>`<div class="caja"><p><strong>${n+1}.</strong> ${faTexto(e.p)}</p><form class="respuesta" data-n="${n}"><input aria-label="Respuesta del ejercicio ${n+1}" autocomplete="off"${typeof e.r==='number'?' inputmode="decimal"':''}>${e.u?`<span>${faTexto(e.u)}</span>`:''}<button class="btn">Comprobar</button></form><p class="veredicto" aria-live="polite">${p.ejercicios?.[n]?'<span class="bien">✓ Resuelto.</span>':''}</p><details><summary>Pista</summary><p>${faTexto(e.pista)}</p></details><details><summary>Solución razonada</summary>${faBloques(e.sol)}</details></div>`).join('')],
    ['Qué prueba el informe',faBloques(c.informe)],
    ['Qué cambió',faBloques([{pasos:c.cambios}])],
    ['Vuelve a tu decisión',`<div id="caso-antes"></div>${cuadro('decision','Con lo que sabes ahora, ¿qué cambiarías?')}<details><summary><strong>Comparar con una respuesta razonada</strong></summary>${faBloques(c.respuesta)}</details>`],
    ['Test','<div class="quiz"></div>'],
    ['Fichas y fuentes',`${c.fichas.map(link).join('')}<h3>Fuentes consultadas</h3><ul class="fuentes">${c.fuentes.map(([t,u])=>`<li><a href="${faEscapar(u)}" target="_blank" rel="noopener noreferrer">${faTexto(t)} ↗</a></li>`).join('')}</ul>`]
  ]
  main.innerHTML=`<article class="fa casos"><a href="#casos">← Casos reales</a><label>${areas.find(([k])=>k===c.area)[1]} · ${c.fecha}</label>
  <h1>${faTexto(c.titulo)}</h1>
  <aside class="clave"><label>La pregunta</label><p>${faTexto(c.pregunta)}</p></aside>
  <p>${faTexto(c.resumen)}</p>
  <dl class="caso-datos">${c.datos.map(([n,v])=>`<div><dt>${faTexto(n)}</dt><dd>${faTexto(v)}</dd></div>`).join('')}</dl>
  <div class="indice" role="navigation" aria-label="Índice del caso">${partes.map(([t],n)=>`<button data-ir="${n}">${n+1} · ${t}</button>`).join('')}</div>
  ${partes.map(([t,html],n)=>`<section id="caso-${n}"><h2 tabindex="-1">${n+1} · ${t}</h2>${html}</section>`).join('')}
  <p style="margin-top:40px"><a class="btn" href="#casos${siguiente?'/'+siguiente[0]:''}">${siguiente?'Siguiente · '+faTexto(siguiente[1].titulo):'Volver a los casos'} →</a></p></article>`

  main.querySelectorAll('[data-ir]').forEach(b=>b.onclick=()=>{
    const s=$('#caso-'+b.dataset.ir)
    s.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})
    s.querySelector('h2').focus({preventScroll:true})
  })
  const antes=()=>{
    const h=leer(id).hipotesis?.trim()
    $('#caso-antes').innerHTML=h?`<p>Esto escribiste al empezar:</p><blockquote>${faEscapar(h)}</blockquote>`:'<p>No escribiste nada en el apartado 1. Puedes volver y hacerlo antes de leer la respuesta.</p>'
  }
  main.querySelectorAll('[data-nota]').forEach(t=>{
    t.value=p[t.dataset.nota]||''
    t.oninput=()=>{t.nextElementSibling.textContent=anotar(id,{[t.dataset.nota]:t.value});antes()}
  })
  antes()
  cleanup=faEditor($('#caso-codigo'),{codigo:c.codigo.src,id:'caso-'+id})
  main.querySelectorAll('form.respuesta').forEach(f=>f.onsubmit=e=>{
    e.preventDefault()
    const n=f.dataset.n,ok=faAcierta(f.querySelector('input').value,c.ejercicios[n])
    if(ok)anotar(id,{ejercicios:{...leer(id).ejercicios,[n]:true}})
    f.parentElement.querySelector('.veredicto').innerHTML=ok?'<span class="bien">✓ Correcto.</span>':'<span class="mal">Todavía no. Prueba con la pista.</span>'
  })
  test(id)
  scrollTo(0,0)
}

function test(id){
  const preguntas=datos[id].test,host=$('.quiz'),minimo=Math.ceil(preguntas.length*.75),elegidas=preguntas.map(()=>null)
  host.innerHTML=`<p>Con ${minimo} aciertos de ${preguntas.length} el caso queda estudiado.${leer(id).hecho?' <span class="bien">✓ Ya lo tienes.</span>':''}</p>`+
    preguntas.map((q,n)=>`<h3>${n+1}. ${faTexto(q[0])}</h3>${faBarajar(q[1].map((_,i)=>i)).map(i=>`<button class="opcion" data-n="${n}" data-i="${i}" aria-pressed="false">${faTexto(q[1][i])}</button>`).join('')}<p class="porque" hidden></p>`).join('')+
    '<p class="veredicto" role="status"></p><button class="btn">Corregir test</button>'
  const opciones=[...host.querySelectorAll('.opcion')],porques=host.querySelectorAll('.porque'),fin=host.querySelector('[role=status]'),boton=host.querySelector('.btn')
  opciones.forEach(b=>b.onclick=()=>{
    elegidas[b.dataset.n]=Number(b.dataset.i)
    opciones.filter(o=>o.dataset.n===b.dataset.n).forEach(o=>o.setAttribute('aria-pressed',String(o===b)))
  })
  boton.onclick=()=>{
    const faltan=elegidas.filter(x=>x===null).length
    if(faltan){fin.textContent=faltan===1?'Te falta una pregunta por responder.':`Te faltan ${faltan} preguntas por responder.`;return}
    const bien=preguntas.filter((q,n)=>elegidas[n]===q[2]).length
    preguntas.forEach((q,n)=>{porques[n].hidden=false;porques[n].innerHTML=(elegidas[n]===q[2]?'<span class="bien">✓ Correcto.</span> ':'<span class="mal">Incorrecto.</span> ')+faTexto(q[3])})
    opciones.forEach(b=>{
      const n=b.dataset.n,i=Number(b.dataset.i)
      b.disabled=true;b.style.opacity=1
      if(i===preguntas[n][2])b.classList.add('right')
      else if(i===elegidas[n])b.classList.add('wrong')
    })
    // Un caso ya estudiado no se pierde al repetir el test.
    anotar(id,{hecho:leer(id).hecho||bien>=minimo})
    fin.textContent=`${bien} de ${preguntas.length} aciertos. ${bien>=minimo?'✓ Caso estudiado.':'Repasa las explicaciones y vuelve a intentarlo.'}`
    boton.textContent='Repetir test'
    boton.onclick=()=>{test(id);host.scrollIntoView()}
  }
}

seccion('casos',{
  menu:'Casos reales',
  orden:30,
  pintar(resto){Object.hasOwn(datos,resto)?expediente(resto):biblioteca()},
  ficha(id){
    const suyos=ordenados.filter(([,c])=>c.fichas.includes(id))
    return suyos.length?`<div class="casos caso-enlaces"><h2>${suyos.length===1?'Un caso real':'Casos reales'}</h2><div class="caso-rejilla">${suyos.map(tarjeta).join('')}</div></div>`:''
  }
})
