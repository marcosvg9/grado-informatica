// Ejecuta todo el Python de las fichas con el intérprete de la página y con Python 3, resuelve los ejercicios y prueba los retos.
// Uso: node herramientas/validar-fichas.mjs [NN …] [--salidas]. Sin números revisa los 30 bloques. Necesita python3.
import {readFileSync,readdirSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import vm from 'node:vm'
const leer=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8')
const topics=[...leer('PLAN_INFORMATICA.md').matchAll(/^- \[.\] (\d\d\.\d\d) (.+)$/gm)].map(([,id,name])=>({id,name}))
const title=id=>{const t=topics.find(t=>t.id===id);if(!t)throw Error('No existe la ficha '+id);return t.name}
const c=vm.createContext({console,key:'x',localStorage:{getItem:()=>null},topics,ids:[],title})
vm.runInContext(leer('src/ampliadas.js')+'\nObject.assign(globalThis,{ampliadas,faBloques,faPruebas,faModulos})',c)
c.nuevoBloque=()=>{}
const args=process.argv.slice(2),ver=args.includes('--salidas'),pedidos=args.filter(a=>/^\d\d$/.test(a))
for(const f of readdirSync(new URL('../src/bloques',import.meta.url)).sort())
  if(/^\d\d\.js$/.test(f)&&(!pedidos.length||pedidos.includes(f.slice(0,2))))vm.runInContext(leer('src/bloques/'+f),c,{filename:f})

const motor=new vm.Script(leer('vendor/skulpt.min.js')+'\n'+leer('vendor/skulpt-stdlib.js')+'\n'+leer('src/worker.js'))
const modulos=Object.fromEntries(Object.entries(c.faModulos).map(([n,s])=>['src/lib/'+n+'.py',s]))
const enPagina=data=>new Promise(resolve=>{
  const s={console,setImmediate,setTimeout,clearTimeout,Date,Math,extra:modulos,postMessage:m=>{if(typeof m?.text==='string')resolve(m)}}
  s.self=s.window=s.globalThis=s
  vm.createContext(s);motor.runInContext(s)
  vm.runInContext('Object.assign(Sk.builtinFiles.files,extra)',s)
  s.onmessage({data})
})
const enPython=codigo=>{const r=spawnSync('python3',['-I','-c',codigo],{encoding:'utf8',cwd:tmpdir(),timeout:20000});return r.status?'ERROR '+r.stderr:r.stdout.trim()}

let fallos=0
const mal=(id,m)=>{fallos++;console.log('✗',id,m)}
for(const [id,f] of Object.entries(c.ampliadas)){
  const todo=[f.clave,...f.desarrollo.flatMap(s=>[s.t,...[].concat(s.p)]),...f.formal.flatMap(x=>[x.n,x.f,x.d]),...[].concat(f.ejemplo.p,f.ejemplo.fin||[]),...f.ejercicios.flatMap(e=>[e.p,e.pista].concat(e.sol)),...[].concat(f.practica),...f.errores.flat(),...f.test.flatMap(q=>[q[0],...q[1],q[3]])]
  try{
    const marca=c.faBloques(todo).replace(/<code>.*?<\/code>/gs,'').match(/.{0,40}(\*\*|undefined|NaN|\[\[).{0,20}/)
    if(marca)mal(id,'marca sin cerrar: '+marca[0])
  }catch(e){mal(id,e.message)}
  if(/—|–/.test(JSON.stringify(f)))mal(id,'raya larga en el texto')
  f.ejemplo.traza?.filas.forEach((r,i)=>{if(r.length!==f.ejemplo.traza.cab.length)mal(id,'fila '+(i+1)+' de la traza')})
  for(const [i,x] of f.codigo.entries()){
    const r=await enPagina(x.src),real=enPython(x.src)
    if(r.error)mal(id,`código ${i+1}: ${r.text}`)
    else if(real!==r.text.trim())mal(id,`código ${i+1} distinto en Python:\n${real}\n--- en la página\n${r.text}`)
    if(ver)console.log(`--- ${id} código ${i+1}\n${r.text}`)
  }
  for(const [i,e] of f.ejercicios.entries()){
    if(!e.py){mal(id,`ejercicio ${i+1} sin py`);continue}
    const v=enPython(e.py)
    if(typeof e.r==='number'?v===''||!(Math.abs(Number(v)-e.r)<=(e.tol||0)+1e-9):v!==e.r)mal(id,`ejercicio ${i+1}: la ficha dice ${e.r} y Python ${v}`)
  }
  const n=f.reto.casos.length,pruebas=c.faPruebas(f.reto.casos),todas=`@@${n}/${n}`
  const s=await enPagina(f.reto.solucion+pruebas),p=await enPagina(f.reto.plantilla+pruebas)
  if(!s.text.includes(todas))mal(id,'la solución del reto no pasa:\n'+s.text)
  if(p.error||p.text.includes(todas))mal(id,'la plantilla del reto falla o pasa sin hacer nada:\n'+p.text)
}
console.log(Object.keys(c.ampliadas).length+' fichas revisadas. '+(fallos?fallos+' fallos.':'Todo correcto.'))
process.exit(fallos?1:0)
