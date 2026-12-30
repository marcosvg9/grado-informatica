const hardware={
  circuitos:['Circuitos',circuits,'05.06'],
  cpu:['CPU',processor,'06.05'],
  memoria:['Memoria',memory,'11.02']
}
function circuits(panel){
  panel.innerHTML=`<h2>Sumador de un bit</h2><p>Cambia las entradas A, B y el acarreo C. La tabla resalta el caso activo. Lee la salida en el orden acarreo y suma.</p>
  <div class="actions switches">${['A','B','C'].map(k=>`<button aria-pressed="false">${k} = 0</button>`).join('')}</div>
  <aside id="logic" aria-live="polite"></aside>
  <h3>Tabla de verdad</h3><table><thead><tr><th>A</th><th>B</th><th>C</th><th>Acarreo</th><th>Suma</th></tr></thead><tbody></tbody></table>
  <h3>Multiplexor de dos vías</h3><p>Usa las mismas entradas A y B. Cambia el selector S para dirigir una de ellas a la salida.</p><div class="actions"><button id="sel" aria-pressed="false">S = 0</button><strong id="mux"></strong></div>`
  const keys=[...panel.querySelectorAll('button')]
  const signals=[0,0,0,0]
  function gates(a,b,c){
    const x=a^b
    return {x,sum:x^c,carry:(a&b)|(x&c)}
  }
  for(let n=0;n<8;n++){
    const inputs=[n>>2,(n>>1)&1,n&1]
    const {sum,carry}=gates(...inputs)
    $('tbody').insertRow().innerHTML=[...inputs,carry,sum].map(v=>'<td>'+v+'</td>').join('')
  }
  function draw(){
    const [a,b,c,s]=signals
    const {x,sum,carry}=gates(a,b,c)
    $('#logic').innerHTML=`<label>Puertas · A y B</label>AND = ${a&b} · OR = ${a|b} · XOR = ${x}<hr>
    Suma = (A XOR B) XOR C = ${sum}<br>Acarreo = (A AND B) OR (C AND ${x}) = ${carry}<hr><strong>${a} + ${b} + ${c} = ${a+b+c} → ${carry}${sum} en binario</strong>`
    $('tbody').querySelector('.lit')?.classList.remove('lit')
    $('tbody').rows[a*4+b*2+c].className='lit'
    $('#mux').textContent=(s?'B':'A')+' → '+signals[s]
  }
  keys.forEach((button,i)=>button.onclick=()=>{
    signals[i]^=1
    button.textContent='ABCS'[i]+' = '+signals[i]
    button.setAttribute('aria-pressed',String(!!signals[i]))
    draw()
  })
  draw()
}
function timeline(panel,last,paint){
  panel.insertAdjacentHTML('beforeend','<div class="actions"><button id="prev">Atrás</button><button class="btn" id="next">Paso siguiente</button><button id="restart">Reiniciar</button></div>')
  let i=0
  function go(n){
    i=n
    $('#prev').disabled=!i
    $('#next').disabled=i===last
    paint(i)
  }
  $('#prev').onclick=()=>go(i-1)
  $('#next').onclick=()=>go(i+1)
  $('#restart').onclick=()=>go(0)
  go(0)
  return ()=>go(0)
}
function processor(panel){
  panel.innerHTML=`<h2>CPU de ocho bits</h2><p>Elige dos enteros de 0 a 255. Avanza por búsqueda, decodificación y ejecución. Prueba 250 + 10 para provocar un acarreo.</p>
  <div class="actions"><label>Valor inicial <input type="number" min="0" max="255" value="7"></label><label>Sumando <input type="number" min="0" max="255" value="5"></label></div>
  <div id="state" aria-live="polite"></div>`
  const inputs=[...panel.querySelectorAll('input')]
  const reset=timeline(panel,12,i=>{
    if(inputs.some(el=>!el.value||!el.validity.valid)){
      $('#state').textContent='Introduce dos enteros entre 0 y 255.'
      $('#next').disabled=true
      return
    }
    const [a,b]=inputs.map(el=>el.valueAsNumber)
    const program=['LOAD '+a,'ADD '+b,'STORE 8','HALT']
    const index=Math.ceil(i/3)-1,pc=index+1,total=a+b
    const acc=i<3?0:i<6?a:total%256
    const decode=['Cargar un valor inmediato','Sumar al acumulador','Escribir en la dirección 8','Detener la CPU']
    const effect=['ACC recibe '+a,'ACC recibe '+acc+' y se actualiza el acarreo','RAM[8] recibe '+acc,'Programa terminado']
    const msg=!i?'Preparada para leer la dirección 0':i%3===1?'Búsqueda · IR recibe la instrucción y PC avanza':i%3===2?'Decodificación · '+decode[index]:'Ejecución · '+effect[index]
    $('#state').innerHTML=`<aside><label>Micro paso ${i} / 12</label>${msg}<hr>PC = ${pc} · IR = ${program[index]||'—'}<br>ACC = ${acc} · Acarreo = ${i>=6&&total>255?1:0}</aside>
    <h3>Memoria · Direcciones utilizadas</h3>${program.map((op,j)=>`<div class="cell ${index===j?'lit':''}">${j} · ${op} ${index===j?'← IR':''}</div>`).join('')}
    <div class="cell" id="ram">8 · Resultado = ${i>=9?acc:'—'}</div>`
  })
  inputs.forEach(input=>input.oninput=reset)
}
function memory(panel){
  panel.innerHTML=`<h2>Pila y memoria dinámica</h2><p>La función cambiar recibe una lista y modifica su primer elemento. Compara los dos modos. Las direcciones son simbólicas y el modelo simplifica la gestión de memoria.</p>
  <select aria-label="Paso de lista"><option>Referencia compartida</option><option>Copia independiente</option></select>
  <pre id="snippet"></pre><div id="diagram" aria-live="polite"></div>`
  $('#experiment select').onchange=timeline(panel,4,i=>{
    const copy=$('#experiment select').selectedIndex===1
    const called=i===2||i===3,modified=i>=3
    const value=modified&&!copy?9:1
    $('#snippet').textContent='def cambiar(b):\n    b[0] = 9\n\na = [1, 2]\ncambiar('+(copy?'a[:]':'a')+')\nprint(a)'
    $('#diagram').innerHTML=`<label>Paso ${i} / 4</label><p>${['Empieza el programa.','a apunta a la lista en H1.',copy?'b apunta a una copia en H2.':'a y b apuntan a H1.','b cambia el primer elemento de '+(copy?'H2.':'H1.'),'La función retorna. Se imprime ['+value+', 2].'+(copy?' La copia queda sin referencias.':'')][i]}</p>
    <div class="banks"><section><strong>Pila ↓</strong>${called?`<div class="cell lit">cambiar<br>b → ${copy?'H2':'H1'}</div>`:''}<div class="cell">principal<br>${i?'a → H1':'—'}</div></section>
    <section><strong>Heap</strong><div class="cell">H1 · ${i?'['+value+', 2]':'—'}</div>${copy&&i>=2?`<div class="cell">H2 · ${called?'['+(modified?9:1)+', 2]':'sin uso'}</div>`:''}</section></div>`
  })
}
