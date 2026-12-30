dato('08',{
test:[
['08.01','Un mensaje de 100 bytes viaja con 20 bytes de TCP, 20 de IP y 18 de Ethernet. ¿Qué parte de lo enviado es útil?',['Alrededor del 63 %','Alrededor del 42 %','Alrededor del 100 %','Alrededor del 90 %'],'100 / 158 = 63 %. Los mensajes pequeños pagan mucho en cabeceras.'],
['08.01','Un proveedor cambia el cobre por fibra y tu navegador sigue funcionando sin cambios. ¿Qué lo explica?',['Las capas altas no dependen del medio físico','El navegador detecta la fibra y se adapta','La fibra imita la tensión que usaba el cobre','El router traduce HTTP a luz'],'Cada capa usa el servicio de la inferior sin saber cómo está hecho.'],
['08.02','Un satélite geoestacionario está a unos 36.000 km. ¿Por qué una petición tarda al menos medio segundo en volver?',['Por la distancia que recorre la señal','Porque tiene poco ancho de banda','Porque los satélites comprimen los datos','Porque la señal pierde decibelios'],'Ida y vuelta por el satélite son cuatro trayectos, unos 144.000 km. A 300.000 km/s tardan 0,48 segundos, y más ancho de banda no lo cambia.'],
['08.02','Un enlace atenúa 0,2 dB por km y admite 20 dB de pérdida. Los conectores restan 2 dB. ¿Qué longitud alcanza?',['90 km','100 km','110 km','40 km'],'Quedan 18 dB para la fibra, y 18 / 0,2 = 90.'],
['08.03','Conectas un equipo nuevo a un switch y todavía no ha enviado nada. Llega una trama para él. ¿Qué hace el switch?',['La reenvía por todas las bocas menos la de llegada','La descarta','La guarda hasta que el equipo hable','Pregunta su dirección por DNS'],'No tiene su MAC en la tabla. La aprenderá con la primera trama que envíe el equipo.'],
['08.03','Diez portátiles comparten un punto wifi que anuncia 1.200 Mbit/s y cada uno recibe menos de 100. ¿Cuál es la razón principal?',['El canal se reparte y parte se va en esperas y confirmaciones','Cada portátil tiene su propio canal de 1.200 y lo desaprovecha','El punto de acceso cifra dos veces','La cifra del anuncio está en bytes'],'El aire es un medio compartido. Además, la cifra anunciada es la velocidad física en condiciones ideales.'],
['08.04','¿Cuáles de estas dos direcciones están en la misma red /26?',['192.168.1.70 y 192.168.1.120','192.168.1.60 y 192.168.1.70','192.168.1.120 y 192.168.1.130','192.168.1.10 y 192.168.1.100'],'Un /26 agrupa de 64 en 64: 0 a 63, 64 a 127, 128 a 191 y 192 a 255.'],
['08.04','Una empresa usa 10.0.0.0/8 y compra otra que usa el mismo rango. ¿Qué problema aparece al unir las redes?',['Direcciones repetidas','Falta de direcciones públicas','Las MAC dejan de ser únicas en el mundo','El DNS no admite direcciones privadas'],'Los rangos privados se reutilizan en cada organización. Hay que renumerar o traducir.'],
['08.05','Una tabla tiene 0.0.0.0/0 por A, 10.0.0.0/8 por B y 10.1.0.0/16 por C. ¿Por dónde sale un paquete a 10.2.3.4?',['Por B','Por A','Por C','Se descarta'],'Encajan la ruta por defecto y la /8. La /16 cubre 10.1 y no 10.2. Gana la más larga de las que encajan.'],
['08.05','Un `traceroute` muestra asteriscos en un salto intermedio y después llega al destino. ¿Qué significa?',['Ese router reenvía y no responde a la prueba','La red está cortada justo en ese punto','El paquete ha dado una vuelta','El destino ha cambiado de dirección'],'Si estuviera cortado no se vería nada después. Muchos routers limitan esas respuestas.'],
['08.06','Una conexión TCP tiene una ventana de 64 KB y un tiempo de ida y vuelta de 100 ms. ¿Qué velocidad máxima alcanza, aunque el enlace sea de 1 Gbit/s?',['Unos 5 Mbit/s','1 Gbit/s','Unos 640 Mbit/s','Unos 64 Mbit/s'],'Solo puede enviar una ventana por cada ida y vuelta. 64 KB cada 0,1 s son 640 KB/s, unos 5 Mbit/s.'],
['08.06','Un juego envía la posición de cada jugador 60 veces por segundo. Se pierde un mensaje. ¿Qué conviene?',['Ignorarlo, porque llega otro más reciente','Pedir que se reenvíe y esperar','Cerrar la conexión y abrir otra','Detener el juego hasta recuperarlo'],'Un dato viejo no sirve. Por eso se usa UDP y se envía el estado completo cada vez.'],
['08.07','Vas a mover una web a otro servidor el viernes. Su registro tiene un TTL de 86.400. ¿Qué haces antes?',['Bajar el TTL con más de un día de antelación','Subir el TTL a una semana para que nadie pregunte','Borrar el registro el jueves','Cambiar el registro A por uno MX'],'Las cachés guardan el valor viejo hasta 24 horas. Con un TTL corto ya extendido, el cambio se verá pronto.'],
['08.07','¿Qué evita DNSSEC?',['Que una respuesta falsificada pase por buena','Que tu proveedor vea qué dominios consultas','Que un dominio caduque','Que el servidor web reciba ataques'],'Firma los registros, así que se detecta un cambio. No cifra la consulta; para eso están DNS sobre HTTPS o sobre TLS.'],
['08.08','El cliente envía un POST de pago, se corta la red y no llega respuesta. ¿Cómo se reintenta sin cobrar dos veces?',['Con una clave única que el servidor reconoce','Cambiando POST por GET','Esperando un minuto antes de reenviar','Enviándolo por HTTPS'],'POST no es idempotente. Con una clave por operación, el servidor devuelve el resultado anterior si ya la procesó.'],
['08.08','Una API responde 200 con el texto «no tienes permiso». ¿Qué debería devolver a un usuario identificado?',['403','401','404 con el mismo texto','500'],'403 indica que se sabe quién eres y no puedes. 401 significa que falta identificarse o que la identificación no vale.'],
['08.09','Un servidor hace `recv` de un cliente que nunca envía nada y deja de atender a los demás. ¿Qué falta?',['Un tiempo límite y atender a varios clientes a la vez','Un búfer de recepción bastante más grande que el actual','Cambiar el puerto','Llamar dos veces a `accept`'],'La lectura bloquea el único hilo. Hacen falta hilos o un bucle de eventos, y un límite de espera.'],
['08.09','Envías por TCP «HOLA» y «ADIOS» en dos llamadas. ¿Qué puede recibir el otro lado en una sola lectura?',['HOLAADIOS, HOLA, HOLAAD o cualquier corte','Siempre HOLA y después ADIOS, en dos lecturas','ADIOS antes que HOLA','HOLA repetido si hay una pérdida'],'TCP conserva el orden y no las fronteras. El protocolo de la aplicación tiene que marcarlas.'],
['08.10','Una web con HTTPS se visita a través de una VPN comercial. ¿Qué puede ver el proveedor de la VPN?',['A qué servidores te conectas, no el contenido','El contenido completo de las páginas que visitas','Nada, todo va cifrado para él','Solo tu contraseña de la web'],'La VPN sustituye al operador como intermediario. HTTPS sigue protegiendo el contenido de extremo a extremo.'],
['08.10','Dos oficinas usan 192.168.1.0/24 y se conectan por VPN. Un equipo no llega al 192.168.1.50 de la otra. ¿Por qué?',['Cree que está en su propia red y no usa el túnel','La VPN no admite direcciones de rangos privados','El túnel solo transporta HTTPS','La MTU impide el paso de cualquier paquete'],'Con el mismo rango, el equipo busca la MAC en su red local y nunca entrega el paquete al router.']
],
problemas:[
{f:'08.04',p:'¿Cuántas direcciones asignables a equipos tiene una red /22?',r:1022,sol:'Quedan 10 bits para equipos: 1.024 direcciones menos la de red y la de difusión.',py:'print(2**10-2)'},
{f:'08.04',p:'¿Cuál es el último número (el cuarto) de la dirección de difusión de la red a la que pertenece 172.16.5.77/28?',r:79,sol:'Los bloques son de 16. 77 está en el que va de 64 a 79.',py:'import ipaddress\nprint(str(ipaddress.ip_interface("172.16.5.77/28").network.broadcast_address).split(".")[-1])'},
{f:'08.02',p:'Envías 10 MB (millones de bytes) por un enlace de 80 Mbit/s con 50 ms de propagación. ¿Cuántos segundos pasan hasta que llega el último bit?',r:1.05,tol:0.001,u:'segundos',sol:'La transmisión tarda 80 Mbit / 80 = 1 segundo. Se le suma la propagación, 0,05.',py:'print(1+.05)'},
{f:'08.02',p:'Según Shannon, ¿cuántos Mbit/s admite como máximo un canal de 20 MHz con una relación señal a ruido de 1.023 (en veces, no en dB)?',r:200,u:'Mbit/s',sol:'C = B · log_{2}(1 + S/N) = 20 · log_{2} 1.024 = 200.',py:'from math import log2\nprint(20*log2(1024))'},
{f:'08.06',p:'Un segmento TCP lleva número de secuencia 5.001 y 1.460 bytes de datos. Todo lo anterior ha llegado. ¿Qué número confirma el receptor?',r:6461,sol:'Confirma el siguiente byte que espera: 5.001 + 1.460 = 6.461.',py:'print(5001+1460)'},
{f:'08.10',p:'La MTU del enlace es 1.500 y el túnel añade 60 bytes por paquete. Dentro, IP y TCP ocupan 40. ¿Cuántos bytes de datos caben en cada paquete?',r:1400,u:'bytes',sol:'1.500 − 60 − 40 = 1.400.',py:'print(1500-60-40)'}
],
programas:[
{ficha:'08.05',t:'La ruta más concreta',p:['Una tabla de rutas es una lista de tripletas (red, bits, salida), con la red escrita como texto: `("10.0.0.0", 8, "B")`.','Escribe `salida(tabla, destino)`, que devuelve la salida de la ruta con más bits de las que encajan con la dirección `destino`, o `None` si no encaja ninguna.','Para comparar prefijos usa la división entre `2 ** (32 - bits)`.'],plantilla:String.raw`def salida(tabla, destino):
    return None

tabla = [("0.0.0.0", 0, "A"), ("10.0.0.0", 8, "B"), ("10.1.0.0", 16, "C")]
`,solucion:String.raw`def numero(ip):
    n = 0
    for parte in ip.split("."):
        n = n * 256 + int(parte)
    return n

def salida(tabla, destino):
    d = numero(destino)
    mejor, elegida = -1, None
    for red, bits, por in tabla:
        t = 2 ** (32 - bits)
        if d // t == numero(red) // t and bits > mejor:
            mejor, elegida = bits, por
    return elegida

tabla = [("0.0.0.0", 0, "A"), ("10.0.0.0", 8, "B"), ("10.1.0.0", 16, "C")]
`,casos:[['salida(tabla, "10.1.9.9")','"C"'],['salida(tabla, "10.2.3.4")','"B"'],['salida(tabla, "8.8.8.8")','"A"'],['salida(tabla[1:], "8.8.8.8")','None'],['salida([("192.168.1.64", 26, "X")], "192.168.1.127")','"X"'],['salida([("192.168.1.64", 26, "X")], "192.168.1.128")','None']],comentario:'Dividir entre 2^{32 − bits} deja solo el prefijo. La ruta por defecto tiene 0 bits y encaja con todo, por eso solo gana si no hay otra.'},
{ficha:'08.09',t:'Mensajes con longitud delante',p:['Un protocolo envía cada mensaje como su longitud, dos puntos y el contenido: `"4:hola"`. Pueden llegar varios seguidos y el último puede estar incompleto.','Escribe `separar(flujo)`, que devuelve la tupla (lista de mensajes completos, resto que falta por procesar).'],plantilla:String.raw`def separar(flujo):
    return ([], flujo)
`,solucion:String.raw`def separar(flujo):
    mensajes = []
    while ":" in flujo:
        i = flujo.index(":")
        n = int(flujo[:i])
        if len(flujo) < i + 1 + n:
            break
        mensajes.append(flujo[i + 1:i + 1 + n])
        flujo = flujo[i + 1 + n:]
    return (mensajes, flujo)
`,casos:[['separar("4:hola5:adios")','(["hola", "adios"], "")'],['separar("4:hola5:adi")','(["hola"], "5:adi")'],['separar("")','([], "")'],['separar("12")','([], "12")'],['separar("3:a:b0:2:xy")','(["a:b", "", "xy"], "")']],comentario:'El contenido puede llevar dos puntos porque se avanza por longitud. Lo que sobra se guarda y se une a la siguiente lectura.'}
]})
