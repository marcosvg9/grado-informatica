// ---------- Exámenes por bloque ----------
// Las preguntas están en datos/NN.js. En el test, la primera opción de los datos es la correcta.
// Los intentos se guardan aparte, en grado-informatica-v1-examenes, y no cambian el progreso de las fichas.
const examenes=datos,exMaximo=60
const exPeso={t:5,p:3,c:2},exNombre={t:'Test',p:'Problemas',c:'Programa'}
let exLista=[]
function exLeer(){
  const l=leerSeccion('examenes').intentos
  if(Array.isArray(l))exLista=l.filter(e=>e&&e.inicio&&Array.isArray(e.items)&&e.items.length&&e.items.every(i=>exPregunta(i.id)))
}
function exGuardar(){
  exLista=exLista.slice(0,exMaximo)
  if(!guardarSeccion('examenes',{intentos:exLista}))warning='El examen solo se conserva en esta sesión.'
}
// Un id es tipo:bloque:posición, por ejemplo t:01:3.
function exPregunta(id){
  const [tipo,b,n]=String(id).split(':'),e=examenes[b],x=e&&(tipo==='t'?e.test:tipo==='p'?e.problemas:tipo==='c'?e.programas:[])[n]
  if(!x)return null
  return tipo==='t'?{tipo,ficha:x[0],p:x[1],opciones:x[2],sol:x[3]}:tipo==='p'?{tipo,ficha:x.f,p:x.p,r:x.r,u:x.u,sol:x.sol,tol:x.tol||0}:{tipo,...x}
}
const exTitulo=e=>(e.repaso?'Repaso de fallos · ':'')+(e.bloque==='00'?'Examen general':e.bloque+' '+blocks.find(b=>b.id===e.bloque).name)
const exNumero=n=>n.toLocaleString('es-ES',{minimumFractionDigits:1,maximumFractionDigits:1})
const exReloj=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0')
const exFinal=e=>e.limite?e.inicio+e.limite*1000:Infinity

// Reparte primero las preguntas que han salido menos veces en los intentos guardados.
function exElegir(bloque,modo,lista=exLista){
  const usos={}
  lista.forEach(e=>e.items.forEach(i=>usos[i.id]=(usos[i.id]||0)+1))
  const orden=ids=>faBarajar(ids).sort((a,b)=>(usos[a]||0)-(usos[b]||0))
  const todas=(tipo,campo,bs)=>bs.flatMap(b=>examenes[b][campo].map((_,i)=>`${tipo}:${b}:${i}`))
  const uno=(ids,grupo)=>{const vistos=new Set();return orden(ids).filter(id=>{const g=grupo(id);return !vistos.has(g)&&vistos.add(g)})}
  const bs=bloque==='00'?Object.keys(examenes).sort():[bloque],general=bloque==='00'
  const test=todas('t','test',bs)
  if(modo==='test'&&!general)return faBarajar(test)
  const elegidas=faBarajar(uno(test,id=>general?id.split(':')[1]:exPregunta(id).ficha))
  if(modo==='test')return elegidas
  const problemas=uno(todas('p','problemas',bs),id=>general?id.split(':')[1]:id)
  return [...elegidas,...problemas.slice(0,general?6:3),...orden(todas('c','programas',bs)).slice(0,1)]
}
function exNuevo(bloque,modo,limite,ids){
  const items=(ids||exElegir(bloque,modo)).map(id=>{
    const q=exPregunta(id)
    return {id,r:q.tipo==='t'?null:q.tipo==='c'?q.plantilla:'',marca:false,...(q.tipo==='t'?{orden:faBarajar(q.opciones.map((_,i)=>i))}:{})}
  })
  return {inicio:Date.now(),fin:null,bloque,modo,limite,repaso:!!ids,pos:0,items}
}
function exBlanco(i){const q=exPregunta(i.id);return q.tipo==='t'?i.r===null:q.tipo==='c'?i.r.trim()===q.plantilla.trim()||!i.r.trim():!i.r.trim()}
// Parte de la pregunta conseguida, entre 0 y 1.
function exAcierto(i){
  const q=exPregunta(i.id)
  if(exBlanco(i))return 0
  return q.tipo==='t'?+(i.r===0):q.tipo==='p'?+faAcierta(i.r,q):(i.bien||0)/q.casos.length
}
function exNota(e){
  const partes={}
  e.items.forEach(i=>{const t=i.id[0],p=partes[t]||={n:0,bien:0};p.n++;p.bien+=exAcierto(i)})
  const completo=e.modo==='completo'&&!e.repaso,total=Object.entries(partes).reduce((s,[t,p])=>s+(completo?exPeso[t]:p.n),0)
  Object.entries(partes).forEach(([t,p])=>{p.max=10*(completo?exPeso[t]:p.n)/total;p.puntos=p.max*p.bien/p.n})
  return {partes,nota:Object.values(partes).reduce((s,p)=>s+p.puntos,0)}
}
const exPendiente=e=>e.items.some(i=>i.id[0]==='c'&&!exBlanco(i)&&i.bien===undefined)
function exCerrar(e){
  e.fin=Math.min(Date.now(),exFinal(e))
  exGuardar()
}

// Si el intérprete no se puede descargar, alAcabar recibe null y el programa queda sin corregir.
function exEjecutar(codigo,alAcabar){
  if(falta('python')){
    let vivo=true,detener=()=>{vivo=false}
    cargar('python').then(()=>{if(vivo)detener=exEjecutar(codigo,alAcabar)},()=>{if(vivo)alAcabar(null)})
    return ()=>detener()
  }
  const url=URL.createObjectURL(new Blob([faTrabajador()],{type:'text/javascript'}))
  let trabajador,reloj
  const parar=()=>{clearTimeout(reloj);trabajador?.terminate()}
  try{
    trabajador=new Worker(url)
    trabajador.onmessage=({data})=>{parar();alAcabar(data.text)}
    trabajador.onerror=x=>{parar();alAcabar('Error del intérprete. '+x.message)}
    reloj=setTimeout(()=>{parar();alAcabar('Tiempo agotado. Revisa si algún bucle no termina.')},12000)
    trabajador.postMessage(codigo)
  }catch(x){parar();alAcabar('Error del intérprete. '+x.message)}finally{URL.revokeObjectURL(url)}
  return parar
}
const exSalida=t=>t.replace('@@pruebas\n','').replace(/@@(\d+)\/(\d+)\s*$/,'$1 de $2 pruebas superadas.').trimEnd()
const exSuperadas=(t,n)=>{const m=[...t.matchAll(/@@(\d+)\/(\d+)/g)].at(-1);return m&&Number(m[2])===n?Number(m[1]):0}

function paginaExamenes(page){
  exLeer()
  const activo=exLista.find(e=>e.fin===null)
  if(activo&&Date.now()>=exFinal(activo))exCerrar(activo)
  const enCurso=exLista.find(e=>e.fin===null)
  if(page==='hacer'&&enCurso)return exHacer(enCurso)
  const visto=/^r\d+$/.test(page)&&exLista.find(e=>e.fin!==null&&String(e.inicio)===page.slice(1))
  if(visto)return exCorregido(visto)
  exPortada(enCurso,/^\d\d$/.test(page)?page:'')
}

function exPortada(enCurso,elegido){
  const hechos=exLista.filter(e=>e.fin!==null),con=blocks.filter(b=>examenes[b.id])
  if(elegido!=='00'&&!examenes[elegido])elegido=con[0].id
  const mejor=id=>hechos.filter(e=>e.bloque===id&&!e.repaso&&!exPendiente(e)).reduce((m,e)=>Math.max(m,exNota(e).nota),-1)
  const fila=(id,nombre)=>{const m=mejor(id);return `<a class="row" href="#examenes/${id}"><small>${id==='00'?'★':id}</small>${nombre}<span>${m<0?'Sin hacer':'Mejor nota '+exNumero(m)} →</span></a>`}
  main.innerHTML=`<article class="fa ex"><h1>Exámenes</h1>
  <p>Cada examen mezcla teoría, problemas y un programa, con preguntas distintas de las que salen en las fichas. Las soluciones se ven al entregar.</p>
  ${enCurso?`<section class="caja" id="ex-config"><h2>Tienes un examen a medias</h2><p><strong>${exTitulo(enCurso)}</strong>. Has respondido ${enCurso.items.filter(i=>!exBlanco(i)).length} de ${enCurso.items.length}.</p><div class="actions"><a class="btn" href="#examenes/hacer">Continuar →</a><button class="suave" id="ex-descartar">Descartar</button></div></section>`
  :`<section class="caja" id="ex-config"><h2 tabindex="-1">Preparar examen</h2><form>
    <label for="ex-bloque">Materia</label><select id="ex-bloque"><option value="00">General · ${con.length} bloques</option>${con.map(b=>`<option value="${b.id}">${b.id} · ${b.name}</option>`).join('')}</select>
    <label for="ex-modo">Tipo</label><select id="ex-modo"><option value="completo">Completo</option><option value="test">Solo test</option></select>
    <label for="ex-tiempo">Tiempo</label><select id="ex-tiempo"><option value="si">Con límite</option><option value="no">Sin límite</option></select>
    <p id="ex-resumen" aria-live="polite"></p><button class="btn">Empezar examen →</button></form></section>`}
  <h2>Por bloque</h2>${fila('00','Examen general')}${con.map(b=>fila(b.id,b.name)).join('')}
  ${hechos.length?`<h2>Últimas entregas</h2>${hechos.slice(0,10).map(e=>`<a class="row" href="#examenes/r${e.inicio}"><small>${new Date(e.fin).toLocaleDateString('es-ES',{day:'2-digit',month:'short'})}</small>${exTitulo(e)}<span>${exPendiente(e)?'Sin corregir':exNumero(exNota(e).nota)} →</span></a>`).join('')}`:''}
  <p class="datos">Se guardan los últimos ${exMaximo} intentos en este navegador. La nota no cambia el estado de tus fichas.</p></article>`
  if(enCurso){
    const b=$('#ex-descartar')
    b.onclick=()=>{
      if(b.dataset.seguro){exLista=exLista.filter(e=>e!==enCurso);exGuardar();exPortada()}
      else{b.dataset.seguro=1;b.textContent='Pulsa otra vez para borrar tus respuestas'}
    }
    return
  }
  const [bloque,modo,tiempo]=['bloque','modo','tiempo'].map(x=>$('#ex-'+x))
  const datos=()=>{
    const g=bloque.value==='00',t=modo.value==='test'
    return {n:g||!t?(g?con.length:10):examenes[bloque.value].test.length,min:g?(t?45:90):t?25:45,g,t}
  }
  const resumen=()=>{
    const {n,min,g,t}=datos()
    $('#ex-resumen').textContent=(t?`${n} preguntas de test${g?', una por bloque':''}. Todas valen lo mismo.`:`${n} preguntas de test (5 puntos), ${g?6:3} problemas (3 puntos) y 1 programa (2 puntos).`)+
      (tiempo.value==='si'?` Tienes ${min} minutos. El reloj sigue aunque cierres la página y al terminar se entrega solo.`:' Puedes salir y continuar otro día.')+' Los errores no restan.'
  }
  bloque.value=elegido;resumen()
  ;[bloque,modo,tiempo].forEach(x=>x.onchange=resumen)
  $('#ex-config form').onsubmit=e=>{
    e.preventDefault()
    exLista.unshift(exNuevo(bloque.value,modo.value,tiempo.value==='si'?datos().min*60:0));exGuardar()
    location.hash='examenes/hacer'
  }
}

function exHacer(e){
  let parar=()=>{},entregando=false
  const reloj=setInterval(()=>{
    if(Date.now()>=exFinal(e))return entregar()
    if(e.limite)exTiempo()
  },500)
  cleanup=()=>{clearInterval(reloj);parar()}
  const exTiempo=()=>{
    const s=Math.max(0,Math.ceil((exFinal(e)-Date.now())/1000)),r=$('#ex-reloj')
    r.textContent=exReloj(s);r.classList.toggle('mal',s<=60)
  }
  function entregar(){exCerrar(e);location.hash='examenes/r'+e.inicio}
  function ir(n){e.pos=n;entregando=false;exGuardar();pintar();main.querySelector('.ex h2').focus({preventScroll:true});scrollTo(0,0)}
  function numeros(){
    const hechas=e.items.filter(i=>!exBlanco(i)).length
    $('#ex-hechas').textContent=`${hechas} de ${e.items.length} respondidas`
    main.querySelectorAll('.numeros button').forEach((b,n)=>{
      const i=e.items[n],on=!exBlanco(i)
      b.className=on?'hecha':'';b.textContent=(n+1)+(i.marca?' ★':'')
      b.setAttribute('aria-label',`Pregunta ${n+1}, ${on?'respondida':'en blanco'}${i.marca?', marcada':''}`)
      if(n===e.pos&&!entregando)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')
    })
  }
  function pintar(){
    parar();parar=()=>{}
    const n=e.pos,i=e.items[n],q=exPregunta(i.id),ultima=n===e.items.length-1
    main.innerHTML=`<article class="fa ex"><p class="barra"><a href="#examenes">← Salir</a><span id="ex-hechas"></span><strong id="ex-reloj" role="timer">Sin límite</strong></p>
    <label>${exTitulo(e)}</label><section class="caja" id="ex-panel"></section>
    <div class="numeros" role="group" aria-label="Preguntas">${e.items.map(()=>'<button></button>').join('')}</div></article>`
    if(e.limite)exTiempo()
    const panel=$('#ex-panel')
    if(entregando){
      const blancos=e.items.filter(exBlanco).length,marcas=e.items.filter(x=>x.marca).length
      panel.innerHTML=`<h2 tabindex="-1">¿Entregar el examen?</h2><p>${blancos?blancos===1?'Queda 1 pregunta en blanco.':`Quedan ${blancos} preguntas en blanco.`:'Has respondido a todo.'}${marcas?` Tienes ${marcas} ${marcas===1?'marcada':'marcadas'} para revisar.`:''} Después de entregar no se puede cambiar nada.</p><div class="actions"><button class="btn" id="ex-si">Entregar y ver la nota</button><button class="suave" id="ex-no">Seguir revisando</button></div>`
      $('#ex-si').onclick=entregar
      $('#ex-no').onclick=()=>ir(e.pos)
    }else{
      panel.innerHTML=`<h2 tabindex="-1">Pregunta ${n+1} <small>${exNombre[q.tipo]}</small></h2><div id="ex-q"></div>
      <div class="actions"><button class="suave" id="ex-atras"${n?'':' disabled'}>← Anterior</button><button class="suave" id="ex-marca" aria-pressed="${i.marca}">★ Marcar</button><button class="btn" id="ex-sig">${ultima?'Terminar':'Siguiente →'}</button></div>`
      const host=$('#ex-q')
      if(q.tipo==='t'){
        host.className='quiz'
        host.innerHTML=faBloques(q.p)+i.orden.map(k=>`<button class="opcion" data-k="${k}" aria-pressed="${i.r===k}">${faTexto(q.opciones[k])}</button>`).join('')
        const os=[...host.querySelectorAll('.opcion')]
        // Pulsar la opción elegida la quita y deja la pregunta en blanco.
        os.forEach(b=>b.onclick=()=>{const k=Number(b.dataset.k);i.r=i.r===k?null:k;exGuardar();os.forEach(o=>o.setAttribute('aria-pressed',String(Number(o.dataset.k)===i.r)));numeros()})
      }else if(q.tipo==='p'){
        host.innerHTML=faBloques(q.p)+`<div class="respuesta"><input aria-label="Tu respuesta" autocomplete="off"${typeof q.r==='number'?' inputmode="decimal"':''}>${q.u?`<span>${faTexto(q.u)}</span>`:''}</div>`
        const campo=host.querySelector('input')
        campo.value=i.r
        campo.oninput=()=>{i.r=campo.value;exGuardar();numeros()}
        campo.onkeydown=x=>{if(x.key==='Enter')$('#ex-sig').click()}
      }else{
        const dos=q.casos.slice(0,2)
        host.innerHTML=`<h3>${faTexto(q.t)}</h3>${faBloques(q.p)}<p>Dos de las ${q.casos.length} pruebas con las que se corrige:</p><pre tabindex="0"><code>${faEscapar(dos.map(([a,b])=>a+'  →  '+b).join('\n'))}</code></pre>
        <textarea spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Tu programa"></textarea><div class="actions"><button class="btn">▶ Probar</button><button class="suave">Empezar de nuevo</button></div><pre class="salida" aria-live="polite" hidden></pre>`
        const campo=host.querySelector('textarea'),[probar,volver]=host.querySelectorAll('.actions button'),out=host.querySelector('.salida')
        editorComodo(campo)
        campo.value=i.r
        campo.rows=Math.min(24,Math.max(10,i.r.split('\n').length+3))
        campo.oninput=()=>{i.r=campo.value;exGuardar();numeros()}
        campo.onkeydown=x=>{if((x.ctrlKey||x.metaKey)&&x.key==='Enter'){x.preventDefault();probar.click()}}
        volver.onclick=()=>{campo.value=q.plantilla;campo.oninput();out.hidden=true}
        probar.onclick=()=>{
          parar();out.hidden=false;out.textContent='Ejecutando…';probar.disabled=true
          parar=exEjecutar(campo.value+faPruebas(dos),t=>{out.textContent=t===null?'Python no se ha podido descargar. Comprueba la conexión.':exSalida(t);probar.disabled=false})
        }
      }
      $('#ex-atras').onclick=()=>ir(n-1)
      $('#ex-marca').onclick=x=>{i.marca=!i.marca;x.currentTarget.setAttribute('aria-pressed',String(i.marca));exGuardar();numeros()}
      $('#ex-sig').onclick=()=>{if(ultima){entregando=true;pintar();main.querySelector('.ex h2').focus();scrollTo(0,0)}else ir(n+1)}
    }
    main.querySelectorAll('.numeros button').forEach((b,k)=>b.onclick=()=>ir(k))
    if(!entregando)$('.numeros').insertAdjacentHTML('afterend','<p><button class="suave" id="ex-fin">Terminar y entregar</button></p>')
    if($('#ex-fin'))$('#ex-fin').onclick=()=>{entregando=true;pintar();main.querySelector('.ex h2').focus();scrollTo(0,0)}
    numeros()
  }
  pintar()
}

function exCorregido(e){
  const sinCorregir=e.items.find(i=>i.id[0]==='c'&&!exBlanco(i)&&i.bien===undefined)
  if(sinCorregir){
    const q=exPregunta(sinCorregir.id)
    main.innerHTML='<article class="fa ex"><h1>Corrigiendo</h1><p role="status">Ejecutando las pruebas de tu programa…</p></article>'
    cleanup=exEjecutar(sinCorregir.r+faPruebas(q.casos),t=>{if(t===null){main.innerHTML='<article class="fa ex"><h1>Falta corregir el programa</h1><p>Python no se ha podido descargar. Tus respuestas están guardadas.</p><p><button class="btn">Volver a intentarlo</button></p></article>';main.querySelector('button').onclick=()=>exCorregido(e);return}sinCorregir.bien=exSuperadas(t,q.casos.length);sinCorregir.salida=exSalida(t).slice(0,3000);exGuardar();exCorregido(e)})
    return
  }
  const {partes,nota}=exNota(e),fallos=e.items.filter(i=>exAcierto(i)<1),min=Math.max(1,Math.round((e.fin-e.inicio)/60000))
  const repasar=[...new Set(fallos.map(i=>exPregunta(i.id).ficha))].sort()
  const texto=nota>=9?'Sobresaliente':nota>=7?'Notable':nota>=5?'Aprobado':'Todavía no llega al 5'
  const una=(i,n)=>{
    const q=exPregunta(i.id),a=exAcierto(i),blanco=exBlanco(i)
    const estado=blanco?'<span class="mal">En blanco</span>':a===1?'<span class="bien">✓ Correcta</span>':a?`<span class="mal">${i.bien} de ${q.casos.length} pruebas</span>`:'<span class="mal">Incorrecta</span>'
    let cuerpo=q.tipo==='c'?`<h3>${faTexto(q.t)}</h3>`+faBloques(q.p):faBloques(q.p)
    if(q.tipo==='t')cuerpo+=(blanco||a?'':`<p><strong>Tu respuesta.</strong> ${faTexto(q.opciones[i.r])}</p>`)+`<p><strong>Respuesta correcta.</strong> ${faTexto(q.opciones[0])}</p>`+faBloques(q.sol)
    if(q.tipo==='p')cuerpo+=(blanco||a?'':`<p><strong>Tu respuesta.</strong> ${faEscapar(i.r)}</p>`)+`<p><strong>Respuesta correcta.</strong> ${faTexto(typeof q.r==='number'?q.r.toLocaleString('es-ES',{maximumFractionDigits:6}):q.r)} ${faTexto(q.u||'')}</p>`+faBloques(q.sol)
    if(q.tipo==='c')cuerpo+=(blanco?'':faBloques([{codigo:i.r}])+`<pre class="salida">${faEscapar(i.salida||'')}</pre>`)+`<details><summary>Ver una solución</summary>${faBloques([{codigo:q.solucion},q.comentario])}</details>`
    return `<section class="caja" data-bien="${a===1}"><label>Pregunta ${n+1} · ${exNombre[q.tipo]} · ${estado}</label>${cuerpo}<p>${faEnlace(q.ficha)}</p></section>`
  }
  main.innerHTML=`<article class="fa ex"><a href="#examenes">← Exámenes</a><label>${exTitulo(e)}</label>
  <aside class="clave"><label>${e.limite&&e.fin===exFinal(e)?'Tiempo agotado':'Examen entregado'} · ${min} min</label><p class="nota10"><b>${exNumero(nota)}</b> / 10</p><p>${texto}</p></aside>
  ${faTabla({cab:['Parte','Aciertos','Puntos'],filas:['t','p','c'].filter(t=>partes[t]).map(t=>[exNombre[t],t==='c'?Math.round(partes[t].bien/partes[t].n*100)+' % de las pruebas':partes[t].bien+' de '+partes[t].n,exNumero(partes[t].puntos)+' de '+exNumero(partes[t].max)])})}
  ${repasar.length?`<h2>Fichas que conviene repasar</h2><ul>${repasar.map(id=>`<li>${faEnlace(id)}</li>`).join('')}</ul>`:''}
  <div class="actions">${fallos.length?'<button class="btn" id="ex-otra">Repetir solo lo fallado</button>':''}<a class="btn" href="#examenes/${e.bloque}">Hacer otro examen</a></div><p class="veredicto" role="status"></p>
  <h2>Corrección</h2>${fallos.length&&fallos.length<e.items.length?'<p><button class="suave" id="ex-filtro" aria-pressed="false">Ver solo los fallos</button></p>':''}<div id="ex-correccion">${e.items.map(una).join('')}</div></article>`
  if($('#ex-otra'))$('#ex-otra').onclick=()=>{
    if(exLista.some(x=>x.fin===null)){$('.veredicto').innerHTML='Tienes otro examen a medias. <a href="#examenes/hacer">Termínalo primero →</a>';return}
    exLista.unshift(exNuevo(e.bloque,e.modo,0,fallos.map(i=>i.id)));exGuardar();location.hash='examenes/hacer'
  }
  if($('#ex-filtro'))$('#ex-filtro').onclick=x=>{
    const solo=$('#ex-correccion').classList.toggle('solo-fallos')
    x.currentTarget.setAttribute('aria-pressed',String(solo));x.currentTarget.textContent=solo?'Ver todo':'Ver solo los fallos'
  }
}

seccion('examenes',{
  menu:'Exámenes',orden:10,pintar:paginaExamenes,
  bloque:b=>examenes[b.id]?`<a class="row" href="#examenes/${b.id}"><small>✎</small>Examen del bloque<span>Prepararlo →</span></a>`:''
})
