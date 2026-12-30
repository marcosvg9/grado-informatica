// Bloque 07 · Sistemas operativos
ampliar('07.01',{
minutos:50,
clave:'El núcleo es la parte del sistema operativo que maneja el hardware con todos los permisos. Los programas no tocan el disco ni la red: se lo piden con una llamada al sistema. Esa frontera evita que un fallo en una aplicación tumbe todo lo demás.',
objetivos:['Explicar la diferencia entre modo usuario y modo núcleo.','Seguir una llamada al sistema de principio a fin.','Distinguir una función de biblioteca de una llamada al sistema.','Calcular por qué conviene agrupar lecturas y escrituras.'],
requiere:['06.05','06.09'],
abre:['07.02','07.03','07.10'],
desarrollo:[
{t:'Quién manda en el ordenador',p:[
'Tienes abiertos un navegador, un reproductor y un editor. Los tres quieren memoria, procesador y disco. Si cada uno pudiera escribir donde quisiera, un error del reproductor borraría tu documento.',
'El **sistema operativo** reparte los recursos y ofrece una forma común de usarlos. Un programa pide «abre este archivo» sin saber si está en un SSD, en una memoria USB o en otro equipo. Su parte central es el **núcleo** o kernel, que está siempre en memoria.',
'El escritorio, la terminal y los programas de ajustes son programas corrientes que van encima. Linux, en sentido estricto, es un núcleo. Ubuntu o Debian son distribuciones que lo acompañan de miles de programas.']},
{t:'Dos modos de funcionamiento',p:[
'La separación la impone el procesador. En **modo usuario** hay instrucciones prohibidas: no se puede cambiar el mapa de memoria, detener las interrupciones ni hablar con los dispositivos. En **modo núcleo** está todo permitido.',
'Si un programa intenta algo prohibido, el procesador genera una excepción y el control pasa al núcleo. Lo normal es que lo termine. Por eso una aplicación que falla se cierra sola y el resto del equipo continúa.',
'El modo núcleo no equivale a ser administrador. Un programa ejecutado por el administrador sigue en modo usuario y también tiene que pedir las cosas. La diferencia está en que el núcleo le dirá que sí más a menudo.']},
{t:'La ventanilla: una llamada al sistema',p:[
{pasos:[
['Preparar','El programa deja en unos registros el número del servicio y sus argumentos.'],
['Cruzar','Ejecuta una instrucción especial, `syscall` en x86-64, que cambia de modo y salta a una dirección fijada por el núcleo.'],
['Comprobar','El núcleo revisa los argumentos y los permisos. No se fía de lo que recibe.'],
['Trabajar','Hace la operación. Si hay que esperar al disco, da el turno a otro proceso.'],
['Volver','Deja el resultado en un registro y regresa a modo usuario.']]},
'El programa no elige a qué punto del núcleo entra. Solo puede llamar a los servicios de la lista. Entre los más usados de Linux están `openat`, `read`, `write`, `close`, `mmap`, `clone` y `execve`.']},
{t:'La biblioteca no es el núcleo',p:[
'Cuando escribes `print("hola")`, Python prepara el texto y al final pide `write`. Muchas funciones no llegan nunca al núcleo: calcular una raíz o recorrer una lista se resuelve en modo usuario.',
'Cruzar la frontera cuesta del orden de cientos de nanosegundos o más, según el equipo y las protecciones activas. Escribir un archivo byte a byte con una llamada por byte sería lentísimo. Por eso las bibliotecas juntan los datos en un **búfer** y hacen una llamada cuando se llena.',
'Esa espera tiene una consecuencia: si el programa se corta de golpe, lo que seguía en el búfer se pierde. Al cerrar el archivo, se vacía.']},
{t:'Núcleos grandes y pequeños',p:[
'En un núcleo **monolítico** como Linux, los controladores y los sistemas de archivos funcionan en modo núcleo. Es rápido, pero un controlador defectuoso puede detener el equipo. Un **micronúcleo** deja dentro lo imprescindible y lleva el resto a procesos de usuario. Aísla mejor los fallos y necesita más mensajes entre partes. Muchos sistemas mezclan los dos enfoques.']}
],
formal:[
{n:'Interfaz',f:'resultado = syscall(número, arg_{1}, …, arg_{6})',d:'En Linux se admiten hasta seis argumentos.'},
{n:'Error',f:'resultado < 0 ⟹ −resultado es el código de error',d:'Convenio interno de Linux. La biblioteca de C lo convierte en −1 y guarda el código en `errno`. Python lanza una excepción.'},
{n:'Coste de escribir con búfer',f:'llamadas = ⌈bytes / tamaño del búfer⌉',d:'Cada una paga el cruce de la frontera.'},
{n:'Tiempo total',f:'t = llamadas · t_{cruce} + bytes · t_{byte}',d:'Con bloques pequeños domina el primer término.'},
{n:'Descriptor de archivo',f:'entero ≥ 0 que identifica un recurso abierto',d:'0 es la entrada estándar, 1 la salida y 2 los errores.'}],
ejemplo:{t:'Copiar un archivo de 10.000 bytes',p:['Un programa copia un archivo con un búfer de 4.096 bytes. Esta es la lista de llamadas que hace. Intenta adelantar el resultado de cada una: `read` devuelve los bytes que ha leído, que pueden ser menos de los pedidos.'],
traza:{cab:['Llamada','Devuelve','Qué significa'],filas:[
['openat("origen")','3','Primer descriptor libre'],['openat("copia")','4','El siguiente'],
['read(3, 4096)','4096','Bloque completo'],['write(4, 4096)','4096',''],
['read(3, 4096)','4096','Bloque completo'],['write(4, 4096)','4096',''],
['read(3, 4096)','1808','Lo que quedaba'],['write(4, 1808)','1808',''],
['read(3, 4096)','0','Final del archivo'],['close(3), close(4)','0','Libera los descriptores']]},
fin:['Son once llamadas en total. El final del archivo no se reconoce por una lectura corta, sino por una que devuelve 0. Una conexión de red, por ejemplo, puede dar lecturas cortas sin haber terminado.']},
codigo:[{t:'Un núcleo de juguete',p:['Los programas solo pueden usar `syscall`. El núcleo guarda los archivos y revisa cada petición. Los códigos negativos son errores: −2 es «no existe» y −9, «descriptor no válido», con los mismos números que usa Linux.'],
src:String.raw`class Nucleo:
    def __init__(self, archivos):
        self.archivos = archivos
        self.abiertos = {}
        self.llamadas = 0

    def syscall(self, nombre, *args):
        self.llamadas += 1
        if nombre == "open":
            if args[0] not in self.archivos:
                return -2
            fd = 3
            while fd in self.abiertos:
                fd += 1
            self.abiertos[fd] = [args[0], 0]
            return fd
        if args[0] not in self.abiertos:
            return -9
        if nombre == "read":
            archivo, pos = self.abiertos[args[0]]
            trozo = self.archivos[archivo][pos:pos + args[1]]
            self.abiertos[args[0]][1] += len(trozo)
            return trozo
        if nombre == "close":
            del self.abiertos[args[0]]
            return 0

def contar_bytes(nucleo, nombre, bufer):
    fd = nucleo.syscall("open", nombre)
    if fd < 0:
        return fd
    total = 0
    while True:
        trozo = nucleo.syscall("read", fd, bufer)
        if not trozo:
            break
        total += len(trozo)
    nucleo.syscall("close", fd)
    return total

for bufer in [1, 100, 4096]:
    n = Nucleo({"datos.txt": "x" * 10000})
    print("búfer", bufer, "bytes", contar_bytes(n, "datos.txt", bufer), "llamadas", n.llamadas)

n = Nucleo({})
print("no existe:", contar_bytes(n, "otro.txt", 100))
print("descriptor inventado:", n.syscall("read", 7, 10))`,
observa:['El programa nunca toca `archivos` directamente. En Python podrías saltarte esa norma. En un sistema real, lo impide el procesador.']}],
ejercicios:[
{p:'Se escriben 1.000.000 de bytes con un búfer de 8.192. ¿Cuántas llamadas a `write` hacen falta como mínimo?',r:123,u:'llamadas',pista:'Redondea hacia arriba.',sol:'1.000.000 / 8.192 = 122,07. Hacen falta 123, y la última lleva pocos bytes.',py:'print(-(-1000000//8192))'},
{p:'Cada llamada cuesta 0,5 µs de cruce. ¿Cuántos milisegundos se van en cruces al escribir 200.000 bytes de uno en uno?',r:100,u:'ms',tol:.001,pista:'Una llamada por byte.',sol:'200.000 × 0,5 µs = 100.000 µs = 100 ms. Con bloques de 4.096 bytes serían 49 llamadas y unos 0,025 ms.',py:'print(200000*.5/1000)'},
{p:'Un programa tiene abiertos los descriptores 0, 1, 2, 3 y 5. Abre otro archivo en Linux. ¿Qué número recibe?',r:4,pista:'El núcleo asigna el menor que esté libre.',sol:'El 4 está libre y es el menor.',py:'a={0,1,2,3,5}\nprint(next(i for i in range(99) if i not in a))'}],
reto:{t:'Un búfer de escritura',p:['Completa `escrituras(textos, tam)`. Simula una biblioteca que acumula los textos y llama al núcleo con trozos de `tam` caracteres exactos en cuanto los tiene. Al final envía lo que quede, si queda algo. Devuelve la lista de trozos enviados.'],
plantilla:String.raw`def escrituras(textos, tam):
    bufer = ""
    enviados = []
    return None`,
solucion:String.raw`def escrituras(textos, tam):
    bufer = ""
    enviados = []
    for t in textos:
        bufer += t
        while len(bufer) >= tam:
            enviados.append(bufer[:tam])
            bufer = bufer[tam:]
    if bufer:
        enviados.append(bufer)
    return enviados`,
casos:[['escrituras(["ho", "la", "!"], 4)','["hola", "!"]'],['escrituras(["abcdefgh"], 3)','["abc", "def", "gh"]'],['escrituras([], 4)','[]'],['escrituras(["ab", "cd"], 2)','["ab", "cd"]'],['escrituras(["", "a", ""], 5)','["a"]']],
comentario:'El `while` es necesario porque un solo texto puede llenar el búfer varias veces. La última parte equivale a cerrar el archivo.'},
practica:['En Linux, `strace` enseña las llamadas de un programa. `strace -c ls` las cuenta por tipo. Es muy útil cuando una aplicación dice «no se encuentra el archivo» y no aclara cuál: ahí aparece la ruta exacta que ha intentado abrir.','Si ves un programa que lee un archivo grande muy despacio, comprueba el tamaño de las lecturas. Pasar de bytes sueltos a bloques de varios KiB puede cambiar el tiempo por completo.','Los contenedores comparten el núcleo del equipo anfitrión, mientras que cada máquina virtual tiene el suyo. Por eso los contenedores arrancan antes y las máquinas virtuales aíslan más. Lo verás en [[18.07]].'],
errores:[
['Creer que todo el sistema operativo está en el núcleo','El escritorio, la terminal y la mayoría de los servicios son procesos de usuario.'],
['Pensar que el administrador se ejecuta en modo núcleo','Sus programas usan las mismas llamadas. Lo que cambia es el resultado de la comprobación de permisos.'],
['Dar por hecho que `read` devuelve todo lo pedido','Puede devolver menos. Hay que repetir hasta reunir lo necesario o hasta que devuelva 0.'],
['Olvidar cerrar los archivos','Los descriptores son limitados y lo que queda en el búfer puede perderse. En Python, usa `with`.']],
test:[
['¿Quién impide que un programa corriente acceda directamente a un dispositivo?',['El procesador, mediante el modo usuario','El teclado','El propio programa, por educación'],0,'Las instrucciones y direcciones necesarias están prohibidas en ese modo.'],
['¿Cuál de estas operaciones necesita al núcleo?',['Sumar dos números','Abrir un archivo','Recorrer una lista ya cargada'],1,'Acceder a archivos es un servicio del sistema. Lo demás se hace en modo usuario.'],
['¿Qué indica que `read` devuelva 0 en un archivo?',['Un error de permisos','El final del archivo','Que hay que esperar'],1,'Los errores se comunican de otra forma.'],
['¿Para qué usan búferes las bibliotecas?',['Para reducir el número de llamadas al sistema','Para cifrar los datos antes de escribirlos en disco','Para no tener que abrir el archivo'],0,'Cada cruce tiene un coste fijo que se reparte entre más bytes.'],
['¿Qué diferencia a un micronúcleo?',['Que mete todos los controladores dentro del núcleo por velocidad','Que lleva controladores y servicios a procesos de usuario','Que solo puede ejecutar un programa a la vez'],1,'Un fallo en uno de esos servicios afecta menos al resto.']],
fuentes:[['Núcleo (informática) · Wikipedia','https://es.wikipedia.org/wiki/N%C3%BAcleo_(inform%C3%A1tica)'],['Llamada al sistema · Wikipedia','https://es.wikipedia.org/wiki/Llamada_al_sistema'],['Protection ring · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Protection_ring']]
})

ampliar('07.02',{
minutos:55,
clave:'La terminal permite combinar programas pequeños. Cada uno lee texto, hace una cosa y escribe texto, y una tubería conecta la salida de uno con la entrada del siguiente. Así resuelves en una línea tareas que nadie ha previsto en un menú.',
objetivos:['Moverte por el sistema de archivos y leer rutas.','Encadenar programas con tuberías y redirecciones.','Predecir cómo interpreta el intérprete los comodines y las comillas.','Comprobar una orden peligrosa antes de ejecutarla.'],
requiere:['01.06','07.01'],
abre:['07.03','07.10','17.02'],
desarrollo:[
{t:'Tres piezas que se confunden',p:[
'La **terminal** es la ventana. El **intérprete** o shell, como Bash o Zsh, es el programa que lee tu línea y decide qué hacer. Los **programas**, como `ls` o `grep`, hacen el trabajo.',
'Una orden tiene un nombre, opciones y argumentos: `ls -l /etc` ejecuta `ls` con la opción `-l` sobre `/etc`. Con `man ls` ves el manual.',
'Antes de lanzar el programa, el intérprete transforma la línea. Sustituye variables y comodines y separa las palabras. Muchas sorpresas vienen de ese paso previo.']},
{t:'Rutas',p:[
'Todo cuelga de `/`, la raíz. Una ruta **absoluta** empieza por ella: `/home/ana/notas.txt`. Una **relativa** parte de donde estás. `.` es la carpeta actual, `..` la superior y `~` tu carpeta personal.',
{tabla:{cab:['Orden','Para qué'],filas:[['`pwd`','Ver dónde estás'],['`cd ruta`','Cambiar de carpeta'],['`ls -la`','Listar todo, también lo oculto'],['`cp a b`, `mv a b`','Copiar, mover o renombrar'],['`mkdir -p x/y`','Crear carpetas intermedias'],['`rm archivo`','Borrar, sin papelera'],['`less archivo`','Leer por páginas'],['`find . -name "*.py"`','Buscar por nombre']]}}]},
{t:'Tuberías y redirecciones',p:[
'Cada programa tiene una entrada estándar, una salida y un canal de errores, numerados 0, 1 y 2. Por defecto van al teclado y a la pantalla, pero se pueden reconectar.',
{lista:['`orden > f` escribe la salida en f y **borra lo que hubiera**.','`orden >> f` añade al final.','`orden < f` toma la entrada de f.','`orden 2> f` guarda los errores.','`a | b` conecta la salida de a con la entrada de b.']},
'Los programas de una tubería se ejecutan a la vez. El segundo procesa líneas mientras el primero todavía escribe, así que un archivo enorme no tiene que caber en memoria. `sort` es una excepción: necesita leerlo todo antes de escribir la primera línea.']},
{t:'Comodines, variables y comillas',p:[
'`*.txt` lo sustituye el intérprete por la lista de archivos que encajan. Si hay `a.txt` y `b.txt`, `rm *.txt` se convierte en `rm a.txt b.txt`. El programa no llega a ver el asterisco.',
'Los espacios separan argumentos. Un archivo llamado `mis notas.txt` necesita comillas. Entre comillas dobles, las variables se sustituyen. Entre comillas simples, todo queda literal.',
'La costumbre más segura es escribir siempre `"$variable"` con comillas. Si contiene espacios, seguirá siendo un solo argumento.']},
{t:'Saber si ha funcionado',p:[
'Todo programa termina con un **código de salida**: 0 si fue bien y otro número si hubo un problema. `a && b` ejecuta b solo si a tuvo éxito. `a || b`, solo si falló. Se consulta con `echo $?`.',
{nota:'Antes de borrar con un comodín, cambia `rm` por `ls` y mira la lista. Es una costumbre de dos segundos que evita disgustos.'}]}
],
formal:[
{n:'Canales estándar',f:'0 entrada, 1 salida, 2 errores',d:'Son descriptores de archivo, como los de [[07.01]].'},
{n:'Tubería',f:'p_{1} | p_{2} | … | p_{k}: salida_{i} → entrada_{i+1}',d:'El canal de errores no pasa por la tubería salvo que lo pidas con `2>&1`.'},
{n:'Comodines',f:'* cualquier texto, ? un carácter, [abc] uno de la lista',d:'En nombres de archivo. No son expresiones regulares, donde * tiene otro significado.'},
{n:'Orden de la redirección',f:'f se vacía antes de ejecutar la orden',d:'Por eso `sort f > f` deja el archivo vacío.'},
{n:'Encadenar según el resultado',f:'a && b: b si a = 0    a || b: b si a ≠ 0',d:'Se refiere al código de salida.'}],
ejemplo:{t:'¿Qué página se visita más?',p:[
'El archivo `visitas.txt` tiene una línea por visita con hora, persona y página. Quieres las páginas ordenadas por número de visitas.',
{codigo:'cut -d" " -f3 visitas.txt | sort | uniq -c | sort -nr | head -2'},
'Con seis visitas, la tabla enseña lo que sale de cada programa. Antes de avanzar, piensa por qué hace falta el primer `sort`.'],
traza:{cab:['Programa','Qué hace','Salida'],filas:[
['cut','Deja la tercera columna','/inicio /precios /inicio /ayuda /inicio /precios'],
['sort','Junta las iguales','/ayuda /inicio /inicio /inicio /precios /precios'],
['uniq -c','Cuenta las seguidas iguales','1 /ayuda, 3 /inicio, 2 /precios'],
['sort -nr','Ordena por número, de mayor a menor','3 /inicio, 2 /precios, 1 /ayuda'],
['head -2','Se queda con dos líneas','3 /inicio, 2 /precios']]},
fin:['`uniq` solo compara cada línea con la anterior. Sin el primer `sort`, `/inicio` aparecería tres veces con un 1. La tubería se construye así: añade un programa, mira la salida y sigue.']},
codigo:[{t:'Las mismas piezas, en Python',p:['Cada función imita un programa: recibe líneas y devuelve líneas. La tubería las aplica en orden y muestra los pasos intermedios.'],
src:String.raw`def cut(n):
    return lambda lineas: [l.split(" ")[n - 1] for l in lineas]

def grep(texto):
    return lambda lineas: [l for l in lineas if texto in l]

def uniq_c(lineas):
    salida = []
    for l in lineas:
        if salida and salida[-1][1] == l:
            salida[-1][0] += 1
        else:
            salida.append([1, l])
    return [f"{n} {l}" for n, l in salida]

def sort_nr(lineas):
    return sorted(lineas, key=lambda l: -int(l.split(" ")[0]))

def tuberia(lineas, *programas):
    for p in programas:
        lineas = p(lineas)
        print("  ", lineas)
    return lineas

visitas = ["09:01 ana /inicio", "09:02 luis /precios", "09:05 ana /inicio",
           "09:07 eva /ayuda", "09:09 luis /inicio", "09:12 ana /precios"]
print("con sort")
tuberia(visitas, cut(3), sorted, uniq_c, sort_nr)
print("sin sort")
tuberia(visitas, cut(3), uniq_c)
print("visitas de ana:", len(tuberia(visitas, grep("ana"))))`,
observa:['Todas las piezas hablan el mismo idioma, una lista de líneas. Por eso se pueden combinar en cualquier orden. Es la idea de Unix con texto.']}],
ejercicios:[
{p:'Una carpeta contiene `a1.txt`, `a2.txt`, `a10.txt`, `b1.txt` y `a1.md`. ¿Cuántos archivos encajan con `a?.txt`?',r:2,u:'archivos',pista:'`?` ocupa exactamente un carácter.',sol:'`a1.txt` y `a2.txt`. En `a10.txt` hay dos caracteres entre la a y el punto.',py:'import fnmatch\nprint(len(fnmatch.filter(["a1.txt","a2.txt","a10.txt","b1.txt","a1.md"],"a?.txt")))'},
{p:'Un archivo tiene las líneas a, b, a, a, c, c. ¿Cuántas líneas muestra `uniq` sin ordenar antes?',r:4,u:'líneas',pista:'Solo une las repetidas que van seguidas.',sol:'a, b, a, c. La primera a no se une con las siguientes porque hay una b en medio.',py:'from itertools import groupby\nprint(len(list(groupby("abaacc"))))'},
{p:'Estás en `/home/ana/proyecto/src` y ejecutas `cd ../../fotos`. ¿En qué ruta acabas?',r:'/home/ana/fotos',pista:'Cada `..` sube un nivel.',sol:'Con dos subidas llegas a `/home/ana` y después entras en `fotos`.',py:'import posixpath\nprint(posixpath.normpath("/home/ana/proyecto/src/../../fotos"))'}],
reto:{t:'Resolver una ruta',p:['Completa `resolver(actual, ruta)`. Devuelve la ruta absoluta a la que llega `cd ruta` desde `actual`. Si `ruta` empieza por `/`, no se tiene en cuenta `actual`. Trata `.` y `..`, y ten en cuenta que por encima de la raíz no se puede subir. El resultado no termina en `/`, salvo que sea la propia raíz.'],
plantilla:String.raw`def resolver(actual, ruta):
    # Trocea por "/" y usa una lista como pila de carpetas
    return ""`,
solucion:String.raw`def resolver(actual, ruta):
    if not ruta.startswith("/"):
        ruta = actual + "/" + ruta
    pila = []
    for parte in ruta.split("/"):
        if parte == "..":
            if pila:
                pila.pop()
        elif parte not in ("", "."):
            pila.append(parte)
    return "/" + "/".join(pila)`,
casos:[['resolver("/home/ana", "fotos")','"/home/ana/fotos"'],['resolver("/home/ana/src", "../../luis")','"/home/luis"'],['resolver("/home/ana", "/etc/")','"/etc"'],['resolver("/", "../..")','"/"'],['resolver("/a/b", "./c/../d")','"/a/b/d"']],
comentario:'Este cálculo tiene interés en seguridad. Si un servidor une una carpeta con un nombre recibido de fuera sin resolver los `..`, alguien puede pedir archivos que están fuera de ella.'},
practica:['En un servidor remoto no suele haber escritorio. Te conectas con `ssh` y trabajas en la terminal: `tail -f registro.log` sigue un archivo mientras crece, `grep ERROR` filtra y `less` permite leer con calma.','Una secuencia que repites se guarda en un script, un archivo con órdenes. Empieza con `#!/bin/bash` y conviene añadir `set -euo pipefail` para que se detenga ante un error en vez de seguir. Para algo con estructura complicada, Python suele quedar más claro.','No pegues órdenes de internet sin leerlas, sobre todo si llevan `sudo` o descargan algo y lo ejecutan. Busca cada opción en el manual. Los sistemas modernos incluyen también `--help` en casi todas.'],
errores:[
['Escribir la salida en el mismo archivo que lees','`sort f > f` lo vacía antes de empezar. Usa otro archivo o `sort -o f f`.'],
['Olvidar las comillas en nombres con espacios','`rm mis notas.txt` intenta borrar `mis` y `notas.txt`, dos archivos distintos.'],
['Usar `uniq` sin ordenar','Solo elimina repetidas seguidas. Ordena antes si quieres contarlas todas.'],
['Resolver los permisos con `sudo` por costumbre','Los archivos creados así pertenecen al administrador y darán más problemas. Averigua antes por qué falta el permiso.']],
test:[
['¿Quién convierte `*.txt` en una lista de archivos?',['El intérprete, antes de lanzar el programa','El propio programa, al leer sus argumentos','El núcleo, al crear el proceso'],0,'El programa recibe ya los nombres.'],
['¿Qué hace `orden > datos.txt` si el archivo ya existe?',['Añade al final','Lo sobrescribe','Pide confirmación siempre'],1,'Para añadir se usa `>>`.'],
['¿Qué conecta la barra `|`?',['La salida de un programa con la entrada del siguiente','La salida de errores de un programa con un archivo del disco','La entrada de los dos programas'],0,'El canal de errores va aparte.'],
['Una orden termina con código 0. ¿Qué significa?',['Que ha fallado','Que ha ido bien','Que no ha escrito nada'],1,'Cualquier otro valor indica algún problema.'],
['¿Qué comprobación conviene hacer antes de `rm *.log`?',['Ejecutar `ls *.log`','Apagar el equipo','Cambiar de terminal'],0,'Muestra exactamente los archivos que se borrarían.']],
fuentes:[['GNU Bash · Wikipedia','https://es.wikipedia.org/wiki/Bash'],['Tubería (informática) · Wikipedia','https://es.wikipedia.org/wiki/Tuber%C3%ADa_(inform%C3%A1tica)'],['Unix philosophy · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Unix_philosophy'],['Glob (programming) · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Glob_(programming)']]
})

ampliar('07.03',{
minutos:55,
clave:'Un proceso es un programa en marcha con su memoria, sus archivos abiertos y su posición. El sistema los turna tan rápido que parecen simultáneos. Cada uno vive aislado y nace de otro, así que forman un árbol.',
objetivos:['Distinguir programa y proceso.','Seguir los estados por los que pasa un proceso.','Explicar qué hacen fork, exec y wait.','Reconocer procesos zombis y huérfanos.'],
requiere:['06.04','07.01'],
abre:['07.04','07.05','07.08'],
desarrollo:[
{t:'La receta y el plato en el fuego',p:[
'Una receta puede estar guardada años sin que pase nada. Cocinarla es otra cosa: hay un fuego encendido, ingredientes a medias y un paso por el que vas. El **programa** es la receta. El **proceso** es cocinarla.',
'Si abres dos veces el mismo editor hay un programa y dos procesos. Cada uno tiene su documento, y cerrar uno no afecta al otro.',
'El núcleo identifica cada proceso con un número, el **PID**, y guarda una ficha con todo lo que necesita saber: el **bloque de control del proceso**. Ahí están el estado, los registros guardados, el mapa de memoria, los archivos abiertos, el usuario y el proceso padre.']},
{t:'Memoria propia',p:[
'Cada proceso ve un espacio de direcciones que parece suyo por completo. Contiene varias zonas.',
{lista:['**Código**: las instrucciones, normalmente de solo lectura.','**Datos**: variables globales.','**Montículo** o heap: memoria pedida durante la ejecución.','**Pila**: llamadas pendientes y variables locales.']},
'Dos procesos pueden usar la misma dirección y encontrar contenidos distintos, porque cada uno tiene su traducción. Lo estudiarás en [[07.08]]. Para compartir algo hay que usar un mecanismo expreso: tuberías, sockets o memoria compartida.']},
{t:'Los estados',p:[
{figura:'<svg viewBox="0 0 560 240" role="img" aria-label="Estados de un proceso: nuevo, listo, en ejecución, bloqueado y terminado, con sus transiciones"><rect x="16" y="22" width="88" height="36" rx="8" fill="#b4edcf"/><text x="60" y="45" text-anchor="middle" fill="#10312b">nuevo</text><rect x="146" y="72" width="88" height="36" rx="8" fill="#b4edcf"/><text x="190" y="95" text-anchor="middle" fill="#10312b">listo</text><rect x="328" y="72" width="104" height="36" rx="8" fill="#b4edcf"/><text x="380" y="95" text-anchor="middle" fill="#10312b">ejecución</text><rect x="450" y="22" width="100" height="36" rx="8" fill="#b4edcf"/><text x="500" y="45" text-anchor="middle" fill="#10312b">terminado</text><rect x="233" y="177" width="104" height="36" rx="8" fill="#b4edcf"/><text x="285" y="200" text-anchor="middle" fill="#10312b">bloqueado</text><path d="M60 58V90H138" fill="none" stroke="#8fa8a0" stroke-width="2"/><path fill="#8fa8a0" d="M146 90L135.0 95.0L135.0 85.0Z"/><path d="M234 82H320" fill="none" stroke="#8fa8a0" stroke-width="2"/><path fill="#8fa8a0" d="M328 82L317.0 87.0L317.0 77.0Z"/><text x="281" y="72" text-anchor="middle" fill="#49645f" font-size="13">le toca turno</text><path d="M328 100H242" fill="none" stroke="#8fa8a0" stroke-width="2"/><path fill="#8fa8a0" d="M234 100L245.0 95.0L245.0 105.0Z"/><text x="281" y="119" text-anchor="middle" fill="#49645f" font-size="13">se acaba el turno</text><path d="M432 90H500V66" fill="none" stroke="#8fa8a0" stroke-width="2"/><path fill="#8fa8a0" d="M500 58L505.0 69.0L495.0 69.0Z"/><path d="M380 108V195H345" fill="none" stroke="#8fa8a0" stroke-width="2"/><path fill="#8fa8a0" d="M337 195L348.0 190.0L348.0 200.0Z"/><text x="438" y="160" text-anchor="middle" fill="#49645f" font-size="13">espera un dato</text><path d="M233 195H190V116" fill="none" stroke="#8fa8a0" stroke-width="2"/><path fill="#8fa8a0" d="M190 108L195.0 119.0L185.0 119.0Z"/><text x="130" y="160" text-anchor="middle" fill="#49645f" font-size="13">llega el dato</text></svg>',pie:'Solo se llega a ejecución desde listo. El turno lo da el planificador.'},
'**Listo** significa que podría avanzar y espera procesador. **Bloqueado**, que no podría aunque se lo dieran, porque aguarda un dato del disco, de la red o del teclado. Un proceso bloqueado no gasta CPU.',
'Cuando llega el dato, pasa de bloqueado a listo, no directamente a ejecución. Tiene que esperar su turno como los demás.']},
{t:'Nacer, transformarse y morir',p:[
'En Unix, crear un proceso son dos pasos. **fork** duplica el proceso actual. Desde ahí hay dos, que continúan en la misma línea. Se distinguen por el valor devuelto: el hijo recibe 0 y el padre recibe el PID del hijo.',
'**exec** sustituye el programa del proceso por otro sin cambiar el PID. Un intérprete de órdenes hace fork, y el hijo hace exec de `ls`. El hueco entre los dos pasos permite preparar cosas, como redirigir la salida a un archivo.',
'Copiar toda la memoria en fork sería lento. Se usa **copia al escribir**: padre e hijo comparten las páginas y solo se duplica la que alguno modifica.']},
{t:'Zombis y huérfanos',p:[
'Al terminar, un proceso deja un código de salida para su padre, que lo recoge con **wait**. Mientras no lo hace, queda una entrada en la tabla: es un **zombi**. No ocupa memoria ni CPU, pero gasta un PID.',
'Si el padre muere antes, el hijo queda **huérfano** y lo adopta otro proceso, tradicionalmente el número 1, que se encarga de recogerlo.']}
],
formal:[
{n:'fork',f:'pid = fork(): 0 en el hijo, PID del hijo en el padre, −1 si falla',d:'Los dos continúan en la instrucción siguiente.'},
{n:'Procesos tras n forks seguidos',f:'2^{n}',d:'Si nadie los condiciona, cada proceso existente ejecuta cada fork.'},
{n:'Estado',f:'nuevo → listo ⇄ ejecución → terminado; ejecución → bloqueado → listo',d:'Con un núcleo solo hay un proceso en ejecución en cada instante.'},
{n:'Coste del cambio de contexto',f:'pérdida = s / (q + s)',d:'q es el turno y s lo que cuesta cambiar. No incluye las cachés que quedan frías.'},
{n:'Fin',f:'zombi ⟺ terminado y sin recoger por wait',d:'Una señal no puede matar a un zombi, porque ya ha terminado.'}],
ejemplo:{t:'¿Cuántas líneas escribe este programa?',p:[
{codigo:'print("A")\nfork()\nprint("B")\nfork()\nprint("C")'},
'Supón que cada `print` se escribe en el momento. Lleva la cuenta de cuántos procesos existen al llegar a cada línea.'],
traza:{cab:['Línea','Procesos que la ejecutan','Procesos después','Líneas escritas en total'],filas:[['print A','1','1','1'],['fork','1','2','1'],['print B','2','2','3'],['fork','2','4','3'],['print C','4','4','7']]},
fin:['Siete líneas: una A, dos B y cuatro C. El orden entre procesos no está asegurado. La primera siempre es la A, pero una C de un proceso puede salir antes que la B de otro.','Si la salida va a un archivo, puede salir otra cosa. El texto pendiente en el búfer se duplica con fork y aparecería repetido. Se evita vaciando el búfer antes.']},
codigo:[{t:'Una tabla de procesos',p:['El simulador lleva el estado de cada proceso y su padre. Reproduce un padre que olvida recoger a un hijo y otro que muere antes de tiempo.'],
src:String.raw`class Sistema:
    def __init__(self):
        self.tabla = {1: {"padre": 0, "estado": "listo"}}
        self.siguiente = 2

    def fork(self, padre):
        pid = self.siguiente
        self.siguiente += 1
        self.tabla[pid] = {"padre": padre, "estado": "listo"}
        return pid

    def salir(self, pid):
        self.tabla[pid]["estado"] = "zombi"
        for hijo, p in self.tabla.items():
            if p["padre"] == pid:
                p["padre"] = 1
        self.recoger(1)

    def recoger(self, padre):
        for pid in sorted(self.tabla):
            p = self.tabla[pid]
            if p["padre"] == padre and p["estado"] == "zombi":
                del self.tabla[pid]

    def ver(self, texto):
        filas = [f"{pid}(padre {p['padre']}, {p['estado']})" for pid, p in sorted(self.tabla.items())]
        print(texto + ":", " ".join(filas))

s = Sistema()
padre = s.fork(1)
hijo1, hijo2 = s.fork(padre), s.fork(padre)
s.ver("al principio")
s.salir(hijo1)
s.ver("termina el hijo 1")
s.recoger(padre)
s.ver("el padre hace wait")
s.salir(padre)
s.ver("termina el padre")`,
observa:['El hijo 1 pasa por zombi hasta que su padre hace `wait`. Al morir el padre, el hijo 2 sigue vivo y ahora cuelga del proceso 1, que además ha recogido al padre de inmediato.']}],
ejercicios:[
{p:'Un programa ejecuta `fork()` cuatro veces seguidas, sin condiciones. ¿Cuántos procesos hay al final, contando el primero?',r:16,u:'procesos',pista:'Cada llamada duplica los que hay.',sol:'2^{4} = 16.',py:'print(2**4)'},
{p:'¿Cuántas veces se escribe `hola` con este código? `fork(); print("hola"); fork(); print("hola")`',r:6,u:'veces',pista:'Cuenta los procesos en cada `print`.',sol:'En el primero hay 2 procesos y en el segundo, 4. En total, 6.',py:'print(2+4)'},
{p:'El turno dura 4 ms y cambiar de proceso cuesta 0,1 ms. ¿Qué porcentaje del tiempo se pierde en cambios? Redondea a una décima.',r:2.4,u:'%',tol:.06,pista:'Divide el coste entre la duración de un turno con su cambio.',sol:'0,1 / 4,1 = 0,0244, un 2,4 %. Con turnos de 0,4 ms sería un 20 %.',py:'print(.1/4.1*100)'}],
reto:{t:'Validar una historia',p:['Completa `valida(estados)`. Recibe la lista de estados por los que dice haber pasado un proceso y devuelve `True` si es posible. Debe empezar en `"nuevo"` y cada paso debe ser uno de los permitidos: nuevo a listo, listo a ejecución, ejecución a listo, ejecución a bloqueado, ejecución a terminado y bloqueado a listo.'],
plantilla:String.raw`def valida(estados):
    permitidos = {("nuevo", "listo"), ("listo", "ejecución")}
    return None`,
solucion:String.raw`def valida(estados):
    permitidos = {("nuevo", "listo"), ("listo", "ejecución"),
                  ("ejecución", "listo"), ("ejecución", "bloqueado"),
                  ("ejecución", "terminado"), ("bloqueado", "listo")}
    if not estados or estados[0] != "nuevo":
        return False
    return all(paso in permitidos for paso in zip(estados, estados[1:]))`,
casos:[['valida(["nuevo", "listo", "ejecución", "terminado"])','True'],['valida(["nuevo", "ejecución"])','False'],['valida(["nuevo", "listo", "ejecución", "bloqueado", "ejecución"])','False'],['valida(["nuevo", "listo", "ejecución", "bloqueado", "listo"])','True'],['valida([])','False'],['valida(["listo", "ejecución"])','False']],
comentario:'Es una máquina de estados como las de [[05.10]]. El tercer caso falla porque un proceso bloqueado debe pasar por listo.'},
practica:['`ps aux` muestra una foto de los procesos y `top` los va actualizando. La columna de estado usa letras: R es ejecutando o listo, S dormido a la espera de algo, D esperando sin poder interrumpirse y Z zombi.','`kill` envía señales. La normal, SIGTERM, pide al proceso que termine y le permite guardar. SIGKILL, con `kill -9`, lo elimina sin avisar. Prueba siempre primero la amable.','Los navegadores usan varios procesos para separar pestañas y extensiones. Si una falla o ejecuta código malicioso, el aislamiento limita el daño. A cambio, ocupan más memoria.'],
errores:[
['Usar programa y proceso como sinónimos','El programa es un archivo. Puede tener muchos procesos en marcha o ninguno.'],
['Pensar que padre e hijo comparten variables tras fork','Cada uno tiene su copia. Un cambio en el hijo no se ve en el padre.'],
['Creer que un proceso bloqueado consume CPU','Está apartado de la cola hasta que ocurra lo que espera.'],
['Intentar matar a un zombi','Ya está muerto. Hay que conseguir que su padre haga `wait` o que termine el padre.']],
test:[
['¿Qué recibe el proceso hijo como resultado de `fork`?',['Su propio PID','0','El PID del padre'],1,'Así cada uno sabe qué papel tiene. El padre recibe el PID del hijo.'],
['¿Qué cambia `exec`?',['El programa que ejecuta el proceso','El PID','El usuario propietario del equipo'],0,'El proceso es el mismo y pasa a ejecutar otro código.'],
['Llega el dato del disco que esperaba un proceso. ¿A qué estado pasa?',['A ejecución','A listo','A terminado'],1,'Ya puede avanzar, pero tiene que esperar turno de CPU.'],
['¿Qué es un proceso zombi?',['Uno terminado cuyo padre no ha recogido el resultado','Uno que sigue en marcha después de morir su padre','Uno que gasta CPU y no responde a las señales'],0,'Solo queda su entrada en la tabla.'],
['¿Por qué `fork` no copia toda la memoria de inmediato?',['Porque el hijo empieza sin memoria y la va pidiendo','Porque comparte páginas hasta que alguien escribe','Porque la copia la hace el disco más tarde'],1,'Con la copia al escribir se duplica solo lo que cambia.']],
fuentes:[['Proceso (informática) · Wikipedia','https://es.wikipedia.org/wiki/Proceso_(inform%C3%A1tica)'],['Fork (system call) · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Fork_(system_call)'],['Zombie process · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Zombie_process']]
})

ampliar('07.04',{
minutos:50,
clave:'Los hilos de un proceso avanzan por separado y comparten su memoria. Eso hace que colaborar sea barato y que estorbarse sea fácil. Sirven para no quedarse parado esperando y, con varios núcleos, para calcular a la vez.',
objetivos:['Decir qué comparte y qué no comparte un hilo.','Elegir entre hilos, procesos y un bucle de eventos.','Dimensionar un grupo de hilos según lo que esperan.','Explicar qué limita a los hilos de Python.'],
requiere:['07.03','06.10'],
abre:['07.05','07.06','10.09'],
desarrollo:[
{t:'Dos personas en la misma cocina',p:[
'Un programa descarga una foto grande y, mientras, la ventana no responde. Solo tiene una línea de ejecución y está esperando a la red. Hace falta alguien que siga atendiendo los clics.',
'Un **hilo** es una línea de ejecución dentro de un proceso. Los procesos son cocinas separadas. Los hilos son varias personas en la misma: usan la misma nevera y se avisan de viva voz, pero también pueden coger el mismo cuchillo a la vez.',
{tabla:{cab:['Compartido por los hilos','Propio de cada hilo'],filas:[['Código y variables globales','Contador de programa'],['Montículo','Registros'],['Archivos abiertos','Pila con sus variables locales'],['Usuario y permisos','Estado: listo, en ejecución, bloqueado']]}}]},
{t:'Hilos o procesos',p:[
'Crear un hilo y cambiar entre hilos del mismo proceso suele costar menos, porque el mapa de memoria no cambia. Pasar un dato consiste en dejarlo en una variable común.',
'El precio es el aislamiento. Si un hilo accede a una dirección prohibida, cae el proceso entero con todos los demás. Dos procesos se protegen mejor y para hablar necesitan tuberías, sockets o memoria compartida.']},
{t:'Para qué ayudan',p:[
{lista:['**Tareas que esperan**: red, disco, teclado. Mientras un hilo está bloqueado, otro usa la CPU. Ayuda incluso con un solo núcleo.','**Tareas que calculan**: con varios núcleos, varios hilos avanzan de verdad a la vez. No sirve de nada tener muchos más hilos de cálculo que núcleos.']},
'Un servidor podría crear un hilo por visita. Con diez mil visitas serían diez mil pilas y muchísimos cambios de contexto. Se prefiere un **grupo de hilos** de tamaño fijo que va tomando trabajos de una cola.',
'Otra opción es un solo hilo con un **bucle de eventos**, que nunca espera parado: lanza la operación y atiende a otro hasta que llega la respuesta. Lo verás en [[10.10]].']},
{t:'¿Cuántos hilos?',p:[
'Si un trabajo calcula 10 ms y espera 90, un hilo solo usa la CPU el 10 % del tiempo. Con diez hilos, los huecos se llenan y el núcleo queda ocupado. La regla aproximada es multiplicar los núcleos por (1 + espera/cálculo).',
'Es un punto de partida. El límite puede estar en otro sitio, por ejemplo en las conexiones que admite la base de datos. Hay que medir.']},
{t:'El caso de Python',p:[
'En la versión habitual de CPython existe un cerrojo global, el **GIL**, que permite ejecutar código Python a un solo hilo cada vez. Se suelta mientras se espera a la red o al disco, así que los hilos ayudan en esas tareas. Para cálculo puro en Python se usan varios procesos.',
'Desde la versión 3.13 existe además una variante de CPython sin ese cerrojo, que se instala aparte. El GIL protege al propio intérprete, no la lógica de tu programa: dos hilos pueden seguir pisándose los datos.']}
],
formal:[
{n:'Tamaño orientativo del grupo',f:'hilos ≈ núcleos · (1 + espera / cálculo)',d:'Usa tiempos medios de un trabajo. Con espera 0 da un hilo por núcleo.'},
{n:'Uso de CPU de un hilo',f:'u = cálculo / (cálculo + espera)',d:'La parte del tiempo que aprovecha el procesador.'},
{n:'Rendimiento máximo',f:'mín(núcleos / cálculo, hilos / (cálculo + espera))',d:'Trabajos por unidad de tiempo. Manda el límite más bajo.'},
{n:'Memoria de pilas',f:'hilos · tamaño de pila',d:'En Linux se reservan 8 MiB de direcciones por hilo en muchas configuraciones. Solo ocupa RAM la parte usada.'},
{n:'Intercalaciones posibles',f:'(a + b)! / (a! · b!)',d:'Maneras de mezclar a pasos de un hilo con b de otro. Con 5 y 5 ya son 252.'}],
ejemplo:{t:'Tres descargas con uno y con tres hilos',p:[
'Cada descarga calcula 10 ms, espera 80 ms a la red y calcula otros 10 para guardar. Hay un solo núcleo. Con un hilo, en fila, son 300 ms.',
'Con tres hilos, las esperas se solapan. La CPU la usa uno cada vez.'],
traza:{cab:['Instante','CPU','Hilo 1','Hilo 2','Hilo 3'],filas:[
['0 a 10','Hilo 1','Calcula','Listo','Listo'],['10 a 20','Hilo 2','Espera red','Calcula','Listo'],['20 a 30','Hilo 3','Espera red','Espera red','Calcula'],
['30 a 90','Libre','Espera red','Espera red','Espera red'],
['90 a 100','Hilo 1','Guarda','Espera red','Espera red'],['100 a 110','Hilo 2','Terminado','Guarda','Espera red'],['110 a 120','Hilo 3','Terminado','Terminado','Guarda']]},
fin:['120 ms frente a 300, con un solo núcleo. No se calcula más deprisa: se deja de esperar en fila.','La CPU aún está libre 60 ms. Según la regla, 1 × (1 + 80/20) = 5 hilos llenarían ese hueco.']},
codigo:[{t:'Un simulador de hilos y núcleos',p:['Cada tarea indica cuánto calcula y cuánto espera. El simulador reparte un número de hilos y un número de núcleos y mide el tiempo total para 12 trabajos.'],
src:String.raw`import heapq

def simular(trabajos, hilos, nucleos, calculo, espera):
    # Cada trabajo: calcula, espera y calcula otra vez
    cpu = [0] * nucleos
    libres = [0] * hilos
    eventos = []
    fin = 0
    for n in range(trabajos):
        heapq.heappush(eventos, (0, n, "nuevo"))
    pendientes = []
    while eventos or pendientes:
        t, n, fase = heapq.heappop(eventos)
        if fase == "nuevo":
            hilo = heapq.heappop(libres) if libres else None
            if hilo is None:
                pendientes.append(n)
                continue
            t = max(t, hilo)
        inicio = max(t, heapq.heappop(cpu))
        heapq.heappush(cpu, inicio + calculo)
        if fase == "nuevo":
            heapq.heappush(eventos, (inicio + calculo + espera, n, "guardar"))
        else:
            fin = max(fin, inicio + calculo)
            heapq.heappush(libres, inicio + calculo)
            if pendientes:
                heapq.heappush(eventos, (inicio + calculo, pendientes.pop(0), "nuevo"))
    return fin

print("12 descargas en un núcleo")
for hilos in [1, 2, 5, 12]:
    print(f"  {hilos:>2} hilos: {simular(12, hilos, 1, 10, 80)} ms")
print("12 cálculos sin espera, con 5 hilos")
for nucleos in [1, 2, 4]:
    print(f"  {nucleos} núcleos: {simular(12, 5, nucleos, 10, 0)} ms")`,
observa:['En las descargas, los hilos ayudan con un solo núcleo. En los cálculos, lo que cuenta son los núcleos. Los 240 ms de CPU de los 12 trabajos son un suelo que ningún número de hilos puede bajar con un núcleo.']}],
ejercicios:[
{p:'Un trabajo calcula 20 ms y espera 180 ms. Tienes 4 núcleos. ¿Cuántos hilos sugiere la regla?',r:40,u:'hilos',pista:'Calcula primero espera entre cálculo.',sol:'4 × (1 + 180/20) = 4 × 10 = 40.',py:'print(4*(1+180/20))'},
{p:'Con esos mismos trabajos y núcleos, ¿cuántos se terminan como máximo por segundo si hay hilos de sobra?',r:200,u:'trabajos',pista:'Cada uno gasta 20 ms de CPU.',sol:'Un núcleo hace 1.000 / 20 = 50 por segundo. Con cuatro, 200.',py:'print(4*1000/20)'},
{p:'Un hilo tiene que hacer 2 pasos y otro 3. ¿De cuántas maneras se pueden mezclar respetando el orden de cada uno?',r:10,u:'maneras',pista:'Elige qué 2 de los 5 puestos son del primero.',sol:'5! / (2! · 3!) = 10. El programa tiene que ser correcto en todas.',py:'import math\nprint(math.comb(5,2))'}],
reto:{t:'Un grupo de hilos',p:['Completa `terminar(duraciones, hilos)`. Los trabajos están en una cola y cada hilo, al quedar libre, toma el siguiente. Devuelve el instante en que acaba el último. Supón que hay núcleos suficientes. Con la cola vacía, devuelve 0.'],
plantilla:String.raw`def terminar(duraciones, hilos):
    libre_en = [0] * hilos
    return -1`,
solucion:String.raw`def terminar(duraciones, hilos):
    libre_en = [0] * hilos
    for d in duraciones:
        i = libre_en.index(min(libre_en))
        libre_en[i] += d
    return max(libre_en)`,
casos:[['terminar([3, 3, 3], 3)','3'],['terminar([5, 1, 1, 1], 2)','5'],['terminar([1, 1, 1, 5], 2)','6'],['terminar([], 4)','0'],['terminar([4, 2, 7], 1)','13']],
comentario:'Los casos segundo y tercero tienen los mismos trabajos en distinto orden. Poner los largos al principio suele equilibrar mejor el final.'},
practica:['Las interfaces gráficas reservan un hilo para dibujar y atender al usuario. Un cálculo largo ahí congela la ventana. Se lleva a otro hilo y, al terminar, se pide al principal que muestre el resultado.','En Python, `concurrent.futures` ofrece `ThreadPoolExecutor` para tareas que esperan y `ProcessPoolExecutor` para cálculo. Los dos se usan igual, así que es fácil comparar.','Antes de añadir hilos, comprueba que la tarea espera de verdad. Si una consulta lenta es la causa de todo, diez hilos lanzarán diez consultas lentas y la base de datos irá peor.'],
errores:[
['Poner más hilos esperando siempre más velocidad','Con cálculo puro, pasar del número de núcleos solo añade cambios de contexto.'],
['Pensar que cada hilo tiene su copia de las variables','Las locales sí. Las globales y los objetos del montículo son los mismos para todos.'],
['Creer que un hilo que falla no afecta a los demás','Un acceso ilegal a memoria termina el proceso entero.'],
['Suponer un orden de ejecución','Que hoy salga primero el hilo 1 no obliga a nada. El planificador puede cambiarlo.']],
test:[
['¿Qué tiene cada hilo para él solo?',['El montículo','Su pila y sus registros','Los archivos abiertos'],1,'Necesita su propia posición y sus llamadas pendientes. Lo demás se comparte.'],
['¿Ayudan los hilos con un solo núcleo?',['Sí, si las tareas pasan tiempo esperando','No, porque nunca se ejecutan dos a la vez','Sí, siempre que haya más de cien'],0,'Mientras uno espera, otro calcula.'],
['Un trabajo es cálculo puro y hay 8 núcleos. ¿Qué número de hilos es razonable?',['1.000','Alrededor de 8','El mayor posible'],1,'Más hilos no crean más núcleos.'],
['¿Cuál es una ventaja de usar procesos separados?',['Comparten variables sin tener que copiar ningún dato','Un fallo en uno no destruye la memoria de los otros','Se crean más deprisa que los hilos'],1,'El aislamiento limita los daños.'],
['¿Qué impide el GIL en la versión habitual de CPython?',['Que dos hilos ejecuten código Python a la vez','Que un programa Python abra más de un proceso a la vez','Que dos hilos esperen datos a la vez'],0,'Se libera durante las esperas de entrada y salida.']],
fuentes:[['Hilo (informática) · Wikipedia','https://es.wikipedia.org/wiki/Hilo_(inform%C3%A1tica)'],['Thread pool · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Thread_pool'],['Global interpreter lock · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Global_interpreter_lock']]
})

ampliar('07.05',{
minutos:55,
clave:'Hay más procesos que núcleos, así que alguien reparte los turnos. No existe un reparto perfecto: el que termina antes los trabajos cortos puede hacer esperar demasiado a los largos, y el que responde rápido a todos gasta más tiempo en cambios.',
objetivos:['Calcular tiempos de espera, retorno y respuesta.','Aplicar FCFS, SJF y turno rotatorio a mano.','Elegir la duración del turno con criterio.','Reconocer la inanición y saber cómo evitarla.'],
requiere:['07.03'],
abre:['07.06','23.06','18.06'],
desarrollo:[
{t:'Una caja, muchos clientes',p:[
'En un supermercado con una sola caja, alguien con el carro lleno va delante de tres personas con una barra de pan. Atender por orden de llegada es justo en un sentido. Las tres piensan otra cosa.',
'El **planificador** decide qué proceso listo usa la CPU y durante cuánto tiempo. Puede ser **expropiativo**, si interrumpe a un proceso cuando se agota su turno, o no serlo, si espera a que lo deje. Los sistemas de escritorio y servidor son expropiativos: un programa atascado no puede quedarse con todo.']},
{t:'Qué se quiere medir',p:[
{lista:['**Retorno**: desde que llega hasta que termina.','**Espera**: el tiempo que pasa listo sin CPU.','**Respuesta**: desde que llega hasta que empieza por primera vez.','**Rendimiento**: trabajos terminados por unidad de tiempo.']},
'Estos objetivos chocan. En un cálculo nocturno interesa el rendimiento. En un editor interesa que cada tecla aparezca enseguida, aunque el total tarde algo más.']},
{t:'Tres políticas clásicas',p:[
'**FCFS**, por orden de llegada. Sencilla y sin interrupciones. Un trabajo largo al principio retrasa a todos: es el efecto convoy.',
'**SJF**, el más corto primero. Si todos los trabajos llegan a la vez, ninguna otra política da menor espera media. Tiene dos pegas. No se conoce de antemano la duración, así que se estima a partir del pasado. Y si no dejan de llegar cortos, uno largo puede no ejecutarse nunca. A eso se le llama **inanición**.',
'**Turno rotatorio**, o round robin. Cada proceso recibe un tiempo fijo, el **cuanto**, y si no acaba vuelve al final de la cola. Todos avanzan y la respuesta es rápida. La media de retorno suele ser peor que con SJF.']},
{t:'Cuánto dura un turno',p:[
'Con cuantos muy cortos se pierde el tiempo cambiando. Con cuantos muy largos, el turno rotatorio se comporta como FCFS. Suele elegirse un valor bastante mayor que el coste del cambio y suficientemente corto para que una persona no note la espera. En la práctica, unos milisegundos.']},
{t:'Lo que hacen los sistemas reales',p:[
'Una **cola multinivel con realimentación** aprende del comportamiento. Quien agota siempre su turno baja de prioridad, porque parece un cálculo largo. Quien se bloquea enseguida, como un editor, se queda arriba. De vez en cuando se sube a todos para que nadie quede olvidado.',
'Linux usa para los procesos normales un reparto **equitativo**: lleva la cuenta del tiempo que ha recibido cada uno, ajustada por su prioridad, y favorece al que ha recibido menos de lo que le toca. El algoritmo se llamó CFS durante años, y desde la versión 6.6 se usa EEVDF.',
'Con varios núcleos aparece otra cuestión: mover un proceso de núcleo equilibra la carga, pero lo aleja de los datos que tenía en su caché.']}
],
formal:[
{n:'Retorno',f:'T_{retorno} = fin − llegada',d:'Incluye todo: CPU, espera y bloqueos.'},
{n:'Espera',f:'T_{espera} = T_{retorno} − T_{CPU}',d:'Para procesos que no se bloquean.'},
{n:'Respuesta',f:'T_{respuesta} = primera ejecución − llegada',d:'La que más nota quien está delante de la pantalla.'},
{n:'Turno rotatorio',f:'espera entre turnos ≤ (n − 1) · (q + s)',d:'Con n procesos listos, cuanto q y coste de cambio s.'},
{n:'Estimación de la duración',f:'e_{k+1} = α · t_{k} + (1 − α) · e_{k}',d:'Media móvil: t_{k} es la última ráfaga medida y e_{k} la estimación anterior.'}],
ejemplo:{t:'Tres trabajos con turno rotatorio',p:[
'A necesita 5 unidades, B necesita 2 y C necesita 3. Los tres llegan en el instante 0, en ese orden, y el cuanto es 2. No se cuenta el coste del cambio.',
'Anota la cola después de cada turno.'],
traza:{cab:['Tiempo','Ejecuta','Le queda','Cola después'],filas:[['0 a 2','A','3','B, C, A'],['2 a 4','B','0, termina en 4','C, A'],['4 a 6','C','1','A, C'],['6 a 8','A','1','C, A'],['8 a 9','C','0, termina en 9','A'],['9 a 10','A','0, termina en 10','']]},
fin:[{tabla:{cab:['Política','Retornos A, B, C','Retorno medio','Respuesta media'],filas:[['FCFS','5, 7, 10','7,33','4,00'],['SJF','10, 2, 5','5,67','2,33'],['Turno rotatorio, q = 2','10, 4, 9','7,67','2,00']]}},'SJF gana en retorno. El turno rotatorio gana en respuesta: nadie espera más de 4 unidades para empezar. Los tres terminan todo en el instante 10, porque el trabajo total es el mismo.']},
codigo:[{t:'Compara políticas',p:['Los trabajos son parejas de nombre y duración, y llegan todos a la vez. El turno rotatorio incluye un coste por cada cambio.'],
src:String.raw`from collections import deque

def en_orden(trabajos):
    t, fin, inicio = 0, {}, {}
    for nombre, d in trabajos:
        inicio[nombre] = t
        t += d
        fin[nombre] = t
    return fin, inicio

def rotatorio(trabajos, q, cambio=0):
    cola = deque(trabajos)
    t, fin, inicio = 0, {}, {}
    while cola:
        nombre, queda = cola.popleft()
        inicio.setdefault(nombre, t)
        uso = min(q, queda)
        t += uso
        if queda > uso:
            cola.append((nombre, queda - uso))
        else:
            fin[nombre] = t
        if cola:
            t += cambio
    return fin, inicio

def resumen(texto, resultado):
    fin, inicio = resultado
    n = len(fin)
    print(f"{texto:<18} retorno {sum(fin.values()) / n:>6.2f}  respuesta {sum(inicio.values()) / n:>5.2f}  total {max(fin.values()):.1f}")

trabajos = [("A", 5), ("B", 2), ("C", 3)]
resumen("FCFS", en_orden(trabajos))
resumen("SJF", en_orden(sorted(trabajos, key=lambda x: x[1])))
for q in [1, 2, 10]:
    resumen(f"rotatorio q={q}", rotatorio(trabajos, q))
print("con un coste de 0.5 por cambio")
for q in [1, 2, 10]:
    resumen(f"rotatorio q={q}", rotatorio(trabajos, q, 0.5))`,
observa:['Con q = 10 nadie agota su turno y sale lo mismo que con FCFS. Con coste de cambio, el cuanto de 1 termina más tarde que los demás.']}],
ejercicios:[
{p:'Llegan a la vez trabajos de 6, 1 y 3 unidades, en ese orden. ¿Cuál es el retorno medio con SJF? Redondea a dos decimales.',r:5,tol:.01,pista:'El orden de ejecución es 1, 3, 6.',sol:'Terminan en 1, 4 y 10. La media es 15 / 3 = 5. Con FCFS serían 6, 7 y 10, de media 7,67.',py:'print((1+4+10)/3)'},
{p:'Hay 11 procesos listos y el cuanto es de 5 ms. Sin contar los cambios, ¿cuántos milisegundos espera como máximo uno entre el final de un turno y el comienzo del siguiente?',r:50,u:'ms',pista:'Los demás pasan por delante una vez.',sol:'(11 − 1) × 5 = 50 ms.',py:'print(10*5)'},
{p:'La estimación era 8 ms y la última ráfaga duró 4 ms. Con α = 0,5, ¿cuál es la nueva estimación?',r:6,u:'ms',tol:.001,pista:'Es la media de las dos.',sol:'0,5 × 4 + 0,5 × 8 = 6 ms.',py:'print(.5*4+.5*8)'},
{p:'A dura 4 y B dura 2. Llegan a la vez, A primero, y se usa turno rotatorio con cuanto 1. ¿En qué instante termina B?',r:4,pista:'Escribe la secuencia de turnos.',sol:'A, B, A, B, A, A. B termina en el instante 4 y A en el 6.',py:'from collections import deque\nc=deque([["A",4],["B",2]]);t=0\nwhile c:\n    n,d=c.popleft();t+=1\n    if d>1:c.append([n,d-1])\n    elif n=="B":print(t)'}],
reto:{t:'El más corto, con llegadas distintas',p:['Completa `sjf(trabajos)`. Cada trabajo es una tupla con nombre, llegada y duración. Cuando la CPU queda libre se elige, entre los que ya han llegado, el más corto. No se interrumpe a nadie. Si hay empate, va primero el que aparece antes en la lista. Si no ha llegado ninguno, se espera. Devuelve la lista de nombres en orden de ejecución.'],
plantilla:String.raw`def sjf(trabajos):
    t = 0
    orden = []
    return None`,
solucion:String.raw`def sjf(trabajos):
    t = 0
    orden = []
    faltan = list(trabajos)
    while faltan:
        listos = [x for x in faltan if x[1] <= t]
        if not listos:
            t = min(x[1] for x in faltan)
            continue
        elegido = min(listos, key=lambda x: x[2])
        faltan.remove(elegido)
        orden.append(elegido[0])
        t += elegido[2]
    return orden`,
casos:[['sjf([("A", 0, 6), ("B", 0, 1), ("C", 0, 3)])','["B", "C", "A"]'],['sjf([("A", 0, 7), ("B", 1, 2), ("C", 2, 1)])','["A", "C", "B"]'],['sjf([])','[]'],['sjf([("A", 5, 2), ("B", 9, 1)])','["A", "B"]'],['sjf([("A", 0, 2), ("B", 0, 2)])','["A", "B"]']],
comentario:'En el segundo caso, A llega sola y ocupa la CPU 7 unidades aunque después lleguen cortos. La versión expropiativa los atendería antes, a cambio de interrumpir A.'},
practica:['En Linux, `nice` da menos prioridad a un trabajo pesado: `nice -n 10 orden`. Es una forma amable de lanzar una compilación larga sin que se note en el resto. El laboratorio de turnos de CPU de esta web te permite comparar políticas.','La planificación aparece también en impresoras, colas de mensajes y servidores. Si un tipo de petición es mucho más lento, separarlo en otra cola evita que retrase a las cortas.','En un sistema de tiempo real no basta con ser rápido de media: hay que cumplir plazos. Se usan políticas de prioridad y se demuestra que ningún plazo se incumple. Lo tratarás en [[23.06]].'],
errores:[
['Decir que SJF es siempre la mejor','Minimiza la espera media cuando se conocen las duraciones. Puede dejar sin atender a los largos.'],
['Creer que un cuanto menor siempre mejora','Mejora la respuesta hasta que los cambios de contexto se comen la ganancia.'],
['Confundir respuesta y retorno','Un proceso puede empezar enseguida y tardar mucho en terminar.'],
['Olvidar los instantes de llegada','El retorno se cuenta desde que el trabajo llega, no desde cero.']],
test:[
['¿Qué es la inanición?',['Que un proceso no recibe nunca la CPU porque otros pasan antes','Que un proceso termina antes de tiempo porque le falta memoria libre','Que dos procesos se esperan el uno al otro'],0,'Se evita subiendo la prioridad a quien lleva mucho tiempo esperando.'],
['¿Qué ocurre con un cuanto muy largo en turno rotatorio?',['Se parece a FCFS','Se parece a SJF','Nadie termina'],0,'Casi todos acaban dentro de su primer turno.'],
['Un trabajo llega en 3 y termina en 11, con 5 de CPU y sin bloqueos. ¿Cuánto esperó?',['8','3','6'],1,'El retorno es 8 y se restan las 5 de CPU.'],
['¿Para qué interesa un tiempo de respuesta bajo?',['Para programas interactivos','Para que el disco dure más','Solo para cálculos nocturnos'],0,'Quien teclea nota la espera inicial.'],
['¿Qué permite un planificador expropiativo?',['Quitar la CPU a un proceso antes de que la deje','Saber de antemano cuánto va a durar cada trabajo','Usar más núcleos de los que tiene el equipo'],0,'Una interrupción del temporizador devuelve el control al núcleo.']],
fuentes:[['Planificador · Wikipedia','https://es.wikipedia.org/wiki/Planificador'],['Scheduling (computing) · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Scheduling_(computing)'],['Earliest eligible virtual deadline first scheduling · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Earliest_eligible_virtual_deadline_first_scheduling'],['Multilevel feedback queue · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Multilevel_feedback_queue']]
})

ampliar('07.06',{
minutos:60,
clave:'Cuando dos hilos leen y escriben el mismo dato, el resultado puede depender de quién llegue antes. Sincronizar es decidir qué trozos no se pueden mezclar y protegerlos con el menor bloqueo posible. Los fallos aparecen pocas veces, y eso los hace peores.',
objetivos:['Encontrar una condición de carrera probando intercalaciones.','Proteger una sección crítica con un cerrojo.','Elegir entre cerrojo, semáforo y variable de condición.','Explicar qué es una operación atómica.'],
requiere:['07.04','06.04'],
abre:['07.07','10.09','15.07'],
desarrollo:[
{t:'El dinero que desaparece',p:[
'Una cuenta tiene 100 euros. Llegan a la vez dos ingresos de 50 y de 30. Al final hay 150, o 130, o 180. Las tres cosas pueden pasar con el mismo programa.',
'`saldo = saldo + 50` parece una sola acción. Son tres: leer el saldo, sumar y guardar. Si el segundo hilo lee entre medias, trabaja con el valor antiguo y su escritura borra la del primero.',
'Es una **condición de carrera**: el resultado depende del orden en que se mezclan los hilos. Puede funcionar bien mil veces y fallar en la mil una, cuando el equipo va más cargado.']},
{t:'Sección crítica y cerrojos',p:[
'La **sección crítica** es el tramo que no puede solaparse con otro que use los mismos datos. Se protege con un **cerrojo** o mutex: un hilo lo toma antes de entrar y lo suelta al salir. Los demás esperan.',
{codigo:'with cerrojo:\n    saldo = saldo + 50'},
'El cerrojo no protege la variable, sino que organiza a quienes respetan el acuerdo. Si una sola función modifica el saldo sin tomarlo, la carrera sigue ahí.',
'Conviene que la sección sea corta. Si dentro haces una petición de red, todos los hilos se quedan parados mientras llega.']},
{t:'¿Quién protege al cerrojo?',p:[
'Tomar un cerrojo también es leer y escribir: mirar si está libre y ocuparlo. Si fueran dos pasos, dos hilos podrían entrar a la vez.',
'El hardware lo resuelve con instrucciones **atómicas**, que nadie puede partir. La más conocida es comparar e intercambiar, **CAS**: «si en esta dirección hay A, pon B y dime si lo has hecho». Con ella se construyen los cerrojos, y también contadores que no los necesitan.',
'Hay otra sutileza. Compiladores y procesadores reordenan accesos a memoria si eso no afecta a un hilo aislado. Los cerrojos fijan además un orden: lo que se escribió antes de soltarlo es visible para quien lo toma después.']},
{t:'Contar y esperar: otras herramientas',p:[
{lista:['Un **semáforo** guarda un número de permisos. Con 5, como mucho cinco hilos usan un recurso a la vez. Con 1 se parece a un cerrojo, aunque puede soltarlo un hilo distinto.','Una **variable de condición** permite dormir hasta que algo cambie, soltando el cerrojo mientras tanto. Es lo que necesita un consumidor cuando la cola está vacía.','Un **cerrojo de lectura y escritura** deja pasar a muchos lectores o a un solo escritor.']},
'Al despertar de una variable de condición hay que volver a comprobar, con `while` y no con `if`. Otro hilo pudo llevarse el dato, o el aviso pudo ser falso.']},
{t:'La mejor sincronización es no necesitarla',p:[
'Si no hay datos compartidos que cambien, no hay carreras. Puedes dar a cada hilo su parte y juntar los resultados al final, usar datos inmutables o enviar mensajes por una **cola** segura. En Python, `queue.Queue` ya trae los cerrojos dentro.']}
],
formal:[
{n:'Condición de carrera',f:'existe una intercalación con un resultado distinto del esperado',d:'Basta una. Que sea poco probable no la hace correcta.'},
{n:'Exclusión mutua',f:'en cada instante, como mucho un hilo en la sección crítica',d:'Se exige también que alguien pueda entrar si está libre y que nadie espere para siempre.'},
{n:'Comparar e intercambiar',f:'CAS(d, viejo, nuevo): si M[d] = viejo, M[d] = nuevo y devuelve verdadero',d:'La comparación y la escritura ocurren como un solo paso.'},
{n:'Semáforo',f:'P: espera a que s > 0 y hace s = s − 1    V: s = s + 1',d:'s es el número de permisos disponibles. Los nombres vienen de Dijkstra.'},
{n:'Límite de rendimiento',f:'operaciones por segundo ≤ 1 / duración de la sección crítica',d:'Una sección de 1 ms no deja pasar de 1.000 por segundo, haya los núcleos que haya.'}],
ejemplo:{t:'Dos ingresos que se pisan',p:['El saldo es 100. El hilo 1 ingresa 50 y el hilo 2 ingresa 30. Cada uno tiene su registro. Sigue esta mezcla y mira en qué momento queda sentenciado el error.'],
traza:{cab:['Paso','Hilo 1','Hilo 2','Registro 1','Registro 2','Saldo'],filas:[
['1','lee','','100','','100'],['2','','lee','100','100','100'],['3','suma 50','','150','100','100'],['4','guarda','','150','100','150'],['5','','suma 30','150','130','150'],['6','','guarda','150','130','130']]},
fin:['Se han perdido 50 euros. El daño se decide en el paso 2, cuando el segundo hilo lee un saldo que está a punto de cambiar.','Con un cerrojo, el hilo 2 no podría leer hasta que el 1 guardase. Solo quedarían dos mezclas, y las dos dan 180.']},
codigo:[{t:'Prueba todas las mezclas',p:['En vez de esperar a que falle, el programa genera todos los órdenes posibles y cuenta los resultados. Cada hilo tiene tres pasos.'],
src:String.raw`def mezclas(a, b):
    if not a:
        return [b]
    if not b:
        return [a]
    return [[a[0]] + r for r in mezclas(a[1:], b)] + \
           [[b[0]] + r for r in mezclas(a, b[1:])]

def ejecutar(orden):
    saldo, reg = 100, {}
    for hilo, paso, n in orden:
        if paso == "lee":
            reg[hilo] = saldo
        elif paso == "suma":
            reg[hilo] += n
        elif paso == "guarda":
            saldo = reg[hilo]
        elif paso == "todo":
            saldo += n
    return saldo

def contar(a, b):
    veces = {}
    for orden in mezclas(a, b):
        r = ejecutar(orden)
        veces[r] = veces.get(r, 0) + 1
    return sorted(veces.items())

def pasos(hilo, n):
    return [(hilo, p, n) for p in ["lee", "suma", "guarda"]]

print("sin cerrojo:", contar(pasos(1, 50), pasos(2, 30)))
print("con cerrojo:", contar([(1, "todo", 50)], [(2, "todo", 30)]))`,
observa:['De 20 mezclas, solo 2 son correctas. En un equipo real no son igual de probables: los tres pasos suelen ir seguidos, y por eso el fallo se esconde.']},
{t:'Un contador sin cerrojo',p:['Usa CAS. Si alguien cambió el valor desde la lectura, el intento no tiene efecto y se repite.'],
src:String.raw`class Celda:
    def __init__(self, valor):
        self.valor = valor
    def cas(self, viejo, nuevo):   # el hardware lo hace en un paso
        if self.valor == viejo:
            self.valor = nuevo
            return True
        return False

def ingresar(celda, n, nombre):
    while True:
        leido = celda.valor
        yield
        bien = celda.cas(leido, leido + n)
        print(f"{nombre}: leyó {leido}, {'guarda ' + str(leido + n) if bien else 'reintenta'}")
        if bien:
            return
        yield

saldo = Celda(100)
hilos = [ingresar(saldo, 50, "hilo 1"), ingresar(saldo, 30, "hilo 2")]
while hilos:
    for h in list(hilos):
        try:
            next(h)
        except StopIteration:
            hilos.remove(h)
print("saldo final:", saldo.valor)`,
observa:['Los dos leen 100 al principio. El segundo no logra guardar, vuelve a leer y termina bien. Nadie se ha quedado bloqueado.']}],
ejercicios:[
{p:'Dos hilos ejecutan tres pasos cada uno. ¿Cuántas mezclas distintas hay?',r:20,u:'mezclas',pista:'Elige qué 3 de los 6 puestos son del primero.',sol:'6! / (3! · 3!) = 20.',py:'import math\nprint(math.comb(6,3))'},
{p:'x empieza en 0. Dos hilos hacen `x = x + 1` una vez cada uno, sin sincronizar. ¿Cuál es el menor valor final posible?',r:1,pista:'¿Qué pasa si los dos leen antes de guardar?',sol:'Los dos leen 0 y guardan 1. El otro resultado posible es 2.',py:'print(min(2,1))'},
{p:'Una sección crítica dura 0,2 ms y todas las peticiones pasan por ella. ¿Cuántas por segundo se pueden atender como máximo?',r:5000,u:'peticiones',pista:'Solo cabe una cada vez.',sol:'1 / 0,0002 = 5.000. Para subir el límite hay que acortar la sección o repartir los datos entre varios cerrojos.',py:'print(round(1/0.0002))'}],
reto:{t:'Simular un semáforo',p:['Completa `semaforo(permisos, eventos)`. Cada evento es una tupla `("P", hilo)` o `("V", hilo)`. Con P, el hilo entra si queda permiso y, si no, se pone a la cola. Con V se devuelve un permiso: si hay alguien en la cola entra el primero, y si no, el permiso queda libre. Devuelve la lista de hilos en el orden en que han entrado.'],
plantilla:String.raw`def semaforo(permisos, eventos):
    entran = []
    cola = []
    return None`,
solucion:String.raw`def semaforo(permisos, eventos):
    entran = []
    cola = []
    for tipo, hilo in eventos:
        if tipo == "P":
            if permisos > 0:
                permisos -= 1
                entran.append(hilo)
            else:
                cola.append(hilo)
        elif cola:
            entran.append(cola.pop(0))
        else:
            permisos += 1
    return entran`,
casos:[['semaforo(1, [("P", "a"), ("P", "b"), ("V", "a")])','["a", "b"]'],['semaforo(2, [("P", "a"), ("P", "b"), ("P", "c")])','["a", "b"]'],['semaforo(0, [("P", "a"), ("V", "x")])','["a"]'],['semaforo(1, [("P", "a"), ("V", "a"), ("P", "b")])','["a", "b"]'],['semaforo(3, [])','[]']],
comentario:'Cuando hay cola, el permiso pasa directamente al que esperaba y el contador no sube. El tercer caso, con 0 permisos, es la forma de esperar a que otro hilo avise.'},
practica:['En una base de datos, dos compras simultáneas del último billete son la misma carrera. Se resuelve con una transacción o con una sola orden que comprueba y resta: `UPDATE … SET plazas = plazas − 1 WHERE id = 7 AND plazas > 0`. Lo tratarás en [[15.07]].','También ocurre con archivos. Comprobar si existe y después crearlo deja un hueco entre ambos pasos. Usa el modo de creación exclusiva, que falla si ya estaba.','Las pruebas corrientes rara vez encuentran carreras. Existen detectores, como ThreadSanitizer para C, C++ y Go, que vigilan los accesos y avisan aunque el resultado haya salido bien.'],
errores:[
['Dar por correcto lo que ha funcionado muchas veces','Una carrera depende del momento. Razona sobre todas las mezclas o elimina los datos compartidos.'],
['Proteger la escritura y no la lectura previa','Si lees fuera del cerrojo, puedes calcular con un valor viejo. Leer, decidir y escribir van juntos.'],
['Usar `if` al esperar una condición','Al despertar puede que ya no se cumpla. Hay que comprobarla otra vez con `while`.'],
['Usar cerrojos distintos para el mismo dato','Cada hilo cierra su puerta y los dos entran. Un dato, un cerrojo acordado.']],
test:[
['¿Qué es una condición de carrera?',['Un resultado que depende del orden de ejecución de los hilos','Dos hilos que se esperan mutuamente y no avanzan nunca','Un bucle que se repite más veces de las previstas'],0,'Alguna mezcla de pasos produce un resultado incorrecto.'],
['¿Qué garantiza un mutex bien usado?',['Que solo un hilo a la vez está en la sección crítica','Que el programa va más rápido','Que los hilos entran por orden alfabético'],0,'Los demás esperan hasta que se libera.'],
['¿Cuándo conviene un semáforo con 5 permisos?',['Para limitar a cinco los usos simultáneos de un recurso','Para que cinco hilos entren siempre en el mismo orden de llegada','Para repartir un cálculo entre cinco núcleos'],0,'Por ejemplo, con cinco conexiones a una base de datos.'],
['¿Qué hace especial a una operación atómica?',['Que gasta poca energía','Que nadie puede ver un paso intermedio','Que solo funciona con un núcleo'],1,'Ocurre entera o no ocurre, desde el punto de vista de los demás.'],
['¿Cuál de estos diseños evita la carrera sin cerrojos propios?',['Que cada hilo sume su parte y se combinen los totales al final','Que todos escriban en la misma variable muy deprisa','Poner una pausa antes de escribir'],0,'Sin datos compartidos durante el cálculo no hay nada que se pueda pisar.']],
fuentes:[['Condición de carrera · Wikipedia','https://es.wikipedia.org/wiki/Condici%C3%B3n_de_carrera'],['Semáforo (informática) · Wikipedia','https://es.wikipedia.org/wiki/Sem%C3%A1foro_(inform%C3%A1tica)'],['Compare-and-swap · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Compare-and-swap']]
})

ampliar('07.07',{
minutos:50,
clave:'Un interbloqueo aparece cuando varios hilos se esperan en círculo y ninguno puede avanzar. Hacen falta cuatro condiciones a la vez. Romper una basta para evitarlo, y la más práctica suele ser pedir siempre los recursos en el mismo orden.',
objetivos:['Reconocer las cuatro condiciones necesarias.','Detectar un ciclo en un grafo de espera.','Prevenirlo ordenando los recursos.','Distinguirlo de la inanición y del bloqueo activo.'],
requiere:['07.06','12.06'],
abre:['15.07','18.02'],
desarrollo:[
{t:'Después de usted',p:[
'Dos transferencias a la vez. La primera va de la cuenta A a la B: toma el cerrojo de A y pide el de B. La segunda va de B a A: toma el de B y pide el de A. Cada una tiene lo que la otra necesita.',
'Nadie se ha equivocado al usar los cerrojos y el programa se queda quieto para siempre. No hay mensaje de error ni consumo de CPU. Es un **interbloqueo** o deadlock.']},
{t:'Cuatro condiciones',p:[
'Edward Coffman y otros autores las describieron en 1971. Tienen que darse todas.',
{lista:['**Exclusión mutua**: el recurso lo usa uno cada vez.','**Retención y espera**: se conserva un recurso mientras se pide otro.','**Sin expropiación**: nadie puede quitártelo.','**Espera circular**: hay un ciclo en el que cada uno espera al siguiente.']},
'La utilidad de la lista es que cada condición es un sitio por donde romper el problema.']},
{t:'Verlo como un grafo',p:[
'Dibuja un nodo por hilo y una flecha de quien espera a quien tiene el recurso. Si cada recurso es único, hay interbloqueo exactamente cuando aparece un **ciclo**.',
{figura:faGrafo({nodos:{H1:[90,60],H2:[250,60],H3:[250,190],H4:[90,190],H5:[440,125]},aristas:[['H1','H2'],['H2','H3'],['H3','H4'],['H4','H1'],['H5','H2']],dirigido:true,ruta:['H1','H2','H3','H4','H1'],alto:240,titulo:'Cuatro hilos que se esperan en círculo y un quinto que espera al segundo'}),pie:'H1, H2, H3 y H4 forman un ciclo. H5 no está en él, pero tampoco avanzará, porque espera a H2.'},
'Buscar el ciclo es un recorrido en profundidad como el de [[12.06]]. Las bases de datos lo hacen: cuando lo encuentran, cancelan una de las transacciones y las demás siguen.']},
{t:'Cómo evitarlo',p:[
{lista:['**Orden global**. Se numeran los recursos y siempre se piden de menor a mayor. Un ciclo exigiría que alguien pidiera uno menor que el que tiene.','**Pedirlo todo de una vez**. Rompe la retención y espera. A cambio, se reservan cosas antes de necesitarlas.','**Intentar y soltar**. Si no consigues el segundo en un tiempo, suelta el primero y vuelve a probar.','**Un solo cerrojo** para todo el conjunto. Es sencillo y limita el paralelismo.']},
'En las transferencias basta con tomar primero el cerrojo de la cuenta con el número más bajo, sea origen o destino.']},
{t:'Problemas parecidos',p:[
'En el **bloqueo activo** o livelock, los hilos sí se mueven, pero sin avanzar. Como dos personas en un pasillo que se apartan hacia el mismo lado una y otra vez. Puede pasar al intentar y soltar si los dos reintentan a la vez. Se arregla con una espera de duración aleatoria.',
'En la **inanición**, el sistema avanza y un hilo concreto no consigue nunca su turno.',
'Un hilo también puede bloquearse solo, si pide un cerrojo que ya tiene. Para eso existen los cerrojos **reentrantes**, que cuentan cuántas veces los ha tomado su dueño.']}
],
formal:[
{n:'Condiciones de Coffman',f:'exclusión ∧ retención y espera ∧ sin expropiación ∧ espera circular',d:'Son necesarias las cuatro. Si falta una, no hay interbloqueo.'},
{n:'Grafo de espera',f:'arista h → g ⟺ h espera un recurso que tiene g',d:'Con un ejemplar por recurso, ciclo equivale a interbloqueo. Con varios, el ciclo es solo un indicio.'},
{n:'Orden de recursos',f:'h tiene r y pide s ⟹ orden(r) < orden(s)',d:'Impide los ciclos: el orden tendría que crecer sin fin y volver al principio.'},
{n:'Recursos suficientes',f:'n · (m − 1) + 1 ejemplares',d:'Con n hilos que piden de uno en uno hasta m ejemplares iguales, esa cantidad evita el bloqueo.'},
{n:'Detección',f:'Θ(V + E)',d:'Recorrido del grafo con V hilos y E esperas.'}],
ejemplo:{t:'Dos transferencias cruzadas',p:['T1 mueve dinero de A a B y T2 de B a A. Los dos se turnan paso a paso. La tabla compara el código original, que cierra primero la cuenta de origen, con el que las ordena por nombre.'],
traza:{cab:['Paso','Origen primero','Orden alfabético'],filas:[['T1 pide','Obtiene A','Obtiene A'],['T2 pide','Obtiene B','Pide A y espera, sin tener nada'],['T1 pide','Pide B y espera a T2','Obtiene B'],['T2 pide','Pide A y espera a T1','Sigue esperando'],['Resultado','Interbloqueo','T1 termina, suelta y T2 continúa']]},
fin:['Con el orden alfabético, T2 espera igual, pero sin retener nada que T1 necesite. Esperar no es el problema. El problema es esperar en círculo.']},
codigo:[{t:'Prueba todas las mezclas',p:['Cada tarea es la lista de cerrojos que toma, en orden. Los suelta al terminar. El programa explora todos los estados posibles y anota aquellos en los que nadie puede avanzar.'],
src:String.raw`def explorar(tareas):
    vistos, bloqueados = set(), set()
    pendientes = [tuple(0 for _ in tareas)]
    while pendientes:
        estado = pendientes.pop()
        if estado in vistos:
            continue
        vistos.add(estado)
        tomados = {}
        for i, paso in enumerate(estado):
            if paso < len(tareas[i]):
                for r in tareas[i][:paso]:
                    tomados[r] = i
        avanza = False
        for i, paso in enumerate(estado):
            if paso < len(tareas[i]) and tareas[i][paso] not in tomados:
                avanza = True
                nuevo = list(estado)
                nuevo[i] += 1
                pendientes.append(tuple(nuevo))
        if not avanza and any(p < len(t) for p, t in zip(estado, tareas)):
            bloqueados.add(estado)
    return len(vistos), sorted(bloqueados)

print("cruzadas:", explorar([["A", "B"], ["B", "A"]]))
print("ordenadas:", explorar([["A", "B"], ["A", "B"]]))
filosofos = [[i, (i + 1) % 5] for i in range(5)]
print("filósofos:", explorar(filosofos))
print("con orden:", explorar([sorted(f) for f in filosofos]))`,
observa:['Los cinco filósofos tienen un único estado bloqueado: todos con el tenedor izquierdo en la mano. Entre cientos de situaciones posibles, es fácil no verlo nunca al probar. Al ordenar los tenedores, el último empieza por el otro y el bloqueo desaparece.']}],
ejercicios:[
{p:'Tres hilos comparten cintas idénticas. Cada uno pide de una en una hasta tener 2. ¿Cuál es el menor número de cintas que asegura que no se bloqueen?',r:4,u:'cintas',pista:'Piensa en el peor reparto posible.',sol:'Con 3, cada hilo podría tener una y esperar otra. Con 4, alguno consigue la segunda, termina y devuelve las dos. Es 3 × (2 − 1) + 1.',py:'print(3*(2-1)+1)'},
{p:'H1 espera a H2, H2 espera a H3, H3 espera a H2 y H4 espera a H1. ¿Cuántos hilos forman el ciclo?',r:2,u:'hilos',pista:'Sigue las flechas desde H1.',sol:'Solo H2 y H3 se esperan entre sí. H1 y H4 no están en el ciclo, aunque tampoco avanzarán.',py:'g={1:2,2:3,3:2,4:1}\nv=[];x=1\nwhile x not in v:\n    v.append(x);x=g[x]\nprint(len(v)-v.index(x))'},
{p:'Una tarea necesita los cerrojos 7, 3 y 5. Con la norma del orden global creciente, ¿cuál toma en segundo lugar?',r:5,pista:'Ordénalos.',sol:'El orden es 3, 5, 7, sin importar en qué orden los use después.',py:'print(sorted([7,3,5])[1])'}],
reto:{t:'Detectar el ciclo',p:['Completa `interbloqueo(espera)`. Es un diccionario en el que cada hilo que espera apunta al hilo al que espera. Los que no esperan no aparecen como clave. Devuelve `True` si hay un ciclo.'],
plantilla:String.raw`def interbloqueo(espera):
    # Sigue las flechas desde cada hilo
    return None`,
solucion:String.raw`def interbloqueo(espera):
    for inicio in espera:
        vistos = set()
        actual = inicio
        while actual in espera:
            if actual in vistos:
                return True
            vistos.add(actual)
            actual = espera[actual]
    return False`,
casos:[['interbloqueo({"T1": "T2", "T2": "T1"})','True'],['interbloqueo({"T1": "T2", "T2": "T3"})','False'],['interbloqueo({})','False'],['interbloqueo({"T1": "T2", "T2": "T3", "T3": "T2"})','True'],['interbloqueo({"T1": "T1"})','True']],
comentario:'Cada hilo espera como mucho a otro, así que basta seguir la cadena. Si pudiera esperar a varios haría falta un recorrido en profundidad completo.'},
practica:['Si un programa deja de responder sin gastar CPU, pide un volcado de sus hilos. En Java, `jstack` indica incluso qué cerrojos forman el ciclo. En Python, el módulo `faulthandler` puede mostrar dónde está cada hilo.','PostgreSQL y otros motores detectan el ciclo y cancelan una transacción con un error. La aplicación tiene que estar preparada para repetirla entera. Actualizar las filas siempre en el mismo orden reduce mucho esos casos.','También hay interbloqueos sin cerrojos. Un proceso escribe en una tubería llena y espera que el otro lea, y el otro hace lo mismo en sentido contrario. Pasa al lanzar programas externos sin vaciar su salida.'],
errores:[
['Añadir cerrojos hasta que deje de fallar','Cada cerrojo nuevo es otra oportunidad de formar un ciclo. Define primero el orden.'],
['Pensar que esperar ya es un interbloqueo','Es normal esperar. Hace falta que nadie del grupo pueda avanzar.'],
['Llamar a código ajeno con un cerrojo tomado','No sabes qué cerrojos pedirá. Suelta el tuyo antes siempre que puedas.'],
['Reintentar todos al mismo ritmo','Puede dar un bloqueo activo. Añade una espera aleatoria entre intentos.']],
test:[
['¿Cuántas condiciones de Coffman deben cumplirse para que haya interbloqueo?',['Una cualquiera','Las cuatro','Dos'],1,'Son necesarias todas. Romper una basta para evitarlo.'],
['¿Qué condición rompe el orden global de recursos?',['La espera circular','La exclusión mutua','La expropiación'],0,'Con números siempre crecientes no se puede cerrar el círculo.'],
['Dos hilos se ceden el paso sin parar y ninguno progresa. ¿Qué es?',['Interbloqueo','Bloqueo activo','Copia al escribir'],1,'Están activos, a diferencia del interbloqueo, en el que están detenidos.'],
['¿Qué suele hacer una base de datos al detectar un ciclo?',['Cancelar una de las transacciones','Apagar el servidor','Esperar a que se resuelva solo'],0,'Al deshacerla libera sus bloqueos y las otras continúan.'],
['Un hilo espera a otro que está calculando y acabará pronto. ¿Hay interbloqueo?',['Sí','No','Solo con más de dos hilos'],1,'No hay ciclo. Cuando el segundo termine, el primero seguirá.']],
fuentes:[['Bloqueo mutuo · Wikipedia','https://es.wikipedia.org/wiki/Bloqueo_mutuo'],['Deadlock (computer science) · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Deadlock_(computer_science)'],['Problema de la cena de los filósofos · Wikipedia','https://es.wikipedia.org/wiki/Problema_de_la_cena_de_los_fil%C3%B3sofos']]
})

ampliar('07.08',{
minutos:60,
clave:'Cada proceso usa direcciones propias que el hardware traduce a posiciones reales. La traducción se hace por páginas. Gracias a ella los procesos no se ven entre sí, la memoria se reparte mejor y parte de los datos puede esperar en el disco.',
objetivos:['Traducir una dirección virtual con una tabla de páginas.','Explicar qué ocurre en un fallo de página.','Simular los reemplazos FIFO y LRU.','Reconocer cuándo un equipo está intercambiando demasiado.'],
requiere:['06.08','07.03'],
abre:['07.09','07.10','15.08'],
desarrollo:[
{t:'Todos creen vivir en la misma calle',p:[
'Dos programas guardan datos en la dirección 5.000 y ninguno pisa al otro. No es la misma casilla. Cada proceso trabaja con **direcciones virtuales**, y una pieza del procesador, la **MMU**, las traduce a **direcciones físicas** en cada acceso.',
'Así se consiguen tres cosas. **Aislamiento**: un proceso no puede ni nombrar la memoria de otro. **Flexibilidad**: lo que parece contiguo puede estar repartido. Y un espacio **mayor que la RAM**, porque lo que no se usa puede no estar cargado.']},
{t:'Páginas y marcos',p:[
'Traducir byte a byte exigiría una tabla enorme. La memoria virtual se divide en **páginas** y la física en **marcos** del mismo tamaño, normalmente 4 KiB. Solo se traduce el número de página. La posición dentro de ella, el **desplazamiento**, no cambia.',
'La **tabla de páginas** de cada proceso dice en qué marco está cada una, y añade permisos: si se puede leer, escribir o ejecutar. Escribir en una de solo lectura provoca una excepción.',
'Un espacio de 48 bits con páginas de 4 KiB necesitaría 2^{36} entradas. Como casi todo está vacío, la tabla se organiza en **varios niveles**, igual que un árbol en el que faltan las ramas sin usar.']},
{t:'El TLB',p:[
'Con cuatro niveles, cada acceso a memoria exigiría otros cuatro para traducir. Por eso existe el **TLB**, una caché pequeña de traducciones recientes dentro del procesador. Acierta casi siempre, gracias a la misma localidad que viste en [[06.08]].',
'Al cambiar de proceso, las traducciones antiguas no sirven. Hay que vaciarlo o etiquetar cada entrada con su dueño. Es parte del coste de un cambio de contexto.']},
{t:'Fallo de página',p:[
'Si la entrada indica que la página no está en memoria, el procesador lanza un **fallo de página** y el núcleo decide.',
{pasos:[
['¿Es una dirección válida?','Si el proceso no tiene derecho a ella, se termina. Es el conocido «segmentation fault».'],
['Buscar un marco','Si no hay libres, se elige una página para expulsar. Si se modificó, antes se guarda en disco.'],
['Traer el contenido','Se lee del archivo o de la zona de intercambio. Si es memoria nueva, se entrega a ceros.'],
['Reintentar','Se actualiza la tabla y se repite la misma instrucción.']]},
'El proceso no se entera, salvo por el tiempo. Leer de un SSD es cientos de veces más lento que leer de la RAM.']},
{t:'¿Qué página se expulsa?',p:[
'La elección perfecta sería la que tardará más en volver a usarse, pero eso no se sabe. **LRU** expulsa la que lleva más tiempo sin usarse, confiando en que el pasado se parezca al futuro. **FIFO** expulsa la más antigua, aunque se use sin parar.',
'Llevar la cuenta exacta de LRU sería caro. Los sistemas usan aproximaciones con un bit que el hardware marca en cada uso.',
'Si los procesos necesitan a la vez más páginas de las que caben, el equipo pasa el tiempo leyendo y escribiendo páginas. Se llama **hiperpaginación** o thrashing. El disco no para y la CPU casi no trabaja. La solución es usar menos memoria a la vez o añadir RAM.']}
],
formal:[
{n:'División de la dirección',f:'página = ⌊v / P⌋    desplazamiento = v mod P',d:'P es el tamaño de página. Con 4.096 bytes, el desplazamiento ocupa los 12 bits bajos.'},
{n:'Traducción',f:'física = marco(página) · P + desplazamiento',d:'Si la página no está presente se produce un fallo.'},
{n:'Tiempo medio con fallos',f:'t = (1 − p) · t_{RAM} + p · t_{fallo}',d:'Con t_{fallo} mil veces mayor, un fallo cada mil accesos duplica el tiempo.'},
{n:'Entradas de una tabla plana',f:'2^{bits virtuales} / P',d:'Con 32 bits y 4 KiB son 1.048.576 por proceso.'},
{n:'LRU',f:'víctima = página con el último uso más antiguo',d:'Con más marcos, LRU nunca da más fallos. FIFO sí puede: es la anomalía de Belady.'}],
ejemplo:{t:'Tres marcos y siete accesos',p:['Un proceso dispone de 3 marcos vacíos y usa las páginas 1, 2, 3, 1, 4, 1, 2. Se reemplaza con LRU. La lista va de la que lleva más tiempo sin usarse a la más reciente.'],
traza:{cab:['Página','¿Está?','Expulsa','En memoria después'],filas:[['1','Fallo','','1'],['2','Fallo','','1, 2'],['3','Fallo','','1, 2, 3'],['1','Acierto','','2, 3, 1'],['4','Fallo','2','3, 1, 4'],['1','Acierto','','3, 4, 1'],['2','Fallo','3','4, 1, 2']]},
fin:['Cinco fallos en siete accesos. Los tres primeros son inevitables, porque la memoria empieza vacía.','Con FIFO, la página 4 habría expulsado a la 1, que era la más antigua aunque se acababa de usar. El siguiente acceso a la 1 habría fallado. En total, seis fallos.']},
codigo:[{t:'Traducir y fallar',p:['El tamaño de página es 4.096. La tabla del proceso solo tiene tres páginas, una de ellas en disco.'],
src:String.raw`P = 4096
tabla = {0: ("marco", 7, "rx"), 1: ("marco", 2, "rw"), 5: ("disco", None, "rw")}
libre = 9

def acceder(v, modo):
    global libre
    pagina, desp = divmod(v, P)
    if pagina not in tabla:
        return "fuera del proceso: se termina"
    donde, marco, permisos = tabla[pagina]
    if modo not in permisos:
        return "sin permiso: se termina"
    aviso = ""
    if donde == "disco":
        tabla[pagina] = ("marco", libre, permisos)
        marco = libre
        libre += 1
        aviso = " (fallo de página resuelto)"
    return f"página {pagina}, física {marco * P + desp}{aviso}"

for v, modo in [(100, "r"), (4100, "w"), (20490, "r"), (20490, "r"), (100, "w"), (99999, "r")]:
    print(f"{v:>6} {modo}: {acceder(v, modo)}")`,
observa:['La dirección 20.490 falla la primera vez y la segunda no. Escribir en la 100 se rechaza porque esa página contiene código.']},
{t:'FIFO frente a LRU',p:['Se cuentan los fallos de dos secuencias con distinto número de marcos.'],
src:String.raw`def fallos(accesos, marcos, politica):
    memoria, n = [], 0
    for p in accesos:
        if p in memoria:
            if politica == "LRU":
                memoria.remove(p)
                memoria.append(p)
            continue
        n += 1
        if len(memoria) == marcos:
            memoria.pop(0)
        memoria.append(p)
    return n

print("ejemplo:", fallos([1, 2, 3, 1, 4, 1, 2], 3, "FIFO"), "FIFO,",
      fallos([1, 2, 3, 1, 4, 1, 2], 3, "LRU"), "LRU")
belady = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]
for marcos in [3, 4, 5]:
    print(marcos, "marcos: FIFO", fallos(belady, marcos, "FIFO"), " LRU", fallos(belady, marcos, "LRU"))`,
observa:['Con la segunda secuencia, FIFO falla 9 veces con 3 marcos y 10 con 4. Dar más memoria lo empeora. Es la anomalía de Belady, y con LRU no puede ocurrir.']}],
ejercicios:[
{p:'Con páginas de 4.096 bytes, la página 3 está en el marco 10. ¿A qué dirección física corresponde la virtual 12.300?',r:40972,pista:'12.300 = 3 × 4.096 + 12.',sol:'El desplazamiento es 12. La física es 10 × 4.096 + 12 = 40.972.',py:'print(10*4096+12300%4096)'},
{p:'Un acceso a RAM tarda 100 ns y resolver un fallo, 100.000 ns. Falla uno de cada 1.000. ¿Cuál es el tiempo medio en nanosegundos? Redondea a la unidad.',r:200,u:'ns',tol:.5,pista:'Media ponderada.',sol:'0,999 × 100 + 0,001 × 100.000 = 99,9 + 100 = 199,9 ns. Se duplica el tiempo.',py:'print(.999*100+.001*100000)'},
{p:'¿Cuántas páginas de 4 KiB ocupa un archivo de 10.000 bytes proyectado en memoria?',r:3,u:'páginas',pista:'Redondea hacia arriba.',sol:'Dos páginas son 8.192 bytes. Hace falta una tercera, que queda en parte vacía.',py:'print(-(-10000//4096))'}],
reto:{t:'El conjunto de trabajo',p:['Las páginas distintas que un proceso ha usado en sus últimos k accesos se llaman conjunto de trabajo. Completa `mayor_conjunto(accesos, k)` para que devuelva el tamaño del mayor que aparece en algún momento. Si hay menos de k accesos, usa los que haya.'],
plantilla:String.raw`def mayor_conjunto(accesos, k):
    # Mira la ventana que termina en cada acceso
    return -1`,
solucion:String.raw`def mayor_conjunto(accesos, k):
    mayor = 0
    for i in range(len(accesos)):
        ventana = accesos[max(0, i - k + 1):i + 1]
        mayor = max(mayor, len(set(ventana)))
    return mayor`,
casos:[['mayor_conjunto([1, 1, 2, 1, 3, 4], 3)','3'],['mayor_conjunto([1, 1, 1], 2)','1'],['mayor_conjunto([], 4)','0'],['mayor_conjunto([1, 2, 3], 10)','3'],['mayor_conjunto([1, 2, 1, 2, 5], 2)','2']],
comentario:'Si la suma de los conjuntos de trabajo de todos los procesos supera la RAM, aparece la hiperpaginación. Es una forma de calcular cuánta memoria necesita de verdad un proceso.'},
practica:['En Linux, `free -h` muestra la memoria. Que haya poca libre es normal, porque el sistema la aprovecha para guardar archivos leídos hace poco. La columna que interesa es la de memoria **disponible**.','Un proceso puede tener reservados muchos gigabytes virtuales y ocupar poca RAM. En `top`, VIRT es lo primero y RES, lo segundo. Para saber si un programa gasta mucho, mira RES.','Proyectar un archivo en memoria, con `mmap`, permite leerlo como si fuera un array. El sistema trae solo las páginas que tocas. Las bases de datos y los analizadores de archivos grandes lo aprovechan.'],
errores:[
['Pensar que la memoria virtual es solo el espacio de intercambio','La traducción y el aislamiento funcionan siempre, aunque no haya intercambio.'],
['Traducir también el desplazamiento','La posición dentro de la página es la misma. Solo cambia el número de página por el de marco.'],
['Creer que todo fallo de página es un error','La mayoría son normales: páginas que se cargan la primera vez que se usan.'],
['Resolver la hiperpaginación con más procesos','Añadir trabajo aumenta la demanda de páginas y lo empeora.']],
test:[
['Dos procesos usan la dirección virtual 5.000. ¿Leen lo mismo?',['Sí, porque una dirección señala siempre la misma casilla de la RAM','No necesariamente, porque cada uno tiene su tabla de páginas','Solo si los dos se han creado a la vez'],1,'Suelen corresponder a marcos distintos, salvo que compartan memoria de forma expresa.'],
['¿Qué guarda el TLB?',['Traducciones recientes de página a marco','Las páginas que se han enviado al disco','Copias de los datos más usados'],0,'Evita consultar la tabla de páginas en cada acceso.'],
['¿Qué ocurre si se accede a una página válida que no está en RAM?',['El proceso termina con un fallo de segmentación','El núcleo la trae y repite la instrucción','Se lee un cero y el programa sigue'],1,'El proceso solo nota el retraso.'],
['¿Qué página expulsa LRU?',['La que lleva más tiempo cargada en memoria','La que lleva más tiempo sin usarse','La que se ha usado menos veces'],1,'La que entró primero es la que escoge FIFO.'],
['El disco trabaja sin parar, la CPU casi no y falta memoria. ¿Qué es probable?',['Hiperpaginación','Una condición de carrera','Un TLB demasiado grande'],0,'Los procesos se quitan las páginas unos a otros.']],
fuentes:[['Memoria virtual · Wikipedia','https://es.wikipedia.org/wiki/Memoria_virtual'],['Page replacement algorithm · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Page_replacement_algorithm'],['Bélády’s anomaly · Wikipedia (inglés)','https://en.wikipedia.org/wiki/B%C3%A9l%C3%A1dy%27s_anomaly'],['Translation lookaside buffer · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Translation_lookaside_buffer']]
})

ampliar('07.09',{
minutos:55,
clave:'Un disco solo sabe guardar bloques numerados. El sistema de archivos construye encima nombres, carpetas y tamaños, y lleva la cuenta del espacio libre. Su reto más difícil es quedar en un estado coherente si se va la luz a mitad de una escritura.',
objetivos:['Relacionar nombre, inodo y bloques de datos.','Explicar la diferencia entre enlace duro y enlace simbólico.','Calcular el espacio que ocupa un archivo en el disco.','Escribir un archivo importante sin riesgo de dejarlo a medias.'],
requiere:['06.09','07.01'],
abre:['07.10','09.09','19.10'],
desarrollo:[
{t:'De bloques a carpetas',p:[
'Un SSD de un terabyte es, para el sistema, una fila de unos 250 millones de bloques de 4 KiB. No sabe qué es una foto ni una carpeta. Alguien tiene que recordar qué bloques forman `playa.jpg`, en qué orden y cuáles están libres.',
'Ese es el trabajo del **sistema de archivos**. Hay muchos: ext4 es común en Linux, NTFS en Windows, APFS en los Mac y exFAT en tarjetas y memorias USB.']},
{t:'El nombre no está en el archivo',p:[
'En los sistemas de la familia Unix, cada archivo tiene un **inodo**: una ficha con tamaño, dueño, permisos, fechas y dónde están sus bloques. El inodo **no contiene el nombre**.',
'Los nombres están en las carpetas. Un **directorio** es una lista de parejas de nombre y número de inodo. Para abrir `/home/ana/nota.txt` se busca `home` en la raíz, después `ana` y después `nota.txt`. Cada paso da el inodo del siguiente.',
'De ahí sale algo útil: cambiar el nombre de un archivo de 50 GB es instantáneo, porque solo se modifica una línea de un directorio. Moverlo a otro disco obliga a copiarlo entero.']},
{t:'Enlaces',p:[
'Dos nombres pueden apuntar al mismo inodo. Es un **enlace duro**. Ninguno es el original, y el inodo cuenta cuántos nombres tiene. `rm` borra un nombre, no los datos. El espacio se libera cuando el contador llega a cero y ningún proceso lo tiene abierto.',
'Un **enlace simbólico** es un archivo que contiene una ruta. Si mueves o borras el destino, el enlace se rompe. A cambio, puede apuntar a otro disco y a carpetas.']},
{t:'Dónde están los bloques',p:[
'La forma antigua era guardar una lista de números de bloque. Los sistemas actuales usan **extensiones**: «desde el bloque 5.000, 300 seguidos». Ocupa menos y favorece la lectura continua.',
'El espacio se reparte por bloques enteros. Un archivo de 1 byte suele ocupar 4 KiB. Con cien mil archivos diminutos, lo desperdiciado cuenta. A eso se le llama **fragmentación interna**.']},
{t:'¿Y si se va la luz?',p:[
'Añadir datos a un archivo cambia varias cosas: los bloques, el inodo y el mapa de libres. Si el equipo se apaga entre medias, un bloque podría pertenecer a dos archivos.',
'Un sistema con **diario** o journaling anota primero lo que va a hacer. Tras un corte lee el diario: si la anotación está completa, repite los cambios. Si no, los descarta. Otros sistemas, como Btrfs, ZFS o APFS, escriben en sitio nuevo y al final cambian un puntero.',
'Ojo con otra capa. Cuando un programa escribe, los datos se quedan primero en la memoria del sistema. Pueden pasar segundos hasta llegar al disco. `fsync` pide que se graben ya. El diario protege la estructura, no siempre los últimos datos que escribiste.']}
],
formal:[
{n:'Directorio',f:'nombre → número de inodo',d:'Los nombres son únicos dentro de una misma carpeta.'},
{n:'Inodo',f:'inodo → (tamaño, dueño, permisos, fechas, enlaces, bloques)',d:'Su contenido se ve con `stat archivo`.'},
{n:'Espacio ocupado',f:'⌈tamaño / B⌉ · B',d:'B es el tamaño de bloque. No cuenta el inodo ni las listas de bloques.'},
{n:'Liberar espacio',f:'enlaces = 0 y ningún proceso lo tiene abierto',d:'Explica por qué borrar un registro en uso no devuelve espacio al momento.'},
{n:'Sustitución segura',f:'escribir temporal → fsync → rename',d:'En sistemas POSIX, `rename` dentro del mismo sistema de archivos cambia el nombre de forma atómica.'}],
ejemplo:{t:'Dos nombres y un borrado',p:['Se crea `a.txt` y se le pone un enlace duro `b.txt` y otro simbólico `c.txt`. Después se borra `a.txt`. Fíjate en el contador del inodo 50.'],
traza:{cab:['Orden','Directorio','Enlaces del inodo 50','`cat c.txt`'],filas:[
['Crear a.txt','a → 50','1',''],['ln a.txt b.txt','a → 50, b → 50','2',''],
['ln -s a.txt c.txt','añade c → 51, con el texto «a.txt»','2','Muestra el contenido'],
['rm a.txt','b → 50, c → 51','1','Error: no existe a.txt'],
['mv b.txt a.txt','a → 50, c → 51','1','Vuelve a mostrarlo']]},
fin:['Los datos no se han movido en ningún momento. El enlace duro mantiene vivo el inodo. El simbólico depende de que el nombre exista, y por eso resucita al volver a crearlo.']},
codigo:[{t:'Un sistema de archivos en miniatura',p:['Hay 8 bloques de 4 caracteres. Se puede escribir, enlazar, leer y borrar. La lista de libres muestra cuándo se recupera el espacio.'],
src:String.raw`B = 4

class Disco:
    def __init__(self, n):
        self.bloques = [""] * n
        self.libres = list(range(n))
        self.inodos = {}
        self.carpeta = {}
        self.siguiente = 1

    def escribir(self, nombre, texto):
        trozos = [texto[i:i + B] for i in range(0, len(texto), B)]
        if len(trozos) > len(self.libres):
            return "no hay espacio"
        usados = [self.libres.pop(0) for _ in trozos]
        for b, t in zip(usados, trozos):
            self.bloques[b] = t
        self.inodos[self.siguiente] = {"bloques": usados, "tam": len(texto), "enlaces": 1}
        self.carpeta[nombre] = self.siguiente
        self.siguiente += 1
        return "escrito en " + str(usados)

    def enlazar(self, viejo, nuevo):
        i = self.carpeta[viejo]
        self.carpeta[nuevo] = i
        self.inodos[i]["enlaces"] += 1

    def leer(self, nombre):
        return "".join(self.bloques[b] for b in self.inodos[self.carpeta[nombre]]["bloques"])

    def borrar(self, nombre):
        i = self.carpeta.pop(nombre)
        self.inodos[i]["enlaces"] -= 1
        if self.inodos[i]["enlaces"] == 0:
            self.libres = sorted(self.libres + self.inodos.pop(i)["bloques"])

d = Disco(8)
print("a:", d.escribir("a", "hola mundo"))
print("b:", d.escribir("b", "uno"))
d.enlazar("a", "copia")
d.borrar("a")
print("libres tras borrar a:", d.libres, "copia dice:", d.leer("copia"))
d.borrar("copia")
print("libres tras borrar copia:", d.libres)
print("c:", d.escribir("c", "un texto de 26 caracteres."))
print("c dice:", d.leer("c"))`,
observa:['El archivo c queda repartido en dos zonas, porque b ocupa el bloque 3. Es la fragmentación externa. Los datos de `a` siguen en los bloques después de borrarlo, hasta que alguien los sobrescribe. Por eso a veces se puede recuperar un archivo borrado.']}],
ejercicios:[
{p:'Con bloques de 4.096 bytes, ¿cuántos bytes de disco ocupan los datos de un archivo de 9.000 bytes?',r:12288,u:'bytes',pista:'Redondea a bloques enteros.',sol:'Necesita 3 bloques: 3 × 4.096 = 12.288. Sobran 3.288.',py:'print(-(-9000//4096)*4096)'},
{p:'Guardas 100.000 archivos de 100 bytes en bloques de 4 KiB. ¿Cuántos megabytes ocupan sus datos, contando 1 MB = 1.000.000 de bytes?',r:409.6,u:'MB',tol:.05,pista:'Cada uno ocupa un bloque.',sol:'100.000 × 4.096 = 409,6 millones de bytes. El contenido real son solo 10 MB. Algunos sistemas guardan los archivos muy pequeños dentro del inodo para evitarlo.',py:'print(100000*4096/1e6)'},
{p:'Un archivo tiene 3 enlaces duros. Se borran dos nombres y se crea otro enlace duro al que queda. ¿Cuántos marca el contador?',r:2,pista:'Resta y suma.',sol:'3 − 2 + 1 = 2.',py:'print(3-2+1)'}],
reto:{t:'Seguir enlaces simbólicos',p:['Completa `destino(entradas, nombre)`. El diccionario `entradas` asocia cada nombre con `("archivo", contenido)` o con `("enlace", otro_nombre)`. Devuelve el contenido al que se llega. Si falta algún nombre o hay un círculo de enlaces, devuelve `None`.'],
plantilla:String.raw`def destino(entradas, nombre):
    # Sigue los enlaces y recuerda por dónde has pasado
    return ""`,
solucion:String.raw`def destino(entradas, nombre):
    vistos = set()
    while nombre in entradas and nombre not in vistos:
        vistos.add(nombre)
        tipo, valor = entradas[nombre]
        if tipo == "archivo":
            return valor
        nombre = valor
    return None`,
casos:[['destino({"a": ("archivo", "hola")}, "a")','"hola"'],['destino({"a": ("archivo", "hola"), "b": ("enlace", "a"), "c": ("enlace", "b")}, "c")','"hola"'],['destino({"b": ("enlace", "a")}, "b")','None'],['destino({"a": ("enlace", "b"), "b": ("enlace", "a")}, "a")','None'],['destino({}, "x")','None']],
comentario:'Linux no recuerda el camino: limita el número de enlaces que sigue, y al superarlo da el error «demasiados niveles de enlaces simbólicos». El efecto es el mismo.'},
practica:['Para guardar un archivo importante, escribe primero en uno temporal de la misma carpeta, llama a `fsync` y renómbralo encima del definitivo. Quien lo lea verá la versión vieja o la nueva, nunca media. Los editores serios trabajan así.','«No queda espacio en el dispositivo» puede salir con gigas libres. Mira `df -i`: quizá se han agotado los inodos por culpa de millones de archivos pequeños. Y si borraste un registro enorme y no se nota, probablemente un proceso todavía lo tenga abierto.','Expulsar una memoria USB antes de quitarla obliga a escribir lo pendiente. Un sistema de archivos sin diario, como exFAT, sufre más si se desconecta a mitad.'],
errores:[
['Creer que `rm` borra el contenido','Quita un nombre. Los bloques se marcan como libres más tarde y sus datos pueden seguir ahí.'],
['Pensar que el enlace duro es una copia','Es otro nombre para los mismos datos. Si editas el contenido por uno, cambia por los dos.'],
['Confiar en que `write` ya ha guardado en el disco','Los datos pueden seguir en memoria. Para asegurarlos hace falta `fsync`.'],
['Confundir un sistema con diario con una copia de seguridad','El diario evita incoherencias tras un corte. No recupera lo que borras por error ni protege si el disco se rompe.']],
test:[
['En un sistema de tipo Unix, ¿dónde está el nombre de un archivo?',['En su inodo','En el directorio que lo contiene','En el primer bloque de datos'],1,'Por eso un inodo puede tener varios nombres.'],
['¿Cuándo se libera el espacio de un archivo?',['En cuanto se borra cualquiera de los nombres que tenga','Cuando no le quedan nombres ni procesos que lo usen','Cuando se vacía la caché de disco del sistema'],1,'El contador de enlaces y los descriptores abiertos lo mantienen vivo.'],
['¿Qué pasa con un enlace simbólico si se borra su destino?',['Queda roto','Pasa a ser el original','Se borra también'],0,'Solo guardaba una ruta, que ya no existe.'],
['¿Para qué sirve el diario?',['Para volver a un estado coherente tras un corte','Para guardar versiones antiguas de tus textos','Para acelerar la CPU'],0,'Permite completar o descartar una operación a medias.'],
['¿Por qué renombrar un archivo grande en el mismo disco es inmediato?',['Porque los bloques se copian después, en segundo plano','Porque solo cambia una entrada de directorio','Porque el archivo se comprime al moverlo'],1,'Los bloques de datos no se tocan.']],
fuentes:[['Sistema de archivos · Wikipedia','https://es.wikipedia.org/wiki/Sistema_de_archivos'],['Inodo · Wikipedia','https://es.wikipedia.org/wiki/Inodo'],['Journaling file system · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Journaling_file_system'],['Comparison of file systems · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Comparison_of_file_systems']]
})

ampliar('07.10',{
minutos:50,
clave:'El sistema decide cada acceso comparando quién pide, a qué y para hacer qué. En Unix bastan nueve bits para la mayoría de los casos. La norma de fondo es dar a cada programa solo lo que necesita, porque así un fallo hace menos daño.',
objetivos:['Leer y escribir permisos en letras y en octal.','Decidir si un usuario puede leer, crear o borrar un archivo.','Entender qué cambian los permisos de una carpeta.','Aplicar el mínimo privilegio con usuarios, grupos y sudo.'],
requiere:['05.03','07.02','07.09'],
abre:['19.04','18.07','15.09'],
desarrollo:[
{t:'Quién eres para el sistema',p:[
'En un equipo compartido, ana no debería leer las notas de luis, y nadie debería cambiar los programas del sistema sin querer. Hace falta una regla que se compruebe siempre.',
'Cada usuario tiene un número, el **UID**, y pertenece a uno o varios **grupos**. Un proceso hereda la identidad de quien lo lanza. Cada archivo tiene un dueño y un grupo. El usuario 0, **root**, se salta casi todas las comprobaciones.',
'Muchos usuarios no son personas. Un servidor web suele funcionar con una cuenta propia y sin contraseña, para que un ataque contra él no alcance el resto del equipo.']},
{t:'Nueve bits',p:[
'Hay tres permisos: leer (**r**), escribir (**w**) y ejecutar (**x**). Y tres clases: el dueño, el grupo y los demás. `rwxr-x---` se lee de tres en tres. El dueño puede todo, el grupo leer y ejecutar, y el resto nada.',
'En octal, r vale 4, w vale 2 y x vale 1. Se suman dentro de cada clase: `rwxr-x---` es 750. Dos muy vistos son 644, un archivo que todos leen y solo el dueño cambia, y 600, privado.',
{tabla:{cab:['Octal','Letras','Uso típico'],filas:[['600','rw-------','Claves y datos privados'],['644','rw-r--r--','Documentos públicos'],['750','rwxr-x---','Programa para un equipo'],['755','rwxr-xr-x','Carpetas y programas públicos']]}}]},
{t:'Se aplica una sola clase',p:[
'El núcleo busca en orden. Si eres el dueño, se usan los permisos del dueño y nada más. Si no, y perteneces al grupo, los del grupo. Si no, los de los demás.',
'No se combinan. Con permisos `---r--r--` el dueño no puede leer su propio archivo, aunque cualquier otra persona sí. Puede cambiar los permisos, porque para eso basta con ser dueño.']},
{t:'En una carpeta significan otra cosa',p:[
{lista:['**r**: ver la lista de nombres.','**w**: crear, borrar y renombrar entradas, si también hay x.','**x**: atravesarla para llegar a lo que contiene.']},
'La consecuencia más sorprendente es que **para borrar un archivo cuentan los permisos de la carpeta**, no los del archivo. Borrar es quitar una línea del directorio, como viste en [[07.09]].',
'Por eso `/tmp`, donde escribe todo el mundo, lleva el **bit pegajoso**: solo el dueño de cada archivo, el de la carpeta o root pueden borrarlo. Y para leer `/home/ana/x.txt` hacen falta permisos x en `/`, `home` y `ana`, además de r en el archivo.']},
{t:'Subir de privilegio lo justo',p:[
'`sudo orden` ejecuta una orden con más permisos, si la configuración lo permite, y deja constancia. Es preferible a trabajar siempre como root, donde una errata no tiene freno.',
'El **mínimo privilegio** consiste en dar a cada cuenta y programa solo lo que su tarea exige. `chmod 777` es lo contrario: cualquiera puede leer, cambiar y ejecutar. Si algo solo funciona así, falta entender quién necesita qué.',
'Cuando dueño, grupo y demás se quedan cortos existen las **listas de control de acceso**, que permiten nombrar a usuarios concretos. Sistemas como SELinux o AppArmor añaden reglas por programa.']}
],
formal:[
{n:'Octal',f:'cifra = 4·r + 2·w + 1·x',d:'Una cifra por clase: dueño, grupo y demás.'},
{n:'Clase aplicable',f:'dueño, si coincide el UID; si no, grupo; si no, demás',d:'Se elige una y se mira solo esa.'},
{n:'Máscara de creación',f:'permisos = pedidos AND NOT umask',d:'Con umask 022, un archivo pedido como 666 queda en 644 y una carpeta de 777 en 755.'},
{n:'Llegar a un archivo',f:'x en todas las carpetas de la ruta y el permiso pedido en el archivo',d:'Basta que falle un tramo para que se deniegue.'},
{n:'Borrar una entrada',f:'w y x en la carpeta',d:'Con bit pegajoso se exige además ser dueño del archivo o de la carpeta.'}],
ejemplo:{t:'¿Puede hacerlo?',p:[
'`/proyecto` es de ana, grupo equipo, con permisos 750. Dentro está `plan.txt`, de ana, grupo equipo, 640. Luis pertenece a equipo y Eva no.',
'Decide cada fila antes de descubrirla. Mira primero la carpeta y después el archivo.'],
traza:{cab:['Quién y qué','Carpeta','Archivo','Resultado'],filas:[
['Ana escribe en plan.txt','Dueña: rwx','Dueña: rw-','Sí'],
['Luis lee plan.txt','Grupo: r-x','Grupo: r--','Sí'],
['Luis escribe en plan.txt','Grupo: r-x','Grupo: r--','No, falta w en el archivo'],
['Luis borra plan.txt','Grupo: r-x','No influye','No, falta w en la carpeta'],
['Eva lee plan.txt','Demás: ---','No se llega','No, no puede atravesar la carpeta']]},
fin:['Si la carpeta pasa a 770, Luis podrá borrar `plan.txt` y crear otro con el mismo nombre, aunque siga sin poder escribir en el original. Proteger un archivo exige cuidar también su carpeta.']},
codigo:[{t:'La comprobación del núcleo',p:['`puede` elige la clase y mira el bit. `ruta` recorre las carpetas. Root se trata aparte y con una simplificación: aquí se le permite todo.'],
src:String.raw`GRUPOS = {"ana": ["equipo"], "luis": ["equipo"], "eva": ["ventas"], "root": []}
BIT = {"r": 4, "w": 2, "x": 1}

def letras(modo):
    texto = ""
    for desplazar in [6, 3, 0]:
        cifra = (modo >> desplazar) & 7
        for l in "rwx":
            texto += l if cifra & BIT[l] else "-"
    return texto

def puede(usuario, obj, que):
    dueno, grupo, modo = obj
    if usuario == "root":
        return True
    if usuario == dueno:
        cifra = modo >> 6
    elif grupo in GRUPOS[usuario]:
        cifra = modo >> 3
    else:
        cifra = modo
    return bool(cifra & BIT[que])

carpeta = ("ana", "equipo", 0o750)
plan = ("ana", "equipo", 0o640)
raro = ("ana", "equipo", 0o044)

print("carpeta", letras(carpeta[2]), " plan", letras(plan[2]), " raro", letras(raro[2]))
for u in ["ana", "luis", "eva", "root"]:
    entra = puede(u, carpeta, "x")
    lee = entra and puede(u, plan, "r")
    borra = entra and puede(u, carpeta, "w")
    print(f"{u:<5} lee plan: {lee!s:<5} borra plan: {borra!s:<5} lee raro: {entra and puede(u, raro, 'r')}")`,
observa:['Ana es la dueña de `raro` y no puede leerlo. Luis sí. El núcleo no busca la clase más favorable, sino la primera que encaja.']}],
ejercicios:[
{p:'Escribe en octal los permisos `rw-r-----`.',r:640,pista:'Suma 4, 2 y 1 dentro de cada grupo de tres.',sol:'rw- son 6, r-- son 4 y --- es 0.',py:'s="rw-r-----"\nprint("".join(str(sum(v for c,v in zip(s[i:i+3],(4,2,1)) if c!="-")) for i in (0,3,6)))'},
{p:'Un programa crea un archivo pidiendo 666 y la umask es 027. ¿Con qué permisos queda, en octal?',r:640,pista:'La máscara apaga bits, no resta.',sol:'Los demás pierden los tres permisos y el grupo pierde w. Queda 640.',py:'print(format(0o666&~0o027,"o"))'},
{p:'Un archivo tiene permisos 754. ¿Qué puede hacer con él alguien que no es el dueño ni está en el grupo? Responde con las tres letras, por ejemplo rwx, sin guiones.',r:'r',pista:'Mira la última cifra.',sol:'4 es solo lectura. En la notación completa sería `r--`.',py:'print("".join(l for l,b in zip("rwx",(4,2,1)) if 4&b))'}],
reto:{t:'De letras a octal y al revés',p:['Completa `octal(letras)`, que recibe nueve caracteres como `rwxr-x---` y devuelve el texto con las tres cifras, `"750"`. Conserva los ceros de la izquierda.'],
plantilla:String.raw`def octal(letras):
    # Recorre los tres grupos de tres
    return ""`,
solucion:String.raw`def octal(letras):
    texto = ""
    for i in range(0, 9, 3):
        cifra = 0
        for c, valor in zip(letras[i:i + 3], (4, 2, 1)):
            if c != "-":
                cifra += valor
        texto += str(cifra)
    return texto`,
casos:[['octal("rwxr-x---")','"750"'],['octal("rw-r--r--")','"644"'],['octal("---------")','"000"'],['octal("rwxrwxrwx")','"777"'],['octal("---r--r--")','"044"'],['octal("--x--x--x")','"111"']],
comentario:'Devolver texto evita perder el cero inicial. Con un número, `044` se mostraría como 44.'},
practica:['`ssh` se niega a usar una clave privada que otros puedan leer. El mensaje habla de permisos demasiado abiertos. Se corrige con `chmod 600` sobre la clave.','En una web, el servidor necesita leer los archivos, pero casi nunca escribirlos. Si solo puede escribir en la carpeta de subidas, y esa carpeta no permite ejecutar programas, un ataque lo tiene más difícil.','Cuando aparezca «permiso denegado», mira `ls -l` del archivo, `ls -ld` de cada carpeta de la ruta e `id` para ver tus grupos. Con esos tres datos se resuelve casi siempre. El laboratorio de permisos de esta web practica la misma idea con rutas de aplicación.'],
errores:[
['Usar `chmod 777` para que funcione','Abre el archivo a todo el equipo y esconde la causa. Cambia el dueño, el grupo o el permiso exacto que falta.'],
['Creer que un archivo de solo lectura no se puede borrar','Depende de la carpeta. Quien pueda escribir en ella puede quitar la entrada.'],
['Sumar los permisos de varias clases','Se aplica una sola. Ser dueño puede dar menos que ser cualquiera.'],
['Restar la umask como un número','Es una máscara de bits. 666 con umask 027 da 640, y la resta daría otra cosa.']],
test:[
['¿Qué significa 640?',['El dueño lee y escribe, el grupo lee y los demás nada','El dueño lee y ejecuta, el grupo escribe y los demás leen','El dueño lee y escribe, y los demás solo leen'],0,'6 es rw-, 4 es r-- y 0 es ---.'],
['¿Qué permiso hace falta para atravesar una carpeta?',['r','x','w'],1,'El permiso r solo deja ver los nombres.'],
['Quieres borrar un archivo que no es tuyo. ¿Qué permisos se comprueban, sin bit pegajoso?',['Los de escritura y paso de la carpeta','Los de escritura del archivo','Los de lectura del disco'],0,'Borrar modifica el directorio.'],
['Eres dueño de un archivo con permisos 044 y no eres root. ¿Puedes leerlo?',['Sí, porque los demás pueden','No, se aplican los del dueño','Solo los días laborables'],1,'La clase del dueño no tiene ningún permiso. Antes tendrías que cambiarlos.'],
['¿Por qué un servidor web usa su propia cuenta?',['Para limitar el daño si lo atacan','Para que vaya más rápido','Porque root no puede usar la red'],0,'Es el principio de mínimo privilegio.']],
fuentes:[['File-system permissions · Wikipedia (inglés)','https://en.wikipedia.org/wiki/File-system_permissions'],['Chmod · Wikipedia','https://es.wikipedia.org/wiki/Chmod'],['Principio de mínimo privilegio · Wikipedia','https://es.wikipedia.org/wiki/Principio_de_m%C3%ADnimo_privilegio'],['Umask · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Umask']]
})
