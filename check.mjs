import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Script} from 'node:vm'
const html=readFileSync('index.html','utf8')
const script=html.split('<script>')[1].split('</script>')[0]
new Script(script)
const {blocks,fichas,schedule,pathToE,experimentLinks,hardware,traceWord,machines,compileExpression,sqlExamples}=new Function(
  script.slice(0,script.indexOf('const $=s=>document.querySelector(s)'))+
  '\nreturn {blocks,fichas,schedule,pathToE,experimentLinks,hardware,traceWord,machines,compileExpression,sqlExamples}')()
const ids=new Set(blocks.flatMap(b=>b.topics.map(t=>t.id)))
assert.equal(ids.size,240)
assert(Object.keys(fichas).length>=150)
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
console.log(Object.keys(fichas).length,'fichas verificadas. Pruebas de laboratorios superadas.')
