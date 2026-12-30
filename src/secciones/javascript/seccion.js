// Prácticas de JavaScript. Las lecciones están en datos/lecciones.js y el motor, en motor.js.
const lecciones=datos.lecciones,ayudas=[
  [/^ReferenceError: Cannot access '?(\w+)/,m=>`Usas «${m[1]}» antes de la línea que lo declara con let o const.`],
  [/^ReferenceError: (\w+)|^ReferenceError: Can't find variable: (\w+)/,m=>`No existe nada llamado «${m[1]||m[2]}» en ese punto. Mira si está bien escrito y declarado.`],
  [/^TypeError: Assignment to constant|^TypeError: Attempted to assign to readonly/,()=>'Has cambiado el valor de una const. Usa let si tiene que cambiar.'],
  [/^TypeError: Cannot (?:read|set) propert|^TypeError: (?:undefined|null) is not an object/,()=>'Has pedido una propiedad de algo que vale undefined o null. Comprueba antes si existe o usa ?.'],
  [/is not a function/,()=>'Has puesto paréntesis detrás de algo que no es una función. Revisa el nombre del método.'],
  [/^SyntaxError/,()=>'JavaScript no entiende cómo está escrito. Revisa llaves, paréntesis, comas y comillas.'],
  [/^RangeError|too much recursion/,()=>'La función se llama a sí misma sin parar, o un número está fuera de lo permitido.']
]
const motor={
  lenguaje:'js',fuente:datos.motor,mensaje:(codigo,casos)=>({codigo,casos}),
  ayuda(texto){
    const linea=texto.trimEnd().split('\n').findLast(l=>/^\w*Error\b/.test(l))||''
    for(const [p,f] of ayudas){const m=linea.match(p);if(m)return f(m)}
    return ''
  }
}
const hechos=()=>leerSeccion('javascript')
const superados=(id,n=0)=>{const h=hechos()[id]||{};for(const k in h)n+=+h[k];return n}
function portada(){
  const total=lecciones.reduce((s,l)=>s+l.retos.length,0),bien=lecciones.reduce((s,l)=>s+superados(l.id),0)
  main.innerHTML=`<article class="fa js"><h1>JavaScript</h1>
  <p>Es el lenguaje que entiende el navegador. Estas ${lecciones.length} lecciones suponen que ya programas algo en Python, como en el bloque 09, y se fijan en lo que cambia. Todo se ejecuta aquí mismo.</p>
  <p><progress value="${bien}" max="${total}" aria-hidden="true"></progress> ${bien} de ${total} retos superados.</p>
  ${lecciones.map((l,i)=>{const n=superados(l.id);return `<a class="row" href="#javascript/${l.id}"><small>${String(i+1).padStart(2,'0')}</small><div>${faTexto(l.titulo)}</div><span>${n===l.retos.length?'✓ Superada':n?`${n} de ${l.retos.length} retos`:'Estudiar'} →</span></a>`}).join('')}
  <h2>Para seguir</h2><p>Con esta base puedes pasar a la página web de verdad: ${['16.04','16.05','16.06'].map(faEnlace).join(' · ')}.</p></article>`
}
function leccion(l){
  const i=lecciones.indexOf(l),sig=lecciones[i+1],h=hechos()[l.id]||{}
  main.innerHTML=`<article class="fa js"><a href="#javascript">← JavaScript</a><label>Lección ${i+1} de ${lecciones.length}</label><h1>${faTexto(l.titulo)}</h1>
  <aside class="clave"><label>Idea clave</label><p>${faTexto(l.clave)}</p></aside>
  ${faBloques(l.p)}
  <section><h2>Pruébalo</h2><p>${faTexto(l.antes)}</p><div id="js-ejemplo"></div>${faBloques(l.observa)}</section>
  <section><h2>Retos</h2>${l.retos.map((r,n)=>`<h3>${n+1}. ${faTexto(r.t)}</h3>${faBloques(r.p)}<div id="js-r${n}"></div><p class="veredicto" id="js-ok${n}" aria-live="polite">${h[n]?'<span class="bien">✓ Reto superado.</span>':''}</p><details><summary>Pista</summary><p>${faTexto(r.pista)}</p></details><details><summary><strong>Ver una solución</strong></summary>${faBloques([{codigo:r.solucion}])}</details>`).join('')}</section>
  <section><h2>Errores típicos</h2>${l.errores.map(([t,x])=>`<details><summary><strong>${faTexto(t)}</strong></summary><p>${faTexto(x)}</p></details>`).join('')}</section>
  <p class="datos">Fichas relacionadas: ${l.fichas.map(faEnlace).join(' · ')}</p>
  <p style="margin-top:40px"><a class="btn" href="#javascript${sig?'/'+sig.id:''}">${sig?'Siguiente · '+faTexto(sig.titulo):'Volver a las lecciones'} →</a></p></article>`
  const paradas=[faEditor($('#js-ejemplo'),{codigo:l.src,id:'js-'+l.id,motor})]
  l.retos.forEach((r,n)=>paradas.push(faEditor($('#js-r'+n),{codigo:r.plantilla,id:`js-${l.id}-r${n}`,casos:r.casos,motor,alAprobar(){
    const todo=hechos()
    todo[l.id]={...todo[l.id],[n]:true}
    guardarSeccion('javascript',todo)
    $('#js-ok'+n).innerHTML='<span class="bien">✓ Reto superado.</span>'
  }})))
  cleanup=()=>paradas.forEach(p=>p())
}
seccion('javascript',{
  menu:'JavaScript',orden:50,
  pintar(resto){const l=lecciones.find(l=>l.id===resto);l?leccion(l):portada()},
  ficha:id=>lecciones.filter(l=>l.fichas.includes(id)).map(l=>`<a class="row" href="#javascript/${l.id}"><small>JS</small>${faTexto(l.titulo)}<span>Practicar →</span></a>`).join('')
})
