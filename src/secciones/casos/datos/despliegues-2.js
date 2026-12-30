dato('facebook-bgp',{
area:'despliegues',anio:2021,fecha:'4 de octubre de 2021',
titulo:'Facebook y la red que se borró del mapa',
pregunta:'¿Cómo arreglas una red si necesitas esa misma red para entrar a arreglarla?',
resumen:'Facebook, Instagram y WhatsApp desaparecieron de internet unas seis horas. Los servidores estaban encendidos. Una orden de mantenimiento cortó la red interna, y los servidores de nombres, al verse aislados, dejaron de anunciar su dirección al resto del mundo.',
datos:[['Duración','Unas seis horas'],['Primeros cambios de rutas','15:39 UTC'],['Protocolos implicados','BGP y DNS'],['Origen','Mantenimiento rutinario']],
situacion:[
'Trabajas en la red de una gran empresa. Los servidores de nombres, o DNS, tienen una regla de seguridad: si uno no puede hablar con los centros de datos, retira su ruta de internet. Así las consultas van a otro que funcione.',
'La regla ha servido muchas veces cuando fallaba un sitio. Un compañero pregunta qué pasaría si **ninguno** pudiera hablar con los centros de datos. Alguien contesta que entonces habría problemas mayores.'],
decide:'¿Cambiarías la regla? Piensa qué debería hacer el último servidor de nombres que queda.',
cronologia:{cab:['Hora UTC, 4 de octubre','Qué ocurre'],filas:[
['Poco antes de las 15:39','Una orden que debía medir la capacidad de la red troncal corta todas sus conexiones.'],
['En ese momento','La herramienta que revisa las órdenes peligrosas debía pararla. Tenía un error y la deja pasar.'],
['15:39','Los servidores de nombres se ven aislados y retiran sus rutas.'],
['15:50','Los nombres de Facebook han caducado en los grandes servidores públicos. La web deja de existir para los usuarios.'],
['Horas siguientes','No funcionan ni el acceso remoto normal ni el de emergencia. Se envía gente a los centros de datos.'],
['Hacia las 21:00','Vuelven a anunciarse las rutas. Los servicios se recuperan poco a poco.']]},
despues:['Las horas de las rutas proceden de observadores externos. El informe de la empresa explica la cadena de causas, pero no da un horario.'],
causa:[
{t:'Dos agendas que dependen una de otra',p:[
'El DNS traduce el nombre a una dirección, como en [[08.07]]. BGP dice por qué camino se llega a esa dirección, como en [[08.05]]. Sin la ruta, la dirección de los servidores de nombres no lleva a ninguna parte. Los servidores seguían en marcha, pero nadie podía preguntarles.']},
{t:'Una regla local con efecto global',p:[
'«Si estoy aislado, me retiro» es una buena regla para un servidor. Cuando todos la aplican a la vez, desaparece el servicio entero. La regla no distinguía entre «he fallado yo» y «ha fallado lo que hay detrás».']},
{t:'Las herramientas también se cayeron',p:[
'Los equipos de guardia usaban servicios internos que dependían del mismo DNS. Entrar en persona llevó tiempo, porque los edificios y los equipos están protegidos contra manipulaciones. La seguridad funcionó y alargó la avería.']}],
codigo:{t:'Retirarse o quedarse el último',p:['Cuatro servidores de nombres vigilan si llegan a los centros de datos. Compara la regla original con otra que conserva un mínimo.'],
src:String.raw`def anuncios(llegan, minimo=0):
    activos = [nombre for nombre, bien in llegan.items() if bien]
    if len(activos) >= minimo:
        return activos
    # Quedan muy pocos: se mantienen todos con los datos que tenían
    return list(llegan)

casos = {
    "falla uno": {"A": True, "B": False, "C": True, "D": True},
    "falla la troncal": {"A": False, "B": False, "C": False, "D": False},
}
for nombre, llegan in casos.items():
    for minimo in [0, 2]:
        quedan = anuncios(llegan, minimo)
        estado = "responden " + ", ".join(quedan) if quedan else "NO HAY NOMBRES EN INTERNET"
        print(nombre, "| mínimo", minimo, "|", estado)
`,
observa:['Con un mínimo, los nombres seguirían resolviéndose aunque las páginas no cargaran. Habría avería, pero las herramientas internas y el acceso remoto tendrían una oportunidad.']},
ejercicios:[
{p:'Las rutas se retiraron a las 15:39 y los nombres se resolvían de nuevo a las 21:05. ¿Cuántos minutos son?',r:326,u:'minutos',pista:'Pasa las dos horas a minutos.',sol:['21 · 60 + 5 = 1.265 y 15 · 60 + 39 = 939. La diferencia son 326 minutos, 5 horas y 26 minutos. Las aplicaciones tardaron algo más.'],py:'print((21*60+5)-(15*60+39))'},
{p:'Un servidor público guarda la respuesta DNS 300 segundos. ¿Durante cuántos minutos, como máximo, puede seguir encontrando la web después del corte?',r:5,u:'minutos',pista:'Divide entre 60.',sol:['300 / 60 = 5 minutos. Los 300 segundos son un valor de ejemplo. Una caché más larga aguanta más y también tarda más en enterarse de los cambios.'],py:'print(300//60)'},
{p:'Cuatro servidores fallan por separado con probabilidad 0,01. ¿Con qué probabilidad fallan los cuatro, en vez de por la causa común, si fueran independientes? Exprésala como 1 entre…',r:100000000,pista:'Multiplica 0,01 cuatro veces.',sol:['0,01^{4} = 0,00000001, una entre 100 millones. Con una dependencia común, esa protección desaparece.'],py:'print(round(1/0.01**4))'}],
informe:[
'La empresa explica la causa al día siguiente y con claridad: la orden, el error en la herramienta de revisión y la retirada de las rutas. Descarta un ataque. Los registros públicos de rutas que analizaron Cloudflare y otros coinciden con ese relato.',
'No publica la orden concreta, ni qué error tenía la herramienta, ni un horario. Tampoco una cifra de pérdidas. Las que circularon se calcularon desde fuera, dividiendo los ingresos anuales entre las horas de caída.'],
cambios:[
['Simulacros más amplios','La empresa hacía simulacros de grandes averías. Nunca había ensayado la pérdida de toda la troncal, y anunció que lo haría.'],
['Volver poco a poco','Encender todo a la vez puede sobrecargar la electricidad y las cachés. Los simulacros anteriores ayudaron a hacerlo por partes.'],
['Un acceso que no comparta nada','La entrada de emergencia necesita su propio DNS, su propia red y sus propias credenciales.'],
['Probar las barreras','Una herramienta que debe decir «no» se prueba dándole órdenes que tiene que rechazar.']],
respuesta:[
'La regla puede mantenerse con un límite: ningún servidor se retira si quedarían menos de un número mínimo anunciando. El último sigue respondiendo con datos antiguos.',
'Tiene un coste. Un servidor con datos viejos puede mandar a la gente a un sitio que ya no existe. Para nombres que cambian poco, compensa.',
'La pregunta del compañero merecía un ensayo en pequeño. «Habrá problemas mayores» es cierto y es justo el momento en que más necesitas que los nombres funcionen.'],
test:[
['¿Estaban apagados los servidores de nombres?',['No, funcionaban, pero nadie podía llegar a ellos','Sí, se quedaron sin electricidad','Sí, los borró la orden de mantenimiento'],0,'Habían retirado sus rutas. Sin camino, un servidor encendido no sirve.'],
['¿Por qué falló la regla de retirada?',['La aplicaron todos los servidores a la vez','Tenía un error de escritura','Solo valía para WhatsApp'],0,'Era correcta para un fallo aislado y dañina para uno general.'],
['¿Qué alargó la recuperación?',['Las herramientas y los accesos dependían de la red caída','Faltaban servidores de repuesto','Hubo que reescribir el protocolo BGP'],0,'Hubo que ir en persona a instalaciones muy protegidas.'],
['¿Por qué no se encendió todo de golpe?',['Podía sobrecargar la red eléctrica y las cachés','Lo prohíbe el DNS','Faltaban usuarios conectados'],0,'Un aumento brusco tras horas de consumo bajo puede provocar otra avería.']],
fichas:['08.05','08.07','18.02','18.04'],
fuentes:[['Meta, detalles de la caída (en inglés)','https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/'],['Kentik, la caída vista desde fuera','https://www.kentik.com/blog/facebooks-historic-outage-explained'],['Wikipedia, cronología y referencias','https://en.wikipedia.org/wiki/2021_Facebook_outage']]
})
