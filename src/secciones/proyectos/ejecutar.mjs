// Comprueba los proyectos guiados: estructura, enlaces, pasos con el Skulpt de la página y con Python 3, y la parte del ordenador.
// Uso: node src/secciones/proyectos/ejecutar.mjs [id…] [--salidas]. Necesita python3 y haber ejecutado antes node build.mjs.
import {readFileSync,readdirSync,mkdtempSync,writeFileSync,rmSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import path from 'node:path'
import vm from 'node:vm'
const html=readFileSync('index.html','utf8'),script=html.split('<script>')[1].split('</script>')[0]
const datos=new Function(script.slice(0,script.indexOf('const $=s=>document.querySelector(s)'))+
  '\nreturn {blocks,routes,workerSource,faBloques,faPruebas,faModulos,poner:(t)=>{globalThis.title=id=>{const x=t.find(x=>x.id===id);if(!x)throw Error("No existe la ficha "+id);return x.name}}}')()
datos.poner(datos.blocks.flatMap(b=>b.topics))
const c=vm.createContext({}),proyectos={}
c.dato=(id,p)=>{if(proyectos[id])throw Error('Repetido '+id);proyectos[id]=p}
for(const f of readdirSync('src/secciones/proyectos/datos').filter(f=>f.endsWith('.js')).sort())vm.runInContext(readFileSync('src/secciones/proyectos/datos/'+f,'utf8'),c,{filename:f})
const args=process.argv.slice(2),ver=args.includes('--salidas'),elegidos=args.filter(a=>!a.startsWith('--'))
let fallos=0
const mal=(id,m)=>{fallos++;console.log('✗',id,m)}
function skulpt(codigo){
  return new Promise(resolve=>{
    const s={console,setImmediate,setTimeout,clearTimeout,Date,Math,postMessage:m=>{if(typeof m?.text==='string')resolve(m)}}
    s.self=s.window=s.globalThis=s
    vm.createContext(s);vm.runInContext(datos.workerSource,s)
    s.extra=Object.fromEntries(Object.entries(datos.faModulos).map(([n,x])=>['src/lib/'+n+'.py',x]))
    vm.runInContext('Object.assign(Sk.builtinFiles.files,extra)',s)
    s.onmessage({data:codigo})
  })
}
const python=codigo=>{const r=spawnSync('python3',['-I','-'],{input:codigo,encoding:'utf8',timeout:20000});return r.stdout+r.stderr}
const palabras=x=>typeof x==='string'?x.split(/\s+/).filter(Boolean).length:Array.isArray(x)?x.reduce((s,y)=>s+palabras(y),0):x&&typeof x==='object'?Object.entries(x).reduce((s,[k,v])=>s+(['codigo','src','solucion','plantilla','casos','prueba','orden','figura'].includes(k)?0:palabras(v)),0):0
const rutas=datos.routes.map(r=>r[0]),cubiertas=Object.values(proyectos).map(p=>p.ruta).filter(Boolean)
for(const r of rutas)if(cubiertas.filter(x=>x===r).length!==1)mal('rutas','«'+r+'» tiene '+cubiertas.filter(x=>x===r).length+' proyectos')
for(const [id,p] of Object.entries(proyectos)){
  if(elegidos.length&&!elegidos.includes(id))continue
  for(const k of ['titulo','resumen','horas','archivo','requiere','encargo','decision','pasos','demo','ordenador','memoria','rubrica','seguir'])if(!p[k])mal(id,'sin '+k)
  if(p.ruta&&!rutas.includes(p.ruta))mal(id,'ruta desconocida')
  if(p.rubrica.reduce((s,r)=>s+r[1],0)!==10)mal(id,'la rúbrica no suma 10')
  try{
    for(const f of [...p.requiere,...p.pasos.flatMap(s=>s.fichas)])title(f)
    const texto=datos.faBloques([p.resumen,p.encargo,p.decision.p,p.decision.respuesta,p.demo.p,p.demo.observa,p.memoria,p.seguir,...p.pasos.flatMap(s=>[s.t,s.p,s.pista,s.comentario]),...p.ordenador.flatMap(o=>[o.t,o.p,o.comprueba])].flat(3).filter(Boolean)).replace(/<code>.*?<\/code>/gs,'')
    if(/\*\*|undefined|\[\[|\[object/.test(texto))mal(id,'marca sin cerrar: '+texto.match(/.{0,40}(\*\*|undefined|\[\[|\[object).{0,20}/)[0])
  }catch(e){mal(id,e.message)}
  if(/—|–/.test(JSON.stringify(p)))mal(id,'raya larga')
  let antes=''
  for(const [i,s] of p.pasos.entries()){
    for(const k of ['t','fichas','p','plantilla','solucion','casos','pista','comentario'])if(!s[k])mal(id,`paso ${i+1} sin ${k}`)
    const pruebas=datos.faPruebas(s.casos),todo=`@@${s.casos.length}/${s.casos.length}`
    for(const [donde,texto] of [['Skulpt',(await skulpt(antes+s.solucion+pruebas)).text],['Python',python(antes+s.solucion+pruebas)]])if(!texto.includes(todo))mal(id,`paso ${i+1} en ${donde}:\n${texto}`)
    const vacia=await skulpt(antes+s.plantilla+pruebas)
    if(vacia.error||vacia.text.includes(todo))mal(id,`plantilla del paso ${i+1}:\n${vacia.text}`)
    antes+=s.solucion.trimEnd()+'\n\n\n'
  }
  const a=await skulpt(antes+p.demo.src),b=python(antes+p.demo.src)
  if(a.error||a.text.trim()!==b.trim())mal(id,`demo distinta.\n--- Skulpt\n${a.text}\n--- Python\n${b}`)
  if(ver)console.log(b)
  // La parte del ordenador se ejecuta entera, en orden y en una carpeta temporal.
  const dir=mkdtempSync(path.join(tmpdir(),'proyecto-'))
  writeFileSync(path.join(dir,p.archivo),antes)
  for(const o of p.ordenador){
    if(o.src)writeFileSync(path.join(dir,o.archivo),o.src)
    if(!o.prueba){if(o.src)mal(id,`«${o.t}» sin prueba`);continue}
    const r=spawnSync('bash',['-euo','pipefail','-c',o.prueba()],{cwd:dir,encoding:'utf8',timeout:60000})
    if(r.status!==0)mal(id,`«${o.t}» falla (${r.status??r.signal}):\n${r.stdout}${r.stderr}`)
    else if(ver)console.log('--- '+o.t+'\n'+r.stdout)
  }
  rmSync(dir,{recursive:true,force:true})
  console.log('·',id,p.pasos.length,'pasos,',palabras(p),'palabras')
}
console.log(fallos?fallos+' fallos':'Todo correcto');process.exit(fallos?1:0)
