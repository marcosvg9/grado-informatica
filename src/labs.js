const key='grado-informatica-v1'
let cleanup=()=>{}
function editor(example,id,sql=false){
  $('#editor').innerHTML=`<label for="source">${sql?'SQL · SQLite':'Python 3 · Skulpt 1.2'}</label>
  <textarea id="source" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>
  <div class="actions"><button id="run" class="btn">▶ Ejecutar</button><button id="restore">Restaurar ejemplo</button></div>
  <pre id="result" aria-live="polite">Pulsa Ejecutar para ver el resultado.</pre>
  <small>${sql?'Máximo de 100 filas de salida. Los borradores de cada ejemplo se guardan por separado.':'Entorno local limitado a Python básico. Usa variables en lugar de input(). Sin acceso a archivos del equipo ni paquetes externos.'}</small>`
  editorComodo($('#source'),sql?'sql':'python')
  const field=$('#source'), out=$('#result'),run=$('#run')
  const draft=key+'-codigo-'+id
  field.value=example
  try{field.value=localStorage.getItem(draft)??example}catch{}
  field.rows=Math.min(16,Math.max(5,example.split('\n').length+1))
  let worker,timer
  function stop(message){
    clearTimeout(timer)
    worker?.terminate()
    worker=null
    run.textContent='▶ Ejecutar'
    if(message)out.textContent=message
  }
  cleanup=()=>stop()
  field.oninput=()=>{
    stop('Código modificado. Vuelve a ejecutar.')
    try{localStorage.setItem(draft,field.value)}catch{out.textContent+=' No se pudo guardar el borrador.'}
  }
  $('#restore').onclick=()=>{field.value=example;field.oninput()}
  field.onkeydown=e=>{
    if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();run.click()}
  }
  run.onclick=()=>{
    if(worker)return stop('Ejecución detenida.')
    const motor=sql?'sql':'python'
    if(falta(motor)){
      run.disabled=true;out.textContent='Preparando el entorno…'
      cargar(motor).then(()=>{run.disabled=false;if(run.isConnected)run.click()},()=>{run.disabled=false;out.textContent='No se ha podido descargar. Comprueba la conexión y vuelve a pulsar.'})
      return
    }
    const url=URL.createObjectURL(new Blob([sql?sqlSource:workerSource],{type:'text/javascript'}))
    try{
      worker=new Worker(url)
      run.textContent='Detener'
      out.textContent='Ejecutando…'
      worker.onmessage=({data})=>{const ayuda=!sql&&data.error?explicaError(data.text):'';stop(data.text+(ayuda?'\n\n'+ayuda:''))}
      worker.onerror=e=>stop('Error del intérprete. '+e.message)
      timer=setTimeout(()=>stop('Tiempo agotado. Revisa el código.'),9000)
      worker.postMessage(field.value)
    }catch(e){stop(e.message)}finally{URL.revokeObjectURL(url)}
  }
}
function labs(page){
  const tabs=[['lab','Binario'],['python','Python'],['texto','UTF-8'],['orden','Ordenación'],...Object.entries(hardware).map(([id,[name]])=>[id,name])]
  main.innerHTML=`<article>${back}<h1>Laboratorio</h1><div class="actions"><label for="que-lab">Experimento</label><select id="que-lab">${tabs.map(([id,name])=>`<option value="${id}"${id===page?' selected':''}>${name}</option>`).join('')}</select><small>${tabs.length} laboratorios</small></div><div id="experiment"></div></article>`
  $('#que-lab').onchange=e=>{location.hash=e.target.value}
  const panel=$('#experiment')
  if(Object.hasOwn(hardware,page)){
    const [,mount,lessonId]=hardware[page]
    mount(panel)
    panel.insertAdjacentHTML('beforeend',link(lessonId))
  }else if(page==='lab'){
    panel.innerHTML=`<h2>Un byte, ocho interruptores</h2><p>Pulsa los bits y suma los pesos de las posiciones activas. Compara el resultado en decimal y hexadecimal.</p><aside id="bits"></aside><h3 id="reto" role="status"></h3><button id="reset" class="btn">Reiniciar</button> <a href="#01.03">Estudiar bits y bytes →</a>`
    bits(0)
    $('#reset').onclick=()=>bits(0)
  }else if(page==='python'){
    panel.innerHTML='<h2>Calculadora de rutas</h2><p>Modifica la distancia y el tiempo para calcular tu velocidad media. Como reto, convierte también el resultado a metros por segundo dividiéndolo por 3,6.</p><section id="editor"></section><h2>Ejemplos editables</h2>'+ids.filter(id=>id.startsWith('09.')).map(link).join('')
    editor('def velocidad(km, minutos):\n    if minutos <= 0:\n        return "El tiempo debe ser positivo"\n    return km * 60 / minutos\n\nprint(velocidad(45, 90))','ruta')
  }else if(page==='texto'){
    panel.innerHTML=`<h2>¿Cuánto ocupa un texto?</h2><label for="sample">Texto de prueba</label><input id="sample" maxlength="64" value="años"><p id="size" aria-live="polite"></p><aside id="bytes"></aside><p>Compara «a», «ñ» y «🚲». Cada tarjeta muestra un punto de código y sus bytes en hexadecimal. Una letra visible puede combinar varios puntos de código.</p><a href="#01.04">Estudiar codificación →</a>`
    const input=$('#sample')
    input.oninput=()=>{
      const encoder=new TextEncoder()
      $('#size').textContent=Array.from(input.value).length+' puntos de código · '+encoder.encode(input.value).length+' bytes'
      $('#bytes').replaceChildren()
      for(const char of input.value){
        const item=document.createElement('div')
        item.textContent=char+'  '+Array.from(encoder.encode(char),n=>n.toString(16).padStart(2,'0').toUpperCase()).join(' ')
        $('#bytes').append(item)
      }
    }
    input.oninput()
  }else sortLab(panel)
}
function sortLab(panel){
  panel.innerHTML=`<h2>Ordenar paso a paso</h2><p>Compara burbuja y selección con los mismos datos. Las barras oscuras señalan las dos posiciones que se van a comparar.</p>
  <select aria-label="Algoritmo"><option>Burbuja</option><option>Selección</option></select>
  <div id="bars"></div><p id="stats" aria-live="polite"></p>
  <div class="actions"><button class="btn" id="step">Paso siguiente</button><button id="play">Reproducir</button><button id="again">Reiniciar</button><button id="mix">Otros datos</button></div>
  <p id="hint"></p><a href="#12.04">Estudiar ordenación elemental →</a>`
  let initial=[6,3,7,2,8,1,5,4],a,steps,frame,timer,comparisons,swaps
  function swap(i,j){[a[i],a[j]]=[a[j],a[i]];swaps++}
  function* sequence(selection){
    if(selection){
      for(let i=0;i<a.length-1;i++){
        let min=i
        for(let j=i+1;j<a.length;j++){
          yield [min,j]
          comparisons++
          if(a[j]<a[min])min=j
        }
        if(i!==min)swap(i,min)
      }
    }else{
      for(let end=a.length-1;end>0;end--){
        const before=swaps
        for(let j=0;j<end;j++){
          yield [j,j+1]
          comparisons++
          if(a[j]>a[j+1])swap(j,j+1)
        }
        if(before===swaps)break
      }
    }
  }
  function pause(){clearInterval(timer);timer=null;$('#play').textContent='Reproducir'}
  cleanup=pause
  function step(){
    frame=steps.next()
    $('#bars').innerHTML=a.map((n,i)=>`<div class="${frame.value?.includes(i)?'marked':''}" style="height:${n*12}%">${n}</div>`).join('')
    $('#stats').textContent=(frame.done?'Ordenado · ':'')+comparisons+' comparaciones · '+swaps+' intercambios'
    $('#play').disabled=$('#step').disabled=frame.done
    if(frame.done)pause()
  }
  function reset(){
    pause()
    comparisons=swaps=0
    a=initial.slice()
    const selection=$('#experiment select').selectedIndex
    $('#hint').textContent=selection?'Selección busca el menor elemento pendiente y lo coloca al principio de la parte sin ordenar.':'Burbuja intercambia vecinos desordenados. Al final de cada pasada, el mayor pendiente queda colocado.'
    steps=sequence(selection)
    step()
  }
  $('#experiment select').onchange=$('#again').onclick=reset
  $('#step').onclick=()=>{pause();step()}
  $('#play').onclick=()=>{if(timer)return pause();timer=setInterval(step,420);$('#play').textContent='Pausar'}
  $('#mix').onclick=()=>{
    for(let i=initial.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1))
      ;[initial[i],initial[j]]=[initial[j],initial[i]]
    }
    reset()
  }
  reset()
}
