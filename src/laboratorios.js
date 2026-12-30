// Laboratorios de los bloques 25 a 30. Cada uno tiene su cálculo en funciones puras que prueba check.mjs.
Object.assign(hardware,{
  viajante:['Ruta corta',viajanteLab,'25.08'],
  claves:['Acordar claves',clavesLab,'26.09'],
  temperatura:['Temperatura',temperaturaLab,'27.05'],
  contraste:['Contraste',contrasteLab,'28.06'],
  estimacion:['Estimación',estimacionLab,'29.07'],
  pasos:['Paso a paso',pasosLab,'30.06']
})
for(const [lab,topics] of Object.entries({
  viajante:['25.02','25.07','25.08','25.10'],
  claves:['26.09','26.10'],
  temperatura:['27.03','27.05'],
  contraste:['28.01','28.06','28.07'],
  estimacion:['29.07'],
  pasos:['30.01','30.02','30.06']
}))for(const id of topics)experimentLinks[id]=lab

// Generador repetible: con la misma semilla salen los mismos números.
function semilla(n){
  let s=n>>>0
  return ()=>{s=(s+0x6d2b79f5)>>>0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}
}

const vuelta=(p,orden)=>orden.reduce((s,a,i)=>{const b=orden[(i+1)%orden.length];return s+Math.hypot(p[a][0]-p[b][0],p[a][1]-p[b][1])},0)
function vecinoCercano(p){
  const orden=[0],quedan=new Set(p.map((_,i)=>i).slice(1))
  while(quedan.size){
    const [x,y]=p[orden.at(-1)]
    const sig=[...quedan].reduce((a,b)=>Math.hypot(p[b][0]-x,p[b][1]-y)<Math.hypot(p[a][0]-x,p[a][1]-y)?b:a)
    orden.push(sig);quedan.delete(sig)
  }
  return orden
}
// Da la vuelta al tramo i..j. Con dos cortes bien elegidos desaparece un cruce.
const girar=(orden,i,j)=>[...orden.slice(0,i),...orden.slice(i,j+1).reverse(),...orden.slice(j+1)]
function mejorGiro(p,orden){
  let mejor=orden,largo=vuelta(p,orden)-1e-9
  for(let i=1;i<orden.length-1;i++)for(let j=i+1;j<orden.length;j++){
    const o=girar(orden,i,j),l=vuelta(p,o)
    if(l<largo){mejor=o;largo=l}
  }
  return mejor
}
function recocido(p,orden,azar,pasos=6000){
  let actual=orden,l=vuelta(p,orden),mejor=orden,lm=l
  for(let k=0;k<pasos;k++){
    const t=60*Math.pow(.001,k/pasos),i=1+Math.floor(azar()*(p.length-1)),j=1+Math.floor(azar()*(p.length-1))
    if(i===j)continue
    const o=girar(actual,Math.min(i,j),Math.max(i,j)),n=vuelta(p,o)
    if(n<l||azar()<Math.exp((l-n)/t)){actual=o;l=n;if(l<lm){mejor=o;lm=l}}
  }
  return mejor
}
function viajanteLab(panel){
  panel.innerHTML=`<h2>La vuelta más corta</h2><p>Un reparto sale del punto claro, pasa por 14 sitios y vuelve. Empieza con el orden al azar y busca una ruta mejor. Antes de pulsar, señala los cruces: una ruta óptima no tiene ninguno.</p>
  <div id="mapa"></div><p id="largo" aria-live="polite"></p>
  <div class="actions"><button class="btn" id="v-giro">Quitar un cruce</button><button id="v-cerca">Ir al más cercano</button><button id="v-recocido">Recocido</button><button id="v-nuevo">Otro mapa</button></div><p id="v-nota"></p>`
  let n=7,p,orden,primero
  const pintar=nota=>{
    const l=vuelta(p,orden)
    $('#mapa').innerHTML=`<svg viewBox="0 0 520 320" role="img" aria-label="Ruta por ${p.length} puntos de longitud ${Math.round(l)}"><rect width="520" height="320" rx="10" fill="#fff"/><polygon points="${orden.map(i=>p[i].map(Math.round).join()).join(' ')}" fill="none" stroke="#0e6e62" stroke-width="3" stroke-linejoin="round"/>${p.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="7" fill="${i?'#10312b':'#b4edcf'}" stroke="#10312b" stroke-width="2"/>`).join('')}</svg>`
    $('#largo').textContent=`Longitud ${Math.round(l)} · ${Math.round(100*l/primero)} % de la inicial`
    $('#v-nota').textContent=nota
  }
  const nuevo=()=>{
    const azar=semilla(n++)
    p=Array.from({length:15},()=>[25+azar()*470,25+azar()*270])
    orden=[0,...faBarajar(p.map((_,i)=>i).slice(1))];primero=vuelta(p,orden)
    pintar('Cada giro da la vuelta a un tramo de la ruta. Se elige siempre el que más acorta.')
  }
  $('#v-giro').onclick=()=>{const o=mejorGiro(p,orden),igual=o===orden;orden=o;pintar(igual?'Ningún giro la mejora. Es un óptimo local: puede haber otra más corta, pero no a un solo giro.':'Un giro menos. Sigue hasta que no mejore.')}
  $('#v-cerca').onclick=()=>{orden=vecinoCercano(p);pintar('Empieza muy bien y deja para el final los puntos olvidados. Fíjate en los tramos largos.')}
  $('#v-recocido').onclick=()=>{orden=recocido(p,orden,Math.random);pintar('Prueba miles de giros y al principio acepta algunos que empeoran. Así puede salir de un óptimo local.')}
  $('#v-nuevo').onclick=nuevo
  nuevo()
}

function potenciaModular(base,exp,m){
  let r=1n,b=BigInt(base)%BigInt(m),e=BigInt(exp);const n=BigInt(m)
  while(e>0n){if(e&1n)r=r*b%n;b=b*b%n;e>>=1n}
  return Number(r)
}
// Lo que hace quien escucha: probar exponentes hasta que uno encaje.
function buscarExponente(g,publica,p){
  let v=1
  for(let i=1;i<p;i++){v=v*g%p;if(v===publica)return i}
  return null
}
function clavesLab(panel){
  const grupos=[[23,5],[2039,7],[1000003,2]]
  panel.innerHTML=`<h2>Acordar una clave a la vista de todos</h2><p>Ana y Bruno eligen cada uno un número secreto. Solo se envían los valores públicos. Mueve los secretos y comprueba que los dos llegan a la misma clave.</p>
  <label for="k-p">Primo p y base g</label><select id="k-p">${grupos.map(([p,g],i)=>`<option value="${i}">p = ${p.toLocaleString('es-ES')} · g = ${g}</option>`).join('')}</select>
  ${slider('k-a','Secreto de Ana',2,21,6)}${slider('k-b','Secreto de Bruno',2,21,15)}
  <div class="banks"><div class="cell" id="k-ana"></div><div class="cell" id="k-bruno"></div></div>
  <aside id="k-canal" aria-live="polite"></aside><p><button class="btn" id="k-espia">Atacar como espía</button></p><p id="k-res" role="status"></p>
  <p>Prueba el ataque con cada primo y mira cuántos intentos necesita. En la práctica p tiene más de 600 cifras y probar uno a uno no es una opción.</p>`
  let A
  $('#k-p').oninput=()=>{
    const max=Math.min(1000000,grupos[$('#k-p').value][0]-2);
    [['#k-a',.71],['#k-b',.38]].forEach(([id,parte])=>{$(id).max=max;$(id).value=Math.floor(max*parte)})
  }
  controls(panel,v=>{
    const [p,g]=grupos[$('#k-p').value],a=Math.min(v['k-a'],p-2),b=Math.min(v['k-b'],p-2)
    A=potenciaModular(g,a,p);const B=potenciaModular(g,b,p)
    $('#k-ana').innerHTML=`<strong>Ana</strong><br>Envía ${g}<sup>${a}</sup> mod ${p} = ${A}<br>Calcula ${B}<sup>${a}</sup> mod ${p} = <strong>${potenciaModular(B,a,p)}</strong>`
    $('#k-bruno').innerHTML=`<strong>Bruno</strong><br>Envía ${g}<sup>${b}</sup> mod ${p} = ${B}<br>Calcula ${A}<sup>${b}</sup> mod ${p} = <strong>${potenciaModular(A,b,p)}</strong>`
    $('#k-canal').innerHTML=`<label>Lo que ve cualquiera</label>p = ${p} · g = ${g} · ${A} · ${B}`
    $('#k-res').textContent=''
  })
  $('#k-espia').onclick=()=>{
    const [p,g]=grupos[$('#k-p').value],x=buscarExponente(g,A,p)
    $('#k-res').textContent=`Secreto encontrado: ${x.toLocaleString('es-ES')}, después de ${x.toLocaleString('es-ES')} ${x===1?'intento':'intentos'}. Con él se calcula la clave. ${p<100?'Un primo tan pequeño no protege nada.':'A tu ordenador le ha costado un instante.'}`
  }
}

// Softmax con temperatura y recorte a los k más probables.
function repartir(puntos,temperatura,k){
  const orden=puntos.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]).slice(0,k).map(x=>x[1]),max=Math.max(...puntos)
  const e=puntos.map((v,i)=>orden.includes(i)?Math.exp((v-max)/temperatura):0),s=e.reduce((a,b)=>a+b,0)
  return e.map(v=>v/s)
}
function temperaturaLab(panel){
  const tokens=['tren','coche','avión','barco','burro','piano'],puntos=[4,3.4,2.6,1.4,.2,-2]
  panel.innerHTML=`<h2>¿Cuánto arriesga el modelo?</h2><p>Un modelo sigue la frase «Mañana voy a Sevilla en…». Ha dado una puntuación a seis tokens. La temperatura y el recorte deciden cuánto se reparten las opciones.</p>
  ${slider('t-t','Temperatura × 10',1,30,10)}${slider('t-k','Tokens permitidos (k)',1,6,6)}
  <table><thead><tr><th>Token</th><th>Puntos</th><th>Probabilidad</th><th>En 100 sorteos</th></tr></thead><tbody id="t-filas"></tbody></table>
  <p><button class="btn" id="t-sortear">Sortear 100 veces</button></p><p id="t-nota" aria-live="polite"></p>`
  let pr
  const pintar=veces=>{$('#t-filas').innerHTML=tokens.map((t,i)=>`<tr><td>${t}</td><td>${String(puntos[i]).replace('.',',').replace('-','−')}</td><td><progress max="1" value="${pr[i]}" aria-hidden="true"></progress> ${(pr[i]*100).toFixed(1).replace('.',',')} %</td><td>${veces?veces[i]:'·'}</td></tr>`).join('')}
  controls(panel,v=>{
    pr=repartir(puntos,v['t-t']/10,v['t-k'])
    pintar()
    const h=pr.reduce((s,p)=>s-(p?p*Math.log2(p):0),0)
    $('#t-nota').textContent=`Temperatura ${(v['t-t']/10).toFixed(1).replace('.',',')}. Entropía ${Math.abs(h).toFixed(2).replace('.',',')} bits. ${h<.5?'Casi siempre sale lo mismo.':h>2?'Salen hasta opciones absurdas, como «piano».':'Hay variedad sin perder el sentido.'}`
  })
  $('#t-sortear').onclick=()=>{
    const veces=tokens.map(()=>0)
    for(let n=0;n<100;n++){let r=Math.random(),i=0;while(i<5&&(r-=pr[i])>=0)i++;while(!pr[i])i--;veces[i]++}
    pintar(veces)
  }
}

function luminancia(hex){
  const [r,g,b]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
  return .2126*r+.7152*g+.0722*b
}
function razonContraste(a,b){
  const x=luminancia(a),y=luminancia(b)
  return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)
}
function contrasteLab(panel){
  const pares=[['Gris claro','#9aa5a1','#ffffff'],['Verde de esta web','#0e6e62','#edf1ef'],['Rojo sobre verde','#d02020','#1f8a4c'],['Amarillo sobre blanco','#e6c700','#ffffff']]
  panel.innerHTML=`<h2>¿Se lee o solo queda bonito?</h2><p>Elige el color del texto y el del fondo. El contraste va de 1, dos colores iguales, a 21, negro sobre blanco. Las pautas WCAG piden 4,5 para el texto normal y 3 para el grande.</p>
  <div class="actions"><label for="c-t">Texto</label><input type="color" id="c-t"><label for="c-f">Fondo</label><input type="color" id="c-f"></div>
  <div class="actions">${pares.map(([n],i)=>`<button data-par="${i}">${n}</button>`).join('')}</div>
  <div id="c-muestra" style="padding:22px;border-radius:10px;border:1px solid var(--line);margin:16px 0"><p style="font-size:16px;margin:0 0 8px">Texto normal: el pedido llega el martes.</p><p style="font-size:26px;font-weight:700;margin:0">Texto grande</p></div>
  <table><thead><tr><th>Uso</th><th>Mínimo</th><th>Resultado</th></tr></thead><tbody id="c-filas"></tbody></table><p id="c-nota" role="status"></p>`
  const pintar=()=>{
    const t=$('#c-t').value,f=$('#c-f').value,r=razonContraste(t,f)
    Object.assign($('#c-muestra').style,{color:t,background:f})
    $('#c-filas').innerHTML=[['Texto normal, nivel AA',4.5],['Texto grande e iconos, nivel AA',3],['Texto normal, nivel AAA',7]].map(([n,m])=>`<tr><td>${n}</td><td>${String(m).replace('.',',')}</td><td>${r>=m?'✓ Cumple':'✗ No llega'}</td></tr>`).join('')
    // Se redondea hacia abajo para no dar por bueno un 4,49.
    $('#c-nota').textContent=`Contraste ${(Math.floor(r*100)/100).toFixed(2).replace('.',',')} a 1.`+(r<4.5?' Oscurece uno de los dos o aclara el otro hasta pasar de 4,5.':'')
  }
  const poner=([,t,f])=>{$('#c-t').value=t;$('#c-f').value=f;pintar()}
  $('#c-t').oninput=$('#c-f').oninput=pintar
  panel.querySelectorAll('[data-par]').forEach(b=>b.onclick=()=>poner(pares[b.dataset.par]))
  poner(pares[0])
}

function triangular(min,moda,max,u){
  if(max===min)return min
  const c=(moda-min)/(max-min)
  return u<c?min+Math.sqrt(u*(max-min)*(moda-min)):max-Math.sqrt((1-u)*(max-min)*(max-moda))
}
function simularProyecto(tareas,veces,azar){
  return Array.from({length:veces},()=>tareas.reduce((s,[a,b,c])=>s+triangular(a,b,c,azar()),0)).sort((a,b)=>a-b)
}
function estimacionLab(panel){
  const nombres=['Diseño','Programación','Integración'],inicio=[[2,3,6],[5,8,20],[1,3,12]]
  panel.innerHTML=`<h2>¿Qué fecha prometes?</h2><p>Cada tarea tiene un caso bueno, uno probable y uno malo, en días. El laboratorio hace el proyecto 5.000 veces y cuenta cuántas acaban en cada plazo. Antes de mirar, suma los casos probables y apuesta con qué probabilidad se cumple esa suma.</p>
  <table><thead><tr><th>Tarea</th><th>Bueno</th><th>Probable</th><th>Malo</th></tr></thead><tbody>${nombres.map((n,i)=>`<tr><td>${n}</td>${inicio[i].map((v,k)=>`<td><input type="number" min="0" max="200" value="${v}" data-i="${i}" data-k="${k}" aria-label="${n}, caso ${['bueno','probable','malo'][k]}"></td>`).join('')}</tr>`).join('')}</tbody></table>
  <div id="e-hist"></div><p id="e-res" role="status"></p>`
  const pintar=()=>{
    const t=inicio.map(f=>f.slice())
    panel.querySelectorAll('input').forEach(c=>{t[c.dataset.i][c.dataset.k]=c.valueAsNumber})
    if(t.some(([a,b,c])=>!(a>=0&&a<=b&&b<=c&&c<=200))){$('#e-res').textContent='En cada fila, el caso bueno no puede pasar del probable, ni el probable del malo.';$('#e-hist').innerHTML='';return}
    const r=simularProyecto(t,5000,semilla(1)),suma=t.reduce((s,f)=>s+f[1],0),en=q=>r[Math.min(4999,Math.floor(q*5000))]
    const min=Math.floor(r[0]),ancho=Math.max(1,Math.ceil((r.at(-1)-min)/16)),n=Math.max(1,Math.ceil((r.at(-1)-min+1e-9)/ancho)),cajas=Array(n).fill(0)
    r.forEach(v=>cajas[Math.min(n-1,Math.floor((v-min)/ancho))]++)
    const max=Math.max(...cajas),w=480/n
    $('#e-hist').innerHTML=`<svg viewBox="0 0 520 210" role="img" aria-label="Histograma de la duración del proyecto"><rect width="520" height="210" rx="10" fill="#fff"/>${cajas.map((c,i)=>`<rect x="${20+i*w+1}" y="${170-150*c/max}" width="${w-2}" height="${150*c/max}" fill="${min+i*ancho<suma?'#0e6e62':'#d99a6c'}"/>${i%Math.ceil(n/8)===0?`<text x="${20+i*w+w/2}" y="192" fill="#10312b" font-size="13">${min+i*ancho}</text>`:''}`).join('')}</svg>`
    const dias=x=>x.toFixed(1).replace('.',',')
    $('#e-res').innerHTML=`Los casos probables suman <strong>${dias(suma)} días</strong> y solo se cumple el <strong>${Math.round(r.filter(v=>v<=suma).length/50)} %</strong> de las veces. La mitad acaba antes de ${dias(en(.5))} días. Para acertar 85 de cada 100, promete <strong>${dias(en(.85))}</strong>.`
  }
  panel.oninput=pintar
  pintar()
}

// Muelle sin rozamiento: x'' = -x. Con posición 1 y velocidad 0, la solución exacta es cos(t) y la energía no cambia.
function muelle(metodo,h,pasos){
  const f=([x,v])=>[v,-x],mas=(s,d,k)=>[s[0]+k*d[0],s[1]+k*d[1]]
  let s=[1,0];const camino=[s]
  for(let i=0;i<pasos;i++){
    if(metodo==='euler')s=mas(s,f(s),h)
    else{
      const a=f(s),b=f(mas(s,a,h/2)),c=f(mas(s,b,h/2)),d=f(mas(s,c,h))
      s=[0,1].map(k=>s[k]+h/6*(a[k]+2*b[k]+2*c[k]+d[k]))
    }
    camino.push(s)
  }
  return camino
}
function pasosLab(panel){
  panel.innerHTML=`<h2>Un muelle que gana energía de la nada</h2><p>Un muelle sin rozamiento oscila siempre igual, entre −1 y 1. El ordenador avanza a pasos. Euler mira la pendiente una vez por paso y Runge-Kutta, cuatro. Predice qué pasa con Euler al alargar el paso.</p>
  <label for="p-m">Método</label><select id="p-m"><option value="euler">Euler</option><option value="rk4">Runge-Kutta de orden 4</option></select>
  ${slider('p-h','Paso × 100',1,60,20)}
  <div id="chart"></div><p>Línea continua, solución exacta. Línea a trazos, simulación.</p><p id="p-res" role="status"></p>`
  controls(panel,v=>{
    const h=v['p-h']/100,m=$('#p-m').value,pasos=Math.round(20/h),c=muelle(m,h,pasos),fin=c.at(-1),e=fin[0]**2+fin[1]**2
    chart([{values:c.map((_,i)=>Math.cos(i*h))},{values:c.map(s=>s[0])}],'Tiempo, de 0 a 20 segundos','Posición')
    const n=e*100,texto=n>1e6?'más de un millón':n.toLocaleString('es-ES',{maximumFractionDigits:n>99&&n<101?4:0})
    $('#p-res').textContent=`${pasos} pasos y ${pasos*(m==='euler'?1:4)} evaluaciones. Al final tiene el ${texto} % de la energía inicial. ${Math.abs(n-100)<1?'Se comporta como el muelle real.':n>100?'La energía sobrante es error del método.':'Le falta energía por error del método.'}`
  })
}
