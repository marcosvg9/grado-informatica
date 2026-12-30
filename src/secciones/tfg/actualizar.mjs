// Ejecuta los experimentos con Python 3 y guarda su salida en datos/resultados.js.
import {readFileSync,writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import vm from 'node:vm'
const dir=new URL('datos/',import.meta.url),datos={}
const c=vm.createContext({dato:(k,v)=>{datos[k]=v}})
for(const f of ['lineas.js','experimentos.js'])vm.runInContext('{'+readFileSync(new URL(f,dir),'utf8')+'\n}',c)
const salida={}
for(const l of datos.lineas.filter(l=>l.cambio)){
  const base=datos.codigo[l.id]
  salida[l.id]=[base,base.replace(...l.cambio)].map(codigo=>execFileSync('python3',['-I','-c',codigo],{encoding:'utf8'}).trimEnd())
}
writeFileSync(new URL('resultados.js',dir),"// Lo genera actualizar.mjs. No lo edites a mano.\ndato('resultados',"+JSON.stringify(salida,null,1)+')\n')
