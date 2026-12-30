import {readFileSync, writeFileSync, readdirSync, existsSync} from 'node:fs'
import vm from 'node:vm'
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
if(blocks.length!==30 || blocks.some(b=>b.topics.length!==10)||routes.length!==12) throw Error('Revisa el formato del plan')
// Evalúa los bloques ampliados y los convierte en datos. Las figuras quedan ya dibujadas.
const topics=blocks.flatMap(b=>b.topics)
const context=vm.createContext({blocks,topics,ids:[]})
vm.runInContext(read('src/ampliadas.js'),context,{filename:'src/ampliadas.js'})
context.nuevoBloque=(id,name,area,names)=>{
  const block=blocks.find(b=>b.id===id)
  if(block?.name!==name||block.topics.map(t=>t.name).join('|')!==names.join('|'))throw Error('El bloque '+id+' no coincide con el plan')
}
for(const file of readdirSync('src/bloques').filter(f=>/^\d\d\.js$/.test(f)).sort())
  vm.runInContext(read('src/bloques/'+file),context,{filename:'src/bloques/'+file})
const embed=json=>json.replaceAll('<','\\u003c').replaceAll('\u2028','\\u2028').replaceAll('\u2029','\\u2029')
const extended=embed(vm.runInContext('JSON.stringify(ampliadas)',context))
// Secciones: una carpeta en src/secciones por cada una. Ver src/secciones/LEEME.md.
const sections=readdirSync('src/secciones',{withFileTypes:true}).filter(d=>d.isDirectory()).map(({name})=>{
  const dir='src/secciones/'+name+'/',data={}
  context.dato=(id,value)=>{
    if(Object.hasOwn(data,id))throw Error('Dato repetido en '+name+': '+id)
    data[id]=value
  }
  if(existsSync(dir+'datos'))for(const file of readdirSync(dir+'datos').filter(f=>f.endsWith('.js')).sort())
    vm.runInContext('{'+read(dir+'datos/'+file)+'\n}',context,{filename:dir+'datos/'+file})
  return {name,data,css:existsSync(dir+'estilo.css')?read(dir+'estilo.css'):'',js:`datosSecciones[${JSON.stringify(name)}]=${embed(JSON.stringify(data))}\n;(datos=>{\n${read(dir+'seccion.js')}\n})(datosSecciones[${JSON.stringify(name)}])`}
})
// Índice del buscador: fichas, casos, proyectos y laboratorios.
const lista=x=>typeof x==='string'?[x]:Array.isArray(x)?x.flatMap(lista):x&&typeof x==='object'?Object.entries(x).flatMap(([k,v])=>['figura','src','codigo','solucion','plantilla','casos','fuentes','py','orden'].includes(k)?[]:lista(v)):[]
const documentos=Object.entries(JSON.parse(vm.runInContext('JSON.stringify(ampliadas)',context))).map(([id,f])=>({
  href:id,titulo:topics.find(t=>t.id===id).name,apartados:[...f.desarrollo.map(s=>s.t),...f.formal.map(x=>x.n),f.ejemplo.t,f.reto.t],texto:lista(f).join(' ')}))
for(const s of sections){
  const uno=(id,x,apartados)=>documentos.push({href:s.name+'/'+id,titulo:x.titulo,apartados,texto:lista(x).join(' ')})
  if(s.name==='casos')for(const [id,x] of Object.entries(s.data))uno(id,x,[])
  if(s.name==='proyectos')for(const [id,x] of Object.entries(s.data))uno(id,x,x.pasos.map(p=>p.t))
}
vm.runInContext(read('src/buscador.js'),context,{filename:'src/buscador.js'})
context.documentos=documentos
const indice=embed(vm.runInContext('JSON.stringify(construirIndice(documentos))',context))
writeFileSync('index.html',`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Informática · Grado autodidacta</title>
<style>${read('src/style.css')}
${read('src/estudio.css')}
${read('src/ampliadas.css')}
${sections.map(s=>s.css).join('\n')}</style><body><header></header><main></main><footer>Grado autodidacta · Informática e Ingeniería del Software</footer>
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
${read('src/buscador.js')}
const indiceBusqueda=${indice}
${read('src/editor.js')}
${read('src/progreso.js')}
${read('src/labs.js')}
${read('src/ampliadas.js')}
Object.assign(ampliadas,${extended})
${read('src/secciones.js')}
const datosSecciones={}
${sections.map(s=>s.js).join('\n')}
${read('src/app.js')}</script></body></html>`)
