Object.assign(hardware,{
  diseno:['Diseño web',layoutLab,'16.02'],
  pruebas:['Pruebas',testLab,'17.07'],
  carga:['Carga',loadLab,'18.06'],
  permisos:['Permisos',accessLab,'19.04']
})
for(const [lab,topics] of Object.entries({
  diseno:['16.02','16.03','16.04','16.07'],
  pruebas:['17.01','17.07','17.09','19.08'],
  carga:['18.05','18.06'],permisos:['19.01','19.02','19.04'],
  sql:['16.09','17.08'],red:['16.08','18.01']
}))for(const id of topics)experimentLinks[id]=lab

const owasp={
  '19.01':'Threat_Modeling','19.03':'Multifactor_Authentication',
  '19.04':'Authorization','19.05':'Cryptographic_Storage',
  '19.07':'Secrets_Management','19.09':'Logging'
}
function slider(id,label,min,max,value){
  return `<label class="adjust">${label}<input type="range" id="${id}" min="${min}" max="${max}" value="${value}"><output for="${id}">${value}</output></label>`
}
function controls(panel,paint){
  function draw(){
    const values={}
    for(const input of panel.querySelectorAll('input[type=range]')){
      values[input.id]=input.valueAsNumber
      input.nextElementSibling.textContent=input.value
    }
    paint(values)
  }
  panel.oninput=draw
  draw()
}
function gridCount(width,min,gap){
  return Math.max(1,Math.min(6,Math.floor((width+gap)/(min+gap))))
}
function layoutLab(panel){
  panel.innerHTML=`<h2>Una cuadrícula adaptable</h2><p>Ajusta las medidas en píxeles. La vista previa se reduce a escala cuando el contenedor es más ancho que la pantalla.</p>
    ${slider('widthPx','Ancho útil',320,1000,640)}
    ${slider('minPx','Mínimo por tarjeta',150,300,200)}
    ${slider('gapPx','Separación',0,40,20)}
    <div id="preview"><div id="tiles">${['HTML','CSS','DOM','React','API','JSON'].map(t=>'<b>'+t+'</b>').join('')}</div></div>
    <p id="gridStats" aria-live="polite"></p><pre id="cssSample"></pre><p>Reto · Reduce el ancho de 640 a 639 sin tocar los demás controles. ¿Por qué desaparece una columna?</p>`
  function resize(){
    const tiles=$('#tiles'),scale=Math.min(1,$('#preview').clientWidth/tiles.offsetWidth)
    tiles.style.transform='scale('+scale+')'
    $('#preview').style.height=Math.ceil(tiles.offsetHeight*scale)+'px'
  }
  controls(panel,({widthPx:w,minPx:m,gapPx:g})=>{
    const template='repeat(auto-fit, minmax('+m+'px, 1fr))'
    Object.assign($('#tiles').style,{width:w+'px',gridTemplateColumns:template,gap:g+'px'})
    const n=gridCount(w,m,g)
    $('#gridStats').textContent=n+' columnas · '+Math.ceil(6/n)+' filas · '+((w-(n-1)*g)/n).toFixed(1)+' px por tarjeta'
    $('#cssSample').textContent='.temas {\n  display: grid;\n  gap: '+g+'px;\n  grid-template-columns: '+template+';\n}'
    resize()
  })
  const observer=new ResizeObserver(resize)
  observer.observe(panel)
  cleanup=()=>observer.disconnect()
}
function verdict(score,threshold,strict){
  return strict?score>threshold:score>=threshold
}
function testLab(panel){
  panel.innerHTML=`<h2>Pruebas de frontera</h2><p>Contrato fijo · Se aprueba con al menos 60 puntos. Cambia la implementación y contrasta sus resultados con los ejemplos del contrato.</p>
  <div class="actions"><label>Comparación <select id="rule"><option>Mayor que</option><option>Mayor o igual</option></select></label></div>
  ${slider('limit','Umbral del código',50,70,60)}
  <pre id="condition"></pre><table><thead><tr><th>Puntos</th><th>Esperado</th><th>Real</th><th>Prueba</th></tr></thead><tbody></tbody></table>
  <p id="suite" aria-live="polite"></p><p>Reto · Consigue que pasen todas las pruebas. Con notas enteras hay dos combinaciones equivalentes. ¿Qué ocurriría con una nota de 59,5?</p>`
  controls(panel,({limit})=>{
    const strict=$('#rule').selectedIndex===0
    $('#condition').textContent='return puntos '+(strict?'>':'>=')+' '+limit
    const cases=[[0,false],[59,false],[60,true],[61,true],[100,true]]
    let passed=0
    $('tbody').innerHTML=cases.map(([score,expected])=>{
      const actual=verdict(score,limit,strict),ok=expected===actual
      if(ok)passed++
      return `<tr class="${ok?'':'miss'}"><td>${score}</td><td>${expected?'Sí':'No'}</td><td>${actual?'Sí':'No'}</td><td>${ok?'Pasa':'Falla'}</td></tr>`
    }).join('')
    $('#suite').textContent=passed+' de 5 pruebas superadas'
  })
}
function balance(arrivals,a,b,weighted,turns){
  let queueA=0,queueB=0,total=0
  const rows=[]
  for(let turn=1;turn<=turns;turn++){
    const target=Math.round(turn*arrivals*(weighted?a/(a+b):0.5))
    const sent=target-total
    total=target
    queueA=Math.max(0,queueA+sent-a)
    queueB=Math.max(0,queueB+arrivals-sent-b)
    rows.push({sent,queueA,queueB,done:turn*arrivals-queueA-queueB})
  }
  return rows
}
function loadLab(panel){
  panel.innerHTML=`<h2>Dos servidores, dos colas</h2><p>Cada turno empieza con la llegada de tareas y termina con el procesamiento. Las colas son independientes. El reparto ponderado usa la proporción de las capacidades y redondea el total acumulado.</p>
  ${slider('arrivals','Llegadas por turno',1,16,8)}
  ${slider('capacityA','Capacidad A',1,8,2)}
  ${slider('capacityB','Capacidad B',1,8,6)}
  ${slider('turns','Turnos',1,20,10)}
  <div id="queues" aria-live="polite"></div><p>Reto · Con ocho llegadas y capacidades de dos y seis, identifica qué servidor tiene capacidad libre mientras el otro acumula trabajo.</p>`
  controls(panel,({arrivals,capacityA,capacityB,turns})=>{
    $('#queues').innerHTML=[false,true].map(weighted=>{
      const rows=balance(arrivals,capacityA,capacityB,weighted,turns)
      const {queueA,queueB,done}=rows.at(-1)
      return `<h3>${weighted?'Ponderado':'Uniforme'} · ${queueA+queueB} pendientes</h3>
      <div class="cell">Cola A · ${queueA} &nbsp; Cola B · ${queueB} &nbsp; Completadas · ${done}</div>
      <div class="queueTrack" aria-label="Pendientes por turno">${rows.map(r=>`<span style="height:${100*(r.queueA+r.queueB)/(turns*arrivals)}%"><b>${r.queueA+r.queueB}</b></span>`).join('')}</div>
      <small>Pendientes al finalizar cada turno · Escala de 0 a ${turns*arrivals}</small>`
    }).join('')
  })
}
function routePolicy(role,shared,action){
  if(!['leer','editar','eliminar'].includes(action))return false
  if(role==='propietaria')return true
  if(role==='colaboradora')return action!=='eliminar'
  return role==='visitante'&&shared&&action==='leer'
}
function accessLab(panel){
  panel.innerHTML=`<h2>¿Quién puede cambiar la ruta?</h2><p>Política ficticia · La persona propietaria gestiona la ruta. Una colaboradora invitada puede leerla y editarla. Publicar la ruta permite a visitantes leer su resumen sin coordenadas.</p>
  <div class="actions"><label>Rol <select id="role"><option>visitante</option><option>colaboradora</option><option>propietaria</option></select></label>
  <label><input id="shared" type="checkbox"> Ruta pública</label></div>
  <table><thead><tr><th>Rol</th><th>Leer</th><th>Editar</th><th>Eliminar</th></tr></thead><tbody></tbody></table>
  <div class="actions">${['leer','editar','eliminar'].map(a=>'<button data-op="'+a+'">Probar '+a+'</button>').join('')}</div>
  <aside id="decision" aria-live="polite"></aside><p>Solo se simulan decisiones. En una aplicación real el servicio debe evaluar los permisos en cada solicitud.</p>`
  let action='leer'
  function draw(){
    const role=$('#role').value,shared=$('#shared').checked
    $('tbody').innerHTML=Array.from($('#role').options,o=>`<tr class="${o.value===role?'lit':''}"><td>${o.value}</td>${['leer','editar','eliminar'].map(a=>'<td>'+(routePolicy(o.value,shared,a)?'Sí':'No')+'</td>').join('')}</tr>`).join('')
    const yes=routePolicy(role,shared,action)
    $('#decision').textContent=role+' · '+action+' → '+(yes?'Permitido':'Denegado')+
      (role==='visitante'&&yes?' · Solo resumen público.':!yes?' · No hay un permiso aplicable.':' · Permiso explícito del rol.')
  }
  panel.querySelectorAll('[data-op]').forEach(button=>button.onclick=()=>{action=button.dataset.op;draw()})
  panel.oninput=draw
  draw()
}
