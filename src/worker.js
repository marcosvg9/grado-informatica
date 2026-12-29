self.onmessage=async ({data})=>{
  let text=''
  try{
    Sk.configure({__future__:Sk.python3,execLimit:1800,
      read:path=>{
        if(!Object.hasOwn(Sk.builtinFiles.files,path))throw Error('Módulo no disponible')
        return Sk.builtinFiles.files[path]
      },
      output:value=>{
        text+=value
        if(text.length>10000)throw Error('Salida demasiado larga')
      },
      inputfun:()=>{throw Error('Define las entradas como variables en el editor.')}
    })
    await Sk.misceval.asyncToPromise(()=>Sk.importMainWithBody('<practica>',false,data,true))
    postMessage({text:text||'Programa finalizado sin salida.'})
  }catch(error){postMessage({text:text+'\n'+String(error),error:true})}
}
