import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {Script} from 'node:vm'
const html=readFileSync('index.html','utf8')
const script=html.split('<script>')[1].split('</script>')[0]
new Script(script)
const {buscar,indiceBusqueda,explicaError,blocks,routes,secciones,datosSecciones,ampliadas,fichas,schedule,pathToE,experimentLinks,hardware,traceWord,machines,compileExpression,sqlExamples,gridCount,verdict,balance,routePolicy,movingMean,trainLinear,projectCube,altitude,qubitState}=new Function(
  script.slice(0,script.indexOf('const $=s=>document.querySelector(s)'))+
  '\nreturn {buscar,indiceBusqueda,explicaError,blocks,routes,secciones,datosSecciones,ampliadas,fichas,schedule,pathToE,experimentLinks,hardware,traceWord,machines,compileExpression,sqlExamples,gridCount,verdict,balance,routePolicy,movingMean,trainLinear,projectCube,altitude,qubitState}')()
const ids=new Set(blocks.flatMap(b=>b.topics.map(t=>t.id)))
assert.equal(ids.size,300)
assert.equal(Object.keys(fichas).length,240)
// Los bloques del 25 en adelante solo tienen formato ampliado y se publican completos.
for(const b of blocks.filter(b=>b.id>'24'))assert([0,b.topics.length].includes(b.topics.filter(t=>ampliadas[t.id]).length),b.id)
for(const [id,f] of Object.entries(ampliadas)){
  assert(ids.has(id),id)
  for(const k of ['minutos','clave','objetivos','requiere','abre','desarrollo','formal','ejemplo','codigo','ejercicios','reto','practica','errores','test','fuentes'])assert(f[k],id+' sin '+k)
  for(const other of [...f.requiere,...f.abre,...[...JSON.stringify(f).matchAll(/\[\[(\d\d\.\d\d)\]\]/g)].map(m=>m[1])])assert(ids.has(other),id+' enlaza '+other)
  assert(f.ejercicios.length>=3&&f.reto.casos.length&&f.test.length>=5,id)
  for(const [question,options,correct,reason] of f.test){
    assert(question&&reason&&options[correct],id)
    assert.equal(new Set(options).size,options.length,id)
  }
  for(const [,url] of f.fuentes)assert(url.startsWith('https://'),id+' '+url)
}
// Ninguna ficha puede pedirse a sí misma a través de sus conocimientos previos.
const visto={}
const seguir=(id,camino)=>{
  assert(visto[id]!==1,'Conocimientos previos en círculo: '+[...camino,id].join(' → '))
  if(visto[id])return
  visto[id]=1
  ampliadas[id]?.requiere.forEach(otra=>seguir(otra,[...camino,id]))
  visto[id]=2
}
Object.keys(ampliadas).forEach(id=>seguir(id,[]))
for(const [id,[idea,practice,question,opts,index,reason]] of Object.entries(fichas)){
  assert(ids.has(id),id)
  assert([idea,practice,question,reason,...opts].every(x=>x?.trim()),id)
  assert.equal(new Set(opts).size,3,id)
  assert(opts[index],id)
}
for(const [id,lab] of Object.entries(experimentLinks))assert(fichas[id]&&hardware[lab])
assert.deepEqual(schedule([6,3,2],Infinity).wait,[0,6,9])
assert.deepEqual(schedule([6,3,2],2).finish,[11,9,6])
const edges=[['A','E',9],['A','B',1],['B','E',2]]
assert.equal(pathToE(edges,true).cost,3)
assert.equal(pathToE(edges,false).cost,9)
assert.deepEqual(traceWord(machines[0],'101'),[0,1,1,0])
assert.deepEqual(traceWord(machines[1],'001'),[0,1,1,2])
assert.throws(()=>traceWord(machines[1],'01a'))
for(const [source,value] of [['2+3*4',14],['(2+3)*4',20],['8-3-2',3],['8-(3-2)',7]]){
  assert.deepEqual(compileExpression(source).steps.at(-1).stack,[value])
}
for(const source of ['','2+*4','(3','1 2','(4))'])assert.throws(()=>compileExpression(source))

assert.equal(gridCount(640,200,20),3)
assert.equal(gridCount(639,200,20),2)
assert.equal(verdict(60,60,true),false)
assert.equal(verdict(60,60,false),true)
assert.equal(balance(8,2,6,false,10).at(-1).queueA,20)
assert.equal(balance(8,2,6,true,10).at(-1).done,80)
assert.equal(balance(8,3,3,false,5).at(-1).done,30)
for(const role of ['propietaria','colaboradora','visitante','desconocido']){
  for(const shared of [false,true]){
    assert.equal(routePolicy(role,shared,'eliminar'),role==='propietaria')
    assert.equal(routePolicy(role,shared,'editar'),['propietaria','colaboradora'].includes(role))
    assert.equal(routePolicy(role,shared,'leer'),['propietaria','colaboradora'].includes(role)||(role==='visitante'&&shared))
    assert.equal(routePolicy(role,shared,'otra'),false)
  }
}
assert.deepEqual(movingMean([12,18,30,6],3),[null,null,20,18])
assert.equal(trainLinear(0.1,0).loss,9)
assert(trainLinear(0.1,40).loss<0.000001)
assert.equal(trainLinear(0.5,2).w,0)
assert.deepEqual(projectCube(30,20,6,false).map(p=>p.slice(0,2)),projectCube(30,20,12,false).map(p=>p.slice(0,2)))
assert(projectCube(0,0,4,true)[7][0]>projectCube(0,0,8,true)[7][0])
assert(Math.abs(altitude(1,0,1.2).at(-1)-9)<0.001)
for(const [gates,p] of [['',0],['H',0.5],['HH',0],['XHH',1],['XX',0]]){
  const {a,b,p1}=qubitState(gates)
  assert(Math.abs(a*a+b*b-1)<1e-10)
  assert.equal(p1,p)
}
const {default:initSqlJs}=await import('./vendor/sql-asm.js')
let output
const worker={}
new Function('self','initSqlJs','postMessage',readFileSync('src/sql-worker.js','utf8'))(
  worker,initSqlJs,({text})=>{output=text})
for(const [query,re] of [
  [sqlExamples.Filtro,/4 \| 42/],
  [sqlExamples.Totales,/Sol \| 0 \| 0/],
  [sqlExamples.Acumulados,/35 \| 55/],
  [sqlExamples.Transacción,/50[\s\S]*20/],
  [sqlExamples.Índice,/distancia/],
  ['INSERT INTO rutas VALUES (9,99,12)',/FOREIGN KEY/]
]){
  output=undefined
  await worker.onmessage({data:query})
  assert.match(output,re)
}
for(const [name,datos] of Object.entries(datosSecciones)){
  assert(secciones[name]?.menu&&secciones[name].pintar,'La sección '+name+' no se ha registrado')
  const file=new URL('src/secciones/'+name+'/comprobar.mjs',import.meta.url)
  if(existsSync(file))await (await import(file)).default({datos,blocks,routes,ids,assert})
  console.log('Sección',name,'verificada.')
}
// El buscador encuentra palabras que no están en los títulos, sin confundir «git» con «digital».
const busca=q=>buscar(indiceBusqueda,q).map(r=>r.href)
assert(busca('dijkstra').includes('12.07')&&busca('quicksort').length&&busca('deadlock').includes('07.07'))
assert.equal(busca('búsqueda binaria')[0],'12.03')
assert.equal(busca('12.0').length,9)
assert(!busca('git').includes('05.01')&&!busca('zzzz').length)
assert.match(explicaError("IndexError: list index out of range on line 2"),/^Línea 2\. /)
assert.equal(explicaError('10'),'')
console.log(Object.keys(fichas).length,'fichas y',Object.keys(ampliadas).length,'ampliadas verificadas. Pruebas de laboratorios superadas.')
