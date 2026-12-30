// Ejecuta el código de cada artículo con el Skulpt de la página y con Python 3, y resuelve los ejercicios.
// Uso: node src/secciones/como-funciona/ejecutar.mjs [id…] [--salidas]. Necesita python3 y haber ejecutado antes node build.mjs.
import {readFileSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import vm from 'node:vm'
const html=readFileSync('index.html','utf8'),script=html.split('<script>')[1].split('</script>')[0]
const {datosSecciones,workerSource,faModulos,faAcierta}=new Function(script.slice(0,script.indexOf('const $=s=>document.querySelector(s)'))+'\nreturn {datosSecciones,workerSource,faModulos,faAcierta}')()
const datos=datosSecciones['como-funciona'],args=process.argv.slice(2),ver=args.includes('--salidas'),elegidos=args.filter(a=>!a.startsWith('--'))
let fallos=0
const mal=(id,m)=>{fallos++;console.log('✗',id,m)}
const skulpt=codigo=>new Promise(resolve=>{
  const s={console,setImmediate,setTimeout,clearTimeout,Date,Math,postMessage:m=>{if(typeof m?.text==='string')resolve(m)}}
  s.self=s.window=s.globalThis=s
  vm.createContext(s);vm.runInContext(workerSource,s)
  s.extra=Object.fromEntries(Object.entries(faModulos).map(([n,x])=>['src/lib/'+n+'.py',x]))
  vm.runInContext('Object.assign(Sk.builtinFiles.files,extra)',s)
  s.onmessage({data:codigo})
})
const python=codigo=>{const r=spawnSync('python3',['-I','-'],{input:codigo,encoding:'utf8',timeout:20000});return r.stdout+r.stderr}
let largas=0,total=0
for(const [id,a] of Object.entries(datos)){
  if(elegidos.length&&!elegidos.includes(id))continue
  const s=await skulpt(a.codigo.src),p=python(a.codigo.src)
  if(s.error||s.text.trim()!==p.trim())mal(id,`salida distinta.\n--- Skulpt\n${s.text}\n--- Python\n${p}`)
  else if(ver)console.log('==',id+'\n'+p)
  const r=python(a.ejercicio.py).trim()
  if(!faAcierta(r,a.ejercicio))mal(id,`el ejercicio da ${r} y la respuesta es ${a.ejercicio.r}`)
  for(const [tipo,destino] of a.practica.map(([,u])=>u.split('/')))if(destino&&!datosSecciones[tipo]?.[destino])mal(id,`no existe ${tipo}/${destino}`)
  for(const [,o,i] of a.test){total++;if(o.every((x,j)=>j===i||x.length<o[i].length))largas++}
}
console.log(`En ${largas} de ${total} preguntas la respuesta correcta es la más larga.`)
console.log(fallos?fallos+' fallos':'Todo correcto')
process.exitCode=fallos?1:0
