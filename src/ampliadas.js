// ---------- Fichas ampliadas ----------
// Los datos están en src/bloques/NN.js. build.mjs los evalúa y los inserta como JSON. Aquí solo se pinta.
const ampliadas={}
function ampliar(id,ficha){ampliadas[id]=ficha}
// Añade un bloque que no estaba en la web. Va antes de sus ampliar(). nombres son los títulos de sus fichas, en orden.
function nuevoBloque(id,name,area,nombres){
  const suyos=nombres.map((n,i)=>({id:id+'.'+String(i+1).padStart(2,'0'),name:n}))
  blocks.push({id,name,area,topics:suyos})
  blocks.sort((a,b)=>a.id.localeCompare(b.id))
  topics.push(...suyos)
  ids.push(...suyos.map(t=>t.id))
  ids.sort()
}

const faEscapar=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
// Marcas admitidas en el texto: `código`, **negrita**, x^{2}, a_{i} y [[12.03]] para enlazar otra ficha.
function faTexto(s){
  const codigos=[]
  return faEscapar(String(s).replace(/`([^`]+)`/g,(_,c)=>'\u0001'+(codigos.push(c)-1)+'\u0002'))
    .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
    .replace(/\^\{([^}]+)\}/g,'<sup>$1</sup>').replace(/_\{([^}]+)\}/g,'<sub>$1</sub>')
    .replace(/\[\[(\d\d\.\d\d)\]\]/g,(_,id)=>faEnlace(id))
    .replace(/\u0001(\d+)\u0002/g,(_,i)=>'<code>'+faEscapar(codigos[i])+'</code>')
}
const faEnlace=id=>`<a href="#${id}">${id} ${faEscapar(title(id))}</a>`
function faTabla({cab,filas,pie}){
  return `<div class="ancho"><table><thead><tr>${cab.map(c=>`<th>${faTexto(c)}</th>`).join('')}</tr></thead><tbody>${filas.map(f=>`<tr>${f.map(c=>`<td>${faTexto(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${pie?`<p class="pie">${faTexto(pie)}</p>`:''}`
}
// Un bloque de texto es una cadena o un objeto con lista, pasos, tabla, codigo, figura o nota.
function faBloques(partes){
  return [].concat(partes||[]).map(p=>{
    if(typeof p==='string')return `<p>${faTexto(p)}</p>`
    if(p.lista)return `<ul>${p.lista.map(x=>`<li>${faTexto(x)}</li>`).join('')}</ul>`
    if(p.pasos)return `<ol class="pasos">${p.pasos.map(([t,x])=>`<li><b>${faTexto(t)}</b>${faTexto(x)}</li>`).join('')}</ol>`
    if(p.tabla)return faTabla(p.tabla)
    if(p.codigo)return `<pre tabindex="0"><code>${faEscapar(p.codigo)}</code></pre>`
    if(p.figura)return `<figure>${p.figura}<figcaption>${faTexto(p.pie||'')}</figcaption></figure>`
    if(p.nota)return `<p class="nota">${faTexto(p.nota)}</p>`
    throw Error('Bloque desconocido')
  }).join('')
}

// Figuras. Devuelven SVG como texto para usarlas en {figura:…, pie:…}.
function faGrafo({nodos,aristas,ruta=[],dirigido=false,etiquetas={},alto=220,radio=20,titulo}){
  const marca=new Set(ruta.flatMap((n,i)=>i?[ruta[i-1]+'|'+n,...(dirigido?[]:[n+'|'+ruta[i-1]])]:[]))
  const lineas=aristas.map(([a,b,peso])=>{
    const [x1,y1]=nodos[a],[x2,y2]=nodos[b],d=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/d,uy=(y2-y1)/d
    const on=marca.has(a+'|'+b),color=on?'#0e6e62':'#8fa8a0',bx=x2-ux*radio,by=y2-uy*radio
    const punta=dirigido?`<path fill="${color}" d="M${bx} ${by}L${bx-ux*11-uy*5} ${by-uy*11+ux*5}L${bx-ux*11+uy*5} ${by-uy*11-ux*5}Z"/>`:''
    const rotulo=peso===undefined?'':`<text x="${(x1+x2)/2+uy*14}" y="${(y1+y2)/2-ux*14+5}" text-anchor="middle" fill="#10312b">${peso}</text>`
    return `<line x1="${x1+ux*radio}" y1="${y1+uy*radio}" x2="${bx-ux*(dirigido?8:0)}" y2="${by-uy*(dirigido?8:0)}" stroke="${color}" stroke-width="${on?4:2}"/>${punta}${rotulo}`
  }).join('')
  const circulos=Object.entries(nodos).map(([n,[x,y]])=>`<circle cx="${x}" cy="${y}" r="${radio}" fill="${ruta.includes(n)?'#103b34':'#b4edcf'}"/><text x="${x}" y="${y+5}" text-anchor="middle" fill="${ruta.includes(n)?'#ffffff':'#10312b'}">${faEscapar(n)}</text>${etiquetas[n]!==undefined?`<text x="${x}" y="${y+radio+17}" text-anchor="middle" fill="#49645f" font-size="13">${faEscapar(etiquetas[n])}</text>`:''}`).join('')
  return `<svg viewBox="0 0 560 ${alto}" role="img" aria-label="${faEscapar(titulo)}">${lineas}${circulos}</svg>`
}
// niveles es una lista de filas y cada fila una lista de textos. Une cada nodo con sus hijos si hay el doble en la siguiente.
function faNiveles({niveles,notas=[],titulo}){
  const alto=niveles.length*62+16,ancho=notas.length?420:548,x=(f,i)=>6+ancho*(i+.5)/f.length,y=n=>34+n*62
  return `<svg viewBox="0 0 560 ${alto}" role="img" aria-label="${faEscapar(titulo)}">`+niveles.map((f,n)=>{
    const hijos=niveles[n+1]
    return f.map((t,i)=>(hijos&&hijos.length===2*f.length?[0,1].map(k=>`<line x1="${x(f,i)}" y1="${y(n)+15}" x2="${x(hijos,2*i+k)}" y2="${y(n+1)-15}" stroke="#8fa8a0" stroke-width="2"/>`).join(''):'')+
      `<rect x="${x(f,i)-Math.max(18,t.length*4.4+8)}" y="${y(n)-15}" width="${2*Math.max(18,t.length*4.4+8)}" height="30" rx="7" fill="#b4edcf"/><text x="${x(f,i)}" y="${y(n)+5}" text-anchor="middle" fill="#10312b">${faEscapar(t)}</text>`).join('')+
      (notas[n]?`<text x="552" y="${y(n)+5}" text-anchor="end" fill="#49645f" font-size="13">${faEscapar(notas[n])}</text>`:'')
  }).join('')+'</svg>'
}
// curvas: [nombre, función, color]. Cada rótulo se coloca al final de su curva.
function faCurvas({curvas,maxX,maxY,ejeX,ejeY,titulo}){
  const px=x=>46+x/maxX*410,py=y=>262-y/maxY*236
  return `<svg viewBox="0 0 560 300" role="img" aria-label="${faEscapar(titulo)}"><path d="M46 20V262H470" fill="none" stroke="#8fa8a0" stroke-width="2"/>`+
    `<text x="258" y="289" text-anchor="middle" fill="#49645f" font-size="13">${faEscapar(ejeX)}</text><text x="18" y="141" text-anchor="middle" fill="#49645f" font-size="13" transform="rotate(-90 18 141)">${faEscapar(ejeY)}</text>`+
    curvas.map(([nombre,f,color])=>{
      let d='',fx=0,fy=0
      for(let i=0;i<=120;i++){
        const x=maxX*i/120,y=f(x)
        if(!Number.isFinite(y)||y<0)continue
        if(y>maxY)break
        d+=(d?'L':'M')+px(x).toFixed(1)+' '+py(y).toFixed(1);fx=px(x);fy=py(y)
      }
      return `<path d="${d}" fill="none" stroke="${color}" stroke-width="3"/><text x="${fx+7}" y="${fy+4}" fill="${color}">${faEscapar(nombre)}</text>`
    }).join('')+'</svg>'
}

// Skulpt no trae heapq ni functools. Se añaden versiones mínimas para poder usarlos en los ejemplos.
const faModulos={
  heapq:'def heappush(h, x):\n    h.append(x)\n    i = len(h) - 1\n    while i > 0:\n        p = (i - 1) // 2\n        if not (h[i] < h[p]):\n            break\n        h[i], h[p] = h[p], h[i]\n        i = p\n\ndef _bajar(h, i):\n    n = len(h)\n    while True:\n        m = i\n        for c in (2 * i + 1, 2 * i + 2):\n            if c < n and h[c] < h[m]:\n                m = c\n        if m == i:\n            return\n        h[i], h[m] = h[m], h[i]\n        i = m\n\ndef heappop(h):\n    if not h:\n        raise IndexError("index out of range")\n    x = h[0]\n    u = h.pop()\n    if h:\n        h[0] = u\n        _bajar(h, 0)\n    return x\n\ndef heapify(h):\n    for i in range(len(h) // 2 - 1, -1, -1):\n        _bajar(h, i)\n',
  functools:'def lru_cache(maxsize=None):\n    def deco(f):\n        memo = {}\n        def g(*a):\n            if a not in memo:\n                memo[a] = f(*a)\n            return memo[a]\n        return g\n    return deco\n\ndef cache(f):\n    return lru_cache(None)(f)\n\ndef reduce(f, xs, *ini):\n    xs = list(xs)\n    r = ini[0] if ini else xs.pop(0)\n    for x in xs:\n        r = f(r, x)\n    return r\n'
}
const faTrabajador=()=>workerSource+'\n;Object.assign(Sk.builtinFiles.files,'+JSON.stringify(Object.fromEntries(Object.entries(faModulos).map(([n,s])=>['src/lib/'+n+'.py',s])))+')'

// Añade al programa las pruebas del reto. casos: [expresión, valor esperado], ambos en Python.
function faPruebas(casos){
  const lista=casos.map(([e,v])=>`    (${JSON.stringify(e)}, lambda: ${e}, lambda: ${v}),`).join('\n')
  return `\n\nprint("@@pruebas")\n_bien = 0\nfor _texto, _da, _espera in [\n${lista}\n]:\n    try:\n        _r = _da()\n        _v = _espera()\n        if _r == _v and (_r is None) == (_v is None):\n            _bien += 1\n            print("✓ " + _texto)\n        else:\n            print("✗ " + _texto + " devuelve " + repr(_r) + " y se esperaba " + repr(_v))\n    except Exception as _x:\n        print("✗ " + _texto + " da un error. " + str(_x))\nprint("@@" + str(_bien) + "/${casos.length}")\n`
}

// motor sirve para otro lenguaje: {lenguaje, fuente, mensaje(codigo, casos), ayuda(texto)}. Sin motor se usa Python.
// antes devuelve código que se ejecuta delante del editor sin mostrarse. Los números de línea de los errores se corrigen.
function faEditor(host,{codigo,id,casos,alAprobar,antes=()=>'',motor}){
  host.innerHTML=`<textarea spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Código editable"></textarea>
  <div class="actions"><button class="btn">${casos?'▶ Comprobar':'▶ Ejecutar'}</button><button class="suave">${casos?'Empezar de nuevo':'Restaurar ejemplo'}</button></div><pre class="salida" aria-live="polite" hidden></pre>`
  editorComodo(host.querySelector('textarea'),motor?.lenguaje)
  const campo=host.querySelector('textarea'),[correr,volver]=host.querySelectorAll('button'),out=host.querySelector('.salida')
  const nombre=correr.textContent,borrador=key+'-codigo-'+id
  let trabajador,reloj
  campo.value=codigo
  try{campo.value=localStorage.getItem(borrador)??codigo}catch{}
  campo.rows=Math.min(26,Math.max(6,campo.value.split('\n').length+1))
  const decir=t=>{out.hidden=false;out.textContent=t}
  function parar(texto){
    clearTimeout(reloj);trabajador?.terminate();trabajador=null;correr.textContent=nombre
    if(texto!==undefined)decir(texto)
  }
  campo.oninput=()=>{if(trabajador)parar('Código modificado. Vuelve a ejecutar.');try{localStorage.setItem(borrador,campo.value)}catch{}}
  campo.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();correr.click()}}
  volver.onclick=()=>{parar();out.hidden=true;campo.value=codigo;try{localStorage.removeItem(borrador)}catch{}}
  correr.onclick=()=>{
    if(trabajador)return parar('Ejecución detenida.')
    if(!motor&&falta('python')){
      correr.disabled=true;decir('Preparando Python…')
      cargar('python').then(()=>{correr.disabled=false;if(correr.isConnected)correr.click()},()=>{correr.disabled=false;decir('Python no se ha podido descargar. Comprueba la conexión y vuelve a pulsar.')})
      return
    }
    const url=URL.createObjectURL(new Blob([motor?motor.fuente:faTrabajador()],{type:'text/javascript'}))
    try{
      const previo=antes(),saltadas=previo.split('\n').length-1
      trabajador=new Worker(url)
      correr.textContent='Detener';decir('Ejecutando…')
      trabajador.onmessage=({data})=>{
        if(saltadas)data.text=data.text.replace(/on line (\d+)/g,(_,n)=>n>saltadas?'on line '+(n-saltadas):'en el código de un paso anterior')
        const nota=casos&&data.text.match(/@@(\d+)\/(\d+)/),ayuda=data.error?(motor?motor.ayuda(data.text):explicaError(data.text)):''
        parar(data.text.replace('@@pruebas\n','').replace(/@@(\d+)\/(\d+)\s*/,'$1 de $2 pruebas superadas.').trimEnd()+(ayuda?'\n\n'+ayuda:''))
        if(nota&&nota[1]===nota[2])alAprobar(campo.value)
      }
      trabajador.onerror=e=>parar('Error del intérprete. '+e.message)
      reloj=setTimeout(()=>parar('Tiempo agotado. Revisa si algún bucle no termina.'),9000)
      trabajador.postMessage(motor?motor.mensaje(campo.value,casos):previo+campo.value+(casos?faPruebas(casos):''))
    }catch(e){parar(e.message)}finally{URL.revokeObjectURL(url)}
  }
  return ()=>parar()
}

// Ejercicios y retos resueltos. Va aparte del progreso para no tocar los datos que ya existen.
let faHechos={}
try{faHechos=JSON.parse(localStorage.getItem(key+'-ejercicios'))||{}}catch{}
function faHecho(id,cual){
  faHechos[id]={...faHechos[id],[cual]:true}
  try{localStorage.setItem(key+'-ejercicios',JSON.stringify(faHechos))}catch{}
}
function faAcierta(texto,{r,tol=0}){
  texto=texto.trim()
  if(typeof r==='string'){
    const limpio=s=>s.toUpperCase().replace(/[^\p{L}\p{N}]/gu,'')
    return limpio(texto)===limpio(r)
  }
  if(!texto)return false
  if(/^\d{1,3}(\.\d{3})+$/.test(texto)&&Math.abs(r)>=1000)texto=texto.replace(/\./g,'')
  const n=Number(texto.replace(/\s/g,'').replace(',','.'))
  return Number.isFinite(n)&&Math.abs(n-r)<=tol+1e-9
}
const faBarajar=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

function fichaAmpliada(id){
  const f=ampliadas[id],next=ids[ids.indexOf(id)+1]
  const lab=labFor(id)
  const minimo=Math.ceil(f.test.length*.8)
  const partes=[
    ['Desarrollo',f.desarrollo.map(s=>`<h3>${faTexto(s.t)}</h3>${faBloques(s.p)}`).join('')],
    ['Formalización',f.formal.map(x=>`<div class="formal"><b>${faTexto(x.n)}</b><div>${faTexto(x.f)}</div><p>${faTexto(x.d)}</p></div>`).join('')],
    ['Ejemplo resuelto',`<h3>${faTexto(f.ejemplo.t)}</h3>${faBloques(f.ejemplo.p)}${f.ejemplo.traza?'<div id="fa-traza"></div>':''}${faBloques(f.ejemplo.fin)}${lab?`<p><a href="#${lab}">Abrir el simulador →</a></p>`:''}`],
    ['Código',f.codigo.map((c,i)=>`<h3>${faTexto(c.t)}</h3>${faBloques(c.p)}<div id="fa-codigo-${i}"></div>${faBloques(c.observa)}`).join('')],
    ['Ejercicios',f.ejercicios.map((e,i)=>`<div class="caja"><p><strong>${i+1}.</strong> ${faTexto(e.p)}</p><form class="respuesta" data-i="${i}"><input id="fa-r${i}" aria-label="Respuesta del ejercicio ${i+1}" autocomplete="off"${typeof e.r==='number'?' inputmode="decimal"':''}>${e.u?`<span>${faTexto(e.u)}</span>`:''}<button class="btn">Comprobar</button></form><p class="veredicto" aria-live="polite">${faHechos[id]?.['e'+i]?'<span class="bien">✓ Resuelto.</span>':''}</p><details><summary>Pista</summary><p>${faTexto(e.pista)}</p></details><details><summary>Solución razonada</summary>${faBloques(e.sol)}</details></div>`).join('')],
    ['Reto de programación',`<h3>${faTexto(f.reto.t)}</h3>${faBloques(f.reto.p)}<div id="fa-reto"></div><p class="veredicto" id="fa-reto-ok" aria-live="polite">${faHechos[id]?.reto?'<span class="bien">✓ Reto superado.</span>':''}</p><details><summary><strong>Ver una solución</strong></summary>${faBloques([{codigo:f.reto.solucion},f.reto.comentario])}</details>`],
    ['En la práctica',faBloques(f.practica)],
    ['Errores típicos',f.errores.map(([t,x])=>`<details><summary><strong>${faTexto(t)}</strong></summary><p>${faTexto(x)}</p></details>`).join('')],
    ['Test',`<p>Con ${minimo} aciertos de ${f.test.length} la ficha queda completada. Puedes repetirlo las veces que quieras.</p><div class="quiz"></div>`],
    ['Para profundizar',`${f.revisada?`<p class="nota">Esta ficha tiene datos que cambian con el tiempo. Se revisaron el ${new Date(f.revisada+'T12:00').toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'})}. Si vas a usarlos, comprueba la fuente.</p>`:''}<ul class="fuentes">${f.fuentes.map(([t,u])=>`<li><a href="${faEscapar(u)}" target="_blank" rel="noopener noreferrer">${faTexto(t)} ↗</a></li>`).join('')}</ul>`]
  ]
  main.innerHTML=`<article class="fa">${back}<label>Ficha ${id} · ${blocks.find(b=>b.id===id.slice(0,2)).name} · ${f.minutos} min</label>
  <h1>${title(id)}</h1>
  <aside class="clave"><label>Idea clave</label><p>${faTexto(f.clave)}</p></aside>
  <p class="datos"><strong>Al terminar sabrás</strong></p><ul>${f.objetivos.map(o=>`<li>${faTexto(o)}</li>`).join('')}</ul>
  <p class="datos">${f.requiere.length?`<strong>Conviene saber antes</strong> ${f.requiere.map(faEnlace).join(' · ')}<br>`:''}${f.abre.length?`<strong>Te servirá para</strong> ${f.abre.map(faEnlace).join(' · ')}`:''}</p>
  <div class="indice" role="navigation" aria-label="Índice de la ficha">${partes.map(([t],i)=>`<button data-ir="${i}">${i+1} · ${t}</button>`).join('')}</div>
  <div class="guia"><details><summary></summary><div>${partes.map(([t],i)=>`<button data-ir="${i}">${i+1} · ${t}</button>`).join('')}</div></details></div>
  ${partes.map(([t,html],i)=>`<section id="fa-${i}"><h2 tabindex="-1">${i+1} · ${t}</h2>${html}</section>`).join('')}
  <p class="fa-fin" style="margin-top:40px"><a class="btn" href="#${next||'repaso'}">${next?'Siguiente · '+title(next):'Ir al repaso'} →</a></p></article>`

  const paradas=[]
  cleanup=()=>paradas.forEach(p=>p())
  paradas.push(faGuia(id,partes.map(p=>p[0])))
  main.querySelectorAll('[data-ir]').forEach(b=>b.onclick=()=>{
    const s=$('#fa-'+b.dataset.ir)
    $('.guia details').open=false
    s.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})
    s.querySelector('h2').focus({preventScroll:true})
  })
  if(f.ejemplo.traza)faTraza($('#fa-traza'),f.ejemplo.traza)
  f.codigo.forEach((c,i)=>paradas.push(faEditor($('#fa-codigo-'+i),{codigo:c.src,id:id+'-a'+i})))
  paradas.push(faEditor($('#fa-reto'),{codigo:f.reto.plantilla,id:id+'-reto',casos:f.reto.casos,alAprobar(){
    faHecho(id,'reto');$('#fa-reto-ok').innerHTML='<span class="bien">✓ Reto superado.</span>'
  }}))
  main.querySelectorAll('form.respuesta').forEach(form=>form.onsubmit=e=>{
    e.preventDefault()
    const i=form.dataset.i,ok=faAcierta(form.querySelector('input').value,f.ejercicios[i])
    if(ok)faHecho(id,'e'+i)
    form.parentElement.querySelector('.veredicto').innerHTML=ok?'<span class="bien">✓ Correcto.</span>':'<span class="mal">Todavía no. Prueba con la pista.</span>'
  })
  faTest($('.quiz'),id,f.test,minimo)
}
// Barra que acompaña al bajar. Recuerda el apartado por el que ibas en cada ficha.
function faGuia(id,nombres){
  const guia=$('.guia'),resumenGuia=guia.querySelector('summary'),botones=[...guia.querySelectorAll('button')]
  const lugares=leerSeccion('lectura').fichas||{},antes=lugares[id]
  let actual=-1,pedido=0
  const mirar=()=>{
    pedido=0
    if(!guia.isConnected)return
    const n=nombres.findLastIndex((_,i)=>$('#fa-'+i).getBoundingClientRect().top<140)
    guia.classList.toggle('visible',n>=0)
    if(n<0){guia.querySelector('details').open=false;return}
    if(n===actual)return
    actual=n
    resumenGuia.textContent=`${id} · ${nombres[n]}`
    botones.forEach((b,i)=>{if(i===n)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})
    const l=leerSeccion('lectura').fichas||{}
    delete l[id];l[id]=n
    guardarSeccion('lectura',{fichas:l})
  }
  const alMover=()=>{pedido||=requestAnimationFrame(mirar)}
  addEventListener('scroll',alMover,{passive:true})
  if(antes>0){
    $('.indice').insertAdjacentHTML('beforebegin',`<p><button class="suave" data-ir="${antes}">Seguir por «${nombres[antes]}» ↓</button></p>`)
  }
  return ()=>{removeEventListener('scroll',alMover);cancelAnimationFrame(pedido)}
}
function faTraza(host,{cab,filas,pie}){
  let n=1
  function pintar(){
    host.innerHTML=faTabla({cab,filas:filas.slice(0,n),pie})+(n<filas.length?`<div class="actions"><button class="btn">Paso siguiente</button><button class="suave">Ver todos</button><small>Paso ${n} de ${filas.length}</small></div>`:'')
    const [uno,todos]=host.querySelectorAll('button')
    if(uno){
      uno.onclick=()=>{n++;pintar();host.querySelector('button')?.focus({preventScroll:true})}
      todos.onclick=()=>{n=filas.length;pintar()}
    }
  }
  pintar()
}
function faTest(host,id,test,minimo){
  const orden=test.map(q=>faBarajar(q[1].map((_,i)=>i))),elegidas=test.map(()=>null)
  host.innerHTML=(progress[id]===true?'<p class="bien">✓ Ficha completada.</p>':'')+test.map((q,n)=>`<h3>${n+1}. ${faTexto(q[0])}</h3>${orden[n].map(i=>`<button class="opcion" data-n="${n}" data-i="${i}" aria-pressed="false">${faTexto(q[1][i])}</button>`).join('')}<p class="porque" id="fa-q${n}" hidden></p>`).join('')+
    `<p class="veredicto" role="status"></p><button class="btn" id="fa-corregir">Corregir test</button>`
  const opciones=[...host.querySelectorAll('.opcion')],estado=host.querySelector('[role=status]'),boton=$('#fa-corregir')
  opciones.forEach(b=>b.onclick=()=>{
    elegidas[b.dataset.n]=Number(b.dataset.i)
    opciones.filter(o=>o.dataset.n===b.dataset.n).forEach(o=>o.setAttribute('aria-pressed',String(o===b)))
  })
  boton.onclick=()=>{
    const faltan=elegidas.filter(x=>x===null).length
    if(faltan){estado.textContent=faltan===1?'Te falta una pregunta por responder.':`Te faltan ${faltan} preguntas por responder.`;return}
    const bien=test.filter((q,n)=>elegidas[n]===q[2]).length
    test.forEach((q,n)=>{const p=$('#fa-q'+n);p.hidden=false;p.innerHTML=(elegidas[n]===q[2]?'<span class="bien">✓ Correcto.</span> ':'<span class="mal">Incorrecto.</span> ')+faTexto(q[3])})
    opciones.forEach(b=>{
      b.disabled=true;b.style.opacity=1
      if(Number(b.dataset.i)===test[b.dataset.n][2])b.classList.add('right')
      else if(elegidas[b.dataset.n]===Number(b.dataset.i))b.classList.add('wrong')
    })
    progress[id]=bien>=minimo
    anotarTest(id,bien>=minimo,test.flatMap((q,n)=>elegidas[n]===q[2]?[]:[n]),test.length)
    save()
    estado.textContent=`${bien} de ${test.length} aciertos. ${bien>=minimo?'✓ Ficha completada.':'Repasa las explicaciones y vuelve a intentarlo.'}`
    boton.textContent='Repetir test'
    boton.onclick=()=>{faTest(host,id,test,minimo);$('.quiz').scrollIntoView()}
  }
}
// ---------- Fin de la plantilla ----------
