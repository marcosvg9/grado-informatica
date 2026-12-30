// ---------- Trabajos de fin de grado ----------
// El cuaderno se guarda aparte del progreso de las fichas, con leerSeccion y guardarSeccion.
const {lineas:tfgLineas,guia:tfgGuia,fuentesGuia:tfgFuentesGuia,codigo:tfgCodigo,resultados:tfgResultados}=datos
const tfgApartados=['Pregunta e hipótesis','Datos y diseño','Método y reproducción','Resultados y sensibilidad','Limitaciones y extensión','Defensa']
const tfgPesos=[15,15,25,20,15,10]
const tfgPlazos=[.1,.25,.5,.75,.9,1]
const tfgCriterios=['Delimito los datos, la medida y un resultado que refutaría mi hipótesis.','Documento el origen de los datos, sus exclusiones y un control de calidad.','Otra persona puede ejecutar el trabajo y obtener al menos una de mis cifras.','Comparo dos escenarios con cifras y explico qué cambia en mi conclusión.','Identifico una amenaza concreta y propongo cómo comprobarla.','Respondo a cada vocal con evidencia, un límite y una consecuencia práctica.']
const tfgNiveles=['Pendiente','Parcial','Suficiente','Sólido','Excelente']
const tfgVocales=['Presidencia','Metodología','Aplicación']
const tfgPrograma=(l,contraste)=>contraste?tfgCodigo[l.id].replace(...l.cambio):tfgCodigo[l.id]
const tfgVacio=()=>({inicio:'',semanas:12,titulo:'',prediccion:'',apertura:'',registrada:false,notas:Array(6).fill(''),entregas:Array(6).fill(null),replicas:Array(3).fill(''),rubrica:Array(6).fill(null)})
const tfgDia=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')
const tfgFecha=iso=>iso.split('-').reverse().map(Number).join('/')
function tfgPlazo(t,i){
  if(!/^\d{4}-\d\d-\d\d$/.test(t.inicio))return ''
  const [a,m,d]=t.inicio.split('-').map(Number)
  return tfgDia(new Date(a,m-1,d+Math.round(t.semanas*7*tfgPlazos[i])))
}
const tfgAlDia=(t,i)=>!!t.entregas[i]&&t.entregas[i].texto===t.notas[i]&&(i<5||t.entregas[i].replicas.join('\n')===t.replicas.join('\n'))
const tfgHechas=t=>tfgApartados.filter((_,i)=>tfgAlDia(t,i)).length
const tfgNota=t=>tfgApartados.every((_,i)=>tfgAlDia(t,i)&&t.rubrica[i]!==null)?tfgPesos.reduce((s,p,i)=>s+p*t.rubrica[i]/4,0):null

let tfgMemoria={},tfgAviso=''
const tfgLeer=id=>({...tfgVacio(),...({...tfgMemoria,...leerSeccion('tfg')})[id]})
function tfgGuardar(id,t){
  // Relee antes de escribir para no pisar otra línea abierta en otra pestaña.
  tfgMemoria={...tfgMemoria,...leerSeccion('tfg'),[id]:t}
  tfgAviso=guardarSeccion('tfg',tfgMemoria)?'':'No se ha podido guardar en el navegador. Descarga la memoria antes de salir.'
}
function tfgTexto(id,t){
  const l=tfgLineas.find(x=>x.id===id),nota=tfgNota(t),partes=['# '+(t.titulo||l.titulo),'Área: '+l.area,'Entregas al día: '+tfgHechas(t)+' de 6','Autoevaluación: '+(nota===null?'incompleta':nota+'/100')]
  if(t.prediccion)partes.push('## Hipótesis inicial',t.apertura?(t.registrada?'Registrada el '+tfgFecha(t.apertura)+' antes de abrir los resultados.':'Resultados abiertos sin registrar la hipótesis.'):'Sin registrar.',t.prediccion)
  tfgApartados.forEach((n,i)=>partes.push('## '+(i+1)+'. '+n,tfgAlDia(t,i)?'Entregado el '+tfgFecha(t.entregas[i].fecha):t.entregas[i]?'Con cambios sin entregar':'Borrador',t.notas[i]||'(sin escribir)'))
  l.tribunal.forEach(([p],i)=>partes.push('### '+tfgVocales[i]+': '+p,t.replicas[i]||'(sin responder)'))
  if(l.cambio&&t.apertura)l.variantes.forEach((v,i)=>partes.push('## Resultados de referencia: '+v,'```\n'+tfgResultados[id][i]+'\n```'))
  partes.push('## Rúbrica',tfgApartados.map((n,i)=>'- '+n+' ('+tfgPesos[i]+' puntos): '+(tfgAlDia(t,i)&&t.rubrica[i]!==null?tfgNiveles[t.rubrica[i]]:'sin valorar')).join('\n'))
  if(l.fuentes.length)partes.push('## Fuentes de partida',l.fuentes.map(([n,u])=>'- '+n+'. '+u).join('\n'))
  return partes.join('\n\n')+'\n'
}
function tfgBajar(nombre,texto){
  const url=URL.createObjectURL(new Blob([texto],{type:'text/plain;charset=utf-8'})),a=document.createElement('a')
  a.href=url;a.download=nombre;a.click()
  setTimeout(()=>URL.revokeObjectURL(url),1000)
}
// Añade a faBloques los enlaces internos con la forma [texto](#página).
const tfgBloques=p=>faBloques(p).replace(/\[([^\]]+)\]\((#[a-z/-]+)\)/g,'<a href="$2">$1</a>')
const tfgFuentes=f=>`<ul class="fuentes">${f.map(([n,u])=>`<li><a href="${faEscapar(u)}" target="_blank" rel="noopener noreferrer">${faEscapar(n)} ↗</a></li>`).join('')}</ul>`

function tfgPagina(page){
  const linea=tfgLineas.find(l=>l.id===page)
  if(linea)tfgCuaderno(linea)
  else if(page==='guia')main.innerHTML=`<article class="fa tfg"><a href="#tfg">← Trabajos de fin de grado</a><label>Guía del TFG</label><h1>De la idea a la defensa</h1>
    ${tfgGuia.map(s=>`<section><h2>${s.t}</h2>${tfgBloques(s.p)}</section>`).join('')}<section><h2>Fuente</h2>${tfgFuentes(tfgFuentesGuia)}</section><p><a class="btn" href="#tfg">Elegir una línea →</a></p></article>`
  else tfgPortada()
}
function tfgPortada(){
  const agenda=tfgLineas.map(l=>{const t=tfgLeer(l.id),i=tfgApartados.findIndex((_,k)=>!tfgAlDia(t,k));return {l,t,i,fecha:i<0?'':tfgPlazo(t,i)}}).filter(x=>x.fecha).sort((a,b)=>a.fecha.localeCompare(b.fecha))
  main.innerHTML=`<div class="tfg"><label>Trabajos de fin de grado · ${tfgLineas.length-1} líneas</label><h1>Elige una pregunta y defiende tu respuesta</h1>
  <p class="entrada">Cada línea trae un experimento que se ejecuta aquí mismo, un cuaderno con seis entregas y tres preguntas del tribunal. También puedes traer tu propio tema.</p>
  <p><a class="btn" href="#tfg/guia">Leer la guía del TFG →</a></p>
  ${agenda.length?`<h2>Próximas entregas</h2>${agenda.map(x=>`<a class="row" href="#tfg/${x.l.id}"><small>${tfgFecha(x.fecha)}</small>${tfgApartados[x.i]} · ${faEscapar(x.t.titulo||x.l.titulo)}<span>Continuar →</span></a>`).join('')}`:''}
  <div class="lineas">${tfgLineas.map(l=>{
    const t=tfgLeer(l.id),n=tfgHechas(t),nota=tfgNota(t),empezado=n||t.inicio||t.prediccion||t.apertura||t.notas.some(Boolean)
    return `<a href="#tfg/${l.id}"><small>${l.num} · ${l.area}</small><h2>${faEscapar(t.titulo||l.titulo)}</h2><p>${l.objetivo}</p><span><b>${nota!==null?'Revisar · '+nota+'/100':empezado?'Continuar':'Empezar'} →</b><small>${n}/6 entregas</small></span></a>`}).join('')}</div>
  <p class="pie">Los cuadernos se guardan en este navegador. Descarga la memoria de cada trabajo para tener una copia.</p></div>`
}
function tfgCuaderno(l){
  let t=tfgLeer(l.id),contraste=false,pararEditor=()=>{},reloj
  const experimento=!!l.cambio
  main.innerHTML=`<article class="fa tfg"><a href="#tfg">← Trabajos de fin de grado</a><label>TFG ${l.num} · ${l.area}</label><h1>${faEscapar(l.titulo)}</h1>
  <aside class="clave"><label>Objetivo</label><p>${l.objetivo}</p></aside>
  <p class="datos">Fichas de apoyo: ${l.fichas.map(faEnlace).join(', ')}</p>
  <div class="indice">${(experimento?[['tfg-exp','Experimento']]:[]).concat([['tfg-cuaderno','Cuaderno'],['tfg-tribunal','Tribunal'],['tfg-rubrica','Rúbrica']]).map(([i,n])=>`<button data-ir="${i}">${n}</button>`).join('')}</div>
  <section><h2>Punto de partida</h2>${tfgBloques(l.contexto)}</section>
  <section class="plan"><h2>Plan de trabajo</h2><div class="campos"><label>Fecha de inicio <input type="date" id="tfg-inicio" min="2000-01-01" max="2099-12-31"></label><button class="suave" id="tfg-hoy">Empezar hoy</button><label>Duración <select id="tfg-semanas">${[6,12,16].map(n=>`<option value="${n}">${n} semanas</option>`).join('')}</select></label></div>
  <div class="hitos"></div><p class="pie">Los plazos son orientativos. Puedes trabajar sin fijar una fecha.</p></section>
  ${experimento?`<section id="tfg-exp"><h2>Experimento</h2>${tfgBloques(l.metodo)}<div class="caja"><h3>Antes de ver los resultados</h3><p>${l.hipotesis}</p><textarea id="tfg-pred" class="prosa" rows="4" maxlength="2000" aria-label="Tu hipótesis"></textarea><div class="registro"></div></div><div class="abierto"></div></section>`:
   `<section><h2>Título de tu trabajo</h2><input id="tfg-titulo" type="text" maxlength="140" aria-label="Título de tu trabajo" placeholder="Escribe tu pregunta en una frase"></section>`}
  <section id="tfg-cuaderno"><h2>Cuaderno</h2><p>Los borradores se guardan mientras escribes. Al entregar un apartado se conserva una copia con la fecha.</p>
  ${tfgApartados.map((n,i)=>`<div class="caja apartado" id="tfg-a${i}"><h3><label for="tfg-n${i}">${i+1}. ${n}</label><small>${tfgPesos[i]} puntos</small></h3><p>${faTexto(l.guias[i])}</p><textarea id="tfg-n${i}" class="prosa" rows="6" maxlength="5000"></textarea>
  ${i===5?`<div id="tfg-tribunal"><h3>Preguntas del tribunal</h3><p>Responde en voz alta en dos minutos y resume aquí tu respuesta.</p><div class="actions"><button class="suave" id="tfg-crono">Cronómetro · 2:00</button></div>${l.tribunal.map(([p],k)=>`<div class="turno"><label for="tfg-r${k}"><b>${tfgVocales[k]}</b>${faEscapar(p)}</label><textarea id="tfg-r${k}" class="prosa" rows="3" maxlength="1500"></textarea><div class="contraste"></div></div>`).join('')}</div>`:''}
  <div class="actions"><button class="btn" data-entregar="${i}">Entregar</button><small role="status"></small></div><div class="previa"></div></div>`).join('')}</section>
  <section id="tfg-rubrica"><h2>Autoevaluación</h2><p>Valora cada apartado después de entregarlo. Si lo cambias, tendrás que entregarlo otra vez.</p>${tfgCriterios.map((c,i)=>`<div class="criterio"><label for="tfg-v${i}"><b>${tfgApartados[i]} · ${tfgPesos[i]} puntos</b>${c}</label><select id="tfg-v${i}"><option value="">Sin valorar</option>${tfgNiveles.map((n,k)=>`<option value="${k}">${k} · ${n}</option>`).join('')}</select></div>`).join('')}
  <p class="nota" id="tfg-nota" role="status"></p><button class="btn" id="tfg-memoria">Descargar la memoria</button></section>
  ${l.ampliar?`<section><h2>Para convertirlo en un trabajo de 300 horas</h2><ul>${l.ampliar.map(x=>`<li>${faTexto(x)}</li>`).join('')}</ul></section><section><h2>Fuentes de partida</h2>${tfgFuentes(l.fuentes)}<p>Para seguir buscando: ${l.buscar.map(x=>`<em>${faEscapar(x)}</em>`).join(', ')}.</p></section>`:''}
  <p class="mal" id="tfg-aviso" role="alert"></p></article>`
  const guardar=()=>{tfgGuardar(l.id,t);actualizar()}
  function actualizar(){
    $('#tfg-inicio').value=t.inicio;$('#tfg-semanas').value=t.semanas
    const hoy=tfgDia(new Date())
    $('.hitos').innerHTML=tfgApartados.map((n,i)=>{const f=tfgPlazo(t,i),ok=tfgAlDia(t,i);return `<button data-ir="tfg-a${i}"><b>${i+1}. ${n}</b><span>${f?tfgFecha(f):'Sin fecha'}</span><span class="${ok?'bien':f&&f<hoy?'mal':''}">${ok?'✓ Entregado':t.entregas[i]?'Con cambios':f&&f<hoy?'Atrasado':'Pendiente'}</span></button>`}).join('')
    tfgApartados.forEach((_,i)=>{
      const caja=$('#tfg-a'+i),boton=caja.querySelector('[data-entregar]'),e=t.entregas[i],ok=tfgAlDia(t,i)
      const falta=!t.notas[i].trim()||i===5&&t.replicas.some(r=>!r.trim())
      boton.disabled=ok||falta
      boton.textContent=ok?'Entregado':e?'Actualizar entrega':'Entregar'
      caja.querySelector('[role=status]').textContent=ok?'Entregado el '+tfgFecha(e.fecha):t.notas[i].length+' de 5.000 caracteres'+(i===5&&falta?' · Escribe el guion y responde a las tres preguntas':'')
      const previa=caja.querySelector('.previa'),abierta=previa.querySelector('details')?.open
      previa.innerHTML=(e&&!ok?`<details${abierta?' open':''}><summary>Ver la entrega del ${tfgFecha(e.fecha)}</summary><p class="copia">${faEscapar(e.texto)}</p>${i===5?e.replicas.map((r,k)=>`<p class="copia"><b>${tfgVocales[k]}.</b> ${faEscapar(r)}</p>`).join(''):''}</details>`:'')+
        (i===3&&l.lectura&&e&&t.apertura?`<details${abierta?' open':''}><summary>Contrastar con una lectura de referencia</summary>${tfgBloques(l.lectura)}</details>`:'')
      const v=$('#tfg-v'+i);v.disabled=!ok;v.value=ok?t.rubrica[i]??'':''
    })
    document.querySelectorAll('.turno').forEach((x,k)=>{
      const c=x.querySelector('.contraste'),lista=t.replicas[k].trim().length>=40
      if(!lista)c.innerHTML='<p class="pie">Escribe al menos 40 caracteres para ver la respuesta de referencia.</p>'
      else if(!c.querySelector('details'))c.innerHTML=`<details><summary>Contrastar con la respuesta de referencia</summary><p>${faEscapar(l.tribunal[k][1])}</p></details>`
    })
    const nota=tfgNota(t)
    $('#tfg-nota').textContent=nota===null?tfgHechas(t)+' de 6 apartados entregados. La nota aparece cuando estén todos valorados.':'Nota orientativa: '+String(nota).replace('.',',')+' sobre 100.'
    $('#tfg-aviso').textContent=tfgAviso
  }
  function resultados(){
    pararEditor()
    const reg=$('.registro'),abierto=$('.abierto'),pred=$('#tfg-pred')
    pred.readOnly=!!t.apertura
    if(!t.apertura){
      reg.innerHTML='<div class="actions"><button class="btn" id="tfg-reg">Registrar hipótesis y abrir</button><button class="suave" id="tfg-abrir">Abrir sin registrar</button></div><p class="pie">Al abrir, la hipótesis queda fijada con la fecha de tu dispositivo.</p>'
      const boton=$('#tfg-reg');boton.disabled=!t.prediccion.trim()
      const abrir=si=>{t.apertura=tfgDia(new Date());t.registrada=si;guardar();resultados()}
      boton.onclick=()=>abrir(true);$('#tfg-abrir').onclick=()=>abrir(false)
      abierto.innerHTML='';return
    }
    reg.innerHTML=`<p class="veredicto ${t.registrada?'bien':''}">${t.registrada?'✓ Hipótesis registrada el '+tfgFecha(t.apertura)+'.':'Resultados abiertos el '+tfgFecha(t.apertura)+' sin registrar hipótesis.'}</p>`
    abierto.innerHTML=`<h3>Resultados de referencia</h3><div class="pareja">${l.variantes.map((v,i)=>`<div><b>${v}</b><pre tabindex="0">${faEscapar(tfgResultados[l.id][i])}</pre></div>`).join('')}</div>
    <h3>Ejecuta y modifica el programa</h3><div class="actions">${l.variantes.map((v,i)=>`<button class="suave" data-var="${i}" aria-pressed="${contraste===!!i}">${v}</button>`).join('')}</div><div class="editor"></div><div class="actions"><button class="suave" id="tfg-py">Descargar este programa (.py)</button></div><p class="pie">También funciona con Python 3 sin instalar nada más.</p>`
    pararEditor=faEditor(abierto.querySelector('.editor'),{codigo:tfgPrograma(l,contraste),id:'tfg-'+l.id+(contraste?'-b':'-a')})
    abierto.querySelectorAll('[data-var]').forEach(b=>b.onclick=()=>{contraste=b.dataset.var==='1';resultados();$(`[data-var="${+contraste}"]`).focus()})
    $('#tfg-py').onclick=()=>tfgBajar('tfg-'+l.id+(contraste?'-contraste':'')+'.py',abierto.querySelector('.editor textarea').value)
  }
  $('article').onclick=e=>{
    const ir=e.target.closest('[data-ir]'),en=e.target.closest('[data-entregar]')
    if(ir)document.getElementById(ir.dataset.ir).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
    if(en){const i=+en.dataset.entregar;t.entregas[i]={texto:t.notas[i],fecha:tfgDia(new Date()),...(i===5?{replicas:[...t.replicas]}:{})};t.rubrica[i]=null;guardar()}
  }
  $('#tfg-inicio').onchange=e=>{if(e.target.validity.valid){t.inicio=e.target.value;guardar()}}
  $('#tfg-hoy').onclick=()=>{t.inicio=tfgDia(new Date());guardar()}
  $('#tfg-semanas').onchange=e=>{t.semanas=+e.target.value;guardar()}
  tfgApartados.forEach((_,i)=>{
    const campo=$('#tfg-n'+i);campo.value=t.notas[i];campo.oninput=()=>{t.notas[i]=campo.value;guardar()}
    $('#tfg-v'+i).onchange=e=>{t.rubrica[i]=e.target.value===''?null:+e.target.value;guardar()}
  })
  l.tribunal.forEach((_,k)=>{const campo=$('#tfg-r'+k);campo.value=t.replicas[k];campo.oninput=()=>{t.replicas[k]=campo.value;guardar()}})
  $('#tfg-crono').onclick=e=>{
    const b=e.target
    if(reloj){clearInterval(reloj);reloj=0;b.textContent='Cronómetro · 2:00';return}
    const fin=Date.now()+120000
    const ver=()=>{const s=Math.max(0,Math.ceil((fin-Date.now())/1000));b.textContent=s?'Parar · '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):'Tiempo. Volver a empezar';if(!s){clearInterval(reloj);reloj=0}}
    reloj=setInterval(ver,500);ver()
  }
  $('#tfg-memoria').onclick=()=>tfgBajar('memoria-tfg-'+l.id+'.md',tfgTexto(l.id,t))
  if(experimento){
    const pred=$('#tfg-pred');pred.value=t.prediccion
    pred.oninput=()=>{t.prediccion=pred.value;$('#tfg-reg').disabled=!pred.value.trim();guardar()}
    resultados()
  }else{const campo=$('#tfg-titulo');campo.value=t.titulo;campo.oninput=()=>{t.titulo=campo.value;guardar()}}
  cleanup=()=>{pararEditor();clearInterval(reloj)}
  actualizar()
}

seccion('tfg',{
  menu:'TFG',
  orden:40,
  pintar:tfgPagina,
  ficha:id=>tfgLineas.filter(l=>l.cambio&&l.fichas.includes(id)).map(l=>`<a class="row" href="#tfg/${l.id}"><small>TFG</small>${faEscapar(l.titulo)}<span>Abrir →</span></a>`).join('')
})
