// ---------- Buscador ----------
// build.mjs llama a construirIndice con las fichas, los casos y los proyectos. La página solo consulta el resultado con buscar.
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
const palabrasDe=s=>norm(s).match(/[a-z0-9][a-z0-9+#]*/g)||[]
// Otras formas de llamar a lo mismo. A la izquierda, lo que se escribe. A la derecha, cómo aparece en las fichas.
const sinonimos={quicksort:'rapida',mergesort:'mezcla',deadlock:'interbloqueo',thread:'hilo',threads:'hilos',array:'array',hashing:'hash',recursion:'recursividad',recursividad:'recursion',stack:'pila',queue:'cola',heap:'monticulo',tree:'arbol',graph:'grafo',sorting:'ordenacion',scheduling:'planificacion',testing:'pruebas',tests:'pruebas',cache:'cache',encryption:'cifrado',encriptar:'cifrar',encriptacion:'cifrado',firewall:'cortafuegos',compiler:'compilador',overflow:'desbordamiento',ml:'aprendizaje',ia:'inteligencia',ai:'inteligencia',backup:'copia',js:'javascript',pointer:'puntero',inheritance:'herencia',ux:'experiencia',freelance:'autonomo'}
const otraForma=t=>Object.hasOwn(sinonimos,t)?sinonimos[t]:undefined
function construirIndice(documentos){
  const lista=Object.create(null)
  documentos.forEach((d,n)=>{for(const p of new Set(palabrasDe(d.texto)))if(p.length>1&&!/^\d{3,}$/.test(p))(lista[p]||=[]).push(n)})
  const comunes=documentos.length*.55
  return {
    docs:documentos.map(d=>[d.href,d.titulo,d.apartados]),
    palabras:Object.fromEntries(Object.entries(lista).filter(([,l])=>l.length<comunes).map(([p,l])=>[p,l.map((n,i)=>(n-(i?l[i-1]:0)).toString(36)).join(' ')]))
  }
}
// Cada palabra buscada cuenta más en el título que en un apartado, y más en un apartado que en el texto.
function buscar(indice,consulta){
  const q=norm(consulta.trim())
  const lista=indice.docs.map(([href,titulo,apartados],n)=>({n,href,titulo,apartados}))
  if(/^\d\d(\.\d{0,2})?$/.test(q))return lista.filter(d=>d.href.startsWith(q))
  let terminos=palabrasDe(q)
  if(!terminos.length)return []
  indice.titulos||=indice.docs.map(([,t,a])=>[palabrasDe(t),a.map(palabrasDe)])
  indice.claves||=Object.keys(indice.palabras)
  const encaja=(p,t)=>p===t?1:t.length>1&&p.startsWith(t)?.6:0
  const enTexto=t=>{
    const puntos=new Map()
    for(const p of indice.claves){
      const v=encaja(p,t)
      if(!v)continue
      let n=0
      indice.palabras[p].split(' ').forEach(x=>{n+=parseInt(x,36);puntos.set(n,Math.max(v,puntos.get(n)||0))})
    }
    return puntos
  }
  // Las palabras muy corrientes («de», «una») no están en el índice y no se exigen si hay otras.
  const utiles=terminos.filter(t=>indice.claves.some(p=>encaja(p,t))||otraForma(t)||indice.titulos.some(([p])=>p.some(x=>encaja(x,t))))
  if(terminos.some(t=>t.length>4&&!utiles.includes(t)))return []
  terminos=utiles
  if(!terminos.length)return []
  const formas=terminos.map(t=>[t,otraForma(t)].filter(Boolean).map(f=>[f,enTexto(f)]))
  return lista.map(d=>{
    const [titulo,apartados]=indice.titulos[d.n]
    let puntos=0,mejor=-1,mejorPuntos=0
    const porApartado=apartados.map(()=>0)
    for(const opciones of formas){
      let suma=0
      for(const [f,texto] of opciones){
        const t=Math.max(0,...titulo.map(p=>encaja(p,f)))
        const a=apartados.map(ps=>Math.max(0,...ps.map(p=>encaja(p,f))))
        a.forEach((v,i)=>porApartado[i]+=v)
        suma=Math.max(suma,t*10+Math.max(0,...a)*4+(texto.get(d.n)||0))
      }
      if(!suma)return null
      puntos+=suma
    }
    porApartado.forEach((v,i)=>{if(v>mejorPuntos){mejor=i;mejorPuntos=v}})
    return {...d,puntos,apartado:mejor<0?'':d.apartados[mejor]}
  }).filter(Boolean).sort((a,b)=>b.puntos-a.puntos||a.n-b.n)
}
