// Bloque 08 · Redes y telecomunicaciones
ampliar('08.01',{
minutos:50,
clave:'Internet funciona porque cada capa resuelve un problema y confía en la de abajo. Una página web no sabe si viaja por fibra o por wifi. Cada capa envuelve lo que recibe con su propia cabecera, y en el destino se abre en orden contrario.',
objetivos:['Asignar una función a cada capa de la pila de Internet.','Seguir la encapsulación de un mensaje con sus tamaños.','Distinguir lo que cambia en cada salto y lo que llega intacto.','Usar las capas para localizar una avería.'],
requiere:['01.03','01.07'],
abre:['08.02','08.04','08.06'],
desarrollo:[
{t:'Una carta dentro de otra',p:[
'Escribes una carta, la metes en un sobre con la dirección y la dejas en el buzón. El servicio de correos mete ese sobre en una saca y la saca en un camión. Tú no sabes nada de camiones y el camionero no lee tu carta.',
'Las redes se organizan igual. Enviar una foto exige convertir bits en señales, encontrar un camino por medio mundo, recuperar lo que se pierda y ponerse de acuerdo en el formato. Resolverlo todo en un solo programa sería inmanejable. Se reparte en **capas**, cada una con su **protocolo**: las reglas con las que hablan dos partes.']},
{t:'Las capas de Internet',p:[
{tabla:{cab:['Capa','Pregunta que resuelve','Ejemplos','Dirección'],filas:[['Aplicación','¿Qué significa el mensaje?','HTTP, DNS','Nombre'],['Transporte','¿A qué programa va? ¿Ha llegado?','TCP, UDP','Puerto'],['Red','¿Por dónde se llega a ese equipo?','IP','Dirección IP'],['Enlace','¿Cómo paso al equipo vecino?','Ethernet, wifi','Dirección MAC'],['Física','¿Cómo viaja cada bit?','Fibra, cobre, radio','']]}},
'El modelo **OSI** tiene siete capas porque separa sesión y presentación, que en Internet suelen quedar dentro de la aplicación. Cuando alguien dice «capa 7» habla de la aplicación, y con «capa 3», de la red.']},
{t:'Encapsular',p:[
'Al enviar, cada capa añade su **cabecera** delante de lo que recibe de arriba. TCP pone puertos y números de orden. IP, las direcciones de origen y destino. Ethernet, las del vecino. Al llegar, cada capa lee la suya, la quita y pasa el resto.',
{figura:'<svg viewBox="0 0 560 190" role="img" aria-label="Cada capa añade su cabecera: TCP, IP y Ethernet envuelven los 300 bytes de datos"><text x="6" y="32" fill="#49645f" font-size="13">Aplicación</text><rect x="322" y="10" width="150" height="34" rx="6" fill="#b4edcf"/><text x="397" y="32" text-anchor="middle" fill="#10312b">Datos 300</text><text x="6" y="76" fill="#49645f" font-size="13">TCP</text><rect x="250" y="54" width="70" height="34" rx="6" fill="#0e6e62"/><text x="285" y="76" text-anchor="middle" fill="#ffffff">TCP 20</text><rect x="322" y="54" width="150" height="34" rx="6" fill="#b4edcf"/><text x="397" y="76" text-anchor="middle" fill="#10312b">Datos 300</text><text x="6" y="120" fill="#49645f" font-size="13">IP</text><rect x="178" y="98" width="70" height="34" rx="6" fill="#103b34"/><text x="213" y="120" text-anchor="middle" fill="#ffffff">IP 20</text><rect x="250" y="98" width="70" height="34" rx="6" fill="#0e6e62"/><text x="285" y="120" text-anchor="middle" fill="#ffffff">TCP 20</text><rect x="322" y="98" width="150" height="34" rx="6" fill="#b4edcf"/><text x="397" y="120" text-anchor="middle" fill="#10312b">Datos 300</text><text x="6" y="164" fill="#49645f" font-size="13">Ethernet</text><rect x="106" y="142" width="70" height="34" rx="6" fill="#49645f"/><text x="141" y="164" text-anchor="middle" fill="#ffffff">Eth 14</text><rect x="178" y="142" width="70" height="34" rx="6" fill="#103b34"/><text x="213" y="164" text-anchor="middle" fill="#ffffff">IP 20</text><rect x="250" y="142" width="70" height="34" rx="6" fill="#0e6e62"/><text x="285" y="164" text-anchor="middle" fill="#ffffff">TCP 20</text><rect x="322" y="142" width="150" height="34" rx="6" fill="#b4edcf"/><text x="397" y="164" text-anchor="middle" fill="#10312b">Datos 300</text><rect x="474" y="142" width="64" height="34" rx="6" fill="#49645f"/><text x="506" y="164" text-anchor="middle" fill="#ffffff">CRC 4</text></svg>',pie:'Tamaños en bytes. Cada fila contiene entera la anterior.'},
'Cada paquete tiene nombre según la capa: **segmento** en TCP, **paquete** o datagrama en IP y **trama** en Ethernet.',
'Una trama Ethernet normal lleva como máximo 1.500 bytes de contenido. Es la **MTU**. Si quitas 20 de IP y 20 de TCP, quedan 1.460 para los datos. Un archivo grande se parte en miles de trozos.']},
{t:'Qué cambia por el camino',p:[
'Entre tu portátil y un servidor puede haber quince routers. Cada uno quita la envoltura de enlace, mira la dirección IP de destino y pone una envoltura nueva para el salto siguiente. Las direcciones MAC cambian en cada tramo.',
'Las direcciones IP se mantienen de extremo a extremo, salvo si algún equipo las traduce, como hace el router de casa. El contenido de la aplicación solo lo interpretan los extremos.']},
{t:'Capas para encontrar averías',p:[
'Si la web no carga, puedes ir de abajo arriba. ¿Hay enlace? ¿Tienes dirección IP? ¿Responde el router? ¿Responde un equipo de fuera por su IP? ¿Se traducen los nombres? ¿Contesta el servidor web? El primer «no» señala la capa.',
'El modelo es una ayuda para pensar. Hay protocolos que no encajan del todo, como TLS, que queda entre transporte y aplicación.']}
],
formal:[
{n:'Encapsulación',f:'PDU_{n} = cabecera_{n} + PDU_{n+1}',d:'La unidad de una capa contiene entera la de la capa superior. Ethernet añade también una comprobación al final.'},
{n:'Segmento máximo',f:'MSS = MTU − cabecera IP − cabecera TCP',d:'1.500 − 20 − 20 = 1.460 bytes con IPv4 y sin opciones.'},
{n:'Eficiencia',f:'η = datos útiles / bytes transmitidos',d:'Con mensajes diminutos, las cabeceras pesan más que el contenido.'},
{n:'Tramas necesarias',f:'⌈tamaño / MSS⌉',d:'Sin contar reenvíos ni confirmaciones.'},
{n:'Direcciones por salto',f:'MAC: cambian en cada enlace    IP: de extremo a extremo',d:'La excepción habitual de la IP es la traducción de direcciones, NAT.'}],
ejemplo:{t:'Los bytes de una petición',p:[
'El navegador pide una página con un texto HTTP de 300 bytes. Se envía por TCP sobre IPv4 y Ethernet. En Ethernet se cuentan 14 bytes de cabecera y 4 de comprobación.',
'Sigue el tamaño al bajar por las capas.'],
traza:{cab:['Capa','Añade','Tamaño','Qué contiene la cabecera'],filas:[['Aplicación','','300','La petición HTTP'],['TCP','20','320','Puertos, número de orden'],['IP','20','340','Direcciones IP de origen y destino'],['Ethernet','18','358','Direcciones MAC y comprobación']]},
fin:['De 358 bytes, 300 son útiles: el 84 %. Si el mensaje fuera de un solo byte, la trama debería rellenarse hasta el mínimo de 64 y la eficiencia no llegaría al 2 %.','En el router se quitan los 18 bytes de Ethernet y se ponen otros. Los 340 de dentro siguen casi iguales: cambia un contador de saltos y su comprobación.']},
codigo:[{t:'Envolver y desenvolver',p:['Cada capa mete el mensaje en un diccionario con su cabecera. El router cambia la envoltura exterior y no abre la de transporte.'],
src:String.raw`def envolver(capa, cabecera, contenido):
    trama = {"capa": capa}
    trama.update(cabecera)
    trama["contenido"] = contenido
    return trama

def mostrar(nombre, trama):
    print(nombre)
    sangria = "  "
    while isinstance(trama, dict):
        campos = ", ".join(f"{k}={v}" for k, v in trama.items() if k not in ("capa", "contenido"))
        print(sangria + trama["capa"] + ": " + campos)
        trama = trama["contenido"]
        sangria += "  "
    print(sangria + repr(trama))

mensaje = "GET /rutas"
segmento = envolver("TCP", {"origen": 50123, "destino": 443}, mensaje)
paquete = envolver("IP", {"origen": "192.168.1.20", "destino": "203.0.113.5", "saltos": 64}, segmento)
trama = envolver("Ethernet", {"origen": "portátil", "destino": "router"}, paquete)
mostrar("Sale del portátil", trama)

dentro = dict(trama["contenido"])
dentro["saltos"] -= 1
otra = envolver("Fibra", {"origen": "router", "destino": "operador"}, dentro)
mostrar("Sale del router", otra)

print("\nEficiencia según el tamaño del mensaje")
for datos in [1, 100, 1460]:
    total = max(64, datos + 20 + 20 + 18)
    print(f"{datos:>5} bytes: {100 * datos / total:.1f} %")`,
observa:['En una red doméstica real, el router cambiaría también la dirección de origen. Lo verás en [[08.04]].']}],
ejercicios:[
{p:'¿Cuántos segmentos de 1.460 bytes hacen falta para enviar una foto de 2.000.000 de bytes?',r:1370,u:'segmentos',pista:'Redondea hacia arriba.',sol:'2.000.000 / 1.460 = 1.369,9. Son 1.370 y el último va casi lleno.',py:'print(-(-2000000//1460))'},
{p:'Un mensaje de 460 bytes lleva 20 de TCP, 20 de IP y 18 de Ethernet. ¿Qué porcentaje de lo transmitido es útil? Redondea a la unidad.',r:89,u:'%',tol:.6,pista:'Divide 460 entre el total.',sol:'460 / 518 = 0,888, un 89 %.',py:'print(460/518*100)'},
{p:'Un paquete atraviesa 6 routers entre el origen y el destino. ¿Cuántas veces se envía dentro de una envoltura de enlace?',r:7,u:'veces',pista:'Dibuja los tramos entre equipos.',sol:'Seis routers forman siete enlaces, y en cada uno se usa una envoltura distinta.',py:'print(6+1)'}],
reto:{t:'¿En qué capa está la avería?',p:['Completa `averia(pruebas)`. Recibe un diccionario con los resultados de cinco pruebas: `"enlace"`, `"ip"`, `"router"`, `"exterior"` y `"dns"`. Devuelve el nombre de la primera que falla en ese orden, o `"aplicación"` si todas han ido bien. Una prueba que falte en el diccionario cuenta como fallida.'],
plantilla:String.raw`def averia(pruebas):
    orden = ["enlace", "ip", "router", "exterior", "dns"]
    return ""`,
solucion:String.raw`def averia(pruebas):
    for nombre in ["enlace", "ip", "router", "exterior", "dns"]:
        if not pruebas.get(nombre, False):
            return nombre
    return "aplicación"`,
casos:[['averia({"enlace": True, "ip": True, "router": True, "exterior": True, "dns": False})','"dns"'],['averia({"enlace": True, "ip": False, "router": False})','"ip"'],['averia({"enlace": True, "ip": True, "router": True, "exterior": True, "dns": True})','"aplicación"'],['averia({})','"enlace"'],['averia({"enlace": True, "ip": True, "router": True, "dns": True})','"exterior"']],
comentario:'Importa el orden: si no hay IP, las pruebas siguientes fallarán también y no aportan nada nuevo. En la vida real, un equipo puede no contestar a `ping` por configuración y estar sano.'},
practica:['Wireshark captura el tráfico de tu equipo y muestra cada paquete con sus capas desplegables. Es la mejor forma de ver esta ficha en acción. Úsalo solo en redes tuyas o con permiso.','La separación en capas permite cambiar piezas. Las webs siguieron funcionando al llegar el wifi y la fibra. HTTP/3 pasó de TCP a QUIC, que va sobre UDP, sin modificar los routers.','Cuando pidas ayuda con un problema de red, cuenta qué capas has comprobado. «Tengo IP, el router responde y los nombres no se traducen» ahorra la mitad del diagnóstico.'],
errores:[
['Confundir la dirección MAC con la IP','La MAC sirve para el enlace actual. La IP, para el recorrido entero.'],
['Creer que el modelo es una ley','Es una forma de ordenar ideas. Hay protocolos entre dos capas y equipos que miran varias.'],
['Pensar que Internet y la web son lo mismo','La web es una aplicación. Por la misma red viajan el correo, las videollamadas o los juegos.'],
['Olvidar las cabeceras al calcular','El tiempo de envío depende de todos los bytes, no solo de los datos.']],
test:[
['¿Qué capa se ocupa de llegar a un equipo de otra red?',['Física','Red','Transporte'],1,'El protocolo IP dirige los paquetes entre redes.'],
['¿Qué hace un router con la envoltura de enlace?',['La conserva intacta hasta el equipo de destino','La sustituye por otra para el siguiente tramo','La cifra antes de pasarla al siguiente tramo'],1,'Cada enlace tiene su tecnología y sus direcciones.'],
['¿Para qué sirve el puerto?',['Para saber a qué programa va el mensaje','Para saber a qué equipo de la red va el mensaje','Para elegir por qué cable sale'],0,'La IP identifica el equipo y el puerto, el programa dentro de él.'],
['La MTU es 1.500 y las cabeceras IP y TCP ocupan 40. ¿Cuántos datos caben por segmento?',['1.540','1.500','1.460'],2,'Las cabeceras viajan dentro del contenido de la trama.'],
['Funciona el acceso por IP y no por nombre. ¿Dónde buscarías primero?',['En el cable','En el DNS','En la capa física del servidor'],1,'La red llega. Lo que falla es traducir nombres.']],
fuentes:[['Familia de protocolos de internet · Wikipedia','https://es.wikipedia.org/wiki/Familia_de_protocolos_de_internet'],['Modelo OSI · Wikipedia','https://es.wikipedia.org/wiki/Modelo_OSI'],['Encapsulation (networking) · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Encapsulation_(networking)']]
})

ampliar('08.02',{
minutos:55,
clave:'Enviar datos es cambiar algo físico, como una tensión, una onda o una luz, y que otro lo reconozca al otro lado. El ruido y la distancia ponen un techo a la velocidad. La fibra gana porque la luz se debilita muy poco en ella.',
objetivos:['Separar el tiempo de propagación del de transmisión.','Calcular pérdidas de señal en decibelios.','Aplicar los límites de Nyquist y Shannon.','Comparar fibra, cobre y radio con criterios concretos.'],
requiere:['08.01','02.01'],
abre:['08.03','23.05'],
desarrollo:[
{t:'Un bit tiene que ser algo',p:[
'Por un cable no circulan ceros y unos. Circulan cambios de tensión. En la radio cambian ondas y en la fibra, luz. **Codificar** es decidir qué cambio representa cada dato.',
'Lo más simple es encender y apagar la luz. Para enviar más en el mismo tiempo se usan más niveles: con cuatro intensidades, cada símbolo lleva dos bits. Con radio y con fibra de larga distancia se cambian a la vez la amplitud y la fase de la onda. A eso se le llama **modulación**.',
'Más niveles significan más bits por símbolo, pero también menos separación entre ellos. Con ruido, el receptor los confunde.']},
{t:'Dos tiempos distintos',p:[
'La **propagación** es lo que tarda la señal en recorrer la distancia. En fibra va a unos 200.000 kilómetros por segundo, dos tercios de la velocidad de la luz en el vacío: 5 microsegundos por kilómetro.',
'La **transmisión** es lo que tarda en salir el mensaje completo, y depende de su tamaño y de los bits por segundo. Contratar más megas reduce esta parte. La primera no cambia.',
'De Madrid a Nueva York hay casi 5.800 km en línea recta. Ida y vuelta son como mínimo 58 ms en fibra, por muy rápida que sea la conexión. Los cables reales dan más rodeo.']},
{t:'Decibelios',p:[
'La señal se debilita con la distancia. Se mide en **decibelios** (dB), una escala logarítmica con dos ventajas: las pérdidas de cada tramo se suman, y los números son manejables.',
{lista:['Perder 3 dB es quedarse más o menos con la mitad de la potencia.','Perder 10 dB es quedarse con la décima parte.','Perder 20 dB, con la centésima.']},
'La fibra monomodo pierde unos 0,2 dB por kilómetro en la longitud de onda más favorable. Tras 50 km quedan 10 dB menos: la décima parte de la luz, suficiente para leerla. En un cable de cobre a frecuencias altas, 100 metros ya son un problema.']},
{t:'El techo de velocidad',p:[
'Un canal tiene un **ancho de banda** en hercios, el margen de frecuencias que deja pasar, y un nivel de ruido. En 1948, Claude Shannon demostró que esas dos cosas fijan una capacidad máxima. Por debajo se puede transmitir con tan pocos errores como quieras. Por encima, no.',
'Hay dos formas de subir el techo: más ancho de banda o mejor relación entre señal y ruido. La primera rinde más, porque la segunda está dentro de un logaritmo.']},
{t:'Fibra, cobre y radio',p:[
{tabla:{cab:['Medio','A favor','En contra'],filas:[['Fibra','Mucha distancia y capacidad, inmune a interferencias eléctricas','Conectores delicados, no lleva corriente'],['Cobre','Barato, puede alimentar equipos','Distancias cortas, capta ruido'],['Radio','Sin cables, permite moverse','Aire compartido, obstáculos e interferencias']]}},
'La luz se mantiene dentro de la fibra por **reflexión interna total**: el núcleo tiene un índice de refracción algo mayor que lo que lo rodea, y los rayos con poco ángulo rebotan sin salir. Una misma fibra puede llevar decenas de colores, cada uno con su propio flujo de datos.']}
],
formal:[
{n:'Tiempo de entrega',f:'t = distancia / v + bits / R',d:'v es la velocidad de la señal, unos 2 · 10^{8} m/s en fibra, y R los bits por segundo.'},
{n:'Decibelios',f:'dB = 10 · log_{10}(P_{2} / P_{1})',d:'Negativo si hay pérdida. Los de varios tramos se suman.'},
{n:'Nyquist, sin ruido',f:'R ≤ 2 · B · log_{2} M',d:'B es el ancho de banda en hercios y M el número de niveles distintos.'},
{n:'Shannon, con ruido',f:'C = B · log_{2}(1 + S/N)',d:'S/N es el cociente entre potencia de señal y de ruido, sin decibelios.'},
{n:'Datos en vuelo',f:'R · retardo',d:'Bits que caben en el cable a la vez. Importa para elegir la ventana de TCP en [[08.06]].'}],
ejemplo:{t:'¿Llega la luz?',p:[
'Un enlace de fibra mide 40 km. El emisor lanza 1 mW, que son 0 dBm. La fibra pierde 0,2 dB por km, hay dos conectores de 0,5 dB y cuatro empalmes de 0,1 dB. El receptor necesita al menos −20 dBm.',
'Resta cada pérdida en orden.'],
traza:{cab:['Tramo','Pérdida','Nivel después'],filas:[['Emisor','','0,0 dBm'],['Primer conector','0,5 dB','−0,5 dBm'],['40 km de fibra','8,0 dB','−8,5 dBm'],['Cuatro empalmes','0,4 dB','−8,9 dBm'],['Segundo conector','0,5 dB','−9,4 dBm']]},
fin:['Llegan −9,4 dBm, unos 0,115 mW. Sobran 10,6 dB respecto al mínimo. Los diseñadores dejan un margen de varios decibelios para el envejecimiento y las reparaciones.','Con esa reserva, la fibra podría alargarse unos 53 km más si la potencia fuera el único límite. A gran velocidad también importa que los pulsos se ensanchan por el camino, la **dispersión**.']},
codigo:[{t:'Latencia, tamaño y ruido',p:['La primera tabla separa los dos tiempos. La segunda compara dos formas de aumentar la capacidad de un canal de 20 MHz.'],
src:String.raw`import math

def entrega(km, bytes_, mbps):
    propaga = km / 200000 * 1000
    transmite = bytes_ * 8 / (mbps * 1e6) * 1000
    return propaga, transmite

print("caso                       propaga   transmite (ms)")
for nombre, km, tam, mbps in [
    ("clic a 5.800 km, 100 Mb/s", 5800, 500, 100),
    ("clic a 5.800 km, 1 Gb/s", 5800, 500, 1000),
    ("película cerca, 100 Mb/s", 50, 2e9, 100),
    ("película cerca, 1 Gb/s", 50, 2e9, 1000)]:
    a, b = entrega(km, tam, mbps)
    print(f"{nombre:<26} {a:>7.2f} {b:>11.2f}")

def shannon(mhz, snr_db):
    return mhz * math.log2(1 + 10 ** (snr_db / 10))

print()
for mhz, db in [(20, 25), (20, 28), (40, 25), (20, 50)]:
    print(f"{mhz} MHz y {db} dB: {shannon(mhz, db):>5.0f} Mb/s como máximo")`,
observa:['Para el clic, multiplicar por diez la velocidad no cambia nada apreciable. Para la película lo cambia todo. En el canal, duplicar la potencia de la señal son 3 dB y suben la capacidad mucho menos que duplicar los hercios.']}],
ejercicios:[
{p:'Una señal recorre 1.000 km de fibra a 200.000 km/s. ¿Cuántos milisegundos tarda en ir?',r:5,u:'ms',tol:.001,pista:'Tiempo es distancia entre velocidad.',sol:'1.000 / 200.000 = 0,005 s = 5 ms. Ida y vuelta serían 10.',py:'print(1000/200000*1000)'},
{p:'Un enlace pierde 30 dB. ¿Qué parte de la potencia llega? Responde en tanto por mil.',r:1,u:'por mil',tol:.001,pista:'Cada 10 dB dividen entre diez.',sol:'10^{−3} = 0,001, es decir, uno por mil.',py:'print(10**(-3)*1000)'},
{p:'Un canal sin ruido tiene 3.000 Hz y se usan 4 niveles. ¿Cuál es el máximo de Nyquist en bits por segundo?',r:12000,u:'b/s',pista:'Con cuatro niveles son 2 bits por símbolo.',sol:'2 × 3.000 × log_{2} 4 = 6.000 × 2 = 12.000.',py:'import math\nprint(2*3000*math.log2(4))'},
{p:'Un canal de 1 MHz tiene una relación S/N de 1.023 (sin decibelios). ¿Cuál es su capacidad en Mb/s?',r:10,u:'Mb/s',tol:.001,pista:'1 + 1.023 es una potencia de dos.',sol:'log_{2} 1.024 = 10. La capacidad es 1 × 10 = 10 Mb/s.',py:'import math\nprint(math.log2(1024))'}],
reto:{t:'Presupuesto de potencia',p:['Completa `margen(emision, sensibilidad, km, por_km, extras)`. La emisión y la sensibilidad están en dBm, `por_km` es la pérdida por kilómetro y `extras`, una lista de otras pérdidas en dB. Devuelve los decibelios que sobran, redondeados a un decimal. Si faltan, el resultado será negativo.'],
plantilla:String.raw`def margen(emision, sensibilidad, km, por_km, extras):
    return None`,
solucion:String.raw`def margen(emision, sensibilidad, km, por_km, extras):
    recibido = emision - km * por_km - sum(extras)
    return round(recibido - sensibilidad, 1)`,
casos:[['margen(0, -20, 40, 0.2, [0.5, 0.5, 0.4])','10.6'],['margen(0, -20, 100, 0.2, [])','0.0'],['margen(0, -20, 120, 0.2, [1])','-5.0'],['margen(3, -28, 10, 0.35, [0.5, 0.5, 17])','9.5'],['margen(5, -5, 0, 0.2, [])','10.0']],
comentario:'El cuarto caso se parece a una red doméstica de fibra. Los 17 dB son el divisor óptico que reparte la señal entre muchas casas: a cada una le llega una parte pequeña.'},
practica:['Las redes de fibra hasta el hogar comparten un tramo entre varias viviendas mediante divisores sin alimentación. Se llaman redes ópticas pasivas. El tráfico de cada casa va cifrado o separado por turnos.','Para reducir la latencia de una web hay que acercar los datos. Las redes de distribución de contenidos guardan copias en muchas ciudades. Contratar más ancho de banda no mueve el servidor.','No mires nunca el extremo de una fibra conectada. La luz es infrarroja, no se ve y puede dañar la retina.'],
errores:[
['Usar «ancho de banda» sin decir de qué','En señales son hercios. En informática suele querer decir bits por segundo. Están relacionados y no son iguales.'],
['Creer que más megas reducen el retardo de propagación','La distancia y la velocidad de la luz no cambian con el contrato.'],
['Multiplicar decibelios','Las pérdidas en dB se suman. Las que se multiplican son las proporciones.'],
['Meter decibelios en la fórmula de Shannon','Hay que convertirlos antes: 20 dB son una relación de 100.']],
test:[
['¿Qué parte del tiempo de entrega baja al aumentar los bits por segundo?',['La transmisión','La propagación','Las dos'],0,'La propagación depende de la distancia y del medio.'],
['Una señal pierde 3 dB. ¿Cuánta potencia queda?',['Un tercio','Más o menos la mitad','Tres cuartas partes'],1,'10^{−0,3} es 0,501.'],
['¿Qué dice el teorema de Shannon?',['Que el ruido y el ancho de banda fijan una capacidad máxima','Que la fibra puede transmitir sin errores a cualquier velocidad','Que el ruido hace inevitables los errores en todo canal'],0,'Por debajo de ese límite, los errores se pueden reducir cuanto haga falta.'],
['¿Por qué no se usan miles de niveles en cualquier canal?',['Porque el ruido haría confundirlos','Porque cada nivel necesita su propio cable','Porque cuantos más niveles, menos bits'],0,'Cuantos más niveles, menos separación hay entre ellos.'],
['¿Qué mantiene la luz dentro de la fibra?',['Un revestimiento de espejo metálico','La reflexión interna total','La refracción hacia el exterior'],1,'El núcleo tiene mayor índice de refracción que el revestimiento.']],
fuentes:[['Fibra óptica · Wikipedia','https://es.wikipedia.org/wiki/Fibra_%C3%B3ptica'],['Teorema de Shannon-Hartley · Wikipedia','https://es.wikipedia.org/wiki/Teorema_de_Shannon-Hartley'],['Decibelio · Wikipedia','https://es.wikipedia.org/wiki/Decibelio'],['Passive optical network · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Passive_optical_network']]
})

ampliar('08.03',{
minutos:50,
clave:'En una red local hay que decidir quién habla y a quién va cada trama. Los switches de Ethernet aprenden en qué boca está cada equipo y lo separan todo. El wifi no puede: el aire es de todos, y los turnos se llevan buena parte de la velocidad.',
objetivos:['Seguir cómo aprende un switch.','Explicar cómo evita el wifi las colisiones.','Relacionar IP y MAC mediante ARP.','Estimar por qué el wifi rinde menos de lo anunciado.'],
requiere:['08.01','08.02'],
abre:['08.04','08.05','23.05'],
desarrollo:[
{t:'Direcciones de fábrica',p:[
'Dentro de una red local los equipos se reconocen por su **dirección MAC**, de 48 bits, escrita en seis parejas hexadecimales como `3C:5A:B4:00:12:9F`. Cada interfaz tiene la suya: el portátil tiene una para el cable y otra para el wifi.',
'La primera mitad identificaba tradicionalmente al fabricante. Hoy muchos móviles usan direcciones aleatorias en el wifi para que no se los pueda seguir de un sitio a otro.',
'La trama Ethernet lleva destino, origen, tipo de contenido, los datos y una comprobación llamada **CRC**. Si la comprobación no cuadra, la trama se descarta sin avisar. Recuperarla es cosa de otra capa.']},
{t:'El switch aprende solo',p:[
'Los primeros Ethernet compartían un cable y las tramas podían chocar. Hoy cada equipo tiene su cable hasta un **switch** y puede enviar y recibir a la vez, sin colisiones.',
'Nadie configura dónde está cada uno. El switch mira el **origen** de cada trama y anota por qué boca ha entrado. Después mira el **destino**. Si lo conoce, envía solo por esa boca. Si no, por todas menos la de entrada. A eso se le llama inundar.',
'La dirección `FF:FF:FF:FF:FF:FF` es la de **difusión**: llega a todos. Si conectas dos switches formando un círculo, una difusión da vueltas sin fin y bloquea la red. El protocolo STP lo evita desactivando enlaces de más.']},
{t:'ARP: de la IP a la MAC',p:[
'Tu portátil quiere enviar algo a 192.168.1.1. Conoce la IP y necesita la MAC. Pregunta a todos: «¿quién tiene 192.168.1.1?». El dueño responde con su MAC, y el portátil la guarda un rato. Es el protocolo **ARP**, de IPv4. En IPv6 lo hace otro mecanismo, el descubrimiento de vecinos.',
'Si el destino está fuera de la red local, no se pregunta por él. Se pregunta por el router, y la trama se dirige a su MAC con la IP del destino final dentro.']},
{t:'Wifi: pedir la palabra',p:[
'En el aire solo puede hablar uno por canal, y mientras transmite no oye bien si otro lo está pisando. Por eso, en lugar de detectar choques, los evita: **CSMA/CA**.',
{pasos:[
['Escuchar','Si el canal está ocupado, espera.'],
['Esperar un poco más','Cuando queda libre, aguarda un número aleatorio de ranuras. Así es raro que dos empiecen a la vez.'],
['Transmitir','Envía la trama.'],
['Confirmar','El punto de acceso responde. Si no llega la confirmación, se repite con una espera mayor.']]},
'Si dos portátiles oyen al router y no se oyen entre sí, pueden hablar a la vez sin saberlo. Es el problema del **nodo oculto**.']},
{t:'Por qué nunca llegas a la cifra de la caja',p:[
'La velocidad anunciada es la de la señal en condiciones ideales y a menudo suma varias bandas. A eso hay que restarle esperas, confirmaciones y cabeceras. Además, el tiempo se reparte. Un equipo lejano transmite despacio y ocupa el aire más rato, con lo que retrasa a los demás.',
{tabla:{cab:['Banda','Alcance','Carácter'],filas:[['2,4 GHz','Mayor','Pocos canales sin solaparse, muy concurrida'],['5 GHz','Medio','Más canales y más anchos'],['6 GHz','Menor','Más espacio libre, solo equipos recientes']]}}]}
],
formal:[
{n:'Regla de un switch',f:'aprende: tabla[MAC origen] = boca    envía: tabla[MAC destino], o inunda',d:'Las entradas caducan a los pocos minutos por si alguien se cambia de sitio.'},
{n:'Dirección MAC',f:'48 bits = 6 bytes',d:'2^{48} son unos 281 billones de direcciones.'},
{n:'Espera aleatoria',f:'ranuras ∈ [0, CW], y tras cada fallo CW = 2·CW + 1',d:'La ventana crece hasta un máximo y vuelve al principio tras un éxito.'},
{n:'Probabilidad de coincidir',f:'dos equipos: 1 / (CW + 1)',d:'Si ambos eligen a la vez una espera entre 0 y CW.'},
{n:'Rendimiento con equipos lentos',f:'si todos envían lo mismo por turno: R = n / Σ (1 / r_{i})',d:'Velocidad total repartida entre n equipos con velocidades r_{i}. El más lento pesa mucho.'}],
ejemplo:{t:'Un switch recién encendido',p:['Tiene tres bocas. A está en la 1, B en la 2 y C en la 3. La tabla empieza vacía. Decide en cada trama qué se aprende y por dónde sale.'],
traza:{cab:['Trama','Aprende','¿Conoce el destino?','Sale por'],filas:[['A → B','A en la 1','No','2 y 3'],['B → A','B en la 2','Sí, la 1','1'],['A → B','Nada nuevo','Sí, la 2','2'],['C → todos','C en la 3','Es difusión','1 y 2'],['A → C','Nada nuevo','Sí, la 3','3']]},
fin:['Tres tramas han bastado para aprenderlo todo. Fíjate en que nunca se aprende del destino, sino del origen, porque solo del origen se sabe con seguridad por dónde ha entrado.']},
codigo:[{t:'El switch y el aire compartido',p:['La primera parte repite el ejemplo. La segunda calcula cuánto recibe cada equipo si todos envían tramas iguales por turnos.'],
src:String.raw`class Switch:
    def __init__(self, bocas):
        self.bocas = bocas
        self.tabla = {}
    def recibir(self, boca, origen, destino):
        self.tabla[origen] = boca
        if destino in self.tabla:
            salida = self.tabla[destino]
            return [] if salida == boca else [salida]
        return [b for b in self.bocas if b != boca]

s = Switch([1, 2, 3])
donde = {"A": 1, "B": 2, "C": 3}
for origen, destino in [("A", "B"), ("B", "A"), ("A", "B"), ("C", "todos"), ("A", "C")]:
    print(origen, "->", destino, "sale por", s.recibir(donde[origen], origen, destino))
s.recibir(1, "C", "A")
print("C se cambia a la boca 1:", s.tabla)

print()
def reparto(velocidades):
    tiempo_ronda = sum(1 / v for v in velocidades)
    return 1 / tiempo_ronda

for v in [[300], [300, 300], [300, 300, 6]]:
    print(v, f"-> {reparto(v):.1f} Mb/s para cada uno")`,
observa:['Un solo equipo a 6 Mb/s hunde a los otros dos, aunque estén al lado del router. Los puntos de acceso modernos reparten tiempo de aire en vez de tramas para limitar este efecto.']}],
ejercicios:[
{p:'Un switch de 8 bocas recibe por la 3 una trama para una MAC que no conoce. ¿Por cuántas bocas la envía, si todas tienen algo conectado?',r:7,u:'bocas',pista:'No la devuelve por donde ha entrado.',sol:'8 − 1 = 7.',py:'print(8-1)'},
{p:'Dos equipos wifi eligen a la vez una espera entre 0 y 15 ranuras. ¿Cuál es la probabilidad de que coincidan, en porcentaje?',r:6.25,u:'%',tol:.01,pista:'Hay 16 valores posibles.',sol:'1 / 16 = 0,0625, un 6,25 %.',py:'print(100/16)'},
{p:'Un equipo a 100 Mb/s y otro a 25 Mb/s se turnan con tramas del mismo tamaño. ¿Cuántos Mb/s consigue cada uno, sin contar esperas?',r:20,u:'Mb/s',tol:.001,pista:'Suma el tiempo que ocupa cada uno para enviar un megabit.',sol:'1/100 + 1/25 = 0,05 s por ronda, y en ella cada uno envía 1 Mb. Son 20 Mb/s para cada uno.',py:'print(1/(1/100+1/25))'}],
reto:{t:'Comprobar una MAC',p:['Completa `normalizar(mac)`. Acepta direcciones con dos puntos o guiones, en mayúsculas o minúsculas, y devuelve el formato `3c:5a:b4:00:12:9f`. Si no tiene seis partes de exactamente dos cifras hexadecimales, devuelve `None`.'],
plantilla:String.raw`def normalizar(mac):
    return mac`,
solucion:String.raw`def normalizar(mac):
    partes = mac.lower().replace("-", ":").split(":")
    if len(partes) != 6:
        return None
    for p in partes:
        if len(p) != 2 or any(c not in "0123456789abcdef" for c in p):
            return None
    return ":".join(partes)`,
casos:[['normalizar("3C-5A-B4-00-12-9F")','"3c:5a:b4:00:12:9f"'],['normalizar("3C:5A:B4:00:12:9F")','"3c:5a:b4:00:12:9f"'],['normalizar("3C:5A:B4:00:12")','None'],['normalizar("ZZ:5A:B4:00:12:9F")','None'],['normalizar("3C:5A:B4:0:012:9F")','None'],['normalizar("")','None']],
comentario:'Comprobar solo la longitud total dejaría pasar el quinto caso, que tiene doce cifras mal repartidas.'},
practica:['Si el wifi va mal, prueba con cable. Si con cable va bien, el problema está en el aire: distancia, paredes o canal saturado. Acercar el punto de acceso o cablear los equipos fijos suele servir más que cambiar de tarifa.','Usa WPA3 o, si no es posible, WPA2 con una contraseña larga. Ocultar el nombre de la red o filtrar por MAC protege poco, porque ambos datos viajan a la vista de quien escuche.','En una empresa, un switch puede dividirse en varias redes virtuales, o **VLAN**. Los teléfonos, los invitados y las cámaras quedan separados aunque compartan cable.'],
errores:[
['Creer que el switch usa direcciones IP','Un switch corriente mira direcciones MAC. Quien trabaja con IP es el router.'],
['Pensar que la MAC acompaña al paquete hasta el servidor','Solo sirve en el enlace local. El servidor no ve la de tu portátil.'],
['Confundir switch, router y punto de acceso','El aparato de casa suele reunir los tres. Sus funciones siguen siendo distintas.'],
['Esperar la velocidad de la caja','Incluye condiciones ideales y suma de bandas. Lo que obtienes depende del equipo, la distancia y los vecinos.']],
test:[
['¿De qué dato aprende un switch?',['De la MAC de origen de cada trama','De la MAC de destino de cada trama','De la IP de origen del paquete'],0,'Es el único del que sabe por qué boca ha entrado.'],
['¿Qué hace si no conoce el destino?',['Descarta la trama y avisa al equipo de origen','La envía por todas las bocas menos la de entrada','La devuelve por la boca de entrada'],1,'El destinatario la recibirá y los demás no le harán caso.'],
['¿Cómo se comporta el wifi ante las colisiones?',['Las detecta mientras transmite y corta el envío al momento','Intenta evitarlas con escucha y esperas aleatorias','No le afectan, porque usa el aire y no un cable'],1,'Un equipo no puede oír bien mientras emite.'],
['¿Para qué sirve ARP?',['Para averiguar la MAC de una IP de la red local','Para averiguar la IP que corresponde a un nombre','Para asignar una IP a cada equipo nuevo'],0,'Pregunta a todos y contesta el dueño de la dirección.'],
['Tu equipo envía algo a un servidor de otra red. ¿Qué MAC de destino pone?',['La del servidor','La del router','La suya'],1,'El router es el siguiente salto. La IP de destino sí es la del servidor.']],
fuentes:[['Ethernet · Wikipedia','https://es.wikipedia.org/wiki/Ethernet'],['Carrier-sense multiple access with collision avoidance · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Carrier-sense_multiple_access_with_collision_avoidance'],['Protocolo de resolución de direcciones · Wikipedia','https://es.wikipedia.org/wiki/Protocolo_de_resoluci%C3%B3n_de_direcciones'],['Dirección MAC · Wikipedia','https://es.wikipedia.org/wiki/Direcci%C3%B3n_MAC']]
})

ampliar('08.04',{
minutos:60,
clave:'Una dirección IP tiene dos partes: la red y el equipo. La máscara dice dónde está el corte. Con esa división, un router puede tratar millones de equipos como un solo destino. Saber calcularla te permite diseñar redes y entender por qué dos equipos no se ven.',
objetivos:['Calcular red, difusión y número de equipos con notación CIDR.','Decidir si dos direcciones están en la misma subred.','Dividir una red en subredes de distinto tamaño.','Explicar qué hace NAT y qué cambia con IPv6.'],
requiere:['05.03','08.03'],
abre:['08.05','08.07','08.10'],
desarrollo:[
{t:'Una dirección con código postal',p:[
'Si las direcciones se repartieran sin orden, cada router necesitaría una línea por equipo del planeta. Se hace como con el código postal: la primera parte dice la zona y solo al llegar importa el resto.',
'Una dirección **IPv4** son 32 bits, escritos como cuatro números de 0 a 255: `192.168.1.77`. Una **IPv6** son 128 bits en hexadecimal: `2001:db8::1f`. Los dos puntos seguidos resumen una serie de grupos a cero, y solo pueden aparecer una vez.',
'La dirección pertenece a la **interfaz de red**, no al equipo. Un portátil conectado por cable y wifi tiene dos.']},
{t:'La máscara marca el corte',p:[
'`192.168.1.77/24` significa que los primeros 24 bits son de **red** y los 8 restantes, de **equipo**. Es la notación **CIDR**. También se escribe como máscara: 24 unos seguidos de ceros son `255.255.255.0`.',
'Con una AND entre dirección y máscara sale la red: `192.168.1.0`. Con los bits de equipo a 1 sale la dirección de **difusión**: `192.168.1.255`. Ninguna de las dos se asigna a un equipo. Quedan 254.',
'Un prefijo más largo significa una red más pequeña. Cada bit que se añade la divide en dos.']},
{t:'¿Vecino o lejano?',p:[
'Antes de enviar, tu equipo aplica su máscara a la dirección de destino. Si el resultado es su propia red, entrega directamente. Si no, manda el paquete a la **puerta de enlace**, el router.',
'Una máscara mal puesta crea fallos raros. El equipo cree que un vecino está lejos, o que un equipo lejano es vecino, y unas cosas funcionan y otras no.',
'La configuración suele darla un servidor **DHCP**: dirección, máscara, puerta de enlace y servidores DNS, prestados por un tiempo.']},
{t:'Direcciones privadas y NAT',p:[
'Hay unos 4.300 millones de direcciones IPv4, menos que dispositivos. Tres rangos están reservados para uso interno y se repiten en millones de casas: `10.0.0.0/8`, `172.16.0.0/12` y `192.168.0.0/16`. No circulan por Internet.',
'El router de casa usa **NAT**. Cuando sale un paquete, cambia la dirección privada por la pública y apunta el puerto en una tabla. Al volver la respuesta, la consulta y la entrega. Desde fuera parece que hay un solo equipo.',
'Por eso nadie puede iniciar una conexión hacia tu portátil si no se configura antes. NAT no es un cortafuegos, aunque a veces lo parezca.']},
{t:'IPv6',p:[
'Con 2^{128} direcciones no hace falta compartir. Una red local recibe normalmente un `/64`, y cada equipo puede formar su propia dirección. No hay difusión: se usan grupos de multidifusión.',
'IPv4 e IPv6 no se entienden entre sí. Durante la transición, muchos equipos usan las dos a la vez, lo que se conoce como doble pila.']}
],
formal:[
{n:'Red',f:'red = dirección AND máscara',d:'Conserva los p primeros bits y pone a 0 los demás.'},
{n:'Difusión',f:'difusión = red OR NOT máscara',d:'Todos los bits de equipo a 1. Solo en IPv4.'},
{n:'Equipos asignables',f:'2^{32 − p} − 2',d:'Para prefijos p de hasta 30. En enlaces entre dos routers se admite /31, donde se usan las dos.'},
{n:'Misma subred',f:'A AND m = B AND m',d:'Cada equipo lo calcula con su propia máscara.'},
{n:'División',f:'pasar de /p a /q da 2^{q − p} subredes',d:'Cada una tiene 2^{32 − q} direcciones.'}],
ejemplo:{t:'¿En qué subred está 192.168.10.77/26?',p:[
'Con /26 quedan 6 bits de equipo: bloques de 64 direcciones. En el último número, las subredes empiezan en 0, 64, 128 y 192. El 77 cae en la que empieza en 64.',
'La tabla lo confirma en binario con el último byte.'],
traza:{cab:['Dato','Último byte','Dirección completa'],filas:[['Dirección','01001101','192.168.10.77'],['Máscara /26','11000000','255.255.255.192'],['Red, con AND','01000000','192.168.10.64'],['Difusión, con OR','01111111','192.168.10.127'],['Primer equipo','01000001','192.168.10.65'],['Último equipo','01111110','192.168.10.126']]},
fin:['Hay 62 direcciones para equipos. 192.168.10.130 está en otra subred, aunque los tres primeros números coincidan. Para hablar con ella hace falta un router.']},
codigo:[{t:'Calculadora de subredes',p:['Las direcciones se convierten en números de 32 bits. A partir de ahí todo son operaciones de bits.'],
src:String.raw`def a_numero(ip):
    n = 0
    for parte in ip.split("."):
        n = n * 256 + int(parte)
    return n

def a_texto(n):
    return ".".join(str((n >> d) & 255) for d in (24, 16, 8, 0))

def datos(cidr):
    ip, p = cidr.split("/")
    p = int(p)
    mascara = (2 ** 32 - 1) - (2 ** (32 - p) - 1)
    red = a_numero(ip) & mascara
    return red, p, red + 2 ** (32 - p) - 1

for cidr in ["192.168.10.77/26", "10.20.30.40/8", "172.16.5.9/20"]:
    red, p, fin = datos(cidr)
    print(f"{cidr:<18} red {a_texto(red)}  difusión {a_texto(fin)}  equipos {fin - red - 1}")

def repartir(cidr, necesidades):
    red, p, fin = datos(cidr)
    actual = red
    for nombre, equipos in sorted(necesidades.items(), key=lambda x: -x[1]):
        bits = 2
        while 2 ** bits - 2 < equipos:
            bits += 1
        if actual + 2 ** bits - 1 > fin:
            print(f"  {nombre}: no cabe")
            continue
        print(f"  {nombre:<9} {a_texto(actual)}/{32 - bits}  para {equipos}, caben {2 ** bits - 2}")
        actual += 2 ** bits

print("Reparto de 192.168.50.0/24")
repartir("192.168.50.0/24", {"oficina": 100, "wifi": 50, "cámaras": 20, "enlace": 2})`,
observa:['Se reparte de mayor a menor para que cada bloque empiece en un múltiplo de su tamaño. Añade un grupo de 60 equipos y mira qué deja de caber.']}],
ejercicios:[
{p:'¿Cuántos equipos admite una red /27?',r:30,u:'equipos',pista:'Quedan 5 bits.',sol:'2^{5} − 2 = 30.',py:'print(2**5-2)'},
{p:'¿Cuál es la dirección de red de 10.1.200.15/20?',r:'10.1.192.0',pista:'El corte está en el tercer número. Los bloques van de 16 en 16.',sol:'En el tercer byte quedan 4 bits de red. 200 es `11001000`, y con los cuatro primeros queda `11000000` = 192.',py:'import ipaddress\nprint(ipaddress.ip_interface("10.1.200.15/20").network.network_address)'},
{p:'Tienes un /22 y lo divides en redes /24. ¿Cuántas salen?',r:4,u:'subredes',pista:'Se añaden dos bits de red.',sol:'2^{24 − 22} = 4.',py:'print(2**(24-22))'},
{p:'¿Qué prefijo es el más ajustado para una red con 500 equipos? Escribe solo el número.',r:23,pista:'Busca los bits de equipo necesarios.',sol:'Con 8 bits hay 254 y con 9, 510. Quedan 32 − 9 = 23 de red.',py:'b=1\nwhile 2**b-2<500:b+=1\nprint(32-b)'}],
reto:{t:'¿Se ven directamente?',p:['Completa `misma_red(a, b, prefijo)`. Recibe dos direcciones IPv4 como texto y un prefijo de 1 a 32, y devuelve `True` si pertenecen a la misma red.'],
plantilla:String.raw`def misma_red(a, b, prefijo):
    # Convierte a número y compara los primeros bits
    return None`,
solucion:String.raw`def misma_red(a, b, prefijo):
    def numero(ip):
        n = 0
        for parte in ip.split("."):
            n = n * 256 + int(parte)
        return n
    bloque = 2 ** (32 - prefijo)
    return numero(a) // bloque == numero(b) // bloque`,
casos:[['misma_red("192.168.1.10", "192.168.1.200", 24)','True'],['misma_red("192.168.1.10", "192.168.1.200", 25)','False'],['misma_red("10.0.0.1", "10.255.0.1", 8)','True'],['misma_red("172.16.15.1", "172.16.16.1", 20)','False'],['misma_red("8.8.8.8", "1.1.1.1", 1)','True'],['misma_red("8.8.8.8", "8.8.8.9", 32)','False']],
comentario:'La división entera entre el tamaño del bloque descarta los bits de equipo, así que no hace falta construir la máscara. También vale desplazar a la derecha 32 − prefijo puestos.'},
practica:['`ip addr` en Linux, `ipconfig` en Windows e `ifconfig` en macOS muestran tu dirección y tu máscara. Si ves una que empieza por 169.254, el equipo no ha conseguido respuesta de DHCP.','Al diseñar una red virtual en la nube, elige rangos que no coincidan con los de la oficina ni con los de otras redes que vayas a unir. Dos redes con las mismas direcciones no se pueden conectar sin traducciones incómodas.','Muchas operadoras comparten una IPv4 pública entre varios clientes, con otro NAT en su red. En ese caso, abrir un puerto en el router de casa no basta para recibir conexiones.'],
errores:[
['Pensar que los tres primeros números siempre son la red','Eso solo ocurre con /24. El corte puede caer en mitad de un número.'],
['Creer que /28 es mayor que /24','El número indica bits de red. Cuantos más, menos equipos.'],
['Asignar a un equipo la primera o la última dirección','Son la de red y la de difusión.'],
['Tratar NAT como una protección suficiente','No revisa el contenido ni impide que un equipo de dentro abra conexiones. Hace falta un cortafuegos.']],
test:[
['¿Qué indica /24?',['Que quedan 24 bits para numerar los equipos','Que los primeros 24 bits identifican la red','Que en la red caben 24 equipos'],1,'Los otros 8 bits son del equipo.'],
['¿Cuántas direcciones asignables tiene un /30?',['2','4','30'],0,'Cuatro en total, menos red y difusión.'],
['Un destino no está en tu red local. ¿A quién entregas el paquete?',['A la puerta de enlace','A todos los vecinos','Al servidor DHCP'],0,'El router sabe por dónde seguir.'],
['¿Qué cambia NAT al salir un paquete de casa?',['La dirección de origen y a menudo el puerto','La dirección de destino y el contenido del mensaje','La dirección MAC del servidor de destino'],0,'Pone la pública y anota la equivalencia para la vuelta.'],
['¿Cuántos bits tiene una dirección IPv6?',['32','64','128'],2,'Son cuatro veces los de IPv4.']],
fuentes:[['Dirección IP · Wikipedia','https://es.wikipedia.org/wiki/Direcci%C3%B3n_IP'],['Classless Inter-Domain Routing · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing'],['Traducción de direcciones de red · Wikipedia','https://es.wikipedia.org/wiki/Traducci%C3%B3n_de_direcciones_de_red'],['IPv6 · Wikipedia','https://es.wikipedia.org/wiki/IPv6']]
})

ampliar('08.05',{
minutos:55,
clave:'Ningún router conoce el camino completo. Cada uno mira la dirección de destino, elige la regla más concreta de su tabla y entrega el paquete al siguiente. Los protocolos de enrutamiento mantienen esas tablas al día cuando se cae un enlace o aparece otro.',
objetivos:['Aplicar la regla del prefijo más largo.','Distinguir reenvío de enrutamiento.','Calcular tablas con vector de distancias y con estado del enlace.','Interpretar la salida de traceroute.'],
requiere:['08.04','12.07'],
abre:['08.06','08.10','18.01'],
desarrollo:[
{t:'Preguntar en cada cruce',p:[
'Viajas sin mapa. En cada cruce hay un cartel que dice por qué carretera se va a cada zona. Nadie te da la ruta entera, y aun así llegas. Un **router** es uno de esos cruces.',
'Hay dos tareas con nombres parecidos. El **reenvío** es mirar el cartel y mandar el paquete: se hace millones de veces por segundo. El **enrutamiento** es escribir los carteles: calcular las tablas, a un ritmo mucho más lento.']},
{t:'La regla más concreta gana',p:[
'Una tabla asocia prefijos con salidas. Varias líneas pueden encajar con el mismo destino. Se elige la de **prefijo más largo**, porque describe un conjunto más pequeño.',
'La línea `0.0.0.0/0` encaja con cualquier dirección. Es la **ruta por defecto**, que se usa si no hay nada mejor. En casa casi todo sale por ella.',
'Gracias a los prefijos se puede resumir. Si cuatro redes /24 contiguas y bien alineadas salen por el mismo sitio, basta una línea /22. Sin esa agregación, las tablas de Internet serían muchísimo mayores.']},
{t:'Aprender de los vecinos: vector de distancias',p:[
'Cada router cuenta a sus vecinos a qué distancia está de cada destino. Si mi vecino dice «a 3 de X» y él está a 1 de mí, yo puedo llegar en 4. Cada uno se queda con la mejor oferta. Es el algoritmo de **Bellman-Ford** repartido entre muchos equipos.',
{figura:faGrafo({nodos:{A:[90,150],B:[230,50],C:[370,150],D:[490,150]},aristas:[['A','B',1],['B','C',2],['A','C',7],['C','D',1]],ruta:['A','B','C','D'],alto:200,titulo:'Cuatro routers. De A a D conviene pasar por B y C, con coste 4'}),pie:'Es la red del programa de esta ficha. El enlace directo de A a C cuesta 7 y dar el rodeo por B, solo 3.'},
'Es sencillo, pero las malas noticias viajan despacio. Si se cae un enlace, dos routers pueden creerse el uno al otro e ir subiendo la cuenta: es la **cuenta al infinito**. Por eso RIP pone un límite de 15 saltos.']},
{t:'Dibujar el mapa: estado del enlace',p:[
'La alternativa es que cada router publique el estado de sus propios enlaces y todos reciban todos los anuncios. Con el mapa completo, cada uno calcula sus caminos más cortos con **Dijkstra**, el de [[12.07]]. Así funciona **OSPF**.',
'Reacciona antes a los cambios. A cambio, necesita más memoria y cálculo, y no sirve para el mapa de todo Internet.']},
{t:'Entre empresas manda la política: BGP',p:[
'Internet une decenas de miles de redes independientes, los **sistemas autónomos**: operadoras, universidades, grandes empresas. Entre ellos se usa **BGP**. Cada uno anuncia a qué prefijos llega y por qué lista de redes.',
'La elección no busca solo el camino corto. Cuentan los contratos y los costes. BGP se basa en la confianza: un anuncio equivocado puede desviar o dejar sin servicio a medio mundo. Ya ha pasado varias veces, y sistemas como RPKI ayudan a comprobar quién puede anunciar cada prefijo.']},
{t:'El contador que evita vueltas eternas',p:[
'Cada paquete lleva un número, **TTL** en IPv4, que baja en uno en cada router. Si llega a cero se descarta y se avisa al origen. Sin él, un error en las tablas dejaría paquetes girando para siempre.',
'`traceroute` lo aprovecha: envía paquetes con TTL 1, 2, 3… y anota quién se queja en cada caso.']}
],
formal:[
{n:'Prefijo más largo',f:'salida(d) = salida de la entrada con mayor p entre las que contienen d',d:'La longitud del prefijo decide, no el orden de las líneas.'},
{n:'Bellman-Ford',f:'D_{x}(y) = mín_{v} { c(x, v) + D_{v}(y) }',d:'v recorre los vecinos de x, y c(x, v) es el coste del enlace.'},
{n:'Dijkstra',f:'Θ((V + E) · log V) con cola de prioridad',d:'Se ejecuta en cada router, con el mapa completo y costes no negativos.'},
{n:'TTL',f:'TTL⁺ = TTL − 1; si es 0, se descarta',d:'En IPv6 se llama límite de saltos.'},
{n:'Agregación',f:'2^{k} redes /p contiguas y alineadas = una red /(p − k)',d:'La primera debe empezar en un múltiplo del bloque total.'}],
ejemplo:{t:'¿Por dónde sale?',p:[
'Un router tiene esta tabla. Decide la salida de cada destino antes de descubrirla.',
{tabla:{cab:['Prefijo','Salida'],filas:[['0.0.0.0/0','Internet'],['10.0.0.0/8','Sede'],['10.20.0.0/16','Taller'],['10.20.30.0/24','Laboratorio']]}}],
traza:{cab:['Destino','Líneas que encajan','Más larga','Salida'],filas:[['10.20.30.5','/0, /8, /16, /24','/24','Laboratorio'],['10.20.99.5','/0, /8, /16','/16','Taller'],['10.77.1.1','/0, /8','/8','Sede'],['93.184.1.1','/0','/0','Internet']]},
fin:['Si se retira la línea /24, el tráfico del laboratorio irá al taller. Si allí no saben qué hacer con él y lo devuelven, se formará un bucle, y el TTL lo acabará cortando.']},
codigo:[{t:'Una tabla y un mapa',p:['`buscar` aplica el prefijo más largo. Después, cuatro routers intercambian sus distancias por rondas hasta que nadie cambia nada.'],
src:String.raw`def numero(ip):
    n = 0
    for p in ip.split("."):
        n = n * 256 + int(p)
    return n

def buscar(tabla, destino):
    mejor, salida = -1, None
    for cidr, s in tabla:
        ip, p = cidr.split("/")
        p = int(p)
        bloque = 2 ** (32 - p)
        if numero(ip) // bloque == numero(destino) // bloque and p > mejor:
            mejor, salida = p, s
    return salida

tabla = [("0.0.0.0/0", "Internet"), ("10.20.30.0/24", "Laboratorio"),
         ("10.0.0.0/8", "Sede"), ("10.20.0.0/16", "Taller")]
for d in ["10.20.30.5", "10.20.99.5", "10.77.1.1", "93.184.1.1"]:
    print(d, "->", buscar(tabla, d))

enlaces = {("A", "B"): 1, ("B", "C"): 2, ("A", "C"): 7, ("C", "D"): 1}
vecinos = {}
for (x, y), c in enlaces.items():
    vecinos.setdefault(x, {})[y] = c
    vecinos.setdefault(y, {})[x] = c

dist = {x: {x: (0, x)} for x in vecinos}
ronda = 0
cambia = True
while cambia:
    cambia = False
    ronda += 1
    foto = {x: dict(d) for x, d in dist.items()}
    for x in vecinos:
        for v, c in vecinos[x].items():
            for y, (dv, _) in foto[v].items():
                if y not in dist[x] or c + dv < dist[x][y][0]:
                    dist[x][y] = (c + dv, v)
                    cambia = True
    print("ronda", ronda, "A:", " ".join(f"{y}={d} por {v}" for y, (d, v) in sorted(dist["A"].items()) if y != "A"))`,
observa:['En la primera ronda, A cree que lo mejor es ir directo a C con coste 7. En la segunda se entera de que por B cuesta 3. La última ronda no cambia nada y sirve para saber que se ha terminado.']}],
ejercicios:[
{p:'Una tabla tiene 0.0.0.0/0, 172.16.0.0/12 y 172.16.8.0/21. ¿Qué longitud de prefijo se usa para 172.16.20.1?',r:12,pista:'¿Hasta dónde llega el /21?',sol:'El /21 cubre de 172.16.8.0 a 172.16.15.255, y no incluye 172.16.20.1. El /12 sí.',py:'import ipaddress as i\nprint(max(n.prefixlen for n in map(i.ip_network,["0.0.0.0/0","172.16.0.0/12","172.16.8.0/21"]) if i.ip_address("172.16.20.1") in n))'},
{p:'Un router tiene dos vecinos. V1 está a coste 4 y dice llegar a X con 5. V2 está a coste 1 y dice llegar con 9. ¿Cuál es la mejor distancia hasta X?',r:9,pista:'Suma en cada caso el enlace propio.',sol:'Por V1 son 4 + 5 = 9 y por V2, 1 + 9 = 10. Gana V1, aunque esté más lejos.',py:'print(min(4+5,1+9))'},
{p:'¿Qué prefijo resume las redes 10.4.0.0/24, 10.4.1.0/24, 10.4.2.0/24 y 10.4.3.0/24? Escribe solo la longitud.',r:22,pista:'Son cuatro redes contiguas.',sol:'4 = 2^{2}, así que se quitan dos bits: 24 − 2 = 22. La red es 10.4.0.0/22.',py:'import ipaddress as i\nprint(next(i.collapse_addresses(i.ip_network(f"10.4.{k}.0/24") for k in range(4))).prefixlen)'}],
reto:{t:'Seguir un paquete',p:['Completa `camino(tablas, origen, destino, ttl)`. `tablas` indica, para cada router, el siguiente salto hacia cada destino. Devuelve la lista de routers por los que pasa, incluidos origen y destino. Cada salto gasta 1 de TTL. Si se agota antes de llegar, o falta la ruta, devuelve `None`.'],
plantilla:String.raw`def camino(tablas, origen, destino, ttl):
    ruta = [origen]
    return ruta`,
solucion:String.raw`def camino(tablas, origen, destino, ttl):
    ruta = [origen]
    actual = origen
    while actual != destino:
        if ttl == 0 or destino not in tablas.get(actual, {}):
            return None
        actual = tablas[actual][destino]
        ruta.append(actual)
        ttl -= 1
    return ruta`,
casos:[['camino({"A": {"C": "B"}, "B": {"C": "C"}}, "A", "C", 5)','["A", "B", "C"]'],['camino({"A": {"C": "B"}, "B": {"C": "A"}}, "A", "C", 20)','None'],['camino({"A": {"C": "B"}, "B": {"C": "C"}}, "A", "C", 1)','None'],['camino({}, "A", "A", 0)','["A"]'],['camino({"A": {}}, "A", "Z", 9)','None']],
comentario:'En el segundo caso, A y B se pasan el paquete sin fin. El TTL corta el bucle, igual que en una red real.'},
practica:['`traceroute` en Linux y macOS, o `tracert` en Windows, enseña los saltos. Los asteriscos indican que ese router no ha contestado a la prueba, no que esté averiado. Si los siguientes responden, por ahí se pasa.','La ruta de vuelta puede ser distinta de la de ida, porque cada extremo decide por su cuenta. Un tiempo alto en un salto intermedio que después baja suele deberse a que ese router atiende las pruebas con poca prioridad.','En una red en la nube o de contenedores también hay tablas de rutas. Si dos subredes no se ven, comprueba que cada una tenga ruta hacia la otra. Con solo la ida, la respuesta se pierde.'],
errores:[
['Usar la primera línea que encaja','Se comparan todas y gana la más larga. En los cortafuegos sí suele importar el orden, y de ahí la confusión.'],
['Creer que el origen elige toda la ruta','Solo decide el primer salto. Los demás los decide cada router.'],
['Confundir pocos saltos con camino rápido','Un salto por satélite puede tardar más que diez por fibra.'],
['Pensar que BGP busca siempre el camino más corto','Aplica antes las preferencias de cada red, que suelen ser comerciales.']],
test:[
['Encajan una ruta /8 y una /24. ¿Cuál se usa?',['La /8','La /24','La que se escribió antes'],1,'Gana el prefijo más largo, que es el más concreto.'],
['¿Qué necesita cada router en un protocolo de estado del enlace?',['El mapa de la red con sus costes','Solo la distancia que dicen los vecinos','La lista de usuarios'],0,'Con ese mapa calcula los caminos por su cuenta.'],
['¿Para qué sirve el TTL?',['Para que un paquete no circule para siempre','Para medir cuántos milisegundos tarda el paquete','Para dar prioridad a los paquetes urgentes'],0,'Baja en cada salto, y al llegar a cero el paquete se descarta.'],
['¿Qué protocolo une los sistemas autónomos de Internet?',['ARP','OSPF','BGP'],2,'OSPF se usa dentro de una organización.'],
['¿Qué es la cuenta al infinito?',['Un problema del vector de distancias cuando se cae un enlace','Un paquete que da vueltas porque nadie le ha puesto un TTL inicial','El número de rutas posibles en una red muy grande'],0,'Los routers se dan información antigua unos a otros y la distancia crece poco a poco.']],
fuentes:[['Encaminamiento · Wikipedia','https://es.wikipedia.org/wiki/Encaminamiento'],['Longest prefix match · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Longest_prefix_match'],['Border Gateway Protocol · Wikipedia','https://es.wikipedia.org/wiki/Border_Gateway_Protocol'],['Distance-vector routing protocol · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Distance-vector_routing_protocol']]
})

ampliar('08.06',{
minutos:60,
clave:'IP hace lo que puede: los paquetes se pierden, se repiten o llegan desordenados. TCP lo arregla numerando, confirmando y reenviando, a cambio de esperas. UDP los entrega tal cual llegan. Elegir depende de si prefieres recibirlo todo o recibirlo ya.',
objetivos:['Seguir la apertura de una conexión TCP.','Interpretar números de secuencia y confirmaciones.','Calcular la velocidad máxima según ventana y retardo.','Elegir entre TCP, UDP y QUIC para un caso concreto.'],
requiere:['08.01','08.05'],
abre:['08.08','08.09','18.02'],
desarrollo:[
{t:'Puertos: a qué programa va',p:[
'Tu equipo recibe a la vez un correo, un vídeo y una partida. Todos llegan a la misma dirección IP. El **puerto**, un número de 16 bits, dice a qué programa entregar cada cosa.',
'Los servidores escuchan en puertos conocidos: 443 para HTTPS, 53 para DNS, 22 para SSH. El cliente usa uno temporal. Una conexión TCP se identifica por cuatro datos: IP y puerto de cada extremo. Por eso un servidor puede atender a miles de clientes en su único puerto 443.']},
{t:'UDP: enviar y ya está',p:[
'**UDP** añade solo 8 bytes: puertos, longitud y una comprobación. No hay conexión, ni confirmación, ni orden. Si se pierde un datagrama, nadie avisa.',
'Encaja cuando un dato viejo no sirve. En una videollamada, el sonido de hace un segundo ya no interesa: es mejor un pequeño corte que una pausa. También en consultas breves, como DNS, donde es más rápido repetir la pregunta que abrir una conexión.']},
{t:'TCP: un flujo fiable',p:[
'**TCP** ofrece a la aplicación un flujo de bytes completo y en orden. Empieza con un saludo de tres pasos.',
{pasos:[
['SYN','El cliente propone abrir y dice por qué número empieza a contar.'],
['SYN-ACK','El servidor acepta, confirma ese número y da el suyo.'],
['ACK','El cliente confirma. Ya se pueden enviar datos.']]},
'Cada byte tiene un **número de secuencia**. El receptor contesta con el número del **siguiente byte que espera**. Una confirmación de 3.001 quiere decir «tengo todo hasta el 3.000».',
'Si no llega confirmación a tiempo, se reenvía. Si llegan tres confirmaciones repetidas, el emisor entiende que falta un trozo y lo reenvía sin esperar al temporizador.',
'TCP conserva los bytes y su orden, no los límites de tus mensajes. Dos envíos pueden llegar juntos en una sola lectura. Lo verás en [[08.09]].']},
{t:'Ventanas: no esperar a cada confirmación',p:[
'Enviar un segmento y esperar su respuesta sería lentísimo. Con 50 ms de ida y vuelta y 1.460 bytes por viaje, saldrían unos 29 KB por segundo. TCP permite tener varios segmentos en camino: la **ventana**.',
'La limitan dos cosas. El **control de flujo** evita desbordar al receptor, que anuncia cuánto espacio le queda. El **control de congestión** evita saturar la red.',
'Como nadie le dice a TCP la capacidad del camino, tantea. Empieza con poco y crece rápido: es el **arranque lento**, que duplica la ventana en cada vuelta. Al detectar pérdidas la reduce, y después sube con más cuidado. De ahí que una descarga tarde un momento en alcanzar su velocidad.']},
{t:'QUIC',p:[
'En TCP, si se pierde un segmento, todo lo que viene detrás espera, aunque pertenezca a otra imagen de la página. **QUIC** funciona sobre UDP y lleva varios flujos independientes, con cifrado integrado y una apertura más corta. Es la base de HTTP/3.',
'Que use UDP no lo hace poco fiable: las confirmaciones y los reenvíos están, solo que los hace QUIC.']}
],
formal:[
{n:'Identidad de una conexión',f:'(IP origen, puerto origen, IP destino, puerto destino)',d:'Cambiar cualquiera de los cuatro da una conexión distinta.'},
{n:'Confirmación acumulada',f:'ACK = primer byte que falta',d:'Confirma de golpe todos los anteriores.'},
{n:'Velocidad por ventana',f:'R ≤ ventana / RTT',d:'RTT es el tiempo de ida y vuelta. Con 65.535 bytes y 100 ms, unos 5,2 Mb/s.'},
{n:'Ventana para llenar el enlace',f:'W = capacidad · RTT',d:'Es el producto de ancho de banda y retardo.'},
{n:'Arranque lento',f:'ventana tras k vueltas ≈ W_{0} · 2^{k}',d:'Hasta un umbral o hasta la primera pérdida.'}],
ejemplo:{t:'Un segmento perdido',p:[
'El cliente envía 4.000 bytes en cuatro segmentos de 1.000, numerados desde el 1. El segundo se pierde. El receptor guarda los que llegan fuera de orden.',
'Adelanta qué número confirma cada vez.'],
traza:{cab:['Llega','Bytes','Entrega a la aplicación','Confirma'],filas:[['Segmento 1','1 a 1.000','1 a 1.000','1.001'],['Segmento 3','2.001 a 3.000','Nada, guarda','1.001'],['Segmento 4','3.001 a 4.000','Nada, guarda','1.001'],['Reenvío del 2','1.001 a 2.000','1.001 a 4.000','4.001']]},
fin:['Los segmentos 3 y 4 no se han reenviado. Al llegar el 2, la confirmación salta de golpe hasta el final.','Mientras faltaba el 2, la aplicación no recibió nada, aunque dos trozos más ya estaban en el equipo. Es el **bloqueo por cabeza de línea**, lo que QUIC intenta reducir.']},
codigo:[{t:'El receptor y la ventana',p:['La primera parte reordena segmentos y calcula las confirmaciones. La segunda cuenta las vueltas que tarda una descarga con arranque lento.'],
src:String.raw`class Receptor:
    def __init__(self):
        self.espera = 1
        self.guardados = {}
    def llega(self, inicio, longitud):
        if inicio >= self.espera:
            self.guardados[inicio] = longitud
        while self.espera in self.guardados:
            self.espera += self.guardados.pop(self.espera)
        return self.espera

r = Receptor()
for inicio in [1, 2001, 3001, 1001, 1001]:
    print(f"llega {inicio:>4}: ACK {r.llega(inicio, 1000)}")

def vueltas(bytes_, mss=1460, inicial=10):
    enviados, ventana, n = 0, inicial, 0
    while enviados < bytes_:
        enviados += ventana * mss
        ventana *= 2
        n += 1
    return n

print()
for tam in [10000, 100000, 1000000]:
    n = vueltas(tam)
    print(f"{tam:>7} bytes: {n} vueltas, {n * 20} ms con RTT 20, {n * 200} ms con RTT 200")

print()
for ventana in [65535, 1000000]:
    print(f"ventana {ventana}: {ventana * 8 / 0.1 / 1e6:.1f} Mb/s como máximo con RTT de 100 ms")`,
observa:['El último segmento repetido no cambia nada: el receptor vuelve a confirmar lo mismo. En los archivos pequeños manda el número de vueltas. Por eso reducir la distancia o el tamaño de una página se nota tanto.']}],
ejercicios:[
{p:'Un receptor ha recibido los bytes del 1 al 5.000 y del 6.001 al 7.000. ¿Qué número lleva su confirmación?',r:5001,pista:'Busca el primero que falta.',sol:'Faltan del 5.001 al 6.000. La confirmación acumulada es 5.001.',py:'s=set(range(1,5001))|set(range(6001,7001))\nn=1\nwhile n in s:n+=1\nprint(n)'},
{p:'¿Qué ventana, en kilobytes, hace falta para aprovechar un enlace de 100 Mb/s con 40 ms de ida y vuelta? Usa 1 KB = 1.000 bytes.',r:500,u:'KB',tol:.01,pista:'Multiplica y pasa de bits a bytes.',sol:'100.000.000 × 0,04 = 4.000.000 bits = 500.000 bytes = 500 KB.',py:'print(100e6*.04/8/1000)'},
{p:'La ventana es de 50.000 bytes y el RTT de 200 ms. ¿Cuál es la velocidad máxima en Mb/s?',r:2,u:'Mb/s',tol:.001,pista:'Solo puede salir una ventana por cada vuelta.',sol:'50.000 × 8 / 0,2 = 2.000.000 b/s = 2 Mb/s.',py:'print(50000*8/.2/1e6)'}],
reto:{t:'Las confirmaciones de TCP',p:['Completa `confirmaciones(segmentos)`. Recibe una lista de parejas `(inicio, longitud)` en el orden en que llegan, con el primer byte numerado como 1. Devuelve la lista de confirmaciones, una por segmento. Los segmentos no se solapan en parte, pero pueden repetirse.'],
plantilla:String.raw`def confirmaciones(segmentos):
    espera = 1
    guardados = {}
    return []`,
solucion:String.raw`def confirmaciones(segmentos):
    espera = 1
    guardados = {}
    acks = []
    for inicio, longitud in segmentos:
        if inicio >= espera:
            guardados[inicio] = longitud
        while espera in guardados:
            espera += guardados.pop(espera)
        acks.append(espera)
    return acks`,
casos:[['confirmaciones([(1, 100), (101, 100)])','[101, 201]'],['confirmaciones([(101, 100), (1, 100)])','[1, 201]'],['confirmaciones([(1, 100), (201, 50), (101, 100)])','[101, 101, 251]'],['confirmaciones([(1, 100), (1, 100)])','[101, 101]'],['confirmaciones([])','[]']],
comentario:'El bucle interior es la clave: un solo segmento puede completar un hueco y liberar muchos que estaban guardados.'},
practica:['`ss -tn` en Linux enseña las conexiones TCP y su estado. Muchas en TIME-WAIT son normales: se guardan un rato por si aparece un paquete rezagado. Muchas en CLOSE-WAIT suelen indicar que tu programa olvida cerrarlas.','Una conexión TCP puede quedarse abierta aunque el otro equipo haya desaparecido. Pon siempre un límite de tiempo en las operaciones de red. Lo desarrolla [[18.02]].','Reutilizar conexiones ahorra saludos. Los navegadores y las bibliotecas HTTP mantienen algunas abiertas. Si tu programa abre una por petición, perderá al menos una vuelta en cada una, y más con cifrado.'],
errores:[
['Pensar que la confirmación indica el último byte recibido','Indica el siguiente que se espera, y solo de lo que ha llegado sin huecos.'],
['Creer que TCP garantiza que el programa ha procesado los datos','Confirma que han llegado al sistema del otro equipo. Si la aplicación falla después, TCP no lo sabe.'],
['Decir que UDP es siempre más rápido','Ahorra esperas. Si después necesitas orden y reenvíos, tendrás que programarlos.'],
['Culpar al ancho de banda de toda lentitud','Con mucha distancia y archivos pequeños manda el número de vueltas.']],
test:[
['¿Cuántos mensajes tiene el saludo de TCP?',['Dos','Tres','Cuatro'],1,'SYN, SYN-ACK y ACK.'],
['Llegan del 1 al 100 y del 201 al 300. ¿Qué se confirma?',['101','301','201'],0,'El 101 es el primero que falta.'],
['¿Qué evita el control de flujo?',['Que el emisor desborde al receptor','Que se corte el cable','Que se saturen los routers'],0,'De la red se ocupa el control de congestión.'],
['¿Qué transporte encaja mejor con el sonido de una videollamada?',['Uno que reenvíe todo lo perdido, tarde lo que tarde','Uno como UDP, que no espera a los datos atrasados','Ninguno'],1,'Un trozo de sonido que llega tarde ya no se puede usar.'],
['¿Qué problema de TCP reduce QUIC?',['Que una pérdida detenga a todos los flujos','Que haya que usar direcciones IP','El consumo de disco'],0,'Sus flujos son independientes, de modo que solo espera el afectado.']],
fuentes:[['Protocolo de control de transmisión · Wikipedia','https://es.wikipedia.org/wiki/Protocolo_de_control_de_transmisi%C3%B3n'],['Protocolo de datagramas de usuario · Wikipedia','https://es.wikipedia.org/wiki/Protocolo_de_datagramas_de_usuario'],['TCP congestion control · Wikipedia (inglés)','https://en.wikipedia.org/wiki/TCP_congestion_control'],['QUIC · Wikipedia (inglés)','https://en.wikipedia.org/wiki/QUIC']]
})

ampliar('08.07',{
minutos:50,
clave:'El DNS traduce nombres en direcciones. Es una base de datos repartida por todo el mundo en la que cada zona tiene su responsable. Las respuestas se guardan un tiempo en caché, y por eso es rápido, y por eso un cambio tarda en verse.',
objetivos:['Seguir una consulta desde la raíz hasta la respuesta.','Distinguir los registros A, AAAA, CNAME, MX, NS y TXT.','Planificar un cambio teniendo en cuenta el TTL.','Diagnosticar si un fallo es de DNS.'],
requiere:['08.04','08.06'],
abre:['08.08','18.04','19.06'],
desarrollo:[
{t:'Nadie memoriza números',p:[
'Escribes `es.wikipedia.org` y el navegador necesita una dirección IP. Al principio de Internet, un solo archivo con todos los nombres se copiaba a cada equipo. Con unas decenas funcionaba. Con cientos de millones, imposible.',
'El **DNS** reparte el problema. Los nombres forman un árbol que se lee de derecha a izquierda. Arriba está la raíz, después `org`, después `wikipedia` y por último `es`. Cada parte la administra quien corresponde, y puede delegar lo que cuelga de ella.']},
{t:'Una consulta, paso a paso',p:[
'Tu equipo no recorre el árbol. Pregunta a un **resolutor**, normalmente el de tu operadora o uno público, y este hace el trabajo.',
{pasos:[
['Caché','El resolutor mira si ya tiene la respuesta. Casi siempre es así y termina aquí.'],
['Raíz','Si no la tiene, pregunta a un servidor raíz, que no sabe la respuesta pero indica quién lleva `org`.'],
['Dominio superior','El servidor de `org` indica quién lleva `wikipedia.org`.'],
['Servidor autorizado','El de `wikipedia.org` da la dirección.'],
['Respuesta','El resolutor te la entrega y la guarda.']]},
'Entre tu equipo y el resolutor la consulta es **recursiva**: quieres la respuesta final. Las que hace el resolutor son **iterativas**: cada servidor contesta con lo que sabe.']},
{t:'Tipos de registro',p:[
{tabla:{cab:['Tipo','Contiene','Ejemplo de uso'],filas:[['A','Dirección IPv4','Dónde está la web'],['AAAA','Dirección IPv6','Lo mismo con IPv6'],['CNAME','Otro nombre','Un alias hacia un servicio'],['MX','Servidor de correo y prioridad','Dónde se entrega el correo'],['NS','Servidor autorizado','Quién responde por la zona'],['TXT','Texto','Demostrar que el dominio es tuyo']]}},
'Un nombre con CNAME no puede tener otros registros. Por eso el dominio principal, que necesita al menos NS y SOA, no admite un CNAME corriente. Muchos proveedores ofrecen una alternativa propia.']},
{t:'TTL: la memoria del DNS',p:[
'Cada respuesta trae un **TTL**, los segundos que se puede guardar. Con 3.600, un cambio tarda hasta una hora en llegar a todos. No es que el cambio «se propague»: cada caché olvida la respuesta vieja a su ritmo.',
'Para mover un servicio sin sobresaltos, baja el TTL con antelación, espera a que caduque el valor antiguo, haz el cambio y después súbelo.',
'También se guardan las respuestas negativas. Si consultas un nombre antes de crearlo, puedes seguir viendo «no existe» durante un rato.']},
{t:'Seguridad',p:[
'El DNS original no demuestra quién contesta ni oculta lo que preguntas. **DNSSEC** firma las respuestas para detectar falsificaciones. **DNS sobre HTTPS** y **DNS sobre TLS** cifran la conversación con el resolutor, que aun así ve tus consultas.',
'Son cosas distintas. La primera protege la autenticidad del dato y las otras, la privacidad del tramo.']}
],
formal:[
{n:'Lectura del nombre',f:'raíz ← org ← wikipedia ← es',d:'De derecha a izquierda. El punto final de la raíz suele omitirse.'},
{n:'Límites',f:'cada etiqueta ≤ 63 bytes, nombre completo ≤ 255 bytes',d:'Los nombres con eñes o tildes se codifican con letras ASCII: es Punycode.'},
{n:'Validez en caché',f:'válida mientras ahora < guardada + TTL',d:'Cada resolutor cuenta desde que recibió la suya.'},
{n:'Peor caso de un cambio',f:'espera ≤ TTL antiguo',d:'Vale el TTL que tenía la respuesta guardada, no el nuevo.'},
{n:'Tiempo medio',f:'t = t_{caché} + (1 − aciertos) · t_{recorrido}',d:'Con muchos aciertos, el recorrido completo casi no se nota.'}],
ejemplo:{t:'Mudar una web de servidor',p:[
'La web está en 203.0.113.10 con un TTL de 86.400 segundos, un día. El viernes a las 12:00 hay que pasarla a 203.0.113.99 con el menor corte posible.'],
traza:{cab:['Momento','Acción','Qué ven los visitantes'],filas:[
['Miércoles 12:00','Bajar el TTL a 300','La dirección antigua'],
['Jueves 12:00','Nada: caducan las últimas copias de un día','La antigua, con TTL de 300'],
['Viernes 11:30','Comprobar el servidor nuevo','La antigua'],
['Viernes 12:00','Cambiar el registro A','Unos la nueva y otros la antigua'],
['Viernes 12:05','Las copias de 300 s han caducado','La nueva'],
['Lunes','Apagar el viejo y subir el TTL','La nueva']]},
fin:['Los dos servidores tienen que funcionar durante la transición. Algunos resolutores guardan las respuestas más de lo debido, y por eso el viejo sigue encendido el fin de semana.','Si el viernes se hubiera cambiado sin preparar nada, algunas personas habrían visto el servidor antiguo hasta el sábado a mediodía.']},
codigo:[{t:'Un resolutor con memoria',p:['Las zonas están en un diccionario. El reloj es una variable para poder adelantar el tiempo. Se cuentan las preguntas que salen a la red.'],
src:String.raw`ZONAS = {
    ".": {"org.": ("NS", "servidor-org")},
    "org.": {"ejemplo.org.": ("NS", "servidor-ejemplo")},
    "ejemplo.org.": {
        "ejemplo.org.": ("A", "203.0.113.10", 300),
        "www.ejemplo.org.": ("CNAME", "ejemplo.org.", 3600),
    },
}

class Resolutor:
    def __init__(self):
        self.cache = {}
        self.preguntas = 0

    def autorizado(self, nombre):
        zona = "."
        while True:
            self.preguntas += 1
            if nombre in ZONAS[zona] and ZONAS[zona][nombre][0] != "NS":
                return ZONAS[zona][nombre]
            siguiente = [z for z in ZONAS[zona] if nombre.endswith(z) and z in ZONAS and z != zona]
            if not siguiente:
                return None
            zona = siguiente[0]

    def resolver(self, nombre, ahora):
        if nombre in self.cache and ahora < self.cache[nombre][1]:
            registro = self.cache[nombre][0]
        else:
            registro = self.autorizado(nombre)
            if registro is None:
                return "no existe"
            self.cache[nombre] = (registro, ahora + registro[2])
        if registro[0] == "CNAME":
            return self.resolver(registro[1], ahora)
        return registro[1]

r = Resolutor()
def probar(nombre, ahora):
    antes = r.preguntas
    print(f"t={ahora:>4} {nombre:<17} {r.resolver(nombre, ahora):<13} preguntas: {r.preguntas - antes}")

probar("www.ejemplo.org.", 0)
probar("www.ejemplo.org.", 100)
ZONAS["ejemplo.org."]["ejemplo.org."] = ("A", "203.0.113.99", 300)
probar("www.ejemplo.org.", 200)
probar("www.ejemplo.org.", 301)
probar("blog.ejemplo.org.", 302)`,
observa:['En t = 200 la dirección ya ha cambiado y la respuesta es todavía la antigua. En t = 301 ha caducado el registro A, pero el alias sigue guardado, así que solo se repite parte del trabajo. Un resolutor real recordaría también qué servidor lleva cada zona y preguntaría menos.']}],
ejercicios:[
{p:'Una respuesta con TTL 600 se guarda a las 10:00:00. Pasan 7 minutos. ¿Cuántos segundos le quedan?',r:180,u:'s',pista:'Pasa los minutos a segundos.',sol:'600 − 420 = 180.',py:'print(600-7*60)'},
{p:'Consultar la caché cuesta 5 ms. Un recorrido completo añade 80 ms y ocurre en el 10 % de las consultas. ¿Cuál es el tiempo medio?',r:13,u:'ms',tol:.001,pista:'La caché se mira siempre.',sol:'5 + 0,1 × 80 = 13 ms.',py:'print(5+.1*80)'},
{p:'`www` es un CNAME hacia `tienda`, `tienda` es un CNAME hacia `nube` y `nube` tiene un registro A. ¿Qué tipo de registro termina la cadena?',r:'A',pista:'Se siguen los alias hasta llegar a una dirección.',sol:'El registro A de `nube`. Las cadenas largas añaden consultas y conviene acortarlas.',py:'z={"www":("CNAME","tienda"),"tienda":("CNAME","nube"),"nube":("A","1")}\nn="www"\nwhile z[n][0]=="CNAME":n=z[n][1]\nprint(z[n][0])'}],
reto:{t:'Elegir el servidor de correo',p:['Completa `servidores_correo(registros, dominio)`. `registros` es una lista de tuplas: nombre, tipo, valor y prioridad. Devuelve los valores de los registros `"MX"` del dominio, de menor a mayor prioridad numérica, que es el orden en que se intentan. Si empatan, por orden alfabético. No distingas mayúsculas en el dominio.'],
plantilla:String.raw`def servidores_correo(registros, dominio):
    return None`,
solucion:String.raw`def servidores_correo(registros, dominio):
    mx = [(prioridad, valor) for nombre, tipo, valor, prioridad in registros
          if tipo == "MX" and nombre.lower() == dominio.lower()]
    return [valor for _, valor in sorted(mx)]`,
casos:[['servidores_correo([("a.es", "MX", "m2", 20), ("a.es", "MX", "m1", 10)], "a.es")','["m1", "m2"]'],['servidores_correo([("a.es", "A", "1.2.3.4", 0)], "a.es")','[]'],['servidores_correo([("a.es", "MX", "m1", 10), ("b.es", "MX", "x", 5)], "A.ES")','["m1"]'],['servidores_correo([("a.es", "MX", "z", 10), ("a.es", "MX", "c", 10)], "a.es")','["c", "z"]'],['servidores_correo([], "a.es")','[]']],
comentario:'Un número menor significa mayor preferencia, al revés de lo que sugiere la palabra prioridad. Los servidores reales reparten al azar entre los empatados. Aquí se ordenan para poder comprobarlo.'},
practica:['`dig es.wikipedia.org` muestra la respuesta y los segundos que le quedan en caché. `dig +trace` recorre el árbol desde la raíz. En Windows tienes `nslookup`.','Para publicar una web con dominio propio en un servicio como GitHub Pages, añades registros A o un CNAME hacia sus servidores. También suelen pedirte un TXT que demuestre que el dominio es tuyo.','Un CNAME que apunta a un servicio que ya has cerrado es peligroso. Si alguien registra ese hueco, publicará contenido bajo tu nombre. Borra los registros cuando dejes de usar el servicio.'],
errores:[
['Decir que el cambio se propaga','Nadie lo reparte. Las copias antiguas caducan y se vuelve a preguntar.'],
['Bajar el TTL justo antes del cambio','Las copias ya guardadas conservan su TTL antiguo. Hay que hacerlo con esa antelación.'],
['Creer que DNSSEC oculta tus consultas','Firma las respuestas. Para cifrar la conversación están DNS sobre HTTPS y sobre TLS.'],
['Confundir dominio con alojamiento','Puedes tener el nombre en una empresa, el DNS en otra y la web en una tercera.']],
test:[
['¿Quién recorre el árbol de servidores en una consulta normal?',['El resolutor','El teclado','El servidor web'],0,'Tu equipo le pide la respuesta final y él hace las consultas intermedias.'],
['¿Qué registro contiene una dirección IPv6?',['A','AAAA','MX'],1,'El A es para IPv4.'],
['Cambias un registro cuyo TTL era de 3.600. ¿Cuánto puede tardar en verse, si las cachés respetan la norma?',['Hasta una hora','Siempre tres días','Nada, es inmediato para todos'],0,'Quien lo consultó justo antes conserva la copia durante 3.600 segundos.'],
['¿Qué contiene un CNAME?',['Una dirección IPv4','Otro nombre','Una contraseña'],1,'Es un alias. Después hay que resolver el nombre al que apunta.'],
['Un sitio responde por su IP y no por su nombre. ¿Qué capa del proceso falla?',['La traducción de nombres','El enlace físico','El disco del servidor'],0,'La red llega al servidor. El problema está en el DNS o en su configuración.']],
fuentes:[['Sistema de nombres de dominio · Wikipedia','https://es.wikipedia.org/wiki/Sistema_de_nombres_de_dominio'],['List of DNS record types · Wikipedia (inglés)','https://en.wikipedia.org/wiki/List_of_DNS_record_types'],['Domain Name System Security Extensions · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Domain_Name_System_Security_Extensions']]
})

ampliar('08.08',{
minutos:60,
clave:'HTTP es una conversación de preguntas y respuestas: un método, una ruta, unas cabeceras y a veces un cuerpo. HTTPS es la misma conversación dentro de un canal cifrado en el que, además, el servidor demuestra quién es.',
objetivos:['Leer una petición y una respuesta HTTP.','Elegir el método y el código de estado adecuados.','Seguir el establecimiento de una conexión TLS.','Usar la caché del navegador con validación.'],
requiere:['08.06','08.07'],
abre:['16.08','18.01','19.06'],
desarrollo:[
{t:'Una petición por dentro',p:[
'Pulsas un enlace. El navegador averigua la dirección con DNS, abre una conexión y envía un texto como este.',
{codigo:'GET /rutas?ciudad=leon HTTP/1.1\nHost: ejemplo.org\nAccept: text/html\n\n'},
'La primera línea lleva el **método**, la ruta y la versión. Después van las **cabeceras**, una por línea, y una línea en blanco que las cierra. La cabecera `Host` permite que un mismo servidor atienda muchos dominios.',
'La respuesta tiene la misma forma: `HTTP/1.1 200 OK`, cabeceras como `Content-Type` y el contenido. HTTP/2 y HTTP/3 envían esto en binario y comprimido, pero el significado es el mismo.']},
{t:'Métodos: qué quieres hacer',p:[
{tabla:{cab:['Método','Intención','¿Seguro?','¿Idempotente?'],filas:[['GET','Obtener','Sí','Sí'],['POST','Crear o procesar','No','No'],['PUT','Sustituir entero','No','Sí'],['PATCH','Cambiar una parte','No','No se garantiza'],['DELETE','Borrar','No','Sí']]}},
'**Seguro** significa que no pretende modificar nada. **Idempotente**, que repetirlo deja el mismo estado que hacerlo una vez. Es lo que permite reintentar tras un corte. Si repites un PUT, no pasa nada nuevo. Si repites un POST, quizá crees dos pedidos.']},
{t:'Códigos: qué ha pasado',p:[
{lista:['**2xx**, bien: 200 con contenido, 201 creado, 204 sin contenido.','**3xx**, mira en otro sitio: 301 permanente, 302 temporal, 304 usa tu copia.','**4xx**, problema de la petición: 400 mal formada, 401 falta identificarse, 403 no tienes permiso, 404 no existe, 429 demasiadas.','**5xx**, problema del servidor: 500 fallo interno, 503 no disponible.']},
'La diferencia entre 4xx y 5xx ayuda a decidir. Repetir un 400 sin cambiar nada volverá a fallar. Un 503 puede arreglarse solo dentro de un rato.']},
{t:'Sin memoria, con cookies',p:[
'HTTP no recuerda peticiones anteriores. Para mantener una sesión, el servidor envía una **cookie** con un identificador y el navegador la incluye en las siguientes.',
'Quien tenga esa cookie puede hacerse pasar por ti. Por eso se marca con `HttpOnly`, para que JavaScript no la lea, `Secure`, para que solo viaje cifrada, y `SameSite`, para limitar su envío desde otras webs.']},
{t:'La S de HTTPS',p:[
'Con HTTP simple, cualquiera que esté en medio puede leer y cambiar el contenido. **TLS** añade tres cosas: confidencialidad, integridad y autenticación del servidor.',
{pasos:[
['Saludo del cliente','Propone algoritmos y envía su parte de un intercambio de claves.'],
['Saludo del servidor','Envía su parte. Los dos calculan el mismo secreto, sin que nadie que escuche pueda deducirlo.'],
['Certificado y firma','El servidor muestra un documento firmado por una autoridad y demuestra que tiene la clave privada correspondiente.'],
['Datos','Todo lo que sigue va cifrado con claves de sesión.']]},
'En TLS 1.3 basta una vuelta antes de enviar la petición. El candado dice que hablas de forma privada con ese dominio. No dice que sus dueños sean honrados.']}
],
formal:[
{n:'Mensaje',f:'línea inicial + cabeceras + línea vacía + cuerpo',d:'Vale para la petición y para la respuesta en HTTP/1.1.'},
{n:'Idempotencia',f:'f(f(estado)) = f(estado)',d:'Habla del efecto en el servidor. La respuesta puede cambiar: el segundo DELETE puede dar 404.'},
{n:'Vueltas hasta la respuesta',f:'TCP + TLS 1.3: 1 + 1 + 1 = 3 RTT',d:'Una para TCP, otra para TLS y la de la propia petición. Con TLS 1.2 son 4. QUIC lo deja en 2 en una primera conexión.'},
{n:'Frescura en caché',f:'fresca si edad < max-age',d:'Se fija con `Cache-Control`. Mientras dura, no se pregunta al servidor.'},
{n:'Validación',f:'If-None-Match: etiqueta ⟹ 304 si no ha cambiado',d:'La etiqueta es el valor de `ETag` que envió el servidor. Una respuesta 304 no lleva cuerpo.'}],
ejemplo:{t:'Dos visitas a la misma imagen',p:[
'La primera vez, el servidor responde con `Cache-Control: max-age=3600` y `ETag: "v7"`. La imagen pesa 200 KB. Sigue lo que ocurre en cada visita posterior.'],
traza:{cab:['Momento','Petición','Respuesta','Bytes de imagen'],filas:[
['0 min','GET /foto.jpg','200, ETag "v7"','200 KB'],
['30 min','Ninguna, la copia es fresca','','0'],
['70 min','GET con If-None-Match: "v7"','304, sigue valiendo','0'],
['80 min','Ninguna, el 304 renovó la frescura','','0'],
['140 min, foto cambiada','GET con If-None-Match: "v7"','200, ETag "v8"','200 KB']]},
fin:['Se han descargado 400 KB en vez de 1.000. La pega está entre los minutos 70 y 130: si la foto cambia en ese rato, el visitante no lo sabrá.','Un truco habitual es poner la versión en el nombre, como `foto.v8.jpg`, y permitir que se guarde un año. Al cambiar el nombre, el navegador la pide de nuevo.']},
codigo:[{t:'Un servidor de texto',p:['Recibe la petición como texto, la separa en partes y contesta. No usa la red, así que puedes modificar los mensajes y ver el efecto.'],
src:String.raw`tareas = {1: "comprar entradas"}

def analizar(texto):
    cabeza, _, cuerpo = texto.partition("\n\n")
    lineas = cabeza.split("\n")
    metodo, ruta, version = lineas[0].split(" ")
    cabeceras = {}
    for l in lineas[1:]:
        nombre, _, valor = l.partition(":")
        cabeceras[nombre.strip().lower()] = valor.strip()
    return metodo, ruta, cabeceras, cuerpo

def atender(texto):
    metodo, ruta, cabeceras, cuerpo = analizar(texto)
    if "host" not in cabeceras:
        return 400, "falta Host"
    if ruta == "/tareas" and metodo == "POST":
        n = max(list(tareas) + [0]) + 1
        tareas[n] = cuerpo
        return 201, f"/tareas/{n}"
    if ruta.startswith("/tareas/") and ruta[8:].isdigit():
        n = int(ruta[8:])
        if metodo == "PUT":
            nueva = n not in tareas
            tareas[n] = cuerpo
            return (201 if nueva else 200), cuerpo
        if n not in tareas:
            return 404, "no existe"
        if metodo == "GET":
            return 200, tareas[n]
        if metodo == "DELETE":
            del tareas[n]
            return 204, ""
        return 405, "método no permitido"
    return 404, "no existe"

def probar(primera, cuerpo="", host="Host: ejemplo.org"):
    codigo, texto = atender(f"{primera} HTTP/1.1\n{host}\n\n{cuerpo}")
    print(f"{primera:<18} -> {codigo} {texto}")

probar("GET /tareas/1")
for _ in range(2):
    probar("POST /tareas", "llamar a Ana")
for _ in range(2):
    probar("PUT /tareas/1", "comprar billetes")
for _ in range(2):
    probar("DELETE /tareas/1")
probar("GET /tareas/2", host="Accept: text/html")
print("quedan:", tareas)`,
observa:['Repetir POST ha creado dos tareas iguales. Repetir PUT ha dejado lo mismo. El segundo DELETE da 404, pero el estado no cambia: sigue siendo idempotente.']}],
ejercicios:[
{p:'La ida y vuelta es de 60 ms. ¿Cuántos milisegundos pasan hasta recibir el primer byte con TCP y TLS 1.3 en una conexión nueva, sin contar DNS ni el trabajo del servidor?',r:180,u:'ms',pista:'Son tres vueltas.',sol:'3 × 60 = 180. Si la conexión ya está abierta, basta una: 60 ms.',py:'print(3*60)'},
{p:'Una API recibe una petición válida de una persona identificada que no tiene permiso para ese recurso. ¿Qué código corresponde?',r:403,pista:'No es que falte identificarse.',sol:'403. El 401 se usa cuando falta la identificación o no es válida. A veces se responde 404 para no revelar que el recurso existe.',py:'print(403)'},
{p:'Una página pide 30 archivos de 20 KB. En una segunda visita, 24 siguen frescos y los otros 6 responden 304. ¿Cuántas peticiones salen a la red?',r:6,u:'peticiones',pista:'Los frescos no preguntan.',sol:'Solo las 6 validaciones, y ninguna descarga el archivo.',py:'print(30-24)'}],
reto:{t:'¿Se puede reintentar?',p:['Completa `reintentar(metodo, codigo)`. `codigo` es un número, o `None` si no hubo respuesta. Devuelve `True` si es razonable repetir la petición sin cambiarla: cuando el método es idempotente, de la tabla de la ficha, y además no hubo respuesta o el código es 429, 502, 503 o 504. PATCH cuenta como no idempotente.'],
plantilla:String.raw`def reintentar(metodo, codigo):
    return None`,
solucion:String.raw`def reintentar(metodo, codigo):
    idempotente = metodo in ("GET", "PUT", "DELETE")
    temporal = codigo is None or codigo in (429, 502, 503, 504)
    return idempotente and temporal`,
casos:[['reintentar("GET", None)','True'],['reintentar("POST", None)','False'],['reintentar("PUT", 503)','True'],['reintentar("GET", 404)','False'],['reintentar("DELETE", 200)','False'],['reintentar("PATCH", 503)','False']],
comentario:'Es una norma prudente. Un POST también se puede repetir si la API admite una clave de idempotencia que le permita reconocer el duplicado. En [[18.02]] verás cuánto esperar entre intentos.'},
practica:['Abre las herramientas de desarrollo del navegador, pestaña de red, y recarga una página. Verás cada petición con su método, código, cabeceras y tiempos. Fíjate en cuáles salen de la caché.','`curl -v https://ejemplo.org` enseña desde la terminal la negociación TLS, las cabeceras enviadas y las recibidas. Es la forma más rápida de saber si falla el servidor o el código de la página.','No desactives la comprobación de certificados para que funcione. Eso quita la autenticación, que es la mitad de la protección. Revisa la fecha del equipo, el nombre del dominio y la cadena de certificados.'],
errores:[
['Usar GET para borrar o modificar','Los navegadores y buscadores pueden pedir enlaces por adelantado. Un GET que borra acabará borrando sin querer.'],
['Responder 200 con un mensaje de error dentro','Quien consume la API tiene que poder fiarse del código. Usa 4xx o 5xx.'],
['Enviar datos privados en la ruta','Las direcciones quedan en historiales y registros. Van mejor en el cuerpo o en una cabecera, y siempre con HTTPS.'],
['Pensar que el candado certifica la honradez','Una web fraudulenta también puede tener certificado válido. Comprueba el dominio.']],
test:[
['¿Qué método es idempotente?',['POST','PUT','Ninguno'],1,'Sustituir varias veces por el mismo contenido deja el mismo resultado.'],
['¿Qué significa un 304?',['Que la copia del navegador sigue valiendo','Que la página se ha movido a otra dirección','Que falta iniciar sesión para verla'],0,'El servidor evita enviar otra vez el contenido.'],
['¿A quién señala un código 5xx?',['Al servidor','Al usuario','Al teclado'],0,'La petición podía ser correcta y no se ha podido completar.'],
['¿Qué demuestra el certificado en HTTPS?',['Que el servidor controla ese dominio','Que la tienda es de fiar','Que la página no tiene errores'],0,'Una autoridad reconocida lo ha firmado después de comprobarlo.'],
['¿Cómo mantiene una web tu sesión si HTTP no recuerda nada?',['Con una cookie que el navegador envía en cada petición','Con la conexión TCP, que queda abierta hasta que cierras la sesión','Con la dirección IP de tu equipo'],0,'El identificador permite al servidor recuperar tus datos.']],
fuentes:[['Protocolo de transferencia de hipertexto · Wikipedia','https://es.wikipedia.org/wiki/Protocolo_de_transferencia_de_hipertexto'],['List of HTTP status codes · Wikipedia (inglés)','https://en.wikipedia.org/wiki/List_of_HTTP_status_codes'],['Transport Layer Security · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Transport_Layer_Security'],['HTTP ETag · Wikipedia (inglés)','https://en.wikipedia.org/wiki/HTTP_ETag']]
})

ampliar('08.09',{
minutos:60,
clave:'Un socket es el extremo de una conexión que tu programa puede leer y escribir. TCP entrega un flujo de bytes sin separaciones, así que eres tú quien debe marcar dónde acaba cada mensaje. Casi todos los fallos de principiante nacen de olvidarlo.',
objetivos:['Ordenar los pasos de un cliente y de un servidor TCP.','Separar mensajes dentro de un flujo de bytes.','Diseñar un protocolo con longitud o delimitador.','Tratar cierres, esperas y datos incompletos.'],
requiere:['08.06','07.01','01.04'],
abre:['10.10','18.01','23.05'],
desarrollo:[
{t:'Un enchufe entre programas',p:[
'Quieres que dos programas de distintos equipos se hablen. El sistema operativo ya sabe TCP. Lo que te ofrece es un **socket**: un objeto en el que escribes bytes y del que lees los que llegan. Por dentro es un descriptor, como el de un archivo.',
'Un archivo tiene final y siempre está ahí. La red no. El otro puede tardar, enviar la mitad o desaparecer. Buena parte del código de red consiste en prever esas tres cosas.']},
{t:'Los pasos de cada lado',p:[
{tabla:{cab:['Servidor','Cliente'],filas:[['`socket()`','`socket()`'],['`bind()`: elige dirección y puerto',''],['`listen()`: admite conexiones',''],['`accept()`: espera a alguien','`connect()`: hace el saludo de TCP'],['`recv()` y `sendall()`','`sendall()` y `recv()`'],['`close()`','`close()`']]}},
'Hay dos sockets en el servidor. El de **escucha** solo sirve para aceptar. Cada `accept()` devuelve otro nuevo para hablar con ese cliente. Así el primero puede seguir recibiendo gente.',
'Si escuchas en `127.0.0.1`, solo entran programas de tu propio equipo. Con `0.0.0.0` escuchas en todas las interfaces, y cualquiera que llegue a tu red puede intentarlo.']},
{t:'El flujo no tiene comas',p:[
'Envías `hola` y después `adiós`. El otro lado puede leer `holaadiós`, o `ho` y luego `laadiós`. TCP asegura los bytes y su orden, no los trozos en que los enviaste.',
'`recv(1024)` devuelve **hasta** 1.024 bytes. Puede dar uno. Si devuelve cero bytes, el otro ha cerrado su lado. En tu ordenador, probando contra ti mismo, casi siempre llega todo junto. En Internet deja de ocurrir, y el programa falla sin que hayas tocado nada.']},
{t:'Dos formas de separar mensajes',p:[
{lista:['**Delimitador**: cada mensaje acaba en una marca, por ejemplo un salto de línea. Es cómodo para texto. Si la marca puede aparecer dentro, hay que escaparla.','**Longitud por delante**: primero un número de tamaño fijo, por ejemplo 4 bytes, que dice cuántos siguen. Sirve para cualquier contenido.']},
'En los dos casos necesitas un **búfer**: añades lo que llega, extraes los mensajes completos y conservas el resto para la próxima lectura.',
'El número se escribe con el byte más significativo primero, el **orden de red**. Si cada extremo usa el suyo, un 5 puede leerse como 83.886.080.']},
{t:'Prever lo malo',p:[
'Pon un **tiempo límite** a cada lectura. Pon también un **tamaño máximo**: si alguien anuncia un mensaje de 4 GB, no reserves la memoria. Cierra siempre, aunque haya errores.',
'Para atender a muchos a la vez puedes usar un hilo por conexión, un grupo de hilos o un bucle de eventos, como viste en [[07.04]].']}
],
formal:[
{n:'Lectura',f:'0 ≤ len(recv(n)) ≤ n',d:'Con n mayor que 0, cero bytes significa que el otro extremo ha terminado de enviar.'},
{n:'Escritura',f:'send puede enviar menos de lo pedido; sendall repite hasta acabar',d:'En Python, usa `sendall` salvo que controles tú lo pendiente.'},
{n:'Mensaje con longitud',f:'n en 4 bytes, orden de red, y después n bytes',d:'Admite hasta 4.294.967.295 bytes. Fija tú un máximo mucho menor.'},
{n:'Orden de red',f:'n = b_{0}·2^{24} + b_{1}·2^{16} + b_{2}·2^{8} + b_{3}',d:'El primer byte que viaja es el más significativo.'},
{n:'Propiedad del receptor',f:'mensajes(trozos) no depende de cómo se parta el flujo',d:'Una prueba excelente: envía lo mismo byte a byte y compara.'}],
ejemplo:{t:'Tres mensajes en cuatro lecturas',p:['El protocolo usa el salto de línea como final, que aquí se escribe ⏎. El cliente envía `HOLA⏎`, `SUMA 2 3⏎` y `FIN⏎`. La red los entrega partidos de otra forma. Sigue el búfer.'],
traza:{cab:['Llega','Búfer al añadir','Mensajes extraídos','Queda'],filas:[['HO','HO','','HO'],['LA⏎SUMA','HOLA⏎SUMA','HOLA','SUMA'],[' 2 3⏎FI','SUMA 2 3⏎FI','SUMA 2 3','FI'],['N⏎','FIN⏎','FIN','']]},
fin:['Los mensajes son los mismos que se enviaron, sea cual sea el corte. Si la conexión se cerrara con algo en el búfer, ese mensaje estaría incompleto y habría que tratarlo como un error.']},
codigo:[{t:'Un receptor que no se fía de los cortes',p:['La red se simula cortando los bytes en trozos de distinto tamaño. El resultado tiene que ser el mismo en todos los casos. La página no permite abrir sockets, pero esta es la parte que hay que escribir bien.'],
src:String.raw`MAXIMO = 1000

def empaquetar(texto):
    datos = list(texto.encode("utf-8"))
    n = len(datos)
    return [(n >> d) & 255 for d in (24, 16, 8, 0)] + datos

class Receptor:
    def __init__(self):
        self.bufer = []
    def recibir(self, trozo):
        self.bufer += trozo
        mensajes = []
        while len(self.bufer) >= 4:
            n = 0
            for b in self.bufer[:4]:
                n = n * 256 + b
            if n > MAXIMO:
                raise ValueError("mensaje demasiado grande")
            if len(self.bufer) < 4 + n:
                break
            mensajes.append(bytes(self.bufer[4:4 + n]).decode("utf-8"))
            self.bufer = self.bufer[4 + n:]
        return mensajes

flujo = []
for texto in ["hola", "", "mañana a las 9", "fin"]:
    flujo += empaquetar(texto)
print("bytes en total:", len(flujo), " cabecera del primero:", flujo[:4])

for tam in [1, 5, 100]:
    r = Receptor()
    recibidos, lecturas = [], 0
    for i in range(0, len(flujo), tam):
        recibidos += r.recibir(flujo[i:i + tam])
        lecturas += 1
    print(f"trozos de {tam:>3}: {lecturas:>2} lecturas -> {recibidos}")

try:
    Receptor().recibir([127, 0, 0, 0])
except ValueError:
    print("longitud absurda: se rechaza y se cierra")`,
observa:['«mañana a las 9» tiene 14 letras y ocupa 15 bytes, porque la ñ son dos en UTF-8. La longitud cuenta bytes. Si se decodificara cada trozo por separado, el corte podría caer en mitad de la ñ.']},
{t:'Para ejecutar en tu ordenador',p:['Este es un servidor de eco completo. En la página solo se muestra como texto, porque aquí no hay red. Cópialo en un archivo y conéctate desde otra terminal con `nc 127.0.0.1 5000`.'],
src:String.raw`PROGRAMA = '''
import socket

with socket.create_server(("127.0.0.1", 5000)) as escucha:
    while True:
        conexion, direccion = escucha.accept()
        with conexion:
            conexion.settimeout(30)
            try:
                while datos := conexion.recv(4096):
                    conexion.sendall(datos)
            except OSError as error:
                print("se cierra", direccion, error)
'''
print(PROGRAMA.strip())`,
observa:['Atiende a un cliente cada vez. Si se conecta un segundo, espera en la cola de `listen` hasta que acabe el primero. El eco es de los pocos servicios que no necesitan separar mensajes.']}],
ejercicios:[
{p:'El protocolo pone 4 bytes de longitud. ¿Cuántos bytes ocupa en total el mensaje `año` en UTF-8?',r:8,u:'bytes',pista:'La ñ ocupa dos.',sol:'a, ñ y o son 1 + 2 + 1 = 4 bytes. Con la cabecera, 8.',py:'print(4+len("año".encode()))'},
{p:'Llegan los cuatro bytes de longitud 0, 0, 1, 44. ¿Qué longitud indican en orden de red?',r:300,pista:'El tercer byte pesa 256.',sol:'1 × 256 + 44 = 300.',py:'print(int.from_bytes(bytes([0,0,1,44]),"big"))'},
{p:'Un servidor tiene un socket de escucha y 25 clientes conectados. ¿Cuántos sockets TCP tiene abiertos?',r:26,u:'sockets',pista:'¿Qué devuelve `accept`?',sol:'Uno por cliente y el de escucha: 26.',py:'print(25+1)'}],
reto:{t:'Separar por líneas',p:['Completa `mensajes(trozos)`. Recibe la lista de textos que ha ido entregando la red y devuelve una pareja: la lista de mensajes completos, sin el salto de línea `"\\n"`, y lo que ha quedado sin terminar.'],
plantilla:String.raw`def mensajes(trozos):
    bufer = ""
    completos = []
    return None`,
solucion:String.raw`def mensajes(trozos):
    bufer = ""
    completos = []
    for t in trozos:
        bufer += t
        while "\n" in bufer:
            linea, bufer = bufer.split("\n", 1)
            completos.append(linea)
    return completos, bufer`,
casos:[['mensajes(["HO", "LA\\nSUMA", " 2 3\\nFI", "N\\n"])','(["HOLA", "SUMA 2 3", "FIN"], "")'],['mensajes(["a\\nb\\nc"])','(["a", "b"], "c")'],['mensajes([])','([], "")'],['mensajes(["sin final"])','([], "sin final")'],['mensajes(["\\n", "\\n"])','(["", ""], "")']],
comentario:'El `while` interior es imprescindible, porque un trozo puede traer varias líneas. Es la misma estructura que las confirmaciones de TCP: acumular, extraer lo completo y guardar el resto.'},
practica:['En el trabajo diario rara vez usarás sockets directamente. HTTP, los WebSockets y los clientes de bases de datos ya resuelven los mensajes. Conocer esta capa te ayuda a entender sus errores: conexión rechazada, tiempo agotado, conexión cerrada por el otro extremo.','«Conexión rechazada» quiere decir que llegaste al equipo y nadie escucha en ese puerto. «Tiempo agotado» suele indicar que un cortafuegos descarta los paquetes o que el equipo no está.','Si reinicias un servidor y dice que la dirección está en uso, puede quedar otra copia en marcha o conexiones recientes en espera. `ss -ltnp` enseña quién escucha en cada puerto. La opción `SO_REUSEADDR` ayuda en el segundo caso en Linux y macOS.'],
errores:[
['Suponer que un `recv` equivale a un mensaje','Funciona en las pruebas locales y falla en la red. Usa siempre un búfer y un criterio de final.'],
['Contar letras en lugar de bytes','Con tildes y eñes no coinciden. Codifica primero y mide después.'],
['Leer sin límite de tiempo','Un cliente que se conecta y calla puede ocupar el servidor para siempre.'],
['Escuchar en `0.0.0.0` sin necesidad','Expone el servicio a toda la red. Para pruebas, usa `127.0.0.1`.']],
test:[
['¿Qué devuelve `accept()`?',['Un socket nuevo para hablar con ese cliente','El primer mensaje que ha enviado el cliente','El mismo socket de escucha, ya conectado'],0,'El de escucha sigue libre para aceptar a otros.'],
['`recv(1000)` ha devuelto 300 bytes. ¿Qué sabes?',['Que el mensaje era de 300 bytes','Que por ahora había 300 disponibles','Que se han perdido 700'],1,'Pueden llegar más. El final del mensaje lo decide tu protocolo.'],
['`recv` devuelve cero bytes. ¿Qué significa?',['Que hay que esperar un segundo','Que el otro extremo ha cerrado su envío','Un error de memoria'],1,'Es el equivalente al final de un archivo.'],
['¿Qué ventaja tiene poner la longitud delante?',['Admite cualquier byte en el contenido','Evita tener que juntar varios `recv`','Funciona sin que el otro lado lo sepa'],0,'No hay que buscar una marca que podría aparecer dentro.'],
['¿Quién puede conectarse a un servidor que escucha en 127.0.0.1?',['Cualquiera de Internet','Solo programas del mismo equipo','Los equipos de la misma wifi'],1,'Es la dirección de bucle local y no sale a la red.']],
fuentes:[['Socket de Internet · Wikipedia','https://es.wikipedia.org/wiki/Socket_de_Internet'],['Berkeley sockets · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Berkeley_sockets'],['Endianness · Wikipedia','https://es.wikipedia.org/wiki/Endianness']]
})

ampliar('08.10',{
minutos:50,
clave:'Una VPN mete paquetes enteros dentro de otros cifrados y crea la impresión de estar en otra red. Protege el tramo hasta el servidor VPN. Más allá, tu tráfico sigue como siempre, y ese servidor pasa a ver lo que antes veía tu operadora.',
objetivos:['Explicar qué es un túnel y qué se cifra.','Diferenciar túnel completo y túnel dividido.','Calcular el efecto del túnel en el tamaño de los paquetes.','Juzgar qué protege una VPN y qué no.'],
requiere:['08.04','08.05','08.08'],
abre:['19.01','19.04','18.09'],
desarrollo:[
{t:'Un sobre dentro de otro, otra vez',p:[
'Trabajas desde casa y necesitas un servidor que solo es accesible en la oficina. Su dirección es privada, 10.8.0.20, y no existe en Internet. Abrirlo al mundo sería peligroso.',
'La solución es un **túnel**. Tu equipo prepara el paquete para 10.8.0.20 como si estuviera en la oficina. Después lo cifra y lo mete en otro dirigido a la dirección pública del servidor VPN. Este lo abre y lo suelta en la red interna.',
'Por el camino solo se ven dos direcciones públicas y datos cifrados. El sistema operativo lo maneja como una **interfaz de red virtual**: una tarjeta que no existe, con su propia dirección.']},
{t:'Quién entra y con qué clave',p:[
'Cifrar no basta. Hay que saber con quién hablas. Las VPN actuales autentican a los dos extremos con claves públicas o certificados, y negocian claves de sesión que cambian cada poco. Así, si roban una clave a largo plazo, no pueden descifrar lo grabado antes.',
'**WireGuard** es un ejemplo de diseño pequeño: usa UDP, un juego fijo de algoritmos y una lista de equipos con su clave pública y las direcciones que se le permiten a cada uno. **IPsec** y **OpenVPN** son más antiguos y configurables.']},
{t:'¿Todo por el túnel o solo una parte?',p:[
{lista:['**Túnel completo**: todo el tráfico va por la VPN, también el vídeo que ves en el descanso. La empresa puede filtrarlo, y su conexión lo soporta.','**Túnel dividido**: solo van las redes internas. Lo demás sale directamente. Es más rápido y deja al equipo conectado a dos sitios a la vez.']},
'La diferencia está en la tabla de rutas de [[08.05]]. En el completo, la ruta por defecto apunta al túnel. En el dividido, solo los prefijos internos.',
'El DNS se olvida con facilidad. Si las consultas salen por fuera, los nombres internos no funcionan y alguien puede ver qué sitios visitas. Es una **fuga de DNS**.']},
{t:'El túnel ocupa sitio',p:[
'El paquete exterior añade cabeceras. Si el de dentro ya medía lo máximo, el conjunto no cabe. Por eso la interfaz virtual tiene una MTU menor.',
'Cuando está mal ajustada aparece un síntoma muy reconocible: el `ping` funciona, las páginas pequeñas cargan y las grandes se quedan colgadas.']},
{t:'Qué protege y qué no',p:[
'Una VPN de empresa da acceso a una red privada. Una VPN comercial solo cambia por dónde sales a Internet. Ninguna te vuelve anónimo: las cookies, tu cuenta y las características del navegador te siguen identificando.',
'En una wifi pública, HTTPS ya protege el contenido. La VPN añade ocultar a quién visitas. A cambio, tienes que confiar en su proveedor.',
'Dentro de una empresa, estar en la VPN no debería abrir todas las puertas. El enfoque de **confianza cero** comprueba a la persona, el dispositivo y el permiso en cada acceso.']}
],
formal:[
{n:'Encapsulación',f:'exterior = IP_{pública} + cabecera VPN + cifrado(IP_{privada} + datos)',d:'El original viaja completo dentro, direcciones incluidas.'},
{n:'MTU del túnel',f:'MTU_{túnel} = MTU − sobrecarga',d:'WireGuard suma 60 bytes sobre IPv4 y 80 sobre IPv6. De ahí su valor habitual de 1.420.'},
{n:'Datos por segmento',f:'MSS = MTU_{túnel} − 40',d:'Con IPv4 y TCP sin opciones dentro del túnel.'},
{n:'Retardo',f:'t ≈ t(equipo, VPN) + t(VPN, destino)',d:'El rodeo se nota si el servidor VPN está lejos.'},
{n:'Entrada por el túnel',f:'aceptar ⟺ autenticado y origen interno ∈ direcciones permitidas',d:'Evita que un equipo autorizado se haga pasar por otro.'}],
ejemplo:{t:'El camino de un paquete',p:[
'Tu portátil tiene 192.168.1.20 en casa y 10.99.0.2 en el túnel. La VPN está en 203.0.113.50. Quieres abrir la web interna de 10.8.0.20 y hay túnel dividido.'],
traza:{cab:['Lugar','Origen y destino visibles','¿Se puede leer el contenido?'],filas:[
['Aplicación del portátil','10.99.0.2 → 10.8.0.20','Sí'],
['Wifi de casa','192.168.1.20 → 203.0.113.50','No, cifrado'],
['Internet, tras el NAT','IP pública de casa → 203.0.113.50','No, cifrado'],
['Servidor VPN, al abrir','10.99.0.2 → 10.8.0.20','Lo que no proteja HTTPS'],
['Red de la oficina','10.99.0.2 → 10.8.0.20','Lo que no proteja HTTPS']]},
fin:['El servidor interno ve una dirección del túnel y necesita una ruta de vuelta hacia 10.99.0.0. Si falta, la petición llega y la respuesta se pierde.','Si a la vez abres una web pública, sale directamente desde casa, sin pasar por la oficina.']},
codigo:[{t:'Rutas, túnel y tamaños',p:['El programa decide por dónde va cada destino con los dos tipos de túnel. Después calcula cuánto cabe. El cifrado se indica solo como una etiqueta. No es una implementación de seguridad.'],
src:String.raw`def numero(ip):
    n = 0
    for p in ip.split("."):
        n = n * 256 + int(p)
    return n

def salida(rutas, destino):
    mejor = (-1, None)
    for cidr, interfaz in rutas:
        ip, p = cidr.split("/")
        bloque = 2 ** (32 - int(p))
        if numero(ip) // bloque == numero(destino) // bloque:
            mejor = max(mejor, (int(p), interfaz))
    return mejor[1]

VPN = "203.0.113.50"
dividido = [("0.0.0.0/0", "wifi"), ("10.0.0.0/8", "túnel")]
completo = [("0.0.0.0/0", "túnel"), (VPN + "/32", "wifi")]

for nombre, rutas in [("dividido", dividido), ("completo", completo)]:
    print("Túnel", nombre)
    for destino in ["10.8.0.20", "198.51.100.7", VPN]:
        print(f"  {destino:<13} por {salida(rutas, destino)}")

def enviar(origen, destino, datos, mtu=1500, sobrecarga=60):
    dentro = datos + 40
    fuera = dentro + sobrecarga
    estado = "cabe" if fuera <= mtu else "NO cabe, hay que fragmentar o reducir"
    return f"interior {dentro}, exterior {fuera}: {estado}"

print()
for datos in [100, 1400, 1460]:
    print(datos, "bytes ->", enviar("10.99.0.2", "10.8.0.20", datos))`,
observa:['En el túnel completo hay una excepción: la dirección del propio servidor VPN sale por la wifi. Sin ella, los paquetes del túnel intentarían entrar en el túnel, y no saldría ninguno.']}],
ejercicios:[
{p:'La red tiene una MTU de 1.500 y la VPN añade 60 bytes. ¿Cuántos bytes de datos caben en un segmento TCP dentro del túnel, con 40 de cabeceras internas?',r:1400,u:'bytes',pista:'Resta las dos cosas.',sol:'1.500 − 60 − 40 = 1.400.',py:'print(1500-60-40)'},
{p:'De tu casa a la VPN hay 30 ms de ida y vuelta, y de la VPN a la web, 45. Sin VPN tardas 25. ¿Cuántos milisegundos añade el túnel en cada vuelta?',r:50,u:'ms',pista:'Compara los dos caminos completos.',sol:'30 + 45 = 75 y 75 − 25 = 50 ms, sin contar el trabajo de cifrar.',py:'print(30+45-25)'},
{p:'La wifi de casa usa 192.168.1.0/24 y la oficina también. Quieres llegar a 192.168.1.40 de la oficina con túnel dividido y las dos rutas tienen prefijo /24. ¿Cuántas rutas igual de concretas encajan con ese destino?',r:2,u:'rutas',pista:'La de la red local y la del túnel.',sol:'Encajan las dos y el prefijo no decide. Lo normal es que gane la red local y no llegues a la oficina. Por eso conviene que las empresas eviten los rangos típicos de las casas.',py:'import ipaddress as i\nprint(sum(i.ip_address("192.168.1.40") in i.ip_network(n) for n in ["192.168.1.0/24","192.168.1.0/24"]))'}],
reto:{t:'¿Qué ve cada uno?',p:['Completa `visible(quien, vpn, https)`. `quien` es `"operadora"`, `"proveedor vpn"` o `"web"`. Los otros dos son booleanos. Devuelve lo que puede saber de tu visita: `"todo"` si ve el contenido, `"destino"` si solo ve qué sitio visitas o `"nada"` si no ve ni eso.',
'Reglas: la web siempre lo ve todo. Sin VPN, la operadora ve el contenido si no hay HTTPS, y el destino si lo hay, y el proveedor VPN no ve nada. Con VPN, la operadora no ve el destino, y el proveedor pasa a ver lo que antes veía ella.'],
plantilla:String.raw`def visible(quien, vpn, https):
    return ""`,
solucion:String.raw`def visible(quien, vpn, https):
    if quien == "web":
        return "todo"
    en_medio = "proveedor vpn" if vpn else "operadora"
    if quien != en_medio:
        return "nada"
    return "destino" if https else "todo"`,
casos:[['visible("operadora", False, True)','"destino"'],['visible("operadora", False, False)','"todo"'],['visible("operadora", True, False)','"nada"'],['visible("proveedor vpn", True, True)','"destino"'],['visible("proveedor vpn", True, False)','"todo"'],['visible("web", True, True)','"todo"'],['visible("proveedor vpn", False, True)','"nada"']],
comentario:'La VPN no elimina al observador: cambia quién es. Es un modelo simplificado. La operadora sabe que usas una VPN, cuándo y cuántos datos mueves, y el tamaño del tráfico a veces da pistas.'},
practica:['Para administrar servidores, una VPN con pocas personas autorizadas permite no publicar el acceso SSH ni la base de datos en Internet. Reduce mucho la superficie expuesta. Sigue haciendo falta autenticación en cada servicio.','Si la VPN conecta y no llegas a nada, revisa en orden: dirección del túnel, ruta hacia la red interna, ruta de vuelta, cortafuegos y DNS. Si llegas y se cuelga con archivos grandes, prueba a bajar la MTU.','Con teletrabajo, un portátil infectado dentro de la VPN tiene acceso a la red interna. Se combina con autenticación multifactor, equipos actualizados y permisos por servicio.'],
errores:[
['Creer que una VPN te hace anónimo','Tu cuenta, las cookies y el navegador te identifican igual. Y el proveedor conoce tu dirección.'],
['Pensar que sustituye a HTTPS','El túnel termina en el servidor VPN. Desde ahí hasta la web, lo que no lleve HTTPS va sin cifrar.'],
['Olvidar la ruta de vuelta','La red interna tiene que saber que las direcciones del túnel están detrás del servidor VPN.'],
['Dar acceso a toda la red a cualquiera que se conecte','Limita qué puede alcanzar cada persona. Es el mínimo privilegio de [[07.10]].']],
test:[
['¿Qué viaja dentro del paquete exterior de una VPN de red?',['Solo la contraseña','El paquete original completo, cifrado','La dirección MAC del servidor web'],1,'Incluye sus direcciones privadas, que no se ven desde fuera.'],
['¿Qué caracteriza a un túnel dividido?',['Solo va por la VPN el tráfico hacia ciertas redes','Todo el tráfico se reparte entre dos servidores VPN','Cada paquete se parte en dos y se cifra'],0,'Lo decide la tabla de rutas.'],
['Visitas una web HTTP sin cifrar usando una VPN. ¿Quién puede leer el contenido?',['Nadie, porque el túnel cifra todo el camino hasta la web','El proveedor de la VPN y quien esté entre él y la web','Solo tu operadora, porque ve pasar la conexión'],1,'El cifrado del túnel acaba en el servidor VPN.'],
['El `ping` funciona y las descargas grandes se cuelgan. ¿Qué revisarías?',['La MTU del túnel','El color del cable','El TTL del DNS'],0,'Los paquetes grandes no caben con la cabecera añadida.'],
['¿Qué defiende el enfoque de confianza cero?',['Comprobar identidad y permisos en cada acceso, también dentro de la red','Confiar en cualquier equipo que ya haya entrado por la VPN de la empresa','Bloquear todo el tráfico que venga de Internet'],0,'Estar en la red interna deja de ser prueba suficiente.']],
fuentes:[['Red privada virtual · Wikipedia','https://es.wikipedia.org/wiki/Red_privada_virtual'],['WireGuard · Wikipedia (inglés)','https://en.wikipedia.org/wiki/WireGuard'],['Zero trust architecture · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Zero_trust'],['Maximum transmission unit · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Maximum_transmission_unit']]
})
