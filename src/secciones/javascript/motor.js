// Se ejecuta en un trabajador aparte. Recibe {codigo, casos} y devuelve {text, error}, igual que el de Python.
self.onmessage=async({data:{codigo,casos}})=>{
  let texto=''
  const escribir=t=>{texto+=t+'\n';if(texto.length>10000)throw Error('Salida demasiado larga')}
  const mostrar=(v,dentro)=>{
    if(typeof v==='string')return dentro?JSON.stringify(v):v
    if(typeof v==='function')return '[función '+(v.name||'sin nombre')+']'
    if(typeof v==='bigint')return v+'n'
    if(v===null||typeof v!=='object')return Object.is(v,-0)?'-0':String(v)
    if(v instanceof Error)return v.name+': '+v.message
    if(v instanceof Date)return v.toISOString()
    if(v instanceof Promise)return '[Promesa]'
    if(dentro>4)return '…'
    const n=(dentro||0)+1
    if(Array.isArray(v))return '['+v.map(x=>mostrar(x,n)).join(', ')+']'
    if(v instanceof Map)return 'Map {'+[...v].map(([a,b])=>mostrar(a,n)+' => '+mostrar(b,n)).join(', ')+'}'
    if(v instanceof Set)return 'Set {'+[...v].map(x=>mostrar(x,n)).join(', ')+'}'
    const clase=v.constructor&&v.constructor!==Object?v.constructor.name+' ':''
    return clase+'{'+Object.entries(v).map(([a,b])=>a+': '+mostrar(b,n)).join(', ')+'}'
  }
  const igual=(a,b)=>{
    if(Object.is(a,b))return true
    if(typeof a!=='object'||typeof b!=='object'||!a||!b||Array.isArray(a)!==Array.isArray(b))return false
    if(a instanceof Map||a instanceof Set)return a.constructor===b.constructor&&igual([...a],[...b])
    const x=Object.keys(a),y=Object.keys(b)
    return x.length===y.length&&x.every(k=>Object.hasOwn(b,k)&&igual(a[k],b[k]))
  }
  const registro=(...v)=>escribir(v.map(x=>mostrar(x)).join(' '))
  const consola={log:registro,info:registro,warn:registro,error:registro}
  const Asincrona=Object.getPrototypeOf(async()=>{}).constructor
  try{
    const pruebas=(casos||[]).map(([a,b])=>`[${JSON.stringify(a)},async()=>(${a}),async()=>(${b})]`).join(',')
    const lista=await new Asincrona('console','"use strict";\n'+codigo+'\n;return ['+pruebas+']')(consola)
    if(casos){
      escribir('@@pruebas');let bien=0
      for(const [nombre,da,espera] of lista){
        try{
          const v=await da(),e=await espera()
          if(igual(v,e)){bien++;escribir('✓ '+nombre)}
          else escribir('✗ '+nombre+' devuelve '+mostrar(v,1)+' y se esperaba '+mostrar(e,1))
        }catch(x){escribir('✗ '+nombre+' da un error. '+mostrar(x))}
      }
      escribir('@@'+bien+'/'+casos.length)
    }else await new Promise(r=>setTimeout(r,600)) // deja terminar los temporizadores cortos
    postMessage({text:texto||'Programa finalizado sin salida.'})
  }catch(x){postMessage({text:texto+mostrar(x),error:true})}
}
