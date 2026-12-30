Object.assign(hardware,{
  funciones:['Funciones',functionsLab,'10.07'],
  automata:['Autómatas',automatonLab,'13.02'],
  compilador:['Compilador',compilerLab,'14.10'],
  sql:['SQL',sqlLab,'15.04']
})
for(const [lab,topics] of Object.entries({
  funciones:['10.01','10.06','10.07'],procesos:['10.09'],
  automata:['13.01','13.02','13.04','13.08','05.10'],
  compilador:['14.01','14.02','14.03','14.04','14.07','14.08','14.09','14.10'],
  sql:['10.08','15.01','15.02','15.03','15.04','15.05','15.06','15.07','15.08']
}))for(const id of topics)experimentLinks[id]=lab

function functionsLab(panel){
  panel.innerHTML=`<h2>Filtrar y transformar</h2><p>Compara el orden de dos operaciones sobre distancias en kilómetros. El filtro conserva valores iguales o superiores al límite.</p>
    <div class="actions"><label>Límite <input type="number" min="0" max="200" value="20"></label>
    <select aria-label="Transformación"><option>Duplicar</option><option>Dividir entre dos</option></select></div>
    <div id="pipelines" aria-live="polite"></div><p>Reto · Encuentra un límite que produzca la misma lista en los dos órdenes.</p>`
  function draw(){
    const field=panel.querySelector('input'),b=$('#pipelines')
    if(!field.value||!field.validity.valid){b.textContent='Elige un entero entre 0 y 200.';return}
    const data=[5,12,20,35,48]
    const operations={
      Filtrar:xs=>xs.filter(n=>n>=field.valueAsNumber),
      Transformar:xs=>xs.map(n=>$('#experiment select').selectedIndex?n/2:n*2)
    }
    b.innerHTML=[['Filtrar','Transformar'],['Transformar','Filtrar']].map(([first,second])=>{
      const a=operations[first](data),z=operations[second](a)
      return `<h3>${first} → ${second}</h3><div class="cell">Entrada · [${data.join(', ')}]</div><div class="cell">${first} · [${a.join(', ')}]</div><div class="cell lit">${second} · [${z.join(', ')}]</div><p>Suma · ${z.reduce((x,y)=>x+y,0)} km</p>`
    }).join('')
  }
  panel.oninput=draw
  draw()
}
const machines=[
  {states:['Par','Impar'],edges:[[0,1],[1,0]],accept:0},
  {states:['Inicio','Termina en 0','Termina en 01'],edges:[[1,0],[1,2],[1,0]],accept:2}
]
function traceWord(machine,word){
  if(/[^01]/.test(word))throw Error('Solo se admiten los símbolos 0 y 1.')
  const trace=[0]
  for(const bit of word)trace.push(machine.edges[trace.at(-1)][bit])
  return trace
}
function automatonLab(panel){
  panel.innerHTML=`<h2>Autómata determinista</h2><p>Elige una regla y escribe una palabra binaria. Deja el campo vacío para probar ε. La máquina empieza en la primera fila y decide tras el último símbolo.</p>
  <div class="actions"><select aria-label="Regla"><option>Número par de unos</option><option>Termina en 01</option></select><label>Palabra <input id="word" maxlength="24" value="101"></label></div><div id="machine"></div>`
  function draw(){
    const m=machines[$('#experiment select').selectedIndex],word=$('#word').value,container=$('#machine')
    let trace
    try{trace=traceWord(m,word)}catch(e){container.textContent=e.message;return}
    container.innerHTML='<aside aria-live="polite"></aside><table><thead><tr><th>Estado</th><th>Lee 0</th><th>Lee 1</th></tr></thead><tbody></tbody></table><small>✓ Estado de aceptación</small>'
    timeline(container,word.length,i=>{
      const current=trace[i],done=i===word.length
      $('#machine aside').innerHTML=`<label>Leídos ${i} de ${word.length}</label><div class="tape">${word.slice(0,i)}<mark>${word[i]||'·'}</mark>${word.slice(i+1)}</div>${m.states[current]} · ${done?(current===m.accept?'Aceptada':'Rechazada'):'Siguiente símbolo marcado'}`
      $('#machine tbody').innerHTML=m.states.map((name,j)=>`<tr class="${j===current?'lit':''}"><td>${name}${j===m.accept?' ✓':''}</td>${m.edges[j].map(k=>'<td>'+m.states[k]+'</td>').join('')}</tr>`).join('')
    })
  }
  panel.oninput=draw
  draw()
}

// Descenso recursivo con precedencia. Solo reconoce enteros y tres operadores.
function compileExpression(source){
  if(source.length>100)throw Error('Máximo de 100 caracteres.')
  const tokens=Array.from(source.matchAll(/[0-9]+|\S/g))
  let pos=0
  const peek=()=>tokens[pos]?.[0]
  function fail(message){throw Error(message+' Posición '+((tokens[pos]?.index??source.length)+1)+'.')}
  function expression(min=1){
    let node
    if(peek()==='('){
      pos++
      node=expression()
      if(peek()!==')')fail('Falta cerrar el paréntesis.')
      pos++
    }else if(/^\d+$/.test(peek()))node={value:Number(tokens[pos++][0])}
    else fail('Se esperaba un entero o un paréntesis de apertura.')
    while(true){
      const op=peek(),priority=op==='*'?2:op==='+'||op==='-'?1:0
      if(priority<min)break
      pos++
      node={op,left:node,right:expression(priority+1)}
    }
    return node
  }
  const root=expression()
  if(pos!==tokens.length)fail('Símbolo inesperado.')
  const steps=[],stack=[]
  function visit(node){
    let label,tree
    if(node.op){
      const left=visit(node.left),right=visit(node.right)
      tree='('+left+' '+node.op+' '+right+')'
      const b=stack.pop(),a=stack.pop()
      stack.push(node.op==='+'?a+b:node.op==='-'?a-b:a*b)
      label={'+':'ADD','-':'SUB','*':'MUL'}[node.op]
    }else{
      stack.push(node.value)
      tree=String(node.value)
      label='PUSH '+tree
    }
    if(!Number.isSafeInteger(stack.at(-1)))throw Error('El cálculo supera el rango de enteros exactos.')
    steps.push({label,stack:[...stack]})
    return tree
  }
  const tree=visit(root)
  return {tree,tokens:tokens.map(t=>t[0]),steps}
}
function compilerLab(panel){
  panel.innerHTML=`<h2>De la expresión a la pila</h2><p>Usa enteros sin signo, paréntesis y los operadores +, - y *. Prueba a cambiar la precedencia con paréntesis.</p><label>Expresión <input id="expr" maxlength="100" value="2 + 3 * 4"></label><div id="vm"></div>`
  function draw(){
    const vm=$('#vm')
    let program
    try{program=compileExpression($('#expr').value)}catch(e){vm.textContent=e.message;return}
    vm.innerHTML=`<p>Tokens · ${program.tokens.join(' · ')}</p><p>Árbol con agrupaciones explícitas · ${program.tree}</p><aside aria-live="polite"></aside><div id="bytecode"></div>`
    timeline(vm,program.steps.length,i=>{
      const stack=program.steps[i-1]?.stack||[]
      $('#vm aside').textContent='Pila · ['+stack.join(', ')+']'+(i===program.steps.length?' · Resultado = '+stack[0]:' · Paso '+i)
      $('#bytecode').innerHTML=program.steps.map(({label},j)=>`<div class="cell ${i===j+1?'lit':''}">${j} · ${label}${i===j+1?' ✓':''}</div>`).join('')
    })
  }
  $('#expr').oninput=draw
  draw()
}
const sqlExamples={
  Filtro:'SELECT id, km FROM rutas\nWHERE km >= 30\nORDER BY km DESC',
  Totales:'SELECT c.nombre, COUNT(r.id) AS rutas,\n       COALESCE(SUM(r.km), 0) AS km\nFROM ciclistas c LEFT JOIN rutas r\nON c.id = r.ciclista_id\nGROUP BY c.id, c.nombre ORDER BY c.id',
  Acumulados:'SELECT ciclista_id, id, km,\n SUM(km) OVER (PARTITION BY ciclista_id ORDER BY id) AS total\nFROM rutas ORDER BY ciclista_id, id',
  Transacción:'BEGIN;\nUPDATE rutas SET km = 50 WHERE id = 1;\nSELECT km FROM rutas WHERE id = 1;\nROLLBACK;\nSELECT km FROM rutas WHERE id = 1;',
  Índice:'EXPLAIN QUERY PLAN SELECT * FROM rutas WHERE km >= 30;\nCREATE INDEX distancia ON rutas(km);\nEXPLAIN QUERY PLAN SELECT * FROM rutas WHERE km >= 30;'
}
function sqlLab(panel){
  panel.innerHTML=`<h2>Consultas SQL</h2><p>Base SQLite en memoria. Cada ejecución empieza con los mismos datos. Puedes separar varias sentencias con punto y coma.</p>
  <details><summary>Ver tablas de ejemplo</summary><div class="cell">ciclistas (id, nombre)<br>1 · Ana<br>2 · Leo<br>3 · Sol</div><div class="cell">rutas (id, ciclista_id, km)<br>1 · 1 · 20<br>2 · 2 · 30<br>3 · 1 · 35<br>4 · 2 · 42</div></details>
  <div class="actions"><label>Ejemplo <select>${Object.keys(sqlExamples).map(k=>'<option>'+k+'</option>').join('')}</select></label></div><section id="editor"></section>`
  const select=panel.querySelector('select')
  function load(){
    cleanup()
    editor(sqlExamples[select.value],'sql-'+select.selectedIndex,true)
  }
  select.onchange=load
  load()
}
