dato('direccion-web',{grupo:'internet',orden:1,
titulo:'¿Qué sucede al escribir una dirección web?',
corto:'El navegador averigua a qué máquina corresponde el nombre, abre una conexión cifrada con ella y pide la página. Después lee el HTML y vuelve a pedir lo que falta: estilos, programas e imágenes.',
actores:['Navegador','DNS','Servidor'],
pasos:[
[0,0,'Interpreta la dirección','`https://ejemplo.es/rutas` se parte en tres trozos: el protocolo (`https`), el nombre de la máquina (`ejemplo.es`) y el recurso (`/rutas`). Si la página ya está guardada y sigue siendo válida, el viaje puede acabar aquí.'],
[0,1,'¿Qué IP tiene ejemplo.es?','Las máquinas se localizan por su dirección IP. El navegador mira primero en su memoria y en la del sistema. Si no la encuentra, pregunta a un servidor DNS.'],
[1,0,'Respuesta con la IP','El DNS contesta con la dirección y con el tiempo durante el que se puede recordar. Por eso la segunda visita se ahorra esta pregunta.'],
[0,2,'Abre la conexión TCP','El navegador saluda, el servidor contesta y el navegador confirma. Con esa ida y vuelta los dos saben que se oyen y numeran lo que van a mandarse.'],
[0,2,'Acuerda el cifrado TLS','El servidor enseña su certificado y las dos partes calculan una clave común. Con TLS 1.3 basta otra ida y vuelta. Con TLS 1.2 hacían falta dos.'],
[0,2,'GET /rutas','Ya con cifrado, el navegador pide el recurso. En la petición van el idioma que prefieres, los formatos que entiende y las cookies de ese sitio.'],
[2,0,'200 OK y el HTML','El servidor consulta lo que necesite, monta la página y la envía en trozos. El navegador no espera al último para empezar a leer.'],
[0,0,'Construye y pinta la página','Con el HTML crea un árbol de elementos y con el CSS calcula cómo se ve cada uno. Por el camino descubre más archivos y los pide. Al final coloca las cajas y dibuja los píxeles.']],
porque:[
{t:'Manda la distancia',p:['Cada acuerdo cuesta una ida y vuelta, y la luz por fibra recorre unos 200.000 km por segundo. Con un servidor a 6.000 km, solo ir y volver son 60 ms. Tener más megas contratados no acorta ese tiempo.','Por eso las webs grandes guardan copias en muchas ciudades. También ayuda HTTP/3, que junta el saludo y el cifrado en la misma ida y vuelta.']},
{t:'Cada capa hace una cosa',p:['DNS traduce nombres, TCP entrega los datos en orden, TLS los protege y HTTP dice qué quieres. Así se pudo cambiar TLS 1.2 por 1.3 sin reescribir ninguna página. Es la idea de [[08.01]].']}],
codigo:{t:'Cuánto tarda en llegar el primer byte',p:['Cambia la distancia en ms y mira qué parte del tiempo se va en acuerdos.'],
src:String.raw`def primer_byte(ida_vuelta, dns=20, servidor=50, tls=1, conocido=False):
    if conocido:                       # conexión ya abierta
        return ida_vuelta + servidor
    acuerdos = (1 + tls) * ida_vuelta  # TCP + TLS
    return dns + acuerdos + ida_vuelta + servidor

for lugar, ms in [("tu ciudad", 10), ("otro país", 40), ("otro continente", 150)]:
    print(lugar)
    print("  TLS 1.2:", primer_byte(ms, tls=2), "ms")
    print("  TLS 1.3:", primer_byte(ms), "ms")
    print("  segunda petición:", primer_byte(ms, conocido=True), "ms")
`,
observa:['La segunda petición aprovecha la conexión abierta. En el servidor lejano pasa de 520 a 200 ms.']},
ejercicio:{p:'La ida y vuelta tarda 60 ms y el DNS, 20 ms. El servidor responde al instante. ¿Cuántos ms pasan hasta recibir el primer byte con TCP y TLS 1.3?',r:200,u:'ms',pista:'Cuenta tres idas y vueltas: TCP, TLS y la petición.',sol:['20 + 3 × 60 = 200 ms.'],py:'print(20+3*60)'},
test:[
['¿Para qué se usa el DNS?',['Para obtener la IP de un nombre','Para cifrar la conexión con la web','Para guardar las páginas visitadas'],0,'El cifrado lo pone TLS y las copias las guarda la caché.'],
['Tu servidor está en otro continente. ¿Qué acorta la primera carga?',['Contratar más megas de bajada','Acercar una copia al usuario','Comprimir más el certificado'],1,'Los acuerdos iniciales dependen de la distancia, no del ancho de banda.']],
practica:[['Sigue una petición HTTPS simulada','red'],['Proyecto: servidor web desde los sockets','proyectos/servidor'],['Caso real: Facebook y la red que se borró del mapa','casos/facebook-bgp']],
fichas:['08.07','08.08','16.01'],
fuentes:[['MDN · Populating the page: how browsers work (en inglés)','https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work'],['Cloudflare · A Detailed Look at RFC 8446, TLS 1.3 (en inglés)','https://blog.cloudflare.com/rfc-8446-aka-tls-1-3/']]
})

dato('buscador',{grupo:'internet',orden:2,
titulo:'¿Cómo encuentra un buscador entre tantas páginas?',
corto:'No recorre la web cuando preguntas. Lo hizo antes: descargó las páginas y apuntó en qué documentos sale cada palabra. Al buscar solo consulta ese índice y ordena los candidatos.',
actores:['Rastreador','Web','Índice','Tú'],
pasos:[
[0,1,'Pide páginas conocidas','El rastreador parte de una lista de direcciones. Antes de entrar en un sitio lee su `robots.txt`, donde el propietario indica qué zonas no quiere que visite.'],
[1,0,'Llegan páginas y enlaces','Cada página descargada trae enlaces a otras. Los nuevos se añaden a la lista, y así se descubre la mayor parte de la web.'],
[0,2,'Separa las palabras','El texto se divide en términos y se anota de qué trata la página. Si varias son casi iguales, se elige una como principal, la **canónica**.'],
[2,2,'Da la vuelta a la tabla','De «esta página contiene estas palabras» se pasa a «esta palabra está en estas páginas». Es un **índice invertido**, igual que el del final de un libro.'],
[3,2,'ruta ciclista ávila','Tu consulta llega y se divide del mismo modo. Se corrigen erratas y se añaden sinónimos.'],
[2,2,'Cruza las listas','Se toman las páginas de cada palabra y se quedan las que aparecen en todas, o en casi todas. De millones de páginas se pasa a unos miles.'],
[2,3,'Ordena y responde','Los candidatos se puntúan con muchas señales: dónde aparecen las palabras, quién enlaza la página, el idioma o la fecha. Tú ves los diez primeros.']],
porque:[
{t:'El trabajo caro se hace antes',p:['Leer mil millones de páginas en cada búsqueda sería imposible. El índice se construye una vez y se consulta millones de veces. Es el mismo trato que haces al crear un índice en una base de datos: [[15.08]].']},
{t:'Estar no es salir',p:['Google avisa de que no todas las páginas pasan por las tres fases de rastreo, indexación y publicación. También dice que no cobra por rastrear más a menudo ni por subir puestos. Los anuncios van aparte.']}],
codigo:{t:'Un índice invertido en 20 líneas',p:['Busca otras palabras, o añade una página y vuelve a ejecutar.'],
src:String.raw`paginas = {
    "sierra": "ruta ciclista por la sierra de ávila",
    "murallas": "visita a las murallas de ávila",
    "carril": "ruta urbana por el carril ciclista",
    "puertos": "puertos de ávila en una ruta ciclista circular",
}

indice = {}
for nombre, texto in paginas.items():
    for palabra in texto.split():
        veces = indice.setdefault(palabra, {})
        veces[nombre] = veces.get(nombre, 0) + 1

def buscar(consulta):
    puntos = {}
    for palabra in consulta.lower().split():
        donde = indice.get(palabra, {})
        for nombre in donde:
            # una palabra que sale en pocas páginas distingue más
            puntos[nombre] = puntos.get(nombre, 0) + len(paginas) / len(donde)
    return sorted(puntos, key=lambda n: (-puntos[n], n))

print("ávila:", sorted(indice["ávila"]))
print("ruta ciclista ávila:", buscar("ruta ciclista ávila"))
print("murallas ruta:", buscar("murallas ruta"))
`,
observa:['En la última búsqueda gana «murallas» aunque solo tenga una de las dos palabras, porque es la más rara.']},
ejercicio:{p:'«ciclista» está en 20.000 páginas y «ruta» en 3 millones, en una lista ordenada. Por cada página de la lista corta haces una búsqueda binaria en la larga, de 22 comparaciones como mucho. ¿Cuántas comparaciones haces como máximo?',r:440000,pista:'Multiplica la lista corta por las comparaciones de cada búsqueda.',sol:['20.000 × 22 = 440.000. Recorrer la lista larga entera serían 3 millones. Por eso conviene empezar por la palabra más rara.'],py:'import math\nprint(20000*math.ceil(math.log2(3000000)))'},
test:[
['¿Qué guarda un índice invertido?',['Las páginas en que está cada palabra','Las palabras de cada página, en orden','Los enlaces al revés, de destino a origen'],0,'Invertir significa ir de la palabra a los documentos.'],
['¿Qué recorre el buscador cuando pulsas Intro?',['Los sitios web más visitados','Su índice, ya preparado','Las páginas nuevas de hoy'],1,'El rastreo ocurrió antes. Por eso un cambio de hace un minuto puede no aparecer.']],
practica:[['Proyecto: motor de búsqueda con pruebas','proyectos/buscador']],
fichas:['11.06','15.08','25.04'],
fuentes:[['Google Search Central · Cómo funciona la Búsqueda de Google','https://developers.google.com/search/docs/fundamentals/how-search-works?hl=es']]
})

dato('mensajes',{grupo:'internet',orden:3,
titulo:'¿Cómo llega un mensaje a otro móvil?',
corto:'Tu móvil cifra el mensaje con una clave que solo tenéis los dos y lo deja en un servidor. El servidor lo guarda sin poder leerlo hasta que el otro móvil se conecta.',
actores:['Tu móvil','Servidor','Avisos','Su móvil'],
pasos:[
[0,1,'Pide las claves públicas','Antes del primer mensaje, tu aplicación pide las claves públicas del otro móvil. Con ellas y con las tuyas se acuerda un secreto común que no viaja por la red.'],
[0,0,'Cifra el mensaje','Cada mensaje usa una clave nueva, que se borra después de usarla. En el protocolo de Signal las claves salen una de otra por un camino que no se puede recorrer hacia atrás.'],
[0,1,'Entrega el sobre cerrado','El servidor recibe el texto cifrado y a quién va. Contesta que lo tiene, y en muchas aplicaciones aparece la primera marca.'],
[1,2,'Hay algo para este móvil','Si el destinatario no está conectado, el servidor pide ayuda al servicio de avisos de Apple o de Google e indica el identificador del aparato.'],
[2,3,'Despierta la aplicación','El móvil mantiene una sola conexión con ese servicio para todas sus aplicaciones. Así gasta menos batería que si cada una preguntara por su cuenta.'],
[3,1,'Descarga lo pendiente','La aplicación se conecta y recoge los mensajes en espera. El servidor ya puede borrar su copia.'],
[3,3,'Descifra y ordena','El móvil calcula la clave que toca y lee el texto. Si llega el mensaje 7 antes que el 6, guarda la clave que falta y espera.'],
[3,0,'Entregado','La confirmación hace el camino contrario, también a través del servidor. La marca de leído es otro mensaje igual.']],
porque:[
{t:'Un intermediario que no lee',p:['Los dos móviles casi nunca están encendidos y localizables a la vez, así que hace falta alguien que guarde. El cifrado de extremo a extremo permite confiarle el paquete sin confiarle el contenido.','El servidor sí puede ver otros datos: quién escribe a quién, cuándo y cuánto ocupa. Se llaman **metadatos** y cada aplicación guarda más o menos.']},
{t:'El aviso puede perderse',p:['Apple describe su servicio de avisos como de «mejor esfuerzo»: puede reordenarlos y, si el móvil está apagado, guarda solo uno por aplicación. Por eso el aviso solo dice «mira si hay algo». La lista verdadera está en el servidor de mensajes.']}],
codigo:{t:'Una clave por mensaje',p:['Es una versión de juguete. La fórmula que cambia la clave no es segura, pero enseña el mecanismo: cada paso produce la clave de un mensaje y la cadena siguiente.'],
src:String.raw`M = 1000003

def paso(cadena):
    return (cadena * 7919 + 1) % M, (cadena * 6007 + 5) % M   # cadena nueva, clave

def cifrar(texto, clave):
    return [(ord(c) + clave + i * 31) % M for i, c in enumerate(texto)]

def descifrar(numeros, clave):
    return "".join(chr((n - clave - i * 31) % M) for i, n in enumerate(numeros))

secreto = 424242
cadena, buzon = secreto, []
for numero, texto in enumerate(["Hola", "¿Salimos?", "A las 9"]):
    cadena, clave = paso(cadena)
    buzon.append((numero, cifrar(texto, clave)))
print("El servidor ve:", buzon[0])

buzon = [buzon[2], buzon[0], buzon[1]]        # llegan desordenados
cadena, claves = secreto, []
for _ in buzon:
    cadena, clave = paso(cadena)
    claves.append(clave)
for numero, numeros in sorted(buzon):
    print(numero, descifrar(numeros, claves[numero]))
`,
observa:['El número del mensaje viaja junto al texto cifrado. Con él se sabe qué clave usar aunque lleguen en otro orden.']},
ejercicio:{p:'Envías una foto a un grupo de 50 personas contándote a ti. La foto cifrada se sube una vez y a cada una de las demás le mandas su clave, de 32 bytes. ¿Cuántos bytes ocupan todas las claves?',r:1568,u:'bytes',pista:'¿A cuántas personas escribes?',sol:['49 × 32 = 1.568 bytes. Subir 49 veces una foto de 2 MB serían 98 MB.'],py:'print(49*32)'},
test:[
['Con cifrado de extremo a extremo, ¿qué puede ver el servidor?',['A quién escribes y cuándo','El texto de los mensajes','Las claves de cada móvil'],0,'El contenido viaja cifrado. Los datos del envío hacen falta para entregarlo.'],
['Se pierde el aviso de un mensaje. ¿Qué pasa con el mensaje?',['Se borra a la vez que el aviso','Vuelve al móvil que lo envió','Sigue esperando en el servidor'],2,'El aviso solo despierta a la aplicación. Al abrirla, recoge lo pendiente.']],
practica:[['Sigue una petición HTTPS simulada','red'],['Caso real: Heartbleed y la longitud que nadie comprobó','casos/heartbleed']],
fichas:['18.05','19.05','26.09'],
fuentes:[['Signal · The Double Ratchet Algorithm (en inglés)','https://signal.org/docs/specifications/doubleratchet/'],['Apple · Sending notification requests to APNs (en inglés)','https://developer.apple.com/documentation/usernotifications/sending-notification-requests-to-apns']]
})

dato('video-directo',{grupo:'internet',orden:4,
titulo:'¿Cómo llega un partido en directo a tu pantalla?',
corto:'La señal se corta en trozos de unos segundos y cada trozo se guarda en varias calidades. Tu reproductor los descarga uno tras otro y elige la calidad según lo rápida que vaya tu conexión.',
actores:['Cámara','Codificador','Copias','Tu pantalla'],
pasos:[
[0,1,'Imagen y sonido','La señal llega casi sin comprimir y ocupa demasiado para repartirla. Un vídeo de 1080p a 50 imágenes por segundo son más de 2.400 millones de bits cada segundo.'],
[1,1,'Comprime en varias calidades','El codificador guarda alguna imagen completa y, en las demás, solo lo que cambia. Repite el trabajo para cada calidad: 1080p, 720p, 480p.'],
[1,1,'Corta en segmentos','Cada calidad se divide en archivos de unos 6 segundos. Un archivo de texto, la **lista de reproducción**, dice cuáles existen y se actualiza sin parar.'],
[1,2,'Reparte las copias','Los segmentos son archivos normales. Una red de servidores los guarda cerca de los espectadores, y así el origen solo entrega cada trozo unas pocas veces.'],
[3,2,'¿Qué hay de nuevo?','El reproductor pide la lista cada pocos segundos, porque en un directo va creciendo.'],
[2,3,'Segmento 1.204 en 720p','Descarga el siguiente trozo y mide cuánto ha tardado. Si tarda demasiado, el próximo lo pide en una calidad menor.'],
[3,3,'Guarda un colchón y reproduce','La norma de HLS pide empezar al menos tres segmentos por detrás del directo. Con ese margen, un tropiezo de la red no corta la imagen.']],
porque:[
{t:'Por qué el vecino grita antes el gol',p:['Con segmentos de 6 segundos y tres de margen ya vas 18 segundos por detrás, más lo que cueste codificar y repartir. La televisión por antena no necesita ese colchón.','La variante de baja latencia divide cada segmento en partes, de medio segundo por ejemplo, y las publica en cuanto están listas. Apple la presentó en 2019 con el objetivo de quedarse por debajo de 2 segundos.']},
{t:'Archivos en lugar de un chorro',p:['Al usar archivos por HTTP sirven los mismos servidores y las mismas cachés que para cualquier web. Se pierde algo de inmediatez y se gana poder atender a millones de personas. Una videollamada elige justo lo contrario.']}],
codigo:{t:'El reproductor elige la calidad',p:['Cada número de `red` es la velocidad medida al bajar un segmento de 6 segundos. Prueba a cambiar el margen de 0.8.'],
src:String.raw`calidades = [("480p", 1.5), ("720p", 3.0), ("1080p", 6.0)]   # Mbit/s
red = [8.0, 7.5, 4.0, 1.0, 1.0, 5.0, 9.0]

colchon, estimada = 6.0, 3.0
for n, velocidad in enumerate(red, 1):
    nombre, peso = calidades[0]
    for opcion in calidades:
        if opcion[1] <= estimada * 0.8:       # deja un margen
            nombre, peso = opcion
    tarda = 6 * peso / velocidad
    colchon = colchon - tarda
    parada = max(0, -colchon)
    colchon = max(0, colchon) + 6
    estimada = (estimada + velocidad) / 2
    aviso = f"  se detiene {parada:.1f} s" if parada else ""
    print(f"{n}. {nombre:>5}  tarda {tarda:4.1f} s  colchón {colchon:4.1f} s{aviso}")
`,
observa:['Cuando la red cae a 1 Mbit/s el reproductor tarda en enterarse, porque su estimación mezcla medidas antiguas. El colchón paga ese retraso.']},
ejercicio:{p:'Ves una hora de partido a 5 Mbit/s. ¿Cuántos GB descargas? (1 GB = 1.000 millones de bytes)',r:2.25,tol:0.01,u:'GB',pista:'Pasa la hora a segundos y los bits a bytes.',sol:['5 × 3.600 = 18.000 Mbit. Entre 8, son 2.250 MB, es decir, 2,25 GB.'],py:'print(5*3600/8/1000)'},
test:[
['¿Quién decide bajar de 1080p a 720p?',['El servidor que codifica','La cámara, según el movimiento de la escena','El reproductor de tu pantalla'],2,'El servidor ofrece todas las calidades. Tu reproductor mide la descarga y elige.'],
['¿Qué se consigue con segmentos más cortos?',['Menos retraso y más peticiones','Más calidad con los mismos bits','Menos copias repartidas'],0,'El margen se cuenta en segmentos: si son cortos, el retraso baja, pero hay que pedir más archivos.']],
practica:[['Compara dos estrategias de balanceo de carga','carga'],['Proyecto: API con balanceo de carga','proyectos/balanceador']],
fichas:['01.05','18.04','08.06'],
fuentes:[['Apple · Introducing Low-Latency HLS, WWDC 2019 (en inglés)','https://developer.apple.com/videos/play/wwdc2019/502'],['IETF · HTTP Live Streaming, borrador que revisa la RFC 8216 (en inglés)','https://www.ietf.org/archive/id/draft-pantos-hls-rfc8216bis-22.txt']]
})

dato('videollamada',{grupo:'internet',orden:5,
titulo:'¿Por qué una videollamada va casi sin retraso?',
corto:'Envía trozos muy pequeños en cuanto los tiene y no espera a los que se pierden. Prefiere un chasquido o una imagen borrosa a que os piséis al hablar.',
actores:['Tú','Señalización','Servidor','Otra persona'],
pasos:[
[0,1,'Quiero llamar','Una web o una aplicación pone en contacto a las dos partes. Se intercambian una descripción con los formatos que admite cada una y los datos para cifrar.'],
[0,2,'¿Con qué dirección salgo?','Tu ordenador solo conoce su dirección dentro de casa. Un servidor **STUN** le contesta con la que se ve desde fuera del rúter.'],
[0,3,'Prueba caminos directos','Las dos partes ensayan varias combinaciones de direcciones y se quedan con la mejor que funcione. Este proceso se llama **ICE**.'],
[0,2,'Si no hay camino, repetidor','Algunos rúteres y cortafuegos impiden el contacto directo. Entonces un servidor **TURN** repite los datos. Añade distancia, así que es la última opción.'],
[0,0,'Captura 20 ms de voz','El micrófono llena un trozo de 20 milésimas, el valor por defecto del formato Opus al enviarse. Se quita el eco, se comprime y se cifra.'],
[0,3,'Sale el paquete','Viaja por UDP, que no comprueba si llega. Reenviar un trozo perdido suele ser inútil: cuando llegara, esa sílaba ya habría pasado.'],
[3,3,'Colchón de milésimas','Los paquetes llegan a ritmo irregular. El receptor espera un poco para ordenarlos y rellena los huecos imitando el sonido anterior.']],
porque:[
{t:'Dos prioridades opuestas',p:['Al ver una película, 10 segundos de espera al principio no molestan y un corte sí. Al hablar ocurre al revés. A partir de unas décimas de segundo, dos personas empiezan a interrumpirse.','Por eso el directo del artículo anterior usa archivos de segundos y la llamada, paquetes de milésimas.']},
{t:'Los grupos necesitan un servidor',p:['Si cada persona manda su vídeo a todas las demás, en una reunión de diez subes nueve copias. Lo habitual es subir una sola a un servidor, que la reenvía a los demás y elige qué calidad manda a cada uno.']}],
codigo:{t:'El tamaño del colchón',p:['Cada paquete sale cada 20 ms y tarda lo que dice la lista. Llega tarde si no está cuando toca reproducirlo.'],
src:String.raw`viaje = [40, 42, 41, 70, 45, 43, 95, 44, 42, 60, 41, 43]   # ms

for colchon in [0, 10, 30, 60]:
    espera = viaje[0] + colchon        # retraso fijo desde que se habla
    tarde = [n for n, ms in enumerate(viaje) if ms > espera]
    print(f"colchón {colchon:2} ms: retraso {espera} ms, perdidos {len(tarde)} de {len(viaje)} {tarde}")
`,
observa:['Con 30 ms de colchón solo se pierde un paquete, y son 20 ms de voz que se disimulan bien. Salvar el último cuesta 30 ms más de retraso en toda la llamada.']},
ejercicio:{p:'Seis personas se reúnen sin servidor y cada una manda su vídeo a todas las demás. ¿Cuántos envíos de vídeo hay a la vez en total?',r:30,pista:'¿Cuántos envía cada una?',sol:['Cada una envía 5 y son 6: 30 envíos. Con un servidor en medio, cada persona sube solo uno.'],py:'print(6*5)'},
test:[
['Se pierde un paquete con 20 ms de voz. ¿Qué hace la llamada?',['Se detiene hasta recibirlo','Disimula el hueco y sigue','Vuelve a empezar la conexión'],1,'Un trozo que llega tarde ya no sirve.'],
['¿Cuándo se usa un repetidor TURN?',['Siempre, para cifrar el vídeo','Al superar las dos personas','Si falla la conexión directa'],2,'Alarga el camino, así que solo se usa cuando no hay otro.']],
practica:[['Sigue una petición HTTPS simulada','red']],
fichas:['08.06','08.04','08.09'],
fuentes:[['MDN · Introduction to WebRTC protocols (en inglés)','https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Protocols'],['RFC 7587 · Formato de Opus para RTP (en inglés)','https://www.rfc-editor.org/rfc/rfc7587.html']]
})

dato('ruta-mapa',{grupo:'internet',orden:6,
titulo:'¿Cómo calcula el mapa la ruta más rápida?',
corto:'Convierte las calles en un grafo, con cruces unidos por tramos que cuestan minutos. Buscar en todo el mapa sería lento, así que prepara atajos entre los cruces importantes y al preguntar mira muy pocos.',
actores:['Tu móvil','Servidor','Grafo','Tráfico'],
pasos:[
[2,2,'Prepara el grafo','Mucho antes de que preguntes, cada cruce se convierte en un nodo y cada tramo en una flecha con su tiempo. Las calles de un solo sentido tienen una sola flecha.'],
[2,2,'Calcula atajos','Los cruces se ordenan por importancia. Al quitar uno secundario, si por él pasaba el camino más rápido entre dos vecinos, se añade un atajo que los une.'],
[3,2,'Corrige los tiempos','Los móviles que circulan indican a qué velocidad se avanza en cada tramo. Con eso y con lo habitual a esa hora se ajustan los minutos.'],
[0,1,'De casa al trabajo','Llegan dos puntos. El servidor busca el tramo de calle más cercano a cada uno, porque el GPS casi nunca cae justo en la calzada.'],
[1,2,'Busca desde los dos extremos','Una búsqueda sale del origen y otra del destino. Las dos suben hacia cruces cada vez más importantes hasta encontrarse, casi siempre en una vía rápida.'],
[2,1,'Deshace los atajos','El camino encontrado está hecho de atajos. Cada uno se cambia por los tramos que resume hasta tener la lista completa de calles.'],
[1,0,'Ruta, hora y alternativas','Recibes la línea del mapa y las indicaciones. Mientras conduces, el cálculo se repite por si otra ruta pasa a ser mejor.']],
porque:[
{t:'Dijkstra funciona, pero mira demasiado',p:['El algoritmo de [[12.07]] encuentra siempre el mejor camino explorando por cercanía. En un grafo de Europa occidental con 18 millones de cruces, una consulta media examina 9,3 millones y tarda unos 2 segundos.','Con la jerarquía de atajos, la misma consulta examina unos 280 cruces y tarda 0,11 milésimas. El resultado es igual de bueno. El trabajo se hizo antes, durante la preparación.']},
{t:'Más rápido no es más corto',p:['El coste de cada tramo puede ser tiempo, distancia, peaje o cuestas. Cambiar el coste cambia la ruta sin tocar el algoritmo. Por eso la misma aplicación sirve para ir en coche o en bici.']}],
codigo:{t:'El atasco cambia la ruta',p:['El grafo es pequeño, así que basta con Dijkstra. Sube el tiempo de otro tramo y mira qué pasa.'],
src:String.raw`from heapq import heappush, heappop

calles = {
    "Casa": {"Plaza": 4, "Ronda": 7},
    "Plaza": {"Puente": 5, "Ronda": 2},
    "Ronda": {"Autovía": 3},
    "Puente": {"Trabajo": 6},
    "Autovía": {"Trabajo": 4},
    "Trabajo": {},
}

def ruta(origen, destino):
    cola, vistos = [(0, [origen])], []
    while cola:
        minutos, camino = heappop(cola)
        cruce = camino[-1]
        if cruce == destino:
            return minutos, " > ".join(camino), len(vistos)
        if cruce in vistos:
            continue
        vistos.append(cruce)
        for vecino, coste in calles[cruce].items():
            heappush(cola, (minutos + coste, camino + [vecino]))

print("Sin atasco:", ruta("Casa", "Trabajo"))
calles["Autovía"]["Trabajo"] = 15
print("Con atasco:", ruta("Casa", "Trabajo"))
`,
observa:['El tercer valor es el número de cruces examinados. En un mapa real, ese es el número que los atajos reducen de millones a cientos.']},
ejercicio:{p:'Una consulta con Dijkstra tarda 2,2 segundos y con atajos, 110 microsegundos. ¿Cuántas veces es más rápida?',r:20000,pista:'Pasa los segundos a microsegundos: 1 s = 1.000.000 µs.',sol:['2.200.000 / 110 = 20.000 veces.'],py:'print(round(2200000/110))'},
test:[
['¿Qué es un atajo en estos mapas?',['Una calle estrecha poco usada','El resumen de varios tramos','Un tramo sin datos de tráfico'],1,'No existe en la calle. Guarda el tiempo de un camino ya calculado.'],
['¿Qué hay que cambiar para pedir la ruta con menos cuestas?',['El algoritmo de búsqueda','Los nodos del grafo','El coste de los tramos'],2,'El algoritmo minimiza la suma de costes, midan lo que midan.']],
practica:[['Compara dos rutas en un grafo','grafos']],
fichas:['03.08','12.07','11.09'],
fuentes:[['Bast y otros · Route Planning in Transportation Networks (en inglés)','https://arxiv.org/pdf/1504.05140']]
})

dato('red-social',{grupo:'internet',orden:7,
titulo:'¿Cómo aguanta una red social a millones de personas?',
corto:'Se lee muchísimo más de lo que se escribe. Por eso, al publicar, tu mensaje se copia en las listas de tus seguidores, y abrir la aplicación consiste en leer una lista ya hecha.',
actores:['Autora','Servidores','Listas','Seguidor'],
pasos:[
[0,1,'Publica una foto','Un balanceador reparte las peticiones entre muchos servidores iguales. Cualquiera sirve, porque ninguno guarda datos propios.'],
[1,1,'Guarda el original','La foto va a un almacén de archivos y el texto, a una base de datos repartida en miles de trozos. Un cálculo sobre el identificador dice en qué trozo está cada cosa.'],
[1,0,'Publicado','La autora recibe el visto bueno enseguida. Lo que queda por hacer pasa a una cola y se hace después.'],
[1,2,'Reparte a los seguidores','Unos procesos leen la cola y añaden el identificador de la publicación a la lista de inicio de cada seguidor. Solo el identificador, no la foto.'],
[3,1,'Abre la aplicación','Es la operación más frecuente con mucha diferencia, así que es la que tiene que ser barata.'],
[2,1,'Lista casi preparada','El servidor lee la lista de memoria y añade las publicaciones de las cuentas enormes, que no se repartieron.'],
[1,3,'Ordena y responde','Se buscan los textos en la caché, se ordenan y se envían. Las fotos llegan desde una copia cercana.']],
porque:[
{t:'Trabajar al escribir o al leer',p:['En 2013, Twitter contaba unas 6.000 peticiones por segundo para escribir y 300.000 para leer cronologías. Con esa proporción sale a cuenta trabajar más al escribir.','El problema son las cuentas con millones de seguidores: un solo mensaje provoca millones de copias. La salida fue mezclar los dos métodos y juntar esas cuentas al leer.']},
{t:'Aceptar un pequeño retraso',p:['Dos personas pueden ver un número distinto de «me gusta» durante unos segundos. Facebook lo eligió a propósito en TAO, el sistema que guarda sus relaciones y que en 2013 atendía más de mil millones de lecturas por segundo: consideraba peor dejar de funcionar que ir algo atrasado. Lo estudias en [[18.03]].']}],
codigo:{t:'Copiar al publicar o juntar al leer',p:['Compara cuántas operaciones cuesta cada método. Cambia el límite a partir del cual una cuenta no se reparte.'],
src:String.raw`cuentas = {"Ana": 200, "Club": 5000, "Estrella": 2000000}   # seguidores
publica = {"Ana": 3, "Club": 10, "Estrella": 5}             # al día
lecturas = 20000000      # veces al día que alguien abre su inicio

al_escribir = sum(cuentas[c] * publica[c] for c in cuentas)
seguidas = 100           # cuentas que sigue cada persona
al_leer = lecturas * seguidas
print("Copiar siempre:", al_escribir + lecturas)
print("Juntar siempre:", al_leer)

limite = 100000
copias = sum(cuentas[c] * publica[c] for c in cuentas if cuentas[c] < limite)
famosas = 2              # cuentas enormes que sigue cada persona
print("Mezcla:", copias + lecturas * (1 + famosas))
print("Copias por cada mensaje de Estrella:", cuentas["Estrella"], "o 0 con la mezcla")
`,
observa:['La mezcla hace más operaciones en total que copiar siempre, pero elimina los picos de 2 millones de copias de golpe. Muchas veces se diseña para el peor momento.']},
ejercicio:{p:'Se publican 5.000 mensajes por segundo y cada autor tiene de media 75 seguidores. ¿Cuántas copias por segundo hay que hacer?',r:375000,pista:'Cada mensaje se copia una vez por seguidor.',sol:['5.000 × 75 = 375.000 copias por segundo.'],py:'print(5000*75)'},
test:[
['¿Por qué se preparan las listas al publicar?',['Porque se lee mucho más que se escribe','Porque así ocupan menos espacio','Porque la autora debe verlas primero'],0,'Se paga una vez al escribir y se ahorra en cada lectura. Ocupar, ocupan más.'],
['¿Qué se hace con una cuenta de 20 millones de seguidores?',['Se limita cuánto puede publicar','Se añade al leer cada inicio','Se copia de noche en las listas'],1,'Así no hay que hacer 20 millones de copias por mensaje.']],
practica:[['Compara dos estrategias de balanceo de carga','carga'],['Proyecto: plataforma distribuida de datos','proyectos/plataforma']],
fichas:['18.03','18.04','18.06'],
fuentes:[['Meta · TAO: The power of the graph, 2013 (en inglés)','https://engineering.fb.com/2013/06/25/core-infra/tao-the-power-of-the-graph/'],['High Scalability · La arquitectura de Twitter en 2013 (en inglés)','https://highscalability.com/the-architecture-twitter-uses-to-deal-with-150m-active-users/']]
})
