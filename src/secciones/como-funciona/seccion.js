// Serie «¿Cómo funciona?». El contenido está en datos/*.js y el progreso en la clave propia de la sección.
const grupos=[
  ['internet','Internet'],
  ['dispositivos','Dispositivos'],
  ['ia','Inteligencia artificial'],
  ['economia','Economía digital']
]
const lista=Object.entries(datos).sort(([,a],[,b])=>grupos.findIndex(([g])=>g===a.grupo)-grupos.findIndex(([g])=>g===b.grupo)||a.orden-b.orden)
let texto=''
const hecho=id=>leerSeccion('como-funciona')[id]===true
const tarjeta=([id,a])=>`<a class="cf-tarjeta" href="#como-funciona/${id}"><strong>${faTexto(a.titulo)}</strong><span>${faTexto(a.corto)}</span><em>${hecho(id)?'✓ Entendido':'Leer'} →</em></a>`

function portada(){
  main.innerHTML=`<div class="cf"><h1>¿Cómo funciona?</h1>
  <p>${lista.length} preguntas cotidianas. En cada una sigues los datos paso a paso, pruebas la idea con un programa corto y sabes qué fichas estudiar después. Llevas ${lista.filter(([id])=>hecho(id)).length} de ${lista.length}.</p>
  <div class="tools"><input type="search" aria-label="Buscar un artículo" placeholder="Buscar: GPS, tarjeta, token…"><span id="cf-cuenta" aria-live="polite"></span></div>
  <div id="cf-lista"></div></div>`
  const campo=$('.cf input')
  campo.value=texto
  campo.oninput=()=>{
    texto=campo.value
    const q=norm(texto.trim())
    const ver=lista.filter(([,a])=>norm([a.titulo,a.corto,...a.actores,...a.pasos.map(p=>p[2]),...a.fichas.map(title)].join(' ')).includes(q))
    $('#cf-cuenta').textContent=ver.length+(ver.length===1?' artículo':' artículos')
    $('#cf-lista').innerHTML=grupos.map(([g,n])=>{
      const suyos=ver.filter(([,a])=>a.grupo===g)
      return suyos.length?`<h2>${n}</h2><div class="cf-rejilla">${suyos.map(tarjeta).join('')}</div>`:''
    }).join('')||'<p>No hay coincidencias. Prueba otra palabra.</p>'
  }
  campo.oninput()
}

// Diagrama de secuencia: una columna por participante y una flecha por paso. pasos: [de, a, rótulo, explicación].
function recorrido(host,{actores,pasos}){
  const n=actores.length,centro=i=>(i+.5)/n*100
  host.innerHTML=`<div class="cf-diagrama"><div class="cf-actores" style="grid-template-columns:repeat(${n},1fr)">${actores.map(a=>`<b>${faTexto(a)}</b>`).join('')}</div>
  <div class="cf-pasos">${actores.map((_,i)=>`<i style="left:${centro(i)}%"></i>`).join('')}${pasos.map(([de,a,rotulo],k)=>{
    const izq=Math.min(centro(de),centro(a)),ancho=Math.abs(centro(de)-centro(a)),medio=izq+ancho/2
    return `<button data-k="${k}" aria-pressed="false"><span class="cf-rotulo" style="text-align:${medio<40?'left':medio>60?'right':'center'}"><span>${k+1} · ${faTexto(rotulo)}</span></span><span class="cf-flecha ${de===a?'punto':a<de?'atras':''}" style="left:${izq}%;width:${ancho}%"></span></button>`
  }).join('')}</div></div>
  <div class="cf-ahora"><div aria-live="polite"></div><div class="actions"><button class="suave">← Anterior</button><button class="btn">Siguiente →</button></div></div>
  <details><summary>Leer los ${pasos.length} pasos seguidos</summary>${faBloques([{pasos:pasos.map(p=>[p[2],p[3]])}])}</details>`
  const flechas=[...host.querySelectorAll('[data-k]')],[antes,sigue]=host.querySelectorAll('.cf-ahora button')
  let k=0
  function ver(i){
    k=i
    flechas.forEach((f,j)=>f.setAttribute('aria-pressed',String(j===k)))
    host.querySelector('[aria-live]').innerHTML=`<p><strong>${k+1} de ${pasos.length} · ${faTexto(pasos[k][2])}</strong></p><p>${faTexto(pasos[k][3])}</p>`
    antes.disabled=k===0
    sigue.disabled=k===pasos.length-1
  }
  flechas.forEach((f,i)=>f.onclick=()=>ver(i))
  antes.onclick=()=>ver(k-1)
  sigue.onclick=()=>ver(k+1)
  ver(0)
}

function articulo(id){
  const a=datos[id],siguiente=lista[lista.findIndex(([x])=>x===id)+1],e=a.ejercicio
  main.innerHTML=`<article class="fa cf"><a href="#como-funciona">← ¿Cómo funciona?</a><label>${grupos.find(([g])=>g===a.grupo)[1]}</label>
  <h1>${faTexto(a.titulo)}</h1>
  <aside class="clave"><label>En pocas palabras</label><p>${faTexto(a.corto)}</p></aside>
  <section><h2>El recorrido</h2><div id="cf-recorrido"></div></section>
  <section><h2>Por qué se hace así</h2>${a.porque.map(s=>`<h3>${faTexto(s.t)}</h3>${faBloques(s.p)}`).join('')}</section>
  <section><h2>Pruébalo</h2><h3>${faTexto(a.codigo.t)}</h3>${faBloques(a.codigo.p)}<div id="cf-codigo"></div>${faBloques(a.codigo.observa)}
  <div class="caja"><p><strong>Haz la cuenta.</strong> ${faTexto(e.p)}</p><form class="respuesta"><input aria-label="Tu respuesta" autocomplete="off"${typeof e.r==='number'?' inputmode="decimal"':''}>${e.u?`<span>${faTexto(e.u)}</span>`:''}<button class="btn">Comprobar</button></form><p class="veredicto" id="cf-cuenta-ok" aria-live="polite"></p><details><summary>Pista</summary><p>${faTexto(e.pista)}</p></details><details><summary>Solución razonada</summary>${faBloques(e.sol)}</details></div></section>
  <section><h2>¿Lo has entendido?</h2><div class="quiz"></div></section>
  <section><h2>Sigue por aquí</h2>${a.practica.map(([t,u])=>`<a class="row" href="#${u}">${faTexto(t)}<span>Practicar →</span></a>`).join('')}${a.fichas.map(link).join('')}
  <h3>Fuentes consultadas</h3><ul class="fuentes">${a.fuentes.map(([t,u])=>`<li><a href="${faEscapar(u)}" target="_blank" rel="noopener noreferrer">${faTexto(t)} ↗</a></li>`).join('')}</ul></section>
  <p style="margin-top:40px"><a class="btn" href="#como-funciona${siguiente?'/'+siguiente[0]:''}">${siguiente?'Siguiente · '+faTexto(siguiente[1].titulo):'Volver a la serie'} →</a></p></article>`
  recorrido($('#cf-recorrido'),a)
  cleanup=faEditor($('#cf-codigo'),{codigo:a.codigo.src,id:'cf-'+id})
  $('form.respuesta').onsubmit=ev=>{
    ev.preventDefault()
    $('#cf-cuenta-ok').innerHTML=faAcierta($('form.respuesta input').value,e)?'<span class="bien">✓ Correcto.</span>':'<span class="mal">Todavía no. Prueba con la pista.</span>'
  }
  preguntas(id)
}

function preguntas(id){
  const test=datos[id].test,host=$('.quiz'),bien=new Set()
  host.innerHTML=(hecho(id)?'<p class="bien">✓ Ya lo tienes entendido.</p>':'')+test.map((q,n)=>`<div data-q="${n}"><h3>${n+1}. ${faTexto(q[0])}</h3>${faBarajar(q[1].map((_,i)=>i)).map(i=>`<button class="opcion" data-i="${i}">${faTexto(q[1][i])}</button>`).join('')}<p class="porque" role="status"></p></div>`).join('')+'<p class="veredicto" role="status"></p>'
  host.querySelectorAll('[data-q]').forEach(caja=>{
    const n=Number(caja.dataset.q),q=test[n]
    caja.querySelectorAll('button').forEach(b=>b.onclick=()=>{
      const ok=Number(b.dataset.i)===q[2]
      b.classList.add(ok?'right':'wrong')
      caja.querySelector('.porque').innerHTML=ok?'<span class="bien">✓ Correcto.</span> '+faTexto(q[3]):'<span class="mal">No es esa.</span> Vuelve al recorrido o prueba otra.'
      if(!ok)return
      caja.querySelectorAll('button').forEach(x=>{x.disabled=true;x.style.opacity=1})
      bien.add(n)
      if(bien.size===test.length){
        const guardado=guardarSeccion('como-funciona',{...leerSeccion('como-funciona'),[id]:true})
        host.lastElementChild.innerHTML='<span class="bien">✓ Artículo entendido.</span>'+(guardado?'':' No se ha podido guardar en este navegador.')
      }
    })
  })
}

seccion('como-funciona',{
  menu:'¿Cómo funciona?',
  orden:5,
  pintar(resto){Object.hasOwn(datos,resto)?articulo(resto):portada()},
  ficha(id){
    const suyos=lista.filter(([,a])=>a.fichas.includes(id))
    return suyos.length?`<div class="cf cf-enlaces"><h2>¿Cómo funciona?</h2><div class="cf-rejilla">${suyos.map(tarjeta).join('')}</div></div>`:''
  }
})
