dato('servidor',{
  titulo:'Servidor web desde los sockets',
  ruta:null,
  horas:8,
  archivo:'http_mini.py',
  resumen:'Un servidor que habla HTTP directamente sobre TCP. Entiende peticiones partidas en trozos, no deja salir de su carpeta, ahorra envíos con la caché y resiste a un cliente que se queda callado.',
  requiere:['07.04','08.06','08.08','08.09'],
  encargo:[
    'Un museo tiene una exposición con pantallas que muestran una web local, sin conexión a Internet. El equipo que la sirve es pequeño y el servidor que usaban se quedaba bloqueado cuando una tableta perdía el wifi a mitad de una petición.',
    'Te piden uno mínimo que solo sirva archivos y aguante eso. A cambio, quieren entender cada línea, porque lo mantendrán ellos.',
    {codigo:'GET /salas/uno.html HTTP/1.1\nHost: museo.local\nConnection: keep-alive\n\nHTTP/1.1 200 OK\nContent-Type: text/html; charset=utf-8\nContent-Length: 5120\n\n<!doctype html>…'.replace('…','')},
    {nota:'Es para aprender y para una red cerrada. En Internet usa uno mantenido por profesionales, como nginx o Caddy, que además se ocupan de HTTPS.'}
  ],
  decision:{
    p:['Una tableta abre la conexión, envía media petición y desaparece. Tu servidor está esperando el resto. ¿Cuánto esperas? ¿Qué ocurre con las demás tabletas mientras tanto?'],
    respuesta:['Si el servidor atiende de una en una y espera sin límite, una sola tableta lo bloquea para siempre. Es justo lo que le pasaba al museo.','Hacen falta las dos cosas: atender cada conexión en su propio hilo y poner un plazo, aquí de 5 segundos. Y también un máximo de conexiones a la vez. Con solo el plazo, los demás esperan cinco segundos por cada tableta perdida. Con solo los hilos, las conexiones muertas se acumulan hasta agotar la memoria.']
  },
  pasos:[
    {t:'Leer la cabecera de una petición',fichas:['08.08','14.02'],
      p:['Escribe `leer_cabecera(texto)`. Recibe la parte anterior a la línea en blanco, con las líneas separadas por `\\r\\n`. Devuelve un diccionario con `metodo`, `camino`, `version` y `cabeceras`.',
        {lista:['Los nombres de las cabeceras no distinguen mayúsculas: guárdalos en minúsculas. Quita los espacios alrededor del valor.','La primera línea tiene tres partes separadas por un espacio. El camino empieza por `/` y la versión es `HTTP/1.0` o `HTTP/1.1`.','Si algo no cumple, o en 1.1 falta `Host`, lanza `ValueError`. Una cabecera sin dos puntos, o con un espacio antes de ellos, tampoco vale.','Si `content-length` aparece dos veces, lanza `ValueError`.']}],
      plantilla:String.raw`def leer_cabecera(texto):
    lineas = texto.split("\r\n")
    return {}


def falla(funcion, *datos):
    try:
        funcion(*datos)
    except ValueError:
        return True
    return False


def pide(*lineas):
    return "\r\n".join(lineas)
`,
      solucion:String.raw`def leer_cabecera(texto):
    lineas = texto.split("\r\n")
    partes = lineas[0].split(" ")
    if len(partes) != 3 or not partes[0] or not partes[1].startswith("/"):
        raise ValueError("primera línea no válida")
    if partes[2] not in ("HTTP/1.0", "HTTP/1.1"):
        raise ValueError("versión no admitida")
    cabeceras = {}
    for linea in lineas[1:]:
        nombre, puntos, valor = linea.partition(":")
        if not puntos or not nombre or nombre != nombre.strip():
            raise ValueError("cabecera no válida")
        nombre = nombre.lower()
        if nombre == "content-length" and nombre in cabeceras:
            raise ValueError("content-length repetido")
        cabeceras[nombre] = valor.strip()
    if partes[2] == "HTTP/1.1" and "host" not in cabeceras:
        raise ValueError("falta Host")
    return {"metodo": partes[0], "camino": partes[1], "version": partes[2], "cabeceras": cabeceras}


def falla(funcion, *datos):
    try:
        funcion(*datos)
    except ValueError:
        return True
    return False


def pide(*lineas):
    return "\r\n".join(lineas)
`,
      casos:[
        ['leer_cabecera(pide("GET /a HTTP/1.1", "HOST:  museo:80 "))','{"metodo": "GET", "camino": "/a", "version": "HTTP/1.1", "cabeceras": {"host": "museo:80"}}'],['leer_cabecera("GET / HTTP/1.0")["cabeceras"]','{}'],
        ['falla(leer_cabecera, "GET / HTTP/1.1")','True'],['falla(leer_cabecera, "GET /")','True'],['falla(leer_cabecera, "GET otra HTTP/1.0")','True'],['falla(leer_cabecera, pide("GET / HTTP/1.0", "Host : a"))','True'],
        ['falla(leer_cabecera, pide("GET / HTTP/1.0", "Content-Length: 1", "Content-Length: 9"))','True'],['falla(leer_cabecera, "GET / HTTP/3")','True']],
      pista:'`partition(":")` corta solo por los primeros dos puntos y respeta los de `museo:80`.',
      comentario:'Rechazar los casos dudosos es una medida de seguridad. Si hay otro servidor delante del tuyo y cada uno interpreta de forma distinta dónde acaba una petición, un atacante puede colar una dentro de otra. Se llama contrabando de peticiones.'},
    {t:'Reunir los trozos',fichas:['08.06','08.09'],
      p:['TCP entrega un flujo de bytes, no mensajes. Una petición puede llegar partida en diez trozos y dos peticiones pueden llegar juntas.',
        'Escribe `separar(recibido)`, con todo lo que hay acumulado. Devuelve `(petición, resto)`:',
        {lista:['Si aún no está completa, `(None, recibido)`.','Si lo está, el diccionario del paso anterior con una clave más, `cuerpo`, y lo que sobra para la siguiente.','La cabecera termina en `\\r\\n\\r\\n`. El cuerpo mide lo que diga `content-length`, o 0 si no aparece.','Lanza `ValueError` si la cabecera pasa de 8.000 caracteres, el largo no es un número, pasa de un millón o aparece `transfer-encoding`, que este servidor no admite.']}],
      plantilla:String.raw`MAX_CABECERA, MAX_CUERPO = 8000, 1000000


def separar(recibido):
    return None, recibido


def a_trozos(texto, n):
    """Entrega el texto de n en n letras y devuelve las peticiones que van saliendo."""
    acumulado, salida = "", []
    for i in range(0, len(texto), n):
        acumulado += texto[i:i + n]
        while True:
            p, acumulado = separar(acumulado)
            if p is None:
                break
            salida.append(p["metodo"] + " " + p["camino"] + " " + p["cuerpo"])
    return salida, acumulado


DOS = "POST /a HTTP/1.0\r\nContent-Length: 4\r\n\r\nholaGET /b HTTP/1.0\r\n\r\n"
`,
      solucion:String.raw`MAX_CABECERA, MAX_CUERPO = 8000, 1000000


def separar(recibido):
    fin = recibido.find("\r\n\r\n")
    if fin > MAX_CABECERA or (fin < 0 and len(recibido) > MAX_CABECERA + 3):
        raise ValueError("cabecera demasiado larga")
    if fin < 0:
        return None, recibido
    peticion = leer_cabecera(recibido[:fin])
    if "transfer-encoding" in peticion["cabeceras"]:
        raise ValueError("transfer-encoding no admitido")
    largo = peticion["cabeceras"].get("content-length", "0")
    if not largo or not all(c in "0123456789" for c in largo) or int(largo) > MAX_CUERPO:
        raise ValueError("content-length no válido")
    inicio, total = fin + 4, fin + 4 + int(largo)
    if len(recibido) < total:
        return None, recibido
    peticion["cuerpo"] = recibido[inicio:total]
    return peticion, recibido[total:]


def a_trozos(texto, n):
    """Entrega el texto de n en n letras y devuelve las peticiones que van saliendo."""
    acumulado, salida = "", []
    for i in range(0, len(texto), n):
        acumulado += texto[i:i + n]
        while True:
            p, acumulado = separar(acumulado)
            if p is None:
                break
            salida.append(p["metodo"] + " " + p["camino"] + " " + p["cuerpo"])
    return salida, acumulado


DOS = "POST /a HTTP/1.0\r\nContent-Length: 4\r\n\r\nholaGET /b HTTP/1.0\r\n\r\n"
`,
      casos:[
        ['a_trozos(DOS, 1000)','(["POST /a hola", "GET /b "], "")'],['a_trozos(DOS, 1) == a_trozos(DOS, 1000)','True'],['a_trozos(DOS, 7) == a_trozos(DOS, 1000)','True'],['separar("GET / HT")','(None, "GET / HT")'],
        ['separar("POST /a HTTP/1.0\\r\\nContent-Length: 4\\r\\n\\r\\nhol")[0]','None'],['falla(separar, "x" * 9000)','True'],['falla(separar, "POST / HTTP/1.0\\r\\nContent-Length: -1\\r\\n\\r\\n")','True'],['falla(separar, "POST / HTTP/1.0\\r\\nTransfer-Encoding: chunked\\r\\n\\r\\n")','True']],
      pista:'Busca primero la línea en blanco. Si no está, no hay nada que analizar todavía, salvo que ya se haya pasado del tamaño máximo.',
      comentario:'El segundo caso entrega la petición letra a letra. Muchos servidores caseros funcionan en el ordenador de su autor, donde todo llega de golpe, y fallan con una red lenta. Los límites evitan que alguien llene la memoria enviando una cabecera infinita.'},
    {t:'No salir de la carpeta',fichas:['07.09','19.08'],
      p:['Una petición a `/../../etc/passwd` intenta leer archivos ajenos. Escribe `resolver(camino)`, que devuelve la ruta relativa del archivo o `None` si hay que rechazarla:',
        {pasos:[['Quita la consulta','Todo lo que va desde `?`.'],['Descifra una vez','Los `%XX` se convierten en letras. Si no van seguidos de dos cifras hexadecimales, `None`.'],['Rechaza lo peligroso','Si aparece `\\\\`, `:` o un carácter de código menor que 32, `None`.'.replace('\\\\\\\\','\\\\')],['Recorre las partes','Ignora las vacías y los `.`. Un `..` quita la parte anterior. Si no hay ninguna que quitar, `None`. Un nombre que empieza por punto se rechaza.']]},
        'Si el camino descifrado termina en `/`, añade `index.html`.'],
      plantilla:String.raw`def descifrar(texto):
    """Cambia los %XX. Trabaja con bytes para que las tildes funcionen."""
    return texto


def resolver(camino):
    return None
`,
      solucion:String.raw`def descifrar(texto):
    """Cambia los %XX. Trabaja con bytes para que las tildes funcionen."""
    datos, i = [], 0
    while i < len(texto):
        if texto[i] == "%":
            par = texto[i + 1:i + 3]
            if len(par) < 2 or not all(c in "0123456789abcdefABCDEF" for c in par):
                return None
            datos.append(int(par, 16))
            i += 3
        else:
            datos.extend(list(texto[i].encode("utf-8")))
            i += 1
    try:
        return bytes(datos).decode("utf-8")
    except UnicodeDecodeError:
        return None


def resolver(camino):
    claro = descifrar(camino.split("?")[0])
    if claro is None or any(c in "\\:" or ord(c) < 32 for c in claro):
        return None
    partes = []
    for parte in claro.split("/"):
        if parte in ("", "."):
            continue
        if parte == "..":
            if not partes:
                return None
            partes.pop()
        elif parte.startswith("."):
            return None
        else:
            partes.append(parte)
    if claro.endswith("/"):
        partes.append("index.html")
    return "/".join(partes) or None
`,
      casos:[
        ['resolver("/")','"index.html"'],['resolver("/salas/uno.html?x=1")','"salas/uno.html"'],['resolver("/a/../b.txt")','"b.txt"'],['resolver("/../secreto")','None'],['resolver("/%2e%2e/secreto")','None'],['resolver("/a%2F..%2F..%2Fsecreto")','None'],
        ['resolver("/ba%C3%B1o.html")','"baño.html"'],['resolver("/.git/config")','None'],['resolver("/a%zz")','None'],['resolver("/a%00b")','None'],['resolver("/c:/x")','None'],['resolver("/%252e%252e/x")','"%2e%2e/x"']],
      pista:'Descifra antes de comprobar. Si compruebas primero, `%2e%2e` pasa el control y se convierte en `..` después.',
      comentario:'Y descifra una sola vez. El último caso, con doble cifrado, tiene que quedarse como un nombre raro que no existirá. Queda un agujero que esta función no puede ver: un enlace simbólico dentro de la carpeta que apunte fuera. Lo cerrarás en tu ordenador.'},
    {t:'Construir la respuesta',fichas:['08.08','01.06'],
      p:['Escribe `tipo(nombre)`, que da el tipo según la extensión con la tabla `TIPOS`, sin distinguir mayúsculas. Si no está, `application/octet-stream`.',
        'Escribe `respuesta(codigo, cabeceras, largo, seguir)`, que devuelve el texto de la cabecera completa, con su línea en blanco final. Las líneas van en este orden: estado, las de `cabeceras`, `Content-Length` y `Connection`, que vale `keep-alive` o `close`. En los códigos 204 y 304 no pongas `Content-Length`.',
        'Escribe `sigue(peticion)`: en 1.1 la conexión se mantiene salvo que pidan `close`, y en 1.0 se cierra salvo que pidan `keep-alive`.'],
      plantilla:String.raw`TIPOS = {"html": "text/html; charset=utf-8", "css": "text/css; charset=utf-8", "js": "text/javascript; charset=utf-8",
         "txt": "text/plain; charset=utf-8", "png": "image/png", "jpg": "image/jpeg", "svg": "image/svg+xml", "mp4": "video/mp4"}
FRASES = {200: "OK", 206: "Partial Content", 304: "Not Modified", 400: "Bad Request", 404: "Not Found",
          405: "Method Not Allowed", 408: "Request Timeout", 416: "Range Not Satisfiable", 503: "Service Unavailable"}


def tipo(nombre):
    return ""


def respuesta(codigo, cabeceras, largo, seguir):
    return ""


def sigue(peticion):
    return None


def con(version, conexion=None):
    return {"version": "HTTP/" + version, "cabeceras": {"connection": conexion} if conexion else {}}
`,
      solucion:String.raw`TIPOS = {"html": "text/html; charset=utf-8", "css": "text/css; charset=utf-8", "js": "text/javascript; charset=utf-8",
         "txt": "text/plain; charset=utf-8", "png": "image/png", "jpg": "image/jpeg", "svg": "image/svg+xml", "mp4": "video/mp4"}
FRASES = {200: "OK", 206: "Partial Content", 304: "Not Modified", 400: "Bad Request", 404: "Not Found",
          405: "Method Not Allowed", 408: "Request Timeout", 416: "Range Not Satisfiable", 503: "Service Unavailable"}


def tipo(nombre):
    extension = nombre.lower().split(".")[-1] if "." in nombre else ""
    return TIPOS.get(extension, "application/octet-stream")


def respuesta(codigo, cabeceras, largo, seguir):
    lineas = ["HTTP/1.1 " + str(codigo) + " " + FRASES[codigo]]
    lineas += [n + ": " + str(cabeceras[n]) for n in cabeceras]
    if codigo not in (204, 304):
        lineas.append("Content-Length: " + str(largo))
    lineas.append("Connection: " + ("keep-alive" if seguir else "close"))
    return "\r\n".join(lineas) + "\r\n\r\n"


def sigue(peticion):
    pide = peticion["cabeceras"].get("connection", "").lower()
    return pide != "close" if peticion["version"] == "HTTP/1.1" else pide == "keep-alive"


def con(version, conexion=None):
    return {"version": "HTTP/" + version, "cabeceras": {"connection": conexion} if conexion else {}}
`,
      casos:[
        ['tipo("Plano.PNG")','"image/png"'],['tipo("LEEME")','"application/octet-stream"'],['respuesta(200, {"Content-Type": "text/plain"}, 5, True)','"HTTP/1.1 200 OK\\r\\nContent-Type: text/plain\\r\\nContent-Length: 5\\r\\nConnection: keep-alive\\r\\n\\r\\n"'],
        ['respuesta(304, {}, 0, False)','"HTTP/1.1 304 Not Modified\\r\\nConnection: close\\r\\n\\r\\n"'],['[sigue(con("1.1")), sigue(con("1.1", "Close")), sigue(con("1.0")), sigue(con("1.0", "keep-alive"))]','[True, False, False, True]']],
      pista:'Monta una lista de líneas, únelas con `\\r\\n` y termina con dos saltos.',
      comentario:'El largo es la única forma que tiene el navegador de saber dónde acaba el archivo si la conexión sigue abierta. Cuenta bytes, no letras: `año` ocupa 4. Si te quedas corto, la página se corta. Si te pasas, el navegador espera para siempre.'},
    {t:'No enviar lo que ya tienen',fichas:['18.04','08.08'],
      p:['Las tabletas piden una y otra vez las mismas imágenes, y el vídeo se pide a trozos. Escribe `decidir(peticion, largo, etiqueta)`. Devuelve `(código, desde, hasta)`, con `hasta` sin incluir:',
        {lista:['Si `if-none-match` contiene la etiqueta, o es `*`, devuelve `(304, 0, 0)`. Puede traer varias separadas por comas, y alguna con `W/` delante.','Si hay `range` con la forma `bytes=a-b`, `bytes=a-` o `bytes=-n`, devuelve `(206, …)` con ese trozo. `b` está incluido y se recorta al final del archivo. `-n` son los últimos `n` bytes.'.replace('`(206, …)`','un 206'),'Si el trozo empieza fuera del archivo, o pide los últimos 0 bytes, `(416, 0, 0)`.','Si la forma no se entiende o pide varios trozos, ignora la cabecera y devuelve `(200, 0, largo)`.']}],
      plantilla:String.raw`def decidir(peticion, largo, etiqueta):
    return None


def pedir(largo=100, **cabeceras):
    """pedir(range='bytes=0-9') o pedir(if_none_match='...')"""
    c = {n.replace("_", "-"): cabeceras[n] for n in cabeceras}
    return decidir({"cabeceras": c}, largo, '"v1"')
`,
      solucion:String.raw`def decidir(peticion, largo, etiqueta):
    cabeceras = peticion["cabeceras"]
    if "if-none-match" in cabeceras:
        conocidas = [e.strip() for e in cabeceras["if-none-match"].split(",")]
        conocidas = [e[2:] if e.startswith("W/") else e for e in conocidas]
        if etiqueta in conocidas or "*" in conocidas:
            return 304, 0, 0
    entero, pedido = (200, 0, largo), cabeceras.get("range", "")
    if not pedido.startswith("bytes=") or "," in pedido or pedido.count("-") != 1:
        return entero
    a, b = pedido[6:].split("-")
    if (a and not a.isdigit()) or (b and not b.isdigit()) or not (a or b):
        return entero
    if not a:
        desde, hasta = max(0, largo - int(b)), largo
    else:
        if b and int(b) < int(a):
            return entero
        desde, hasta = int(a), min(largo, int(b) + 1) if b else largo
    return (206, desde, hasta) if desde < hasta else (416, 0, 0)


def pedir(largo=100, **cabeceras):
    """pedir(range='bytes=0-9') o pedir(if_none_match='...')"""
    c = {n.replace("_", "-"): cabeceras[n] for n in cabeceras}
    return decidir({"cabeceras": c}, largo, '"v1"')
`,
      casos:[
        ['pedir()','(200, 0, 100)'],['pedir(if_none_match=\'"v0", W/"v1"\')','(304, 0, 0)'],['pedir(if_none_match=\'"v2"\')','(200, 0, 100)'],['pedir(range="bytes=0-9")','(206, 0, 10)'],['pedir(range="bytes=90-500")','(206, 90, 100)'],['pedir(range="bytes=40-")','(206, 40, 100)'],
        ['pedir(range="bytes=-30")','(206, 70, 100)'],['pedir(range="bytes=-500")','(206, 0, 100)'],['pedir(range="bytes=100-")','(416, 0, 0)'],['pedir(range="bytes=0-1,5-6")','(200, 0, 100)'],['pedir(range="bytes=9-2")','(200, 0, 100)'],['pedir(0, range="bytes=-5")','(416, 0, 0)']],
      pista:'Resuelve primero la caché. Para el rango, separa por el guion y mira cuál de los dos lados está vacío.',
      comentario:'Con un 304 se envía la cabecera y ni un byte del archivo. Los trozos permiten saltar al minuto diez de un vídeo sin descargar los nueve anteriores. Ignorar lo que no se entiende es correcto aquí, porque responder con el archivo entero siempre es válido.'}
  ],
  demo:{
    p:['Una conexión simulada con cuatro peticiones que llegan en trozos de 11 letras. Los archivos están en un diccionario. Añade una petición maliciosa y mira qué responde.'],
    src:String.raw`ARCHIVOS = {"index.html": "<h1>Museo</h1>", "sala.txt": "Sala uno. Fósiles."}


def atender(p):
    if p["metodo"] not in ("GET", "HEAD"):
        return respuesta(405, {"Allow": "GET, HEAD"}, 0, False), ""
    ruta = resolver(p["camino"])
    if ruta not in ARCHIVOS:
        return respuesta(404, {}, 0, sigue(p)), ""
    datos = list(ARCHIVOS[ruta].encode("utf-8"))
    etiqueta = '"' + str(len(datos)) + '"'
    codigo, desde, hasta = decidir(p, len(datos), etiqueta)
    cabeceras = {"Content-Type": tipo(ruta), "ETag": etiqueta}
    return respuesta(codigo, cabeceras, hasta - desde, sigue(p)), bytes(datos[desde:hasta]).decode("utf-8")


flujo = ("GET / HTTP/1.1\r\nHost: museo\r\n\r\n"
         "GET /sala.txt HTTP/1.1\r\nHost: museo\r\nRange: bytes=0-7\r\n\r\n"
         "GET / HTTP/1.1\r\nHost: museo\r\nIf-None-Match: \"14\"\r\n\r\n"
         "GET /%2e%2e/claves HTTP/1.1\r\nHost: museo\r\nConnection: close\r\n\r\n")
acumulado = ""
for i in range(0, len(flujo), 11):
    acumulado += flujo[i:i + 11]
    peticion, acumulado = separar(acumulado)
    if peticion:
        cabecera, cuerpo = atender(peticion)
        print(peticion["camino"], "->", cabecera.split("\r\n")[0], "|", cuerpo)
`,
    observa:['La tercera petición recibe un 304 y ningún contenido. La cuarta intenta salir de la carpeta y recibe el mismo 404 que un archivo que no existe.']
  },
  ordenador:[
    {t:'Conectarlo a la red',
      p:['Aquí están los sockets de verdad. Cada conexión tiene su hilo, un plazo de 5 segundos y un puesto entre los 64 disponibles. La comprobación con `resolve` cierra el agujero de los enlaces simbólicos.'],
      archivo:'servir.py',
      src:String.raw`import socket
import sys
import threading
from pathlib import Path

from http_mini import decidir, resolver, respuesta, separar, sigue, tipo

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else ".").resolve()
PUERTO = int(sys.argv[2]) if len(sys.argv) > 2 else 8080
PLAZO, puestos = 5, threading.BoundedSemaphore(64)


def atender(p):
    """Devuelve (cabecera, archivo o None, desde, cuántos bytes)."""
    seguir = sigue(p)
    if p["metodo"] not in ("GET", "HEAD"):
        return respuesta(405, {"Allow": "GET, HEAD"}, 0, False), None, 0, 0
    # El navegador manda bytes. Se leyeron en latin-1 y se devuelven a UTF-8.
    ruta = resolver(p["camino"].encode("latin-1").decode("utf-8", "replace"))
    archivo = (RAIZ / ruta).resolve() if ruta else None
    if archivo is None or not archivo.is_relative_to(RAIZ) or not archivo.is_file():
        return respuesta(404, {}, 0, seguir), None, 0, 0
    datos = archivo.stat()
    etiqueta = f'"{datos.st_mtime_ns:x}-{datos.st_size:x}"'
    codigo, desde, hasta = decidir(p, datos.st_size, etiqueta)
    cabeceras = {"Content-Type": tipo(archivo.name), "ETag": etiqueta, "Accept-Ranges": "bytes",
                 "Cache-Control": "no-cache", "X-Content-Type-Options": "nosniff"}
    if codigo == 206:
        cabeceras["Content-Range"] = f"bytes {desde}-{hasta - 1}/{datos.st_size}"
    if codigo == 416:
        cabeceras["Content-Range"] = f"bytes */{datos.st_size}"
    return (respuesta(codigo, cabeceras, hasta - desde, seguir),
            None if p["metodo"] == "HEAD" else archivo, desde, hasta - desde)


def conversar(conexion):
    acumulado, seguir = "", True
    try:
        conexion.settimeout(PLAZO)
        while seguir:
            p, acumulado = separar(acumulado)
            if p is None:
                trozo = conexion.recv(65536)
                if not trozo:
                    return
                acumulado += trozo.decode("latin-1")
                continue
            cabecera, archivo, desde, faltan = atender(p)
            seguir = "Connection: keep-alive" in cabecera
            print(p["metodo"], p["camino"], cabecera.split()[1], flush=True)
            conexion.sendall(cabecera.encode("latin-1"))
            if archivo:
                with archivo.open("rb") as f:
                    f.seek(desde)
                    while faltan:
                        bloque = f.read(min(faltan, 65536))
                        if not bloque:
                            return  # el archivo se ha acortado mientras se enviaba
                        conexion.sendall(bloque)
                        faltan -= len(bloque)
    except ValueError:
        conexion.sendall(respuesta(400, {}, 0, False).encode())
    except socket.timeout:
        if acumulado:
            conexion.sendall(respuesta(408, {}, 0, False).encode())
    finally:
        conexion.close()


def hilo(conexion):
    try:
        conversar(conexion)
    except OSError:
        pass  # el cliente se ha ido
    finally:
        puestos.release()


with socket.socket() as escucha:
    escucha.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    escucha.bind(("127.0.0.1", PUERTO))
    escucha.listen(128)
    print(f"Sirviendo {RAIZ} en http://localhost:{PUERTO}", flush=True)
    while True:
        conexion, _ = escucha.accept()
        if puestos.acquire(blocking=False):
            threading.Thread(target=hilo, args=(conexion,), daemon=True).start()
        else:
            conexion.close()
`,
      orden:'python3 servir.py carpeta_de_la_web\n\n# en otra terminal\ncurl -i http://localhost:8080/\ncurl -i --path-as-is http://localhost:8080/../../etc/passwd',
      comprueba:['Abre la web en el navegador y mira la pestaña de red de sus herramientas. Al recargar, los archivos deben responder 304. Escucha solo en tu propio equipo. Para que entren las tabletas habría que cambiar `127.0.0.1` por la dirección de la red del museo.'],
      prueba:()=>`mkdir -p w/sub; echo '<h1>Hola</h1>' > w/index.html; head -c 300000 /dev/urandom > w/v.mp4; echo secreto > s.txt; ln -s ../s.txt w/enlace.txt; echo b > w/baño.txt
python3 servir.py w 18080 > log 2>&1 & s=$!; trap 'kill $s' EXIT; sleep 1; u=http://127.0.0.1:18080; c="curl -s --noproxy 127.0.0.1 --path-as-is"; k="$c -o /dev/null -w %{http_code}"
$c $u/ | grep -q Hola; $c $u/v.mp4 | cmp - w/v.mp4
test "$($k $u/../s.txt)$($k $u/%2e%2e/s.txt)$($k $u/enlace.txt)$($k $u/sub)$($k -X POST -d a $u/)$($k $u/ba%C3%B1o.txt)" = 404404404404405200
e=$($c -I $u/ | grep -i '^etag' | cut -d' ' -f2 | tr -d '\\r'); test "$($k -H "If-None-Match: $e" $u/)" = 304
$c -r 1000-1999 $u/v.mp4 | cmp - <(tail -c +1001 w/v.mp4 | head -c 1000); test "$($k -r 999999- $u/v.mp4)" = 416
$c $u/ $u/ | grep -c Hola | grep -q 2; if grep -q Traceback log; then cat log; exit 1; fi`},
    {t:'La tableta que desaparece',
      p:['El programa abre treinta conexiones que envían media petición y se callan. Mientras están colgadas, mide cuánto tarda una petición normal, y después comprueba que el servidor las ha soltado.'],
      archivo:'calladas.py',
      src:String.raw`import socket
import sys
import time

PUERTO = int(sys.argv[1]) if len(sys.argv) > 1 else 8080


def normal():
    inicio = time.perf_counter()
    with socket.create_connection(("127.0.0.1", PUERTO), timeout=10) as s:
        s.sendall(b"GET / HTTP/1.1\r\nHost: a\r\nConnection: close\r\n\r\n")
        primera = s.recv(100).split(b"\r\n")[0].decode()
    return primera, (time.perf_counter() - inicio) * 1000


print("antes:   %s en %.1f ms" % normal())
calladas = []
for _ in range(30):
    s = socket.create_connection(("127.0.0.1", PUERTO), timeout=10)
    s.sendall(b"GET / HTTP/1.1\r\nHo")
    calladas.append(s)
print("con 30:  %s en %.1f ms" % normal())
inicio = time.perf_counter()
respuestas = [s.recv(100).split(b"\r\n")[0].decode() for s in calladas]
print(f"soltadas a los {time.perf_counter() - inicio:.1f} s con {set(respuestas)}")
`,
      orden:'python3 calladas.py',
      comprueba:['La petición normal debe tardar casi lo mismo antes y durante. Repite con 70 conexiones, más que puestos, y mira qué pasa. Queda un ataque sin cubrir: un cliente que envía una letra cada cuatro segundos nunca agota el plazo. Piensa cómo lo limitarías.'],
      prueba:()=>`python3 servir.py w 18081 > log2 2>&1 & s=$!; trap 'kill $s' EXIT; sleep 1; python3 calladas.py 18081 > c; cat c; grep -q "con 30:  HTTP/1.1 200 OK" c; grep -q "{'HTTP/1.1 408 Request Timeout'}" c`}
  ],
  memoria:['Escribe la guía de mantenimiento para el museo en una página. Explica qué hace el servidor con una tableta que desaparece y cuántas conexiones admite. Añade una tabla con los códigos que aparecen en el registro, qué significa cada uno y si hay que hacer algo. Termina con las razones para no ponerlo en Internet.'],
  rubrica:[['Los cinco pasos pasan todas las pruebas con mi código',3],['El navegador muestra una web mía y al recargar recibe 304',2],['He comprobado que no se puede salir de la carpeta',2],['He medido una petición normal con treinta conexiones calladas',2],['La guía explica por qué no debe estar en Internet',1]],
  seguir:['Pon un plazo total para recibir la cabecera, además del plazo por lectura.','Comprime los textos con gzip cuando el navegador diga que lo admite.','Cambia los hilos por `asyncio` y compara la memoria con mil conexiones abiertas. Mira [[10.10]].','Colócalo detrás de Caddy o nginx con HTTPS y observa qué cabeceras añade.']
})
