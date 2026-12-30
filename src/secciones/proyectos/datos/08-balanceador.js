dato('balanceador',{
  titulo:'API con balanceo de carga',
  ruta:'Arquitectura cloud',
  horas:9,
  archivo:'reparto.py',
  resumen:'Un balanceador delante de tres copias de una API. Reparte peticiones, aparta los servidores que fallan, limita a quien abusa y reintenta solo cuando repetir no hace daño.',
  requiere:['16.08','18.02','18.06'],
  encargo:[
    'Una tienda de entradas tiene su API en un solo servidor. Cada vez que sale a la venta un concierto, se satura, y cada actualización obliga a parar. Quieren tres copias detrás de una única dirección, de forma que una pueda caerse o actualizarse sin que el público lo note.',
    'Hay un caso que les preocupa mucho: que alguien pague dos veces porque el sistema repitió una compra que ya había llegado.',
    {codigo:'                    ┌─ API 1\nCliente ─ Balanceador ─ API 2\n                    └─ API 3'}
  ],
  decision:{
    p:['El balanceador envía una compra a la API 2 y la conexión se corta antes de recibir respuesta. ¿Reintenta con la API 3 o devuelve un error? Decide y explica qué información te falta.'],
    respuesta:['No se puede saber si la API 2 cobró antes de cortarse. Si reintentas, puede haber dos cobros. Si no, puede que no haya ninguno. Con lo que sabe el balanceador, lo prudente es devolver el error y no repetir.','La solución de verdad está en la API: el cliente genera un identificador por compra y lo envía en cada intento. La API guarda ese identificador junto al resultado y, si lo ve otra vez, devuelve el mismo resultado sin cobrar. Entonces sí se puede repetir. Está en [[18.02]].']
  },
  pasos:[
    {t:'Repartir por turnos',fichas:['11.05','18.06'],
      p:['Escribe la clase `Turnos(servidores)`. Su método `elegir(disponibles)` devuelve el siguiente servidor en orden circular, saltándose los que no estén en `disponibles`. Si no hay ninguno, devuelve `None`.',
        'El turno avanza desde el último elegido, no desde el principio. Si no, el servidor que sigue al caído recibiría el doble.'],
      plantilla:String.raw`class Turnos:
    def __init__(self, servidores):
        self.servidores = list(servidores)
        self.siguiente = 0

    def elegir(self, disponibles):
        return None


def rondas(turnos, disponibles, veces):
    return "".join(str(turnos.elegir(disponibles)) for _ in range(veces))
`,
      solucion:String.raw`class Turnos:
    def __init__(self, servidores):
        self.servidores = list(servidores)
        self.siguiente = 0

    def elegir(self, disponibles):
        n = len(self.servidores)
        for salto in range(n):
            i = (self.siguiente + salto) % n
            if self.servidores[i] in disponibles:
                self.siguiente = (i + 1) % n
                return self.servidores[i]
        return None


def rondas(turnos, disponibles, veces):
    return "".join(str(turnos.elegir(disponibles)) for _ in range(veces))
`,
      casos:[
        ['rondas(Turnos("ABC"), "ABC", 7)','"ABCABCA"'],['rondas(Turnos("ABC"), "AC", 4)','"ACAC"'],['Turnos("ABC").elegir("")','None'],['Turnos("").elegir("A")','None'],['rondas(Turnos("ABC"), "B", 3)','"BBB"']],
      pista:'Prueba como mucho `n` posiciones a partir de `siguiente`, con el resto de la división para dar la vuelta.',
      comentario:'Con B caído, A y C se reparten la carga por igual, pero cada uno pasa de un tercio a la mitad: un 50 % más de trabajo. Si iban al 70 % de su capacidad, no aguantan. Cuántas copias necesitas depende de cuántas quieres poder perder.'},
    {t:'Repartir por carga',fichas:['11.09','18.06'],
      p:['Los turnos suponen que todas las peticiones cuestan lo mismo. Si una API se queda con tres lentas, seguirá recibiendo más. Escribe la clase `MenosOcupado(servidores)`:',
        {lista:['`elegir(disponibles)` devuelve el que tiene menos peticiones en curso y le suma una. En caso de empate, el que va antes en la lista.','`terminar(servidor)` le resta una.']}],
      plantilla:String.raw`class MenosOcupado:
    def __init__(self, servidores):
        self.servidores = list(servidores)
        self.en_curso = {s: 0 for s in self.servidores}

    def elegir(self, disponibles):
        return None

    def terminar(self, servidor):
        pass


def seguir(guion):
    """'...-B.' pide tres veces, termina una petición de B y pide otra."""
    m, salida, i = MenosOcupado("ABC"), "", 0
    while i < len(guion):
        if guion[i] == ".":
            salida += str(m.elegir("ABC"))
        else:
            i += 1
            m.terminar(guion[i])
        i += 1
    return salida
`,
      solucion:String.raw`class MenosOcupado:
    def __init__(self, servidores):
        self.servidores = list(servidores)
        self.en_curso = {s: 0 for s in self.servidores}

    def elegir(self, disponibles):
        libres = [s for s in self.servidores if s in disponibles]
        if not libres:
            return None
        elegido = min(libres, key=lambda s: self.en_curso[s])
        self.en_curso[elegido] += 1
        return elegido

    def terminar(self, servidor):
        self.en_curso[servidor] -= 1


def seguir(guion):
    """'...-B.' pide tres veces, termina una petición de B y pide otra."""
    m, salida, i = MenosOcupado("ABC"), "", 0
    while i < len(guion):
        if guion[i] == ".":
            salida += str(m.elegir("ABC"))
        else:
            i += 1
            m.terminar(guion[i])
        i += 1
    return salida
`,
      casos:[['seguir("....")','"ABCA"'],['seguir("...-B.")','"ABCB"'],['seguir("...-C-B..")','"ABCBC"'],['seguir("...-B.-B.-B.")','"ABCBBB"'],['MenosOcupado("AB").elegir("")','None'],['MenosOcupado("AB").elegir("B")','"B"']],
      pista:'`min` devuelve el primero de la lista en caso de empate, que es justo lo que pide el enunciado.',
      comentario:'Hay que llamar a `terminar` siempre, también si la petición falla. En el programa real irá en un `finally`. Si se olvida, la cuenta de ese servidor crece y deja de recibir trabajo sin estar caído. Hay otra trampa: un servidor que falla al instante siempre parece libre y atrae todo el tráfico. La resuelve el paso siguiente.'},
    {t:'Apartar al que falla',fichas:['05.10','18.02'],
      p:['Escribe la clase `Interruptor(fallos=3, espera=10)`, uno por servidor. Los métodos reciben la hora `t` en segundos, así se prueban sin esperar.',
        {lista:['`permite(t)`: dice si se le puede enviar una petición.','`anotar(ok, t)`: apunta el resultado. Tras `fallos` fallos seguidos se abre y deja de permitir.','Pasados `espera` segundos deja pasar una sola petición de prueba. Si acierta, se cierra. Si falla, vuelve a esperar desde ese momento.']}],
      plantilla:String.raw`class Interruptor:
    def __init__(self, fallos=3, espera=10):
        self.fallos, self.espera = fallos, espera
        self.seguidos = 0
        self.abierto_en = None
        self.probando = False

    def permite(self, t):
        return None

    def anotar(self, ok, t):
        pass


def abierto_a_los_cero():
    i = Interruptor(2, 10)
    i.anotar(False, 0)
    i.anotar(False, 0)
    return i


def tras_prueba(ok):
    i = abierto_a_los_cero()
    i.permite(10)
    i.anotar(ok, 11)
    return [i.permite(12), i.permite(21)]
`,
      solucion:String.raw`class Interruptor:
    def __init__(self, fallos=3, espera=10):
        self.fallos, self.espera = fallos, espera
        self.seguidos = 0
        self.abierto_en = None
        self.probando = False

    def permite(self, t):
        if self.abierto_en is None:
            return True
        if self.probando or t - self.abierto_en < self.espera:
            return False
        self.probando = True
        return True

    def anotar(self, ok, t):
        self.probando = False
        if ok:
            self.seguidos, self.abierto_en = 0, None
            return
        self.seguidos += 1
        if self.seguidos >= self.fallos:
            self.abierto_en = t


def abierto_a_los_cero():
    i = Interruptor(2, 10)
    i.anotar(False, 0)
    i.anotar(False, 0)
    return i


def tras_prueba(ok):
    i = abierto_a_los_cero()
    i.permite(10)
    i.anotar(ok, 11)
    return [i.permite(12), i.permite(21)]
`,
      casos:[
        ['Interruptor().permite(0)','True'],['abierto_a_los_cero().permite(9)','False'],['[abierto_a_los_cero().permite(10)]','[True]'],
        ['(lambda i: [i.permite(10), i.permite(10)])(abierto_a_los_cero())','[True, False]'],['tras_prueba(True)','[True, True]'],['tras_prueba(False)','[False, True]'],
        ['(lambda i: [i.anotar(False, 0), i.anotar(True, 1), i.anotar(False, 2), i.permite(3)][-1])(Interruptor(2, 10))','True']],
      pista:'Guarda la hora de apertura. `None` significa cerrado. No uses 0 para eso, porque 0 es una hora válida.',
      comentario:'Dejar pasar una sola petición de prueba importa: si a los 10 segundos llegaran todas de golpe a un servidor que está arrancando, lo tumbarían otra vez.'},
    {t:'Limitar a quien abusa',fichas:['19.08','18.05'],
      p:['Un cubo de fichas permite ráfagas cortas y limita el promedio. El cubo tiene capacidad para `maximo` fichas, empieza lleno y se rellena a `por_segundo`. Cada petición gasta una. Sin fichas, se rechaza.',
        'Escribe la clase `Cubo(maximo, por_segundo)` con el método `pasa(t)`. No hace falta ningún reloj de fondo: calcula cuánto se ha rellenado desde la última vez.'],
      plantilla:String.raw`class Cubo:
    def __init__(self, maximo, por_segundo):
        self.maximo, self.por_segundo = maximo, por_segundo
        self.fichas, self.ultima = maximo, 0

    def pasa(self, t):
        return None


def tiempos(cubo, horas):
    return [cubo.pasa(t) for t in horas]
`,
      solucion:String.raw`class Cubo:
    def __init__(self, maximo, por_segundo):
        self.maximo, self.por_segundo = maximo, por_segundo
        self.fichas, self.ultima = maximo, 0

    def pasa(self, t):
        self.fichas = min(self.maximo, self.fichas + (t - self.ultima) * self.por_segundo)
        self.ultima = t
        if self.fichas < 1:
            return False
        self.fichas -= 1
        return True


def tiempos(cubo, horas):
    return [cubo.pasa(t) for t in horas]
`,
      casos:[
        ['tiempos(Cubo(2, 1), [0, 0, 0])','[True, True, False]'],['tiempos(Cubo(2, 1), [0, 0, 0, 1, 1])','[True, True, False, True, False]'],
        ['tiempos(Cubo(2, 1), [100, 100, 100])','[True, True, False]'],['tiempos(Cubo(1, 0.5), [0, 1, 2])','[True, False, True]'],['sum(tiempos(Cubo(5, 2), [i / 10 for i in range(0, 100)])) in (23, 24, 25)','True']],
      pista:'Suma lo rellenado, recorta al máximo y solo entonces decide. La hora se actualiza también cuando rechazas.',
      comentario:'Los rechazados reciben un 429 con la cabecera `Retry-After`. El límite se aplica por cliente. Si lo haces por dirección IP, recuerda que un instituto entero puede salir por la misma.'},
    {t:'Reintentar sin duplicar',fichas:['16.08','18.02'],
      p:['Une las piezas. Escribe `atender(metodo, intentar, elegir, maximo=2)`. `elegir()` devuelve un servidor o `None`. `intentar(servidor)` devuelve un código HTTP, o `None` si la conexión se cortó sin respuesta.',
        {lista:['Si no hay servidor, devuelve 503.','Si hay respuesta y es menor de 500, devuélvela.','Si la conexión se corta o el código es 502, 503 o 504, prueba con otro, hasta `maximo` intentos, solo si el método es `GET`, `HEAD`, `PUT` o `DELETE`.','Al agotar los intentos, o si no se puede repetir, devuelve el último código, o 502 si no hubo respuesta. El resto de los códigos se devuelve sin repetir.']}],
      plantilla:String.raw`def atender(metodo, intentar, elegir, maximo=2):
    return None


def ensayo(metodo, respuestas, maximo=2):
    """Devuelve el código final y cuántos intentos se hicieron."""
    pendientes, hechos = list(respuestas), []

    def intentar(servidor):
        hechos.append(servidor)
        return pendientes.pop(0)

    return atender(metodo, intentar, lambda: "A" if pendientes else None, maximo), len(hechos)
`,
      solucion:String.raw`REPETIBLES = ("GET", "HEAD", "PUT", "DELETE")


def atender(metodo, intentar, elegir, maximo=2):
    codigo = 503
    for _ in range(maximo):
        servidor = elegir()
        if servidor is None:
            return codigo
        respuesta = intentar(servidor)
        codigo = 502 if respuesta is None else respuesta
        if codigo not in (502, 503, 504) or metodo not in REPETIBLES:
            return codigo
    return codigo


def ensayo(metodo, respuestas, maximo=2):
    """Devuelve el código final y cuántos intentos se hicieron."""
    pendientes, hechos = list(respuestas), []

    def intentar(servidor):
        hechos.append(servidor)
        return pendientes.pop(0)

    return atender(metodo, intentar, lambda: "A" if pendientes else None, maximo), len(hechos)
`,
      casos:[
        ['ensayo("GET", [200, 200])','(200, 1)'],['ensayo("GET", [None, 200])','(200, 2)'],['ensayo("POST", [None, 200])','(502, 1)'],['ensayo("GET", [503, 503, 200])','(503, 2)'],
        ['ensayo("GET", [404, 200])','(404, 1)'],['ensayo("GET", [500, 200])','(500, 1)'],['ensayo("GET", [])','(503, 0)'],['ensayo("PUT", [504, 201])','(201, 2)']],
      pista:'Traduce primero `None` a 502. Después, una sola condición decide si se devuelve ya o se da otra vuelta.',
      comentario:'El tercer caso es la compra del encargo. Hay un detalle importante sobre los reintentos: con el sistema saturado, multiplican la carga justo cuando menos conviene. Por eso el máximo es bajo y el interruptor aparta al que falla.'}
  ],
  demo:{
    p:['Dos minutos de tráfico, con una petición por segundo. El servidor B falla entre los segundos 20 y 60. Quita el interruptor, cambiando `fallos=3` por `fallos=999`, y compara los errores que recibe el público.'],
    src:String.raw`turnos = Turnos("ABC")
interruptores = {s: Interruptor(fallos=3, espera=15) for s in "ABC"}
recibidas = {s: 0 for s in "ABC"}
resultados = {}


def simular(t, metodo):
    probados = []

    def elegir():
        while True:
            s = turnos.elegir([x for x in "ABC" if x not in probados])
            if s is None or interruptores[s].permite(t):
                probados.append(s)
                return s
            probados.append(s)

    def intentar(s):
        ok = not (s == "B" and 20 <= t < 60)
        recibidas[s] += 1
        interruptores[s].anotar(ok, t)
        return 200 if ok else None

    return atender(metodo, intentar, elegir)


for t in range(120):
    metodo = "POST" if t % 5 == 2 else "GET"
    codigo = simular(t, metodo)
    resultados[(metodo, codigo)] = resultados.get((metodo, codigo), 0) + 1
for (metodo, codigo), n in sorted(resultados.items()):
    print(metodo, codigo, n)
print("Peticiones a cada servidor:", recibidas)
`,
    observa:['Los `GET` no fallan nunca, porque se repiten en otro servidor. Cuatro compras dieron con B y fallan, y es lo acordado: mejor un error claro que un cobro doble. Sin interruptor serían ocho.']
  },
  ordenador:[
    {t:'La API que se va a repetir',
      p:['Una API mínima que dice qué copia ha respondido. Guarda las compras por identificador, así que repetir una petición no cobra dos veces. Con `/estado` el balanceador comprueba si está viva.'],
      archivo:'api.py',
      src:String.raw`import json
import sys
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

puerto = int(sys.argv[1])
compras, candado = {}, threading.Lock()


class Api(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def do_GET(self):
        if self.path == "/lento":
            time.sleep(0.5)
        self.responder(200, {"copia": puerto, "compras": len(compras)})

    def do_POST(self):
        self.rfile.read(int(self.headers.get("Content-Length", 0)))
        numero = self.headers.get("Idempotency-Key")
        if not numero:
            return self.responder(400, {"error": "falta Idempotency-Key"})
        with candado:
            nueva = numero not in compras
            compras.setdefault(numero, {"entrada": len(compras) + 1, "copia": puerto})
        self.responder(201 if nueva else 200, compras[numero])

    def responder(self, codigo, datos):
        cuerpo = json.dumps(datos).encode()
        self.send_response(codigo)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(cuerpo)))
        self.end_headers()
        self.wfile.write(cuerpo)

    def log_message(self, *datos):
        pass


ThreadingHTTPServer.request_queue_size = 128  # conexiones que pueden esperar turno
ThreadingHTTPServer(("127.0.0.1", puerto), Api).serve_forever()
`,
      orden:'python3 api.py 9001\npython3 api.py 9002\npython3 api.py 9003',
      comprueba:['Abre tres terminales, una por copia. Cada una guarda sus compras en su propia memoria, y eso es un problema que has creado al repetir el servidor: el identificador solo protege si el reintento llega a la misma copia. En un sistema real ese registro va en una base de datos común.'],
      prueba:()=>`python3 api.py 19001 & s=$!; trap "kill $s" EXIT; sleep 1; c="curl -s --noproxy 127.0.0.1"
test "$($c -o /dev/null -w '%{http_code}' -X POST -H 'Idempotency-Key: a' http://127.0.0.1:19001/compras)" = 201
test "$($c -o /dev/null -w '%{http_code}' -X POST -H 'Idempotency-Key: a' http://127.0.0.1:19001/compras)" = 200
test "$($c -o /dev/null -w '%{http_code}' -X POST http://127.0.0.1:19001/compras)" = 400`},
    {t:'El balanceador',
      p:['Usa tus clases sin cambiarlas. Un candado protege el estado compartido, porque ahora varias peticiones llegan a la vez. Fíjate en que nunca se espera a la red con el candado cogido.'],
      archivo:'balanceador.py',
      src:String.raw`import http.client
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from reparto import Cubo, Interruptor, MenosOcupado, atender

COPIAS = [9001, 9002, 9003]
candado = threading.Lock()
reparto = MenosOcupado(COPIAS)
interruptores = {c: Interruptor(fallos=3, espera=5) for c in COPIAS}
cubos = {}
PASAN = ("content-type", "idempotency-key", "accept")


class Puerta(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def pasar(self):
        cuerpo = self.rfile.read(int(self.headers.get("Content-Length", 0)))
        ahora, cliente = time.monotonic(), self.client_address[0]
        with candado:
            permitido = cubos.setdefault(cliente, Cubo(200, 100)).pasa(ahora)
        if not permitido:
            return self.responder(429, b"Demasiadas peticiones\n", {"Retry-After": "1"})
        probadas, ultima = [], [b"No hay copias disponibles\n", {}]

        def elegir():
            with candado:
                while True:
                    copia = reparto.elegir([c for c in COPIAS if c not in probadas])
                    probadas.append(copia)
                    if copia is None or interruptores[copia].permite(time.monotonic()):
                        return copia
                    reparto.terminar(copia)

        def intentar(copia):
            codigo, conexion = None, http.client.HTTPConnection("127.0.0.1", copia, timeout=3)
            try:
                cabeceras = {k: v for k, v in self.headers.items() if k.lower() in PASAN}
                conexion.request(self.command, self.path, cuerpo or None, {**cabeceras, "X-Forwarded-For": cliente})
                r = conexion.getresponse()
                ultima[:] = [r.read(), {"Content-Type": r.getheader("Content-Type", "text/plain")}]
                codigo = r.status
            except (OSError, http.client.HTTPException):
                pass
            finally:
                conexion.close()
                with candado:
                    reparto.terminar(copia)
                    interruptores[copia].anotar(codigo is not None and codigo < 500, time.monotonic())
            return codigo

        self.responder(atender(self.command, intentar, elegir), *ultima)

    do_GET = do_POST = do_PUT = do_DELETE = pasar

    def responder(self, codigo, cuerpo, cabeceras):
        self.send_response(codigo)
        for nombre, valor in {**cabeceras, "Content-Length": str(len(cuerpo))}.items():
            self.send_header(nombre, valor)
        self.end_headers()
        self.wfile.write(cuerpo)

    def log_message(self, *datos):
        pass


if __name__ == "__main__":
    print("Balanceador en http://localhost:9000", flush=True)
    ThreadingHTTPServer.request_queue_size = 128
    ThreadingHTTPServer(("127.0.0.1", 9000), Puerta).serve_forever()
`,
      orden:'python3 balanceador.py',
      comprueba:['Recarga `http://localhost:9000` varias veces. Con peticiones sueltas responde siempre la misma copia: todas están libres y el empate lo gana la primera. El reparto se ve con carga, en la prueba siguiente.'],
      prueba:()=>'python3 -m py_compile balanceador.py'},
    {t:'Tirar una copia con público dentro',
      p:['Este programa lanza peticiones desde veinte hilos durante unos segundos y cuenta las respuestas. Mientras corre, para una de las copias con Ctrl+C.'],
      archivo:'carga.py',
      src:String.raw`import collections
import http.client
import json
import sys
import threading
import time

segundos = float(sys.argv[1]) if len(sys.argv) > 1 else 10
codigos, copias, tiempos, candado = collections.Counter(), collections.Counter(), [], threading.Lock()
fin = time.monotonic() + segundos


def cliente():
    while time.monotonic() < fin:
        inicio, codigo, copia = time.perf_counter(), "corte", None
        try:
            conexion = http.client.HTTPConnection("127.0.0.1", 9000, timeout=10)
            conexion.request("GET", "/lento")
            r = conexion.getresponse()
            cuerpo, codigo = r.read(), r.status
            copia = json.loads(cuerpo)["copia"] if codigo == 200 else None
            conexion.close()
        except OSError:
            pass
        with candado:
            codigos[codigo] += 1
            tiempos.append(time.perf_counter() - inicio)
            if copia:
                copias[copia] += 1


hilos = [threading.Thread(target=cliente) for _ in range(20)]
for h in hilos:
    h.start()
for h in hilos:
    h.join()
print("Códigos:", dict(codigos))
print("Por copia:", dict(sorted(copias.items())))
print(f"p95: {sorted(tiempos)[int(len(tiempos) * 0.95)] * 1000:.0f} ms")
`,
      orden:'python3 carga.py 10',
      comprueba:['Los códigos deben ser todos 200, aunque hayas parado una copia a mitad. Vuelve a arrancarla durante otra prueba y comprueba que recibe tráfico pasados unos segundos. Después para las tres y mira qué responde el balanceador.'],
      prueba:()=>`p=""; for i in 9001 9002 9003; do python3 api.py $i & p="$p $!"; done; python3 balanceador.py > b.txt 2>&1 & p="$p $!"; trap 'kill $p 2>/dev/null || true' EXIT; sleep 1.5
python3 carga.py 2 > s1; cat s1; grep -q "9001.*9002.*9003" s1
python3 carga.py 5 > s2 & q=$!; sleep 1; kill $(echo $p | cut -d' ' -f2); wait $q; cat s2; grep -qE "Códigos: \\{200: [0-9]+\\}$" s2
python3 api.py 9002 & p="$p $!"; sleep 6; python3 carga.py 2 > s3; cat s3; grep -q "9001.*9002.*9003" s3; cat b.txt`}
  ],
  memoria:['Escribe un documento de arquitectura de una página. Incluye el dibujo, qué pasa cuando cae una copia y cuando caen dos, cuánto tarda en notarse, y qué petición no se repite nunca. Señala el punto único de fallo que queda: el propio balanceador. Explica cómo lo resolverías y cuánto complicaría el sistema.'],
  rubrica:[['Los cinco pasos pasan todas las pruebas con mi código',3],['He parado una copia con carga y todos los GET han respondido 200',3],['He medido el p95 con tres copias y con dos',1],['El documento señala el punto único de fallo y propone una salida',2],['Sé explicar por qué no se repite una compra',1]],
  seguir:['Mete cada copia en un contenedor y levanta todo con Docker Compose. Empieza por [[18.07]].','Sustituye tu balanceador por nginx o HAProxy y busca en su configuración cada una de tus piezas.','Actualiza las copias de una en una sin perder peticiones: deja de enviarle tráfico, espera a que termine y reiníciala.','Lleva el registro de compras a una base de datos común y repite la prueba del doble cobro.']
})
