// Pide cada dirección externa de las fichas y secciones y lista las que ya no existen.
// Uso: node herramientas/revisar-enlaces.mjs. Lo ejecuta GitHub Actions el día 1 de cada mes.
// Solo cuenta como rota una respuesta 404 o 410, o un dominio que no existe. Muchos sitios rechazan programas con 403 o 429 y siguen funcionando.
import {readFileSync,readdirSync,appendFileSync} from 'node:fs'
const raiz=new URL('../',import.meta.url),donde=new Map()
const mirar=dir=>{
  for(const e of readdirSync(new URL(dir,raiz),{withFileTypes:true})){
    const ruta=dir+e.name
    if(e.isDirectory()){mirar(ruta+'/');continue}
    if(!/\/(bloques|datos)\/[^/]+\.js$/.test('/'+ruta))continue
    const texto=readFileSync(new URL(ruta,raiz),'utf8')
    // Las fuentes son pares ['texto','https://…']. Las direcciones de ejemplo dentro del código no se miran.
    for(const m of texto.matchAll(/,\s*(['"])(https:\/\/[^'"\s]+)\1\s*\]/g)){
      if(!donde.has(m[2]))donde.set(m[2],new Set())
      donde.get(m[2]).add(ruta.replace('src/',''))
    }
  }
}
mirar('src/')
async function estado(url){
  for(let intento=0;intento<3;intento++){
    try{
      const r=await fetch(url,{redirect:'follow',signal:AbortSignal.timeout(20000),headers:{'user-agent':'Mozilla/5.0 (compatible; revisor-de-enlaces/1.0)',accept:'text/html,*/*'}})
      await r.body?.cancel()
      if(![429,500,502,503,504].includes(r.status))return r.status
    }catch(e){if(e.cause?.code==='ENOTFOUND')return 'el dominio no existe'}
    await new Promise(r=>setTimeout(r,3000*(intento+1)))
  }
  return 'sin respuesta'
}
// Ocho sitios a la vez y, dentro de cada uno, las páginas de una en una para no molestar.
const sitios=[...Map.groupBy(donde.keys(),u=>new URL(u).host).values()].sort((a,b)=>b.length-a.length),rotas=[],dudosas=[]
await Promise.all(Array.from({length:8},async()=>{
  for(let lista;lista=sitios.shift();)for(const url of lista){
    const e=await estado(url)
    if([404,410,'el dominio no existe'].includes(e))rotas.push([url,e])
    else if(e==='sin respuesta')dudosas.push([url,e])
    await new Promise(r=>setTimeout(r,300))
  }
}))
const hoy=Date.now(),viejas=[]
for(const f of readdirSync(new URL('src/bloques',raiz)))for(const m of readFileSync(new URL('src/bloques/'+f,raiz),'utf8').matchAll(/^ampliar\('(\d\d\.\d\d)',\{\nrevisada:'(\d{4}-\d\d-\d\d)'/gm))
  if(hoy-Date.parse(m[2])>183*864e5)viejas.push(m[1]+', revisada el '+m[2])
const lineas=(t,l)=>l.length?`## ${t}\n\n${l.join('\n')}\n\n`:''
const informe=`# Revisión de enlaces\n\n${donde.size} direcciones. ${rotas.length} rotas.\n\n`+
  lineas('Rotas',rotas.map(([u,e])=>`- ${u} (${e}), en ${[...donde.get(u)].join(', ')}`))+
  lineas('Sin respuesta, para mirar a mano',dudosas.map(([u])=>'- '+u))+
  lineas('Fichas con datos que caducan y más de seis meses sin revisar',viejas.map(v=>'- '+v))
console.log(informe)
if(process.env.GITHUB_STEP_SUMMARY)appendFileSync(process.env.GITHUB_STEP_SUMMARY,informe)
process.exit(rotas.length||viejas.length?1:0)
