// ---------- Editor de código ----------
// Colorea el código, sangra con el tabulador y mantiene la sangría al pulsar Intro. Escape y después Tab salen del editor.
const edPalabras={
  python:/^(?:and|as|assert|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|not|or|pass|raise|return|try|while|with|yield|True|False|None)$/,
  sql:/^(?:select|from|where|group|by|order|having|join|left|inner|on|as|and|or|not|null|insert|into|values|update|set|delete|create|table|index|view|primary|key|foreign|references|begin|commit|rollback|with|over|partition|limit|distinct|case|when|then|else|end|explain|query|plan|desc|asc|in|is|like|between|union|all|check|unique|default|integer|text|real)$/i,
  js:/^(?:async|await|break|case|catch|class|const|continue|default|delete|do|else|export|extends|false|finally|for|function|if|import|in|instanceof|let|new|null|of|return|static|super|switch|this|throw|true|try|typeof|undefined|var|void|while|yield)$/
}
const edTrozos={
  python:/(#[^\n]*)|("""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(\b\d[\w.]*)|([\p{L}_][\p{L}\p{N}_]*)/gu,
  sql:/(--[^\n]*)|('(?:''|[^'])*'?)|(\b\d[\w.]*)|([\p{L}_][\p{L}\p{N}_]*)/gu,
  js:/(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|(`(?:\\.|[^`\\])*`?|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(\b\d[\w.]*)|([\p{L}_$][\p{L}\p{N}_$]*)/gu
}
function edColorear(codigo,lenguaje='python'){
  let html='',fin=0
  for(const m of codigo.matchAll(edTrozos[lenguaje])){
    const clase=m[1]?'c-nota':m[2]?'c-texto':m[3]?'c-numero':edPalabras[lenguaje].test(m[4])?'c-clave':/^\s*\(/.test(codigo.slice(m.index+m[0].length,m.index+m[0].length+3))?'c-funcion':''
    html+=faEscapar(codigo.slice(fin,m.index))+(clase?`<span class="${clase}">${faEscapar(m[0])}</span>`:faEscapar(m[0]))
    fin=m.index+m[0].length
  }
  return html+faEscapar(codigo.slice(fin))
}
function editorComodo(campo,lenguaje='python'){
  const caja=document.createElement('div'),fondo=document.createElement('pre')
  caja.className='ed';fondo.className='ed-fondo';fondo.setAttribute('aria-hidden','true')
  campo.replaceWith(caja);caja.append(fondo,campo)
  campo.classList.add('ed-campo');campo.wrap='off'
  const mover=()=>{fondo.scrollTop=campo.scrollTop;fondo.scrollLeft=campo.scrollLeft}
  const pintar=()=>{fondo.innerHTML=edColorear(campo.value,lenguaje)+'\n';mover()}
  // Quien cambia campo.value desde el código no tiene que avisar.
  const original=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value')
  Object.defineProperty(campo,'value',{configurable:true,get(){return original.get.call(this)},set(v){original.set.call(this,v);pintar()}})
  campo.addEventListener('input',pintar)
  campo.addEventListener('scroll',mover)
  const sangria=lenguaje==='python'?'    ':'  '
  // insertText conserva Deshacer. setRangeText es la alternativa si el navegador no lo admite.
  const poner=(texto,a,b)=>{
    campo.setSelectionRange(a,b)
    if(!document.execCommand(texto?'insertText':'delete',false,texto)){campo.setRangeText(texto,a,b,'end');campo.dispatchEvent(new Event('input'))}
  }
  let salir=false
  campo.addEventListener('blur',()=>{salir=false})
  campo.addEventListener('keydown',e=>{
    if(e.key==='Escape'){salir=true;return}
    const tab=e.key==='Tab'&&!salir&&!e.ctrlKey&&!e.altKey&&!e.metaKey
    if(e.key!=='Tab'&&e.key!=='Shift')salir=false
    const v=campo.value,a=campo.selectionStart,b=campo.selectionEnd,linea=v.lastIndexOf('\n',a-1)+1
    if(tab){
      e.preventDefault()
      if(a===b&&!e.shiftKey)return poner(sangria.slice((a-linea)%sangria.length),a,b)
      const fin=v.indexOf('\n',b>a&&v[b-1]==='\n'?b-1:b),hasta=fin<0?v.length:fin
      const antes=v.slice(linea,hasta),despues=antes.split('\n').map(l=>e.shiftKey?l.replace(new RegExp('^ {1,'+sangria.length+'}'),''):l&&sangria+l).join('\n')
      if(antes===despues)return
      poner(despues,linea,hasta)
      if(a===b){const x=Math.max(linea,a-(antes.length-despues.length));campo.setSelectionRange(x,x)}
      else campo.setSelectionRange(linea,linea+despues.length)
    }else if(e.key==='Enter'&&!e.ctrlKey&&!e.metaKey&&!e.isComposing){
      const previa=v.slice(linea,a),mas=lenguaje==='python'?/:\s*(#.*)?$/:/[{([]\s*$/
      const espacios=previa.match(/^ */)[0]+(mas.test(previa)?sangria:'')
      if(!espacios)return
      e.preventDefault();poner('\n'+espacios,a,b)
    }
  })
  pintar()
}

// Explica en español los errores de Python más corrientes. Se muestra debajo del mensaje original, que también conviene aprender a leer.
const edErrores=[
  [/^IndentationError|unindent does not match|expected an indented block|unexpected indent/,'La sangría no cuadra. Las líneas de un mismo bloque empiezan en la misma columna, con cuatro espacios más que la línea que termina en dos puntos.'],
  [/^SyntaxError/,'Python no entiende cómo está escrita la línea. Revisa si faltan dos puntos, un paréntesis o unas comillas, o si la sangría no cuadra. Mira también la línea anterior.'],
  [/^NameError: name '([^']+)'/,m=>`No existe nada llamado «${m[1]}» en ese punto. Mira si está bien escrito y si se define antes de usarlo.`],
  [/^IndexError/,'Has pedido una posición que no existe. En una secuencia de n elementos, las posiciones van de 0 a n − 1.'],
  [/^KeyError: (.+?)(?: on line|$)/,m=>`El diccionario no tiene la clave ${m[1]}. Compruébala antes con «in» o usa .get().`],
  [/^ZeroDivisionError/,'Hay una división entre cero. Decide qué debe pasar cuando el divisor vale 0.'],
  [/^TypeError.*(?:unsupported operand|concatenate|must be str)/,'La operación mezcla tipos que no se combinan, como un texto y un número. Conviértelos con int(), float() o str().'],
  [/^TypeError.*(?:argument|positional)/,'La función recibe más o menos argumentos de los que espera.'],
  [/^TypeError.*not callable/,'Has puesto paréntesis detrás de algo que no es una función.'],
  [/^TypeError.*(?:not subscriptable|does not support index)/,'Has usado corchetes con un valor que no los admite. A menudo es None, el resultado de una función sin return.'],
  [/^TypeError/,'Un valor no es del tipo que necesita la operación.'],
  [/^ValueError/,'El tipo es correcto, pero el valor no sirve para esa operación.'],
  [/^AttributeError.*attribute '([^']+)'/,m=>`Ese objeto no tiene «${m[1]}». Comprueba el nombre y de qué tipo es el objeto.`],
  [/^(?:RecursionError|RangeError|InternalError)|Maximum call stack/,'La función se llama a sí misma sin parar. Revisa el caso base.'],
  [/^(?:ImportError|ModuleNotFoundError)|Módulo no disponible/,'Ese módulo no está disponible en la página.'],
  [/^TimeLimitError|exceeded run time limit/i,'El programa tarda demasiado. Suele ser un bucle que no termina.'],
  [/^AssertionError/,'Una comprobación con assert no se cumple.']
]
function explicaError(texto){
  const linea=String(texto).trimEnd().split('\n').findLast(l=>/^\w*(?:Error|Exception)\b/.test(l))
  if(!linea)return ''
  for(const [patron,explicacion] of edErrores){
    const m=linea.match(patron)
    if(!m)continue
    const n=linea.match(/on line (\d+)/)
    return (n?'Línea '+n[1]+'. ':'')+(typeof explicacion==='string'?explicacion:explicacion(m))
  }
  return ''
}
