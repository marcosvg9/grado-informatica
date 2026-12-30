Object.assign(hardware,{
  grafos:['Grafos',graphLab,'03.08'],
  azar:['Monte Carlo',monteLab,'04.10'],
  procesos:['Procesos',scheduleLab,'07.05'],
  red:['Internet',networkLab,'08.07']
})
const experimentLinks={
  '03.08':'grafos','11.10':'grafos','12.06':'grafos','12.07':'grafos',
  '04.10':'azar','07.03':'procesos','07.05':'procesos',
  '08.01':'red','08.06':'red','08.07':'red','08.08':'red','08.09':'red'
}
function pathToE(edges,weighted){
  const queue=[{path:'A',cost:0}],seen=new Set()
  while(queue.length){
    if(weighted)queue.sort((a,b)=>a.cost-b.cost)
    const {path,cost}=queue.shift(),u=path.at(-1)
    if(seen.has(u))continue
    seen.add(u)
    if(u==='E')return {path,cost,order:[...seen]}
    for(const [a,b,w] of edges){
      const v=a===u?b:b===u?a:null
      if(v&&!seen.has(v))queue.push({path:path+v,cost:cost+w})
    }
  }
}
function graphLab(panel){
  panel.innerHTML=`<h2>¿Menos saltos o menos minutos?</h2><p>Viaja de A a E. Cambia la duración del enlace directo y compara las rutas. Cada número indica minutos en ambos sentidos.</p>
  <div class="actions"><select aria-label="Algoritmo"><option>Dijkstra</option><option>BFS</option></select><label>A–E <input type="range" min="1" max="15" value="10"> <span></span></label></div>
  <svg viewBox="0 0 360 220" role="img" aria-label="Grafo de cinco ciudades"></svg><div id="route" aria-live="polite"></div>`
  const points={A:[30,110],B:[130,30],C:[235,30],D:[180,190],E:[330,110]}
  function draw(){
    const w=Number($('#experiment input').value)
    $('#experiment label span').textContent=w+' min'
    const edges=[['A','B',2],['B','C',1],['C','E',2],['A','D',3],['D','E',5],['A','E',w]]
    const results=[true,false].map(flag=>pathToE(edges,flag))
    const {path,order}=results[$('#experiment select').selectedIndex]
    $('#experiment svg').innerHTML=edges.map(([a,b,n])=>{
      const [x,y]=points[a],[u,v]=points[b],active=path.includes(a+b)||path.includes(b+a)
      return `<path d="M${x} ${y} L${u} ${v}" stroke="${active?'#0e6e62':'#8fa6a1'}" stroke-width="${active?6:2}"/><text x="${(x+u)/2}" y="${(y+v)/2-8}">${n}</text>`
    }).join('')+Object.entries(points).map(([id,[x,y]])=>`<circle cx="${x}" cy="${y}" r="18" fill="#10312b"/><text x="${x}" y="${y+5}" fill="white">${id}</text>`).join('')
    $('#route').innerHTML=results.map(({path,cost},i)=>`<div class="cell ${i===$('#experiment select').selectedIndex?'lit':''}">${i?'BFS':'Dijkstra'} · ${[...path].join(' → ')} · ${cost} min</div>`).join('')+'<p>Orden de visita · '+order.join(' → ')+'</p>'
  }
  $('#experiment select').onchange=$('#experiment input').oninput=draw
  draw()
}
function monteLab(panel){
  panel.innerHTML=`<h2>Estimar π con puntos aleatorios</h2><p>Los puntos verdes caen dentro del cuarto de círculo. Multiplica su proporción por cuatro para estimar π.</p><canvas width="400" height="400" aria-label="Muestra en el cuadrado unidad"></canvas><div class="actions"><button class="btn">+100</button><button>+1.000</button><button>Reiniciar</button></div><div class="cell" aria-live="polite" id="sampleStats"></div>`
  const ctx=$('canvas').getContext('2d')
  let inside,total
  function add(n){
    if(!n){
      inside=total=0
      ctx.clearRect(0,0,400,400)
      ctx.beginPath();ctx.arc(0,400,399,-Math.PI/2,0);ctx.stroke()
    }
    for(let i=0;i<n;i++){
      const x=Math.random(),y=Math.random(),hit=x*x+y*y<=1
      if(hit)inside++
      ctx.fillStyle=hit?'#0e6e62':'#a45628'
      ctx.fillRect(x*398,(1-y)*398,2,2)
    }
    total+=n
    const pi=4*inside/total
    $('#sampleStats').textContent=total?`${inside} de ${total} dentro · π ≈ ${pi.toFixed(5)} · Error absoluto ${Math.abs(pi-Math.PI).toFixed(5)}`:'Sin muestras'
  }
  panel.querySelectorAll('button').forEach((el,i)=>el.onclick=()=>add([100,1000,0][i]))
  add(0);add(100)
}
function schedule(times,quantum){
  const pending=times.slice(),finish=[],slots=[]
  while(pending.some(Boolean)){
    pending.forEach((remaining,i)=>{
      const run=Math.min(remaining,quantum)
      if(!run)return
      pending[i]-=run
      for(let j=0;j<run;j++)slots.push(i)
      finish[i]=slots.length
    })
  }
  return {slots,finish,wait:finish.map((t,i)=>t-times[i])}
}
function scheduleLab(panel){
  panel.innerHTML=`<h2>Turnos de CPU</h2><p>A, B y C llegan juntos en ese orden. Ajusta sus tiempos de CPU y el quantum de Round Robin. El modelo omite bloqueos y costes de cambio de contexto.</p><div class="actions">${['A','B','C','Quantum'].map((name,i)=>`<label>${name} <select>${Array.from({length:8},(_,j)=>`<option ${j+1===[6,3,2,2][i]?'selected':''}>${j+1}</option>`).join('')}</select></label>`).join('')}</div><div id="schedules" aria-live="polite"></div>`
  function draw(){
    const [a,b,c,q]=Array.from(panel.querySelectorAll('select'),s=>Number(s.value))
    $('#schedules').innerHTML=[Infinity,q].map((quantum,i)=>{
      const {slots,finish,wait}=schedule([a,b,c],quantum)
      return `<h3>${i?'Round Robin':'FCFS'} · Espera media ${(wait.reduce((x,y)=>x+y)/3).toFixed(2)}</h3><div class="slots">${slots.map((p,j)=>`<span class="p${p}">${'ABC'[p]}<br>${j}</span>`).join('')}</div><table><thead><tr><th>Proceso</th><th>Inicio</th><th>Fin</th><th>Espera</th></tr></thead><tbody>${wait.map((v,k)=>`<tr><td>${'ABC'[k]}</td><td>${slots.indexOf(k)}</td><td>${finish[k]}</td><td>${v}</td></tr>`).join('')}</tbody></table>`
    }).join('')
  }
  panel.onchange=draw
  draw()
}
function networkLab(panel){
  panel.innerHTML=`<h2>Del nombre a la página</h2><p>Simulación local de una visita HTTPS con HTTP/1.1, conexión nueva y sin caché de contenido. Cada paso agrupa un intercambio de mensajes.</p><div class="actions"><label><input type="checkbox" id="cached"> DNS en caché</label><label><input type="checkbox" id="loss"> Perder un segmento</label></div><div id="trace"></div>`
  function draw(){
    const steps=[
      ...($('#cached').checked?[]:[['Cliente ⇄ DNS','El resolvedor devuelve 192.0.2.15 para aula.example.']]),
      ['Cliente ⇄ Servidor','TCP conecta el puerto local 51000 con el 443 del servidor mediante SYN, SYN-ACK y ACK.'],
      ['Cliente ⇄ Servidor','TLS autentica el servidor mediante su certificado y establece las claves de sesión.'],
      ['Cliente → Servidor','El navegador solicita GET / mediante el canal protegido.'],
      ...($('#loss').checked?[['Cliente × Servidor','Se pierde un segmento de la respuesta. TCP espera la confirmación de los bytes enviados.'],['Cliente ← Servidor','El servidor retransmite los bytes pendientes. TCP reconstruye el flujo en orden.']]:[]),
      ['Cliente ← Servidor','El navegador recibe la respuesta HTTP 200 completa y procesa el HTML.']
    ]
    const trace=$('#trace')
    trace.innerHTML='<aside aria-live="polite"></aside><ol></ol>'
    timeline(trace,steps.length,i=>{
      $('#trace aside').innerHTML=`<label>Paso ${i} de ${steps.length}</label>`+(i?'<strong>'+steps[i-1][0]+'</strong><br>'+steps[i-1][1]:$('#cached').checked?'DNS en caché · aula.example → 192.0.2.15':'El navegador necesita la dirección de aula.example.')
      $('#trace ol').innerHTML=steps.slice(0,i).map(([who,what])=>'<li>'+who+' · '+what+'</li>').join('')
    })
  }
  panel.onchange=draw
  draw()
}
