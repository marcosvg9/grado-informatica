// Comprueba los exámenes con el Python de la página y con Python 3.
// Uso: node build.mjs && node src/secciones/examenes/validar.mjs [NN …]
import fs from 'node:fs'
import vm from 'node:vm'
import {execFileSync} from 'node:child_process'
const raiz=new URL('../../../',import.meta.url),leer=f=>fs.readFileSync(new URL(f,raiz),'utf8'),carpeta='src/secciones/examenes/datos/'
const guion=leer('index.html').split('<script>')[1].split('</script>')[0]
const {ampliadas,faPruebas,faModulos,faAcierta,faBloques,blocks}=new Function('topics','title',guion.slice(0,guion.indexOf('const $=s=>document.querySelector(s)'))+'\nreturn {ampliadas,faPruebas,faModulos,faAcierta,faBloques,blocks}')([],id=>id)
const nombres=new Set(blocks.flatMap(b=>b.topics.map(t=>t.id)))
const fuente=leer('vendor/skulpt.min.js')+'\n'+leer('vendor/skulpt-stdlib.js')+'\n'+leer('src/worker.js')
const modulos=Object.fromEntries(Object.entries(faModulos).map(([n,s])=>['src/lib/'+n+'.py',s]))
const enPagina=codigo=>new Promise(resolve=>{
  const c={console,setImmediate,setTimeout,clearTimeout,Date,Math,postMessage:m=>{if(m&&typeof m.text==='string')resolve(m.text)}}
  c.self=c;c.window=c;c.globalThis=c;c.extra=modulos
  vm.createContext(c);vm.runInContext(fuente,c);vm.runInContext('Object.assign(Sk.builtinFiles.files,extra)',c)
  c.onmessage({data:codigo})
})
const enPython=codigo=>{try{return execFileSync('python3',['-I','-c',codigo],{encoding:'utf8',cwd:'/tmp',timeout:20000,stdio:['ignore','pipe','pipe']}).trim()}catch(e){return 'ERROR '+(e.stderr||e.message)}}
const palabras=s=>new Set(String(typeof s==='string'?s:JSON.stringify(s)).toLowerCase().match(/[\p{L}\p{N}]+/gu)||[])
const parecido=(a,b)=>{const x=palabras(a),y=palabras(b),n=[...x].filter(w=>y.has(w)).length;return n/(x.size+y.size-n)}
const enFichas=Object.entries(ampliadas).flatMap(([id,f])=>f.test.map(q=>[id,q[0]]))
const pedidos=process.argv.slice(2),archivos=fs.readdirSync(new URL(carpeta,raiz)).filter(f=>/^\d\d\.js$/.test(f)&&(!pedidos.length||pedidos.includes(f.slice(0,2)))).sort()
let fallos=0
for(const archivo of archivos){
  const b=archivo.slice(0,2),mal=(q,m)=>{fallos++;console.log('✗',b,q,m)}
  let e
  vm.runInNewContext(leer(carpeta+archivo),{dato:(id,x)=>{if(id!==b)mal(id,'no coincide con el archivo');e=JSON.parse(JSON.stringify(x))}},{filename:archivo})
  const texto=(donde,...t)=>{
    let html=''
    try{html=faBloques(t.flat()).replace(/<pre.*?<\/pre>|<code>.*?<\/code>/gs,'')}catch(x){mal(donde,x.message)}
    if(/\*\*|undefined|NaN|\[\[|`|—|–/.test(html))mal(donde,'marca o raya: '+html.match(/.{0,30}(\*\*|undefined|NaN|\[\[|`|—|–).{0,20}/)[0])
  }
  if(e.test.length!==20)mal('test',e.test.length+' preguntas')
  let larga=0
  const por={}
  e.test.forEach((q,n)=>{
    const [f,p,ops,why]=q,d='test '+(n+1)
    por[f]=(por[f]||0)+1
    if(q.length!==4||!nombres.has(f)||f.slice(0,2)!==b||!Array.isArray(ops)||ops.length!==4||new Set(ops).size!==4||!why)mal(d,'mal formada')
    texto(d,p,ops,why)
    if(ops.slice(1).every(o=>o.length<ops[0].length))larga++
    for(const [id,otra] of enFichas)if(id===f&&parecido(p,otra)>.6)mal(d,`se parece a la ficha ${id}: ${otra}`)
  })
  if(Object.keys(por).length!==10||Object.values(por).some(n=>n!==2))mal('test','no hay dos por ficha')
  if(e.problemas.length<6||e.programas.length<2)mal('total','faltan problemas o programas')
  e.problemas.forEach((x,n)=>{
    const d='problema '+(n+1)
    texto(d,x.p,x.sol,x.u||'')
    if(!nombres.has(x.f)||!x.sol||!x.py)return mal(d,'incompleto')
    const v=enPython(x.py)
    if(v===''||(typeof x.r==='number'?!(Math.abs(Number(v)-x.r)<=(x.tol||0)+1e-9):v!==x.r))mal(d,`r=${x.r} y Python da ${v}`)
    if(!faAcierta(typeof x.r==='number'?String(x.r).replace('.',','):x.r,x))mal(d,'la página no acepta su propia respuesta')
  })
  for(const [n,x] of e.programas.entries()){
    const d='programa '+(n+1)
    if(!nombres.has(x.ficha)||!x.t||!x.p||!x.comentario||x.casos.length<5){mal(d,'incompleto');continue}
    texto(d,x.t,x.p,x.comentario)
    const pr=faPruebas(x.casos),todas=`@@${x.casos.length}/${x.casos.length}`
    for(const [donde,f] of [['página',enPagina],['Python 3',enPython]]){
      const s=await f(x.solucion+pr);if(!s.includes(todas))mal(d,`la solución falla en ${donde}:\n${s}`)
      const p=await f(x.plantilla+pr);if(p.includes(todas)||!p.includes('@@pruebas')||!/@@\d+\/\d+/.test(p))mal(d,`la plantilla pasa o no se ejecuta en ${donde}:\n${p}`)
    }
  }
  console.log('·',b,`${e.test.length} de test, ${e.problemas.length} problemas, ${e.programas.length} programas. La correcta es la más larga en ${larga}.`)
}
console.log(fallos?fallos+' fallos':'Todo correcto')
process.exit(fallos?1:0)
