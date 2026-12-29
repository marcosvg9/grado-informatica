import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Script} from 'node:vm'
const html=readFileSync('index.html','utf8')
const script=html.split('<script>')[1].split('</script>')[0]
new Script(script)
const {blocks,fichas,schedule,pathToE,experimentLinks,hardware}=new Function(
  script.slice(0,script.indexOf('const $=s=>document.querySelector(s)'))+
  '\nreturn {blocks,fichas,schedule,pathToE,experimentLinks,hardware}')()
const ids=new Set(blocks.flatMap(b=>b.topics.map(t=>t.id)))
assert.equal(ids.size,240)
assert(Object.keys(fichas).length>=110)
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
console.log(Object.keys(fichas).length,'fichas verificadas. Grafos y planificación correctos.')
