import {readFileSync, writeFileSync} from 'node:fs'
const read = file => readFileSync(file,'utf8')
const plan=read('PLAN_INFORMATICA.md')
const blocks=[]
let area
for(const line of plan.split('\n')){
  if(/^## [IV]+\./.test(line)) area=line.slice(3)
  const block=line.match(/^### (\d\d)\. (.+)$/)
  if(block) blocks.push({id:block[1],name:block[2],area,topics:[]})
  const topic=line.match(/^- \[.\] (\d\d\.\d\d) (.+)$/)
  if(topic) blocks.at(-1).topics.push({id:topic[1],name:topic[2]})
}
const routes=plan.split('## Rutas de aprendizaje')[1].split('## Academia')[0].split('\n').filter(l=>l.startsWith('| ')).slice(1).map(l=>l.split('|').slice(1,4).map(x=>x.trim()))
if(blocks.length!==24 || blocks.some(b=>b.topics.length!==10)||routes.length!==12) throw Error('Revisa el formato del plan')
writeFileSync('index.html',`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Informática · Grado autodidacta</title>
<style>${read('src/style.css')}</style><body><header></header><main></main><footer>Grado autodidacta · Informática e Ingeniería del Software</footer>
<script>const {blocks,routes}=${JSON.stringify({blocks,routes})}
${read('src/fichas.js')}
${read('src/fase3.js')}
${read('src/hardware.js')}
${read('src/fase4.js')}
${read('src/experimentos.js')}
${read('src/fase5.js')}
${read('src/lenguajes.js')}
${read('src/fase6.js')}
${read('src/ingenieria.js')}
${read('src/fase7.js')}
${read('src/especializacion.js')}
const sqlSource=${JSON.stringify('/*'+read('vendor/LICENSE-sql.js.txt')+'*/\n'+read('vendor/sql-asm.js')+'\n'+read('src/sql-worker.js')).replaceAll('<','\\u003c')}
const workerSource=${JSON.stringify('/*'+read('vendor/LICENSE-skulpt')+'*/\n'+read('vendor/skulpt.min.js')+'\n'+read('vendor/skulpt-stdlib.js')+'\n'+read('src/worker.js')).replaceAll('<','\\u003c')}
${read('src/labs.js')}
${read('src/app.js')}</script></body></html>`)
