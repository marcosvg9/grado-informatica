Object.assign(hardware,{
  series:['Series',seriesLab,'20.06'],
  neurona:['Neurona',neuronLab,'21.05'],
  cubo:['Cubo 3D',cubeLab,'22.03'],
  control:['Control PID',pidLab,'23.07'],
  qubit:['Qubit',qubitLab,'24.02']
})
for(const [lab,topics] of Object.entries({
  series:['20.04','20.05','20.06','20.10'],
  neurona:['21.01','21.03','21.05','21.06'],
  cubo:['22.01','22.02','22.03','22.04'],
  control:['23.04','23.07','23.10'],
  qubit:['24.01','24.02','24.03']
}))for(const id of topics)experimentLinks[id]=lab

const furtherReading={
  '20.03':['pandas · drop_duplicates','https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.drop_duplicates.html'],
  '21.06':['Google · Descenso de gradiente','https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent'],
  '24.01':['IBM Quantum · Información cuántica','https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information'],
  '24.02':['IBM Quantum · Operación de Hadamard','https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information']
}

function chart(lines,xTitle,yTitle){
  const values=lines.flatMap(line=>line.values).filter(v=>v!==null)
  const min=Math.floor(Math.min(0,...values)),max=Math.ceil(Math.max(1,...values))
  const x=i=>48+440*i/(lines[0].values.length-1)
  const y=v=>234-188*(v-min)/(max-min)
  const colours=['#0e6e62','#aa491d']
  const ticks=Array.from({length:5},(_,i)=>min+i*(max-min)/4)
  $('#chart').innerHTML=`<svg viewBox="0 0 540 275" role="img" aria-label="${yTitle} frente a ${xTitle}">
    <text x="48" y="24" style="text-anchor:start">${yTitle}</text>
    ${ticks.map(v=>`<path d="M48 ${y(v)}H488" stroke="#cedbd6"/><text x="22" y="${y(v)+5}">${+v.toFixed(1)}</text>`).join('')}
    ${lines.map(({values,dots},k)=>{
      const points=values.map((v,i)=>v===null?null:[x(i),y(v)]).filter(Boolean)
      return (dots==='only'?'':`<polyline points="${points.join(' ')}" fill="none" stroke="${colours[k]}" stroke-width="3" stroke-dasharray="${k?'8 4':'none'}"/>`)+
        (dots?points.map(([a,b])=>`<circle cx="${a}" cy="${b}" r="4" fill="${colours[k]}"/>`).join(''):'')
    }).join('')}
    <text x="268" y="261">${xTitle}</text></svg>`
}
function movingMean(data,n){
  return data.map((_,i)=>i<n-1?null:data.slice(i+1-n,i+1).reduce((a,b)=>a+b,0)/n)
}
function seriesLab(panel){
  panel.innerHTML=`<h2>Kilómetros y media móvil</h2><p>La línea verde con puntos indica los kilómetros diarios. La línea naranja discontinua promedia los últimos días, incluido el actual.</p>
    ${slider('windowDays','Ventana en días',1,7,3)}${slider('peak','Km del día 7',0,100,65)}
    <div id="chart"></div><p id="peaks" aria-live="polite"></p><details><summary>Ver las 14 observaciones</summary><table><thead><tr><th>Día</th><th>Km</th><th>Media</th></tr></thead><tbody></tbody></table></details>`
  controls(panel,({windowDays:n,peak})=>{
    const data=[12,18,30,6,25,12,peak,37,29,18,15,32,14,9]
    const mean=movingMean(data,n)
    chart([{values:data,dots:true},{values:mean}],'Día 1 → 14','Distancia en km')
    const summary=xs=>{
      const top=Math.max(...xs)
      return top.toFixed(1)+' km el día '+(xs.indexOf(top)+1)
    }
    $('#peaks').textContent='Primer máximo diario · '+summary(data)+'. Primer máximo de la media · '+summary(mean)+'.'
    $('tbody').innerHTML=data.map((km,i)=>`<tr><td>${i+1}</td><td>${km}</td><td>${mean[i]?.toFixed(2)??'—'}</td></tr>`).join('')
  })
}

const samples=[-2,-1,0,1,2]
function trainLinear(rate,steps){
  let w=0,b=0
  const errors=()=>samples.map(x=>w*x+b-(2*x+1))
  const average=xs=>xs.reduce((a,b)=>a+b,0)/xs.length
  for(let i=0;i<steps;i++){
    const residuals=errors()
    w-=rate*2*average(residuals.map((e,j)=>e*samples[j]))
    b-=rate*2*average(residuals)
  }
  return {w,b,loss:average(errors().map(e=>e*e))}
}
function neuronLab(panel){
  panel.innerHTML=`<h2>Entrena una neurona lineal</h2><p>Los cinco puntos verdes siguen y = 2x + 1. La recta naranja parte de peso y sesgo cero. Cada paso usa el gradiente del error cuadrático medio de los cinco puntos.</p>
    ${slider('rate','Tasa en %',1,50,10)}
    <div id="chart"></div><div class="cell" id="training" aria-live="polite"></div>
    <p>Prueba el 10 % y después el 50 %. Observa qué parámetro oscila con la tasa más alta. Cada cambio de tasa reinicia el entrenamiento.</p><div id="trainingSteps"></div>`
  const draw=()=>{
    const steps=$('#trainingSteps')
    steps.replaceChildren()
    const rate=Number($('#rate').value)/100
    $('#rate').nextElementSibling.textContent=(rate*100).toFixed(0)
    timeline(steps,40,i=>{
      const {w,b,loss}=trainLinear(rate,i)
      chart([{values:samples.map(x=>2*x+1),dots:'only'},{values:samples.map(x=>w*x+b)}],'Entrada x de −2 a 2','Salida y')
      $('#training').textContent=`Paso ${i} · Peso ${w.toFixed(3)} · Sesgo ${b.toFixed(3)} · Error cuadrático medio ${loss.toFixed(5)}`
    })
  }
  $('#rate').oninput=draw
  draw()
}

function projectCube(yaw,pitch,distance,perspective){
  const a=yaw*Math.PI/180,b=pitch*Math.PI/180
  return Array.from({length:8},(_,i)=>{
    const x=i&1?1:-1,y=i&2?1:-1,z=i&4?1:-1
    const u=x*Math.cos(a)+z*Math.sin(a),v=z*Math.cos(a)-x*Math.sin(a)
    const height=y*Math.cos(b)-v*Math.sin(b)
    const depth=distance+y*Math.sin(b)+v*Math.cos(b)
    const scale=perspective?255/depth:55
    return [180+scale*u,180-scale*height,depth]
  })
}
function cubeLab(panel){
  panel.innerHTML=`<h2>Proyección de un cubo</h2><p>Gira los ocho vértices en 3D. La cara naranja sirve de referencia y el punto marca el vértice (1, 1, 1). Se muestran las doce aristas, incluidas las ocultas.</p>
  <select aria-label="Proyección"><option>Perspectiva</option><option>Ortográfica</option></select>
  ${slider('yaw','Giro Y en grados',-180,180,30)}${slider('pitch','Giro X en grados',-90,90,20)}${slider('distance','Distancia al centro',4,12,6)}
  <div id="cube"></div><div class="cell" id="projection" aria-live="polite"></div>`
  controls(panel,({yaw,pitch,distance})=>{
    const points=projectCube(yaw,pitch,distance,!$('select').selectedIndex)
    const [x,y,z]=points[7]
    const edges=points.map(([a,b],i)=>[1,2,4].filter(mask=>!(i&mask)).map(mask=>{
      const [c,d]=points[i|mask]
      return `<path d="M${a} ${b}L${c} ${d}" stroke="${i>=4?'#b24a1f':'#0e6e62'}" stroke-width="3"/>`
    }).join('')).join('')
    $('#cube').innerHTML=`<svg viewBox="0 0 360 360" role="img" aria-label="Cubo de aristas proyectadas"><path d="M0 180H360M180 0V360" stroke="#c3d7cc"/>${edges}<circle cx="${x}" cy="${y}" r="7" fill="#10312b"/></svg>`
    $('#projection').textContent=`Vértice marcado · Profundidad ${z.toFixed(2)} · Pantalla (${x.toFixed(1)}, ${y.toFixed(1)}) en un plano de 360 × 360`
  })
}

function altitude(kp,ki,kd){
  let h=0,v=0,integral=0
  const heights=[h],dt=0.05
  for(let i=0;i<400;i++){
    const error=10-h
    const proposed=integral+error*dt
    const raw=kp*error+ki*proposed-kd*v
    if(Math.abs(raw)<=5||error*raw<0)integral=proposed
    const force=Math.max(-5,Math.min(5,raw))
    v+=(force-1-0.4*v)*dt
    h+=v*dt
    heights.push(h)
  }
  return heights
}
function pidLab(panel){
  panel.innerHTML=`<h2>Control de altura virtual</h2><p>La referencia naranja es 10 m. La curva verde muestra la altura respecto al origen durante 20 s. Ajusta las ganancias expresadas en décimas.</p>
  ${slider('kp','Proporcional × 10',0,30,10)}${slider('ki','Integral × 10',0,10,0)}${slider('kd','Derivativa × 10',0,30,12)}
  <div id="chart"></div><div id="metrics" class="cell" aria-live="polite"></div>
  <details><summary>Modelo de simulación</summary><p>Posición y velocidad iniciales cero. La orden usa el error, su integral y la velocidad con signo negativo. Se limita entre −5 y 5 y se evita acumular integral cuando agravaría la saturación. La aceleración es la orden menos una perturbación constante de 1 y un rozamiento de 0,4 veces la velocidad. Se actualiza la velocidad y luego la posición cada 0,05 s. No hay suelo ni modelo de vuelo real.</p></details>`
  controls(panel,({kp,ki,kd})=>{
    const values=altitude(kp/10,ki/10,kd/10)
    chart([{values},{values:values.map(()=>10)}],'Tiempo de 0 a 20 s','Altura en m')
    $('#metrics').textContent=`P = ${kp/10} · I = ${ki/10} · D = ${kd/10} · Máximo ${Math.max(...values).toFixed(2)} m · Error final ${(10-values.at(-1)).toFixed(2)} m`
  })
}

function qubitState(gates){
  let a=1,b=0
  for(const gate of gates){
    if(gate==='X')[a,b]=[b,a]
    else if(gate==='H')[a,b]=[(a+b)/Math.SQRT2,(a-b)/Math.SQRT2]
    else throw Error('Puerta desconocida')
  }
  return {a,b,p1:b*b/(a*a+b*b)}
}
function qubitLab(panel){
  panel.innerHTML=`<h2>Un qubit, dos puertas</h2><p>El circuito parte de |0⟩. X intercambia las amplitudes y H combina su suma y diferencia. Añade hasta doce puertas de izquierda a derecha.</p>
  <div class="actions"><button data-gate="H">Añadir H</button><button data-gate="X">Añadir X</button><button id="undoGate">Deshacer</button><button id="clearGates">Reiniciar</button></div>
  <aside id="circuit"></aside><div id="amplitudes" class="cell" aria-live="polite"></div>
  <div id="probabilities"></div><button class="btn" id="measure">Medir 100 preparaciones</button><p id="measurements" aria-live="polite"></p>
  <p>Se prepara de nuevo el mismo circuito para cada medida simulada. Cambiar una puerta reinicia el recuento. Prueba H → H y después X → H → H.</p>`
  let gates='',ones=0,total=0
  function draw(){
    const {a,b,p1}=qubitState(gates)
    $('#circuit').textContent=['|0⟩',...gates].join(' → ')
    $('#amplitudes').textContent='Amplitudes reales · a = '+a.toFixed(4)+' · b = '+b.toFixed(4)
    $('#probabilities').innerHTML=[1-p1,p1].map((p,i)=>`<p>|${i}⟩ <progress aria-label="Probabilidad de ${i}" value="${p}" max="1"></progress> ${(100*p).toFixed(1)} %</p>`).join('')
    $('#undoGate').disabled=!gates
    panel.querySelectorAll('[data-gate]').forEach(button=>button.disabled=gates.length>=12)
    total=ones=0
    $('#measurements').textContent='Sin mediciones.'
  }
  panel.querySelectorAll('[data-gate]').forEach(button=>button.onclick=()=>{gates+=button.dataset.gate;draw()})
  $('#undoGate').onclick=()=>{gates=gates.slice(0,-1);draw()}
  $('#clearGates').onclick=()=>{gates='';draw()}
  $('#measure').onclick=()=>{
    const {p1}=qubitState(gates)
    for(let i=0;i<100;i++)if(Math.random()<p1)ones++
    total+=100
    $('#measurements').textContent=`${total} medidas · Ceros ${total-ones} · Unos ${ones}`
  }
  draw()
}
