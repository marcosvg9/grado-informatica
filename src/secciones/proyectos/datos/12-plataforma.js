dato('plataforma',{
  titulo:'Plataforma distribuida de datos',
  ruta:'Ingeniería Informática completa',
  horas:12,
  archivo:'plataforma.py',
  resumen:'Un sistema que recibe eventos, los reparte entre varios procesos y calcula totales correctos aunque mates un proceso a mitad. Une algoritmos, sistemas, redes y bases de datos.',
  requiere:['15.07','18.03','18.05','20.09'],
  encargo:[
    'Una red de bicicletas públicas recibe un evento cada vez que alguien coge o deja una bici. Con el programa actual, un proceso lo lee todo y suma viajes por estación. Cuando se cae, unas veces pierde eventos y otras los cuenta dos veces, y nadie sabe cuál de las dos ha pasado.',
    'Te piden una plataforma en la que se pueda añadir y quitar máquinas, y en la que el total sea exacto pase lo que pase con los procesos.',
    {codigo:'                 ┌─ partición 0 ─┐\nBicis ─ Registro ─ partición 1 ─── Trabajadores ─ Totales\n                 └─ partición 2 ─┘'},
    'Es el proyecto de la ruta completa. Déjalo para el final: cada paso resume una idea que has estudiado en un bloque distinto.'
  ],
  decision:{
    p:['Un trabajador lee un evento, suma el viaje y apunta que ya lo ha leído. Son dos operaciones y puede morir entre las dos. ¿En qué orden las haces y qué error aceptas con cada uno? ¿Hay una forma de no aceptar ninguno?'],
    respuesta:['Si primero apuntas y después sumas, al morir en medio pierdes el evento. Si primero sumas y después apuntas, al volver lo cuentas dos veces.','La salida es que no sean dos operaciones. Si el total y la posición leída se guardan juntos en la misma transacción, o se guardan los dos o ninguno. El evento se puede entregar varias veces, pero su efecto ocurre una sola. Solo vale mientras el resultado viva en esa misma base de datos: un correo enviado no se puede deshacer.']
  },
  pasos:[
    {t:'Un registro partido en trozos',fichas:['11.06','18.05','15.10'],
      p:['El registro solo añade al final. Se divide en particiones para que varios trabajadores lean a la vez. Todos los eventos con la misma clave van a la misma partición y conservan su orden.',
        'Escribe `trozo(clave, n)` con este cálculo sobre los bytes en UTF-8 de la clave: empieza en 0 y repite `h = (h · 31 + byte) mod 2³²`. El resultado es `h mod n`.',
        'Escribe la clase `Registro(n)`. `publicar(clave, valor)` devuelve `(partición, posición)`, con posiciones desde 0 en cada partición. `leer(particion, desde, maximo)` devuelve una lista de `(posición, clave, valor)`.'],
      plantilla:String.raw`def trozo(clave, n):
    return 0


class Registro:
    def __init__(self, n):
        self.particiones = [[] for _ in range(n)]

    def publicar(self, clave, valor):
        return None

    def leer(self, particion, desde, maximo=100):
        return []


VIAJES = [("sol", 1), ("rio", 1), ("sol", 1), ("faro", 1), ("rio", 1), ("sol", 1), ("museo", 1)]


def lleno(n=3):
    r = Registro(n)
    for clave, valor in VIAJES:
        r.publicar(clave, valor)
    return r
`,
      solucion:String.raw`def trozo(clave, n):
    h = 0
    for byte in clave.encode("utf-8"):
        h = (h * 31 + byte) % 2 ** 32
    return h % n


class Registro:
    def __init__(self, n):
        self.particiones = [[] for _ in range(n)]

    def publicar(self, clave, valor):
        p = trozo(clave, len(self.particiones))
        self.particiones[p].append((clave, valor))
        return p, len(self.particiones[p]) - 1

    def leer(self, particion, desde, maximo=100):
        eventos = self.particiones[particion][desde:desde + maximo]
        return [(desde + i, clave, valor) for i, (clave, valor) in enumerate(eventos)]


VIAJES = [("sol", 1), ("rio", 1), ("sol", 1), ("faro", 1), ("rio", 1), ("sol", 1), ("museo", 1)]


def lleno(n=3):
    r = Registro(n)
    for clave, valor in VIAJES:
        r.publicar(clave, valor)
    return r
`,
      casos:[
        ['trozo("a", 1000)','97'],['trozo("ab", 10000)','3105'],['0 <= trozo("una estación con un nombre muy largo", 7) < 7','True'],
        ['(lambda r: [r.publicar("a", 1), r.publicar("a", 2)])(Registro(4))','[(1, 0), (1, 1)]'],['(lambda r: [r.publicar("a", i) for i in range(5)] and r.leer(1, 2, 2))(Registro(4))','[(2, "a", 2), (3, "a", 3)]'],
        ['sum(len(lleno().leer(p, 0)) for p in range(3))','7'],['Registro(2).leer(0, 0)','[]']],
      pista:'`clave.encode("utf-8")` se puede recorrer y da números de 0 a 255.',
      comentario:'No sirve la función `hash` de Python: para textos cambia en cada proceso, y dos máquinas mandarían la misma clave a sitios distintos. Fíjate en otra consecuencia: si cambias el número de particiones, las claves se mudan y se rompe el orden. Por eso se eligen de sobra desde el principio.'},
    {t:'Contar una sola vez',fichas:['15.07','18.02'],
      p:['Escribe la clase `Totales`. Guarda `suma`, un diccionario por clave, y `siguiente`, la próxima posición que espera de cada partición. Su método `aplicar(particion, eventos)` recibe lo que devuelve `leer`:',
        {lista:['Los eventos con posición menor que la esperada ya se contaron: se ignoran.','Si falta una posición intermedia, lanza `ValueError` sin aplicar nada de ese lote.','Devuelve cuántos eventos ha contado de verdad.']},
        'Los dos datos tienen que cambiar juntos. Prepara copias, y al final sustituye las dos.'],
      plantilla:String.raw`class Totales:
    def __init__(self):
        self.suma = {}
        self.siguiente = {}

    def aplicar(self, particion, eventos):
        return 0


def falla(funcion, *datos):
    try:
        funcion(*datos)
    except ValueError:
        return True
    return False


def con_repeticion():
    """Lee dos veces el principio, como tras una caída."""
    r, t = lleno(1), Totales()
    contados = [t.aplicar(0, r.leer(0, 0, 4)), t.aplicar(0, r.leer(0, 0, 6)), t.aplicar(0, r.leer(0, 6))]
    return contados, t.suma


def con_hueco():
    t = Totales()
    t.aplicar(0, [(0, "a", 1)])
    return falla(t.aplicar, 0, [(1, "a", 1), (3, "a", 1)]), t.suma, t.siguiente
`,
      solucion:String.raw`class Totales:
    def __init__(self):
        self.suma = {}
        self.siguiente = {}

    def aplicar(self, particion, eventos):
        suma, espera, contados = dict(self.suma), self.siguiente.get(particion, 0), 0
        for posicion, clave, valor in eventos:
            if posicion < espera:
                continue
            if posicion > espera:
                raise ValueError("falta la posición " + str(espera))
            suma[clave] = suma.get(clave, 0) + valor
            espera += 1
            contados += 1
        self.suma = suma
        self.siguiente[particion] = espera
        return contados


def falla(funcion, *datos):
    try:
        funcion(*datos)
    except ValueError:
        return True
    return False


def con_repeticion():
    """Lee dos veces el principio, como tras una caída."""
    r, t = lleno(1), Totales()
    contados = [t.aplicar(0, r.leer(0, 0, 4)), t.aplicar(0, r.leer(0, 0, 6)), t.aplicar(0, r.leer(0, 6))]
    return contados, t.suma


def con_hueco():
    t = Totales()
    t.aplicar(0, [(0, "a", 1)])
    return falla(t.aplicar, 0, [(1, "a", 1), (3, "a", 1)]), t.suma, t.siguiente
`,
      casos:[
        ['con_repeticion()','([4, 2, 1], {"sol": 3, "rio": 2, "faro": 1, "museo": 1})'],['con_hueco()','(True, {"a": 1}, {0: 1})'],['Totales().aplicar(0, [])','0'],
        ['(lambda t: [t.aplicar(0, [(0, "a", 1)]), t.aplicar(1, [(0, "a", 5)]), t.suma])(Totales())','[1, 1, {"a": 6}]']],
      pista:'La posición esperada es por partición. La partición 1 empieza en 0 aunque la 0 vaya por la 500.',
      comentario:'El segundo lote traía seis eventos y solo dos eran nuevos. Aquí «juntos» significa cambiar dos variables sin nada entre medias. En tu ordenador lo garantizará una transacción de SQLite, que aguanta incluso que mates el proceso.'},
    {t:'Repartir el trabajo sin moverlo todo',fichas:['18.06','12.08'],
      p:['Cuando entra o sale un trabajador hay que repartir las particiones otra vez. Cada una que cambia de manos cuesta: el nuevo tiene que cargar su estado.',
        'Escribe `repartir(actual, vivos)`. `actual` es un diccionario `{partición: trabajador o None}`. Devuelve uno nuevo con estas condiciones:',
        {lista:['Entre los `vivos`, la diferencia entre el que más tiene y el que menos es como mucho 1.','Se mueven las menos posibles.','Para que el resultado sea único: recorre las particiones en orden. Las que se quedan sin dueño van al trabajador con menos y, si empatan, al primero alfabéticamente. Después, mientras haya desequilibrio, pasa la partición más alta del que más tiene al que menos tiene, con el mismo desempate.']},
        'Sin trabajadores vivos, todas quedan en `None`.'],
      plantilla:String.raw`def repartir(actual, vivos):
    return dict(actual)


def movidas(antes, despues):
    return sum(antes[p] != despues[p] for p in antes)


def repartos(*fases):
    """Aplica varias fases seguidas a 7 particiones y devuelve cuántas se mueven en cada una."""
    actual, cuentas = {p: None for p in range(7)}, []
    for vivos in fases:
        nuevo = repartir(actual, list(vivos))
        carga = [list(nuevo.values()).count(t) for t in vivos]
        cuentas.append((movidas(actual, nuevo), max(carga) - min(carga)))
        actual = nuevo
    return cuentas
`,
      solucion:String.raw`def repartir(actual, vivos):
    if not vivos:
        return {p: None for p in actual}
    tiene = {t: [] for t in sorted(vivos)}
    sin_dueno = []
    for p in sorted(actual):
        if actual[p] in tiene:
            tiene[actual[p]].append(p)
        else:
            sin_dueno.append(p)

    def con_menos():
        return min(tiene, key=lambda t: (len(tiene[t]), t))

    def con_mas():
        return min(tiene, key=lambda t: (-len(tiene[t]), t))

    for p in sin_dueno:
        tiene[con_menos()].append(p)
    while len(tiene[con_mas()]) - len(tiene[con_menos()]) > 1:
        origen, destino = con_mas(), con_menos()
        p = max(tiene[origen])
        tiene[origen].remove(p)
        tiene[destino].append(p)
    dueno = {}
    for p in sorted(actual):
        dueno[p] = [t for t in tiene if p in tiene[t]][0]
    return dueno


def movidas(antes, despues):
    return sum(antes[p] != despues[p] for p in antes)


def repartos(*fases):
    """Aplica varias fases seguidas a 7 particiones y devuelve cuántas se mueven en cada una."""
    actual, cuentas = {p: None for p in range(7)}, []
    for vivos in fases:
        nuevo = repartir(actual, list(vivos))
        carga = [list(nuevo.values()).count(t) for t in vivos]
        cuentas.append((movidas(actual, nuevo), max(carga) - min(carga)))
        actual = nuevo
    return cuentas
`,
      casos:[
        ['repartir({0: None, 1: None, 2: None}, ["b", "a"])','{0: "a", 1: "b", 2: "a"}'],['repartir({0: "a", 1: "a", 2: "a", 3: "a"}, ["a", "b"])','{0: "a", 1: "a", 2: "b", 3: "b"}'],
        ['repartir({0: "a", 1: "b"}, [])','{0: None, 1: None}'],['repartos("ab", "abc", "ac")','[(7, 1), (2, 1), (3, 1)]'],['repartos("abc", "abc")','[(7, 1), (0, 1)]'],['repartos("abcdefgh")','[(7, 1)]']],
      pista:'Guarda para cada trabajador vivo la lista de sus particiones. Primero conserva, después asigna las huérfanas y solo al final equilibra.',
      comentario:'Al entrar el tercer trabajador se mueven 2 de 7, y al irse otro, solo las 3 que tenía. Con la regla rápida `partición mod trabajadores` se habrían movido 4. En un sistema real falta una pieza difícil: asegurarse de que el antiguo dueño ha dejado de trabajar antes de que empiece el nuevo.'},
    {t:'No perder lo confirmado',fichas:['18.03','24.04'],
      p:['Cada partición se copia en varias máquinas. Un evento se confirma a quien lo envía solo cuando está en `minimo` copias, contando la principal. Cada copia lleva su largo: cuántos eventos tiene, siempre desde el principio.',
        'Escribe `confirmados(largos, minimo)`: cuántos eventos iniciales están en al menos `minimo` copias. Y `suplente(largos, vivas)`: el nombre de la copia viva con más eventos, la primera alfabéticamente si empatan, o `None`. `largos` es un diccionario `{nombre: largo}`.',
        'Por último, `aguanta(copias, minimo)`: cuántas máquinas pueden desaparecer con la seguridad de no perder ningún evento confirmado.'],
      plantilla:String.raw`def confirmados(largos, minimo):
    return None


def suplente(largos, vivas):
    return ""


def aguanta(copias, minimo):
    return None


def perdidos(largos, minimo, vivas):
    """Eventos confirmados que faltan en la suplente."""
    return max(0, confirmados(largos, minimo) - largos[suplente(largos, vivas)])
`,
      solucion:String.raw`def confirmados(largos, minimo):
    if minimo > len(largos):
        return 0
    return sorted(largos.values(), reverse=True)[minimo - 1]


def suplente(largos, vivas):
    candidatas = [n for n in largos if n in vivas]
    return min(candidatas, key=lambda n: (-largos[n], n)) if candidatas else None


def aguanta(copias, minimo):
    return min(minimo, copias) - 1


def perdidos(largos, minimo, vivas):
    """Eventos confirmados que faltan en la suplente."""
    return max(0, confirmados(largos, minimo) - largos[suplente(largos, vivas)])
`,
      casos:[
        ['confirmados({"a": 10, "b": 8, "c": 5}, 1)','10'],['confirmados({"a": 10, "b": 8, "c": 5}, 2)','8'],['confirmados({"a": 10}, 2)','0'],['suplente({"a": 10, "b": 8, "c": 8}, ["c", "b"])','"b"'],['suplente({"a": 1}, [])','None'],
        ['aguanta(3, 2)','1'],['aguanta(3, 1)','0'],['perdidos({"a": 10, "b": 8, "c": 5}, 2, ["b", "c"])','0'],['perdidos({"a": 10, "b": 8, "c": 5}, 1, ["b", "c"])','2'],['perdidos({"a": 10, "b": 8, "c": 5}, 2, ["c"])','3']],
      pista:'Ordena los largos de mayor a menor. El que ocupa el puesto `minimo` te dice hasta dónde llegan al menos esas copias.',
      comentario:'Con tres copias y confirmando en dos, puede caer una. La penúltima prueba enseña el precio de confirmar antes: se pierden dos eventos que ya habías dado por buenos. Esperar a más copias da más seguridad y más retraso.'},
    {t:'Cerrar cuentas con datos que llegan tarde',fichas:['20.07','20.06'],
      p:['Una bici sin cobertura envía sus eventos minutos después. Si agrupas por la hora de llegada, los viajes acaban en el tramo equivocado. Hay que agrupar por la hora del evento y decidir cuánto esperar.',
        'Escribe la clase `Tramos(largo, espera)`. `recibir(hora, clave, valor)` suma en el tramo que empieza en `hora // largo · largo`. Devuelve la lista de tramos que se cierran, como `(inicio, {clave: suma})`, por orden.',
        {lista:['Un tramo se cierra cuando la mayor hora vista llega a `inicio + largo + espera`.','Un evento de un tramo ya cerrado, o que debería estarlo, no se suma: aumenta `tardios`.']}],
      plantilla:String.raw`class Tramos:
    def __init__(self, largo, espera):
        self.largo, self.espera = largo, espera
        self.abiertos = {}
        self.ultima = 0
        self.tardios = 0

    def recibir(self, hora, clave, valor):
        return []


def cierres(horas, largo=10, espera=5):
    t = Tramos(largo, espera)
    salida = []
    for h in horas:
        salida += t.recibir(h, "sol", 1)
    return [(inicio, sumas["sol"]) for inicio, sumas in salida], t.tardios
`,
      solucion:String.raw`class Tramos:
    def __init__(self, largo, espera):
        self.largo, self.espera = largo, espera
        self.abiertos = {}
        self.ultima = 0
        self.tardios = 0

    def cerrado(self, inicio):
        return self.ultima >= inicio + self.largo + self.espera

    def recibir(self, hora, clave, valor):
        inicio = hora // self.largo * self.largo
        if self.cerrado(inicio):
            self.tardios += 1
            return []
        self.ultima = max(self.ultima, hora)
        suma = self.abiertos.setdefault(inicio, {})
        suma[clave] = suma.get(clave, 0) + valor
        return [(i, self.abiertos.pop(i)) for i in sorted(self.abiertos) if self.cerrado(i)]


def cierres(horas, largo=10, espera=5):
    t = Tramos(largo, espera)
    salida = []
    for h in horas:
        salida += t.recibir(h, "sol", 1)
    return [(inicio, sumas["sol"]) for inicio, sumas in salida], t.tardios
`,
      casos:[
        ['cierres([1, 5, 14])','([], 0)'],['cierres([1, 5, 15])','([(0, 2)], 0)'],['cierres([1, 12, 7, 15])','([(0, 2)], 0)'],['cierres([1, 15, 7])','([(0, 1)], 1)'],['cierres([1, 12, 40])','([(0, 1), (10, 1)], 0)'],['cierres([1, 40, 12])','([(0, 1)], 1)']],
      pista:'El reloj que manda es `ultima`, la mayor hora de evento vista, y no la hora del ordenador. Así, al reprocesar datos antiguos sale lo mismo.',
      comentario:'Esperar más recoge más rezagados y retrasa el resultado. No hay un valor correcto: depende de si alimentas una pantalla o una factura. Lo que sí es obligatorio es contar los tardíos, porque un número que crece avisa de un problema en las bicis.'}
  ],
  demo:{
    p:['Tres particiones, dos trabajadores y una caída. El trabajador `ana` procesa un lote, muere antes de guardarlo y otro continúa. Compara el total con la suma directa.'],
    src:String.raw`registro, totales = Registro(3), Totales()
estaciones = ["sol", "rio", "faro", "museo", "puerto"]
directo = {}
for i in range(200):
    e = estaciones[i * 7 % 11 % 5]
    registro.publicar(e, 1)
    directo[e] = directo.get(e, 0) + 1

print("eventos por partición:", [len(p) for p in registro.particiones])
dueno = repartir({0: None, 1: None, 2: None}, ["ana", "leo"])
vivos, vuelta = ["ana", "leo"], 0
while any(totales.siguiente.get(p, 0) < len(registro.particiones[p]) for p in range(3)):
    vuelta += 1
    for p in range(3):
        lote = registro.leer(p, totales.siguiente.get(p, 0), 20)
        if vuelta == 2 and dueno[p] == "ana":
            print("ana muere con", len(lote), "eventos leídos y sin guardar de la partición", p)
            vivos = ["leo"]
            continue
        totales.aplicar(p, lote)
    nuevo = repartir(dueno, vivos)
    if nuevo != dueno:
        print("nuevo reparto:", nuevo)
        dueno = nuevo
print("vueltas:", vuelta)
print("total correcto:", totales.suma == directo, sum(totales.suma.values()))
`,
    observa:['Una partición puede quedarse sin eventos y otra con casi todos: depende de cómo caigan las claves. Con cinco estaciones es muy visible. Es el problema de la clave caliente, y añadir trabajadores no lo arregla.']
  },
  ordenador:[
    {t:'El registro como servicio',
      p:['Este proceso guarda cada partición en un archivo, una línea JSON por evento, y las ofrece por HTTP. Antes de confirmar llama a `fsync`, que obliga al sistema a escribir en el disco. Si al arrancar encuentra una última línea a medias, la descarta: nunca llegó a confirmarse.'],
      archivo:'registro.py',
      src:String.raw`import json
import os
import sys
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

from plataforma import trozo

PARTICIONES = 3
carpeta = Path(sys.argv[1] if len(sys.argv) > 1 else "registro")
carpeta.mkdir(exist_ok=True)
eventos, archivos, candados = [], [], []
for p in range(PARTICIONES):
    ruta = carpeta / f"{p}.jsonl"
    crudo = ruta.read_bytes() if ruta.exists() else b""
    sano = crudo[:crudo.rfind(b"\n") + 1]
    if len(sano) < len(crudo):
        ruta.write_bytes(sano)
        print("descartada una línea incompleta en la partición", p, flush=True)
    eventos.append([json.loads(linea) for linea in sano.splitlines()])
    archivos.append(ruta.open("ab"))
    candados.append(threading.Lock())


class Servicio(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def do_POST(self):
        """Recibe una lista de [clave, valor] y confirma cuando está en el disco."""
        lote = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        for p in range(PARTICIONES):
            suyos = [e for e in lote if trozo(e[0], PARTICIONES) == p]
            if suyos:
                with candados[p]:
                    archivos[p].write(b"".join(json.dumps(e).encode() + b"\n" for e in suyos))
                    archivos[p].flush()
                    os.fsync(archivos[p].fileno())
                    eventos[p].extend(suyos)
        self.responder({"guardados": len(lote)})

    def do_GET(self):
        datos = {k: int(v[0]) for k, v in parse_qs(urlparse(self.path).query).items()}
        if not 0 <= datos.get("particion", -1) < PARTICIONES:
            return self.responder({"largos": [len(e) for e in eventos]})
        desde = datos.get("desde", 0)
        trozo_leido = eventos[datos["particion"]][desde:desde + 500]
        self.responder([[desde + i, clave, valor] for i, (clave, valor) in enumerate(trozo_leido)])

    def responder(self, datos):
        cuerpo = json.dumps(datos).encode()
        self.send_response(200)
        self.send_header("Content-Length", str(len(cuerpo)))
        self.end_headers()
        self.wfile.write(cuerpo)

    def log_message(self, *datos):
        pass


print("Registro en http://localhost:8200", flush=True)
ThreadingHTTPServer(("127.0.0.1", 8200), Servicio).serve_forever()
`,
      orden:'python3 registro.py',
      comprueba:['Déjalo en marcha en su propia terminal. Abre `http://localhost:8200` y verás el largo de cada partición.'],
      prueba:()=>`mkdir r; printf '["a", 1]\\n["b", ' > r/0.jsonl; timeout 2 python3 registro.py r > s || true; grep -q descartada s; test "$(cat r/0.jsonl)" = '["a", 1]'`},
    {t:'Trabajadores que se pueden matar',
      p:['Cada trabajador intenta quedarse con particiones mediante un alquiler que caduca a los 3 segundos si no lo renueva. Así, si muere, otro lo sustituye. El total y la posición se guardan en la misma transacción de SQLite, que además comprueba que la posición sigue siendo la que leyó.'],
      archivo:'trabajador.py',
      src:String.raw`import json
import os
import sqlite3
import time
import urllib.request

PARTICIONES, ALQUILER, YO = 3, 3, os.getpid()
abrir = urllib.request.build_opener(urllib.request.ProxyHandler({})).open
db = sqlite3.connect("totales.db", timeout=10, isolation_level=None)
db.execute("CREATE TABLE IF NOT EXISTS totales (clave TEXT PRIMARY KEY, suma INTEGER NOT NULL)")
db.execute("CREATE TABLE IF NOT EXISTS avance (particion INTEGER PRIMARY KEY, siguiente INTEGER NOT NULL, "
           "dueno INTEGER, caduca REAL NOT NULL DEFAULT 0)")
for p in range(PARTICIONES):
    db.execute("INSERT OR IGNORE INTO avance (particion, siguiente) VALUES (?, 0)", (p,))


def alquilar(p):
    """Renueva la partición o la toma si su dueño ha desaparecido."""
    ahora = time.time()
    return db.execute("UPDATE avance SET dueno = ?, caduca = ? WHERE particion = ? AND (dueno = ? OR caduca < ?)",
                      (YO, ahora + ALQUILER, p, YO, ahora)).rowcount == 1


def procesar(p):
    siguiente = db.execute("SELECT siguiente FROM avance WHERE particion = ?", (p,)).fetchone()[0]
    with abrir(f"http://127.0.0.1:8200/?particion={p}&desde={siguiente}", timeout=5) as r:
        lote = json.load(r)
    if not lote:
        return 0
    db.execute("BEGIN IMMEDIATE")
    try:
        for _, clave, valor in lote:
            db.execute("INSERT INTO totales VALUES (?, ?) ON CONFLICT (clave) DO UPDATE SET suma = suma + excluded.suma",
                       (clave, valor))
        cambiadas = db.execute("UPDATE avance SET siguiente = ? WHERE particion = ? AND siguiente = ? AND dueno = ?",
                               (lote[-1][0] + 1, p, siguiente, YO)).rowcount
        # Si otro se ha adelantado, no se guarda nada de este lote.
        db.execute("COMMIT" if cambiadas == 1 else "ROLLBACK")
    except BaseException:
        db.execute("ROLLBACK")
        raise
    return len(lote)


print("trabajador", YO, flush=True)
while True:
    hechos = 0
    for p in range(PARTICIONES):
        try:
            if alquilar(p):
                hechos += procesar(p)
        except OSError as error:
            print("el registro no responde:", error, flush=True)
    if not hechos:
        time.sleep(0.2)
`,
      orden:'python3 trabajador.py',
      comprueba:['Arranca dos, cada uno en su terminal. Este reparto es más simple que el del paso 3: el primero que llega se queda con todo y los demás esperan como suplentes. Cambiarlo por tu función `repartir` es una de las ampliaciones.'],
      prueba:()=>'python3 -m py_compile trabajador.py'},
    {t:'La prueba que importa',
      p:['Envía 20.000 eventos y espera a que se procesen. Mientras corre, mata trabajadores sin miramientos y arranca otros. Al final compara el total guardado con lo que se envió.'],
      archivo:'examen.py',
      src:String.raw`import collections
import json
import random
import sqlite3
import sys
import time
import urllib.request

N = int(sys.argv[1]) if len(sys.argv) > 1 else 20000
abrir = urllib.request.build_opener(urllib.request.ProxyHandler({})).open
azar, enviados = random.Random(5), collections.Counter()


def totales():
    try:
        with sqlite3.connect("totales.db", timeout=10) as db:
            return collections.Counter(dict(db.execute("SELECT clave, suma FROM totales")))
    except sqlite3.OperationalError:
        return collections.Counter()


antes = totales()
for _ in range(N // 100):
    lote = [[f"estacion{azar.randrange(40)}", 1] for _ in range(100)]
    peticion = urllib.request.Request("http://127.0.0.1:8200/", json.dumps(lote).encode())
    with abrir(peticion, timeout=10) as r:
        assert json.load(r)["guardados"] == 100
    enviados.update(clave for clave, _ in lote)
    time.sleep(0.01)
print("enviados", sum(enviados.values()), flush=True)
limite = time.time() + 30
while sum((totales() - antes).values()) < N and time.time() < limite:
    time.sleep(0.2)
time.sleep(1)  # margen para descubrir si algo se cuenta de más
contados = totales()
contados.subtract(antes)
print("contados", sum(contados.values()))
iguales = all(contados[k] == n for k, n in enviados.items())
print("CORRECTO" if iguales else "HAY DIFERENCIAS")
sys.exit(0 if iguales else 1)
`,
      orden:'python3 examen.py\n\n# en otra terminal, mientras corre, con el número que mostró un trabajador\nkill -9 12345',
      comprueba:['En Windows usa `taskkill /F /PID 12345`. Hazlo varias veces, con uno y con dos trabajadores vivos. Debe salir siempre `CORRECTO`. Después rompe el sistema a propósito: saca el `UPDATE avance` de la transacción, repite y mira cuánto se desvía.'],
      prueba:()=>`python3 registro.py reg > r.txt & p=$!; sleep 1; python3 trabajador.py > t1 & a=$!; sleep 0.3; python3 trabajador.py > t2 & b=$!; trap 'kill -9 $p $a $b 2>/dev/null || true' EXIT
python3 examen.py 20000 > e & q=$!; sleep 1; kill -9 $a; sleep 2; python3 trabajador.py > t1 & a=$!; sleep 1.5; kill -9 $b
wait $q || { cat e t1 t2; exit 1; }; cat e; grep -q CORRECTO e`}
  ],
  memoria:['Escribe el documento de diseño en dos páginas, como si otro equipo fuera a mantenerlo. Incluye el dibujo, qué garantiza la plataforma y qué no, y una tabla con cada fallo posible, lo que ocurre y cuánto tarda en recuperarse, con tiempos que hayas medido. Señala los puntos únicos de fallo que quedan: el registro y la base de totales están en una sola máquina.'],
  rubrica:[['Los cinco pasos pasan todas las pruebas con mi código',3],['He matado trabajadores durante el examen y el total es exacto',3],['He roto la transacción a propósito y medido el error',1],['El documento dice qué no garantiza la plataforma',2],['Sé explicar con un dibujo por qué el orden de dos operaciones pierde o repite',1]],
  seguir:['Usa `repartir` para que los trabajadores se dividan las particiones, con una tabla de trabajadores vivos.','Pon dos copias del registro y confirma solo cuando estén las dos. Usa `confirmados`.','Agrupa por tramos de cinco minutos con tu clase `Tramos` y guarda también los tardíos.','Rehaz el mismo examen con Kafka o Redpanda y busca allí tus cinco piezas.']
})
