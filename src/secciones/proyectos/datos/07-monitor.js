dato('monitor',{
  titulo:'Servicio de monitorización',
  ruta:'Sistemas y redes',
  horas:8,
  archivo:'monitor.py',
  resumen:'Un vigilante que comprueba servicios de red, distingue un tropiezo de una caída, calcula la disponibilidad y avisa una vez de la causa en lugar de veinte de los síntomas.',
  requiere:['08.06','08.08','18.02','18.10'],
  encargo:[
    'Una cooperativa tiene seis servicios en dos máquinas. El sistema de avisos actual manda un mensaje cada vez que una comprobación falla. El mes pasado mandó 340. La noche en que de verdad se cayó la base de datos, nadie miró el teléfono.',
    'Quieren un vigilante en el que se pueda confiar: que avise poco, que avise a tiempo y que diga cuál es el problema. Además prometieron a sus clientes una disponibilidad del 99,5 % al mes y no saben si la cumplen.',
    {tabla:{cab:['Entrega','Qué cumple'],filas:[['Vigilante','Comprueba, decide el estado y avisa solo en los cambios'],['Informe','Disponibilidad del mes y margen que queda'],['Página de estado','Se puede leer desde el móvil de guardia']]}}
  ],
  decision:{
    p:['Compruebas cada 30 segundos. ¿Cuántos fallos seguidos esperas antes de despertar a alguien? Escribe un número, cuánto tardarás como mucho en avisar y qué ganas con esperar.'],
    respuesta:['Con tres fallos seguidos y una comprobación cada 30 segundos, el aviso llega entre 60 y 90 segundos después de la caída, más lo que tarde en agotarse cada intento. A cambio, un paquete perdido o un reinicio de cinco segundos no despierta a nadie.','El número depende del servicio. En un cobro con tarjeta, un minuto y medio es mucho y compensa comprobar más a menudo. En una web interna de noche, diez minutos son razonables. Lo que no tiene sentido es usar un valor sin saber qué retraso supone.']
  },
  pasos:[
    {t:'Resumir los tiempos de respuesta',fichas:['04.01','18.10'],
      p:['La media esconde a quien peor lo pasa: con 98 respuestas de 10 ms y dos de 3.000 ms, la media sale 70 ms y nadie ha esperado 70 ms. Se usan percentiles. El p95 es el valor que no superan el 95 % de las respuestas.',
        'Escribe `percentil(tiempos, p)` por el método del rango más cercano: ordena y toma el valor en la posición `p · n / 100` redondeada hacia arriba, contando desde 1. Una lista vacía devuelve `None`.'],
      plantilla:String.raw`def percentil(tiempos, p):
    return None
`,
      solucion:String.raw`def percentil(tiempos, p):
    if not tiempos:
        return None
    posicion = -(-p * len(tiempos) // 100)
    return sorted(tiempos)[max(1, posicion) - 1]
`,
      casos:[
        ['percentil([30, 10, 20, 40], 50)','20'],['percentil([30, 10, 20, 40], 95)','40'],['percentil([10] * 98 + [3000] * 2, 95)','10'],['percentil([10] * 98 + [3000] * 2, 99)','3000'],
        ['percentil([7], 1)','7'],['percentil([], 95)','None'],['percentil(list(range(1, 101)), 95)','95']],
      pista:'`-(-a // b)` divide enteros redondeando hacia arriba. Evita `math.ceil(0.95 * n)`: el decimal puede quedar un poco por encima del entero y sumar uno de más.',
      comentario:'No se pueden promediar percentiles. El p95 del día no es la media de los p95 de cada hora: hay que volver a los tiempos originales. Es un error muy frecuente en paneles.'},
    {t:'Decidir si está caído',fichas:['05.10','18.02'],
      p:['Escribe la clase `Vigilante(caer=3, volver=2)`. Empieza en estado `"bien"`. Con `anotar(ok)` recibe una comprobación y devuelve `"caido"` o `"recuperado"` solo en el momento del cambio, y `None` el resto de las veces.',
        {lista:['Pasa a `"caido"` tras `caer` fallos seguidos.','Vuelve a `"bien"` tras `volver` aciertos seguidos.','Un resultado contrario pone la cuenta a cero.']}],
      plantilla:String.raw`class Vigilante:
    def __init__(self, caer=3, volver=2):
        self.caer, self.volver = caer, volver
        self.estado = "bien"
        self.seguidos = 0

    def anotar(self, ok):
        return None


def historia(texto, caer=3, volver=2):
    """'..xxx' son dos aciertos y tres fallos. Devuelve los cambios con su posición."""
    v = Vigilante(caer, volver)
    cambios = [(i, v.anotar(c == ".")) for i, c in enumerate(texto)]
    return [(i, c) for i, c in cambios if c]
`,
      solucion:String.raw`class Vigilante:
    def __init__(self, caer=3, volver=2):
        self.caer, self.volver = caer, volver
        self.estado = "bien"
        self.seguidos = 0

    def anotar(self, ok):
        if ok == (self.estado == "bien"):
            self.seguidos = 0
            return None
        self.seguidos += 1
        if self.seguidos < (self.caer if self.estado == "bien" else self.volver):
            return None
        self.seguidos = 0
        self.estado = "caido" if self.estado == "bien" else "bien"
        return "caido" if self.estado == "caido" else "recuperado"


def historia(texto, caer=3, volver=2):
    """'..xxx' son dos aciertos y tres fallos. Devuelve los cambios con su posición."""
    v = Vigilante(caer, volver)
    cambios = [(i, v.anotar(c == ".")) for i, c in enumerate(texto)]
    return [(i, c) for i, c in cambios if c]
`,
      casos:[
        ['historia("..xxx..")','[(4, "caido"), (6, "recuperado")]'],['historia("x.xx.xx.")','[]'],['historia("xxxxxxxx")','[(2, "caido")]'],
        ['historia("xxx.x.x..")','[(2, "caido"), (8, "recuperado")]'],['historia("x.", 1, 1)','[(0, "caido"), (1, "recuperado")]'],['historia("")','[]']],
      pista:'Solo cuentan los resultados que contradicen el estado actual. Los que lo confirman ponen la cuenta a cero.',
      comentario:'Los dos umbrales distintos evitan el parpadeo: un servicio que va y viene se queda en `caido` hasta que demuestra que ha vuelto. Se llama histéresis, y es lo mismo que hace un termostato.'},
    {t:'Calcular la disponibilidad',fichas:['07.05','18.10'],
      p:['Una caída es un par `(inicio, fin)` en minutos. Dos servicios pueden caer a la vez y sus intervalos se solapan: si sumas las dos duraciones, cuentas dos veces el mismo minuto.',
        'Escribe `minutos_caidos(caidas, desde, hasta)`, que une los solapes y recorta lo que quede fuera del periodo, y `disponibilidad(caidas, desde, hasta)`, que devuelve el porcentaje de tiempo en funcionamiento.'],
      plantilla:String.raw`def minutos_caidos(caidas, desde, hasta):
    return None


def disponibilidad(caidas, desde, hasta):
    return None
`,
      solucion:String.raw`def minutos_caidos(caidas, desde, hasta):
    total, cubierto = 0, desde
    for inicio, fin in sorted(caidas):
        inicio, fin = max(inicio, cubierto), min(fin, hasta)
        if fin > inicio:
            total += fin - inicio
            cubierto = fin
    return total


def disponibilidad(caidas, desde, hasta):
    return 100 * (1 - minutos_caidos(caidas, desde, hasta) / (hasta - desde))
`,
      casos:[
        ['minutos_caidos([(10, 20), (15, 30)], 0, 100)','20'],['minutos_caidos([(10, 40), (15, 20)], 0, 100)','30'],['minutos_caidos([(50, 60), (0, 10)], 5, 55)','10'],
        ['minutos_caidos([(200, 300)], 0, 100)','0'],['minutos_caidos([], 0, 100)','0'],['disponibilidad([(10, 20)], 0, 100)','90'],['disponibilidad([], 0, 100)','100']],
      pista:'Ordena por inicio y recuerda hasta qué minuto has contado ya. Cada caída solo aporta lo que pase de ese minuto.',
      comentario:'El segundo caso es una caída dentro de otra. Si actualizaras el límite con el final de la pequeña, los minutos siguientes se contarían dos veces.'},
    {t:'Cuánto margen queda',fichas:['18.10','29.07'],
      p:['Prometer el 99,5 % es aceptar un 0,5 % de fallos. En un mes de 30 días son 216 minutos. Ese margen se gasta con las averías y también con los cambios que salen mal.',
        'Escribe `margen(objetivo, periodo, caido)`, que devuelve los minutos que quedan (negativos si te has pasado), y `ritmo(objetivo, transcurrido, caido)`, que compara lo gastado con lo que tocaría a estas alturas. Un ritmo de 1 agota el margen justo al final; con 2 se agota a la mitad.'],
      plantilla:String.raw`def margen(objetivo, periodo, caido):
    return None


def ritmo(objetivo, transcurrido, caido):
    return None
`,
      solucion:String.raw`def margen(objetivo, periodo, caido):
    return periodo * (100 - objetivo) / 100 - caido


def ritmo(objetivo, transcurrido, caido):
    return caido / (transcurrido * (100 - objetivo) / 100)
`,
      casos:[
        ['margen(99.5, 30 * 24 * 60, 0)','216'],['margen(99.5, 30 * 24 * 60, 250)','-34'],['margen(99, 1000, 4)','6'],
        ['ritmo(99.5, 10 * 24 * 60, 72)','1'],['ritmo(99.5, 10 * 24 * 60, 144)','2'],['ritmo(99, 1000, 0)','0']],
      pista:'El margen total es la parte del periodo que has aceptado perder. El ritmo es lo gastado dividido entre el margen que corresponde al tiempo transcurrido.',
      comentario:'Este número sirve para decidir. Con mucho margen puedes publicar cambios con tranquilidad. Con el margen agotado, el equipo dedica la semana a la fiabilidad. Con un objetivo del 100 % no hay margen posible, y la división por cero te lo recuerda.'},
    {t:'Avisar de la causa',fichas:['03.08','12.06','19.09'],
      p:['Si cae la base de datos, caen también la web, la API y el panel. Un aviso basta. Escribe `causas(caidos, depende)`: de los servicios caídos, devuelve en orden alfabético los que no tienen ningún servicio caído del que dependan, ni directa ni indirectamente.',
        'Después escribe `mensaje(caidos, depende)`. Una línea por causa, con los servicios caídos que arrastra: `base (afecta a api, web)`. Si no arrastra a ninguno, solo el nombre.'],
      plantilla:String.raw`COOPERATIVA = {"web": ["api"], "api": ["base"], "panel": ["base"], "base": [], "correo": [], "copias": []}


def necesita(servicio, depende):
    """Todo lo que necesita un servicio, directa o indirectamente."""
    return set()


def causas(caidos, depende):
    return None


def mensaje(caidos, depende):
    return ""
`,
      solucion:String.raw`COOPERATIVA = {"web": ["api"], "api": ["base"], "panel": ["base"], "base": [], "correo": [], "copias": []}


def necesita(servicio, depende):
    """Todo lo que necesita un servicio, directa o indirectamente."""
    vistos, pendientes = set(), list(depende.get(servicio, []))
    while pendientes:
        s = pendientes.pop()
        if s not in vistos:
            vistos.add(s)
            pendientes.extend(depende.get(s, []))
    return vistos


def causas(caidos, depende):
    return sorted(c for c in caidos if not any(n in caidos for n in necesita(c, depende)))


def mensaje(caidos, depende):
    lineas = []
    for causa in causas(caidos, depende):
        afectados = sorted(c for c in caidos if causa in necesita(c, depende))
        lineas.append(causa + (" (afecta a " + ", ".join(afectados) + ")" if afectados else ""))
    return "\n".join(lineas)
`,
      casos:[
        ['necesita("web", COOPERATIVA)','{"api", "base"}'],['causas({"web", "api", "base"}, COOPERATIVA)','["base"]'],['causas({"web", "correo"}, COOPERATIVA)','["correo", "web"]'],
        ['causas({"web", "base"}, COOPERATIVA)','["base"]'],['causas(set(), COOPERATIVA)','[]'],
        ['mensaje({"web", "api", "base", "correo"}, COOPERATIVA)','"base (afecta a api, web)\\ncorreo"']],
      pista:'Recorre las dependencias con una lista de pendientes y un conjunto de vistos, como en un recorrido DFS.',
      comentario:'En el cuarto caso la API responde, pero la base y la web han caído. El programa culpa a la base, y es una suposición razonable, no una certeza. El mensaje debe ayudar a empezar a mirar, no cerrar la investigación.'}
  ],
  demo:{
    p:['Tres servicios durante doce comprobaciones, una cada 30 segundos. Un punto es un acierto y una `x`, un fallo. Alarga el tropiezo de `correo` hasta que provoque un aviso.'],
    src:String.raw`comprobaciones = {
    "base":   "...xxxxxx...",
    "api":    "...xxxxxxx..",
    "correo": ".x...x......",
}
vigilantes = {s: Vigilante() for s in comprobaciones}
avisado = ""
for i in range(12):
    for s, texto in comprobaciones.items():
        vigilantes[s].anotar(texto[i] == ".")
    caidos = {s for s, v in vigilantes.items() if v.estado == "caido"}
    aviso = mensaje(caidos, COOPERATIVA)
    if aviso != avisado:
        print(f"minuto {i / 2:.1f}: {aviso or 'todo recuperado'}")
        avisado = aviso

fallos = sum(t.count("x") for t in comprobaciones.values())
print("Comprobaciones fallidas:", fallos)
print(f"Margen del mes tras 90 minutos de caída: {margen(99.5, 43200, 90):.0f} minutos")
`,
    observa:['Quince fallos se quedan en tres mensajes. El segundo sobra: la base ya ha vuelto y la API está a punto de hacerlo. ¿Qué regla añadirías para no mandarlo?']
  },
  ordenador:[
    {t:'Sondas de verdad',
      p:['Hay dos tipos de comprobación. La de TCP solo mira si alguien acepta la conexión. La de HTTP pide una página y exige una respuesta 200 dentro del plazo. Un proceso bloqueado puede pasar la primera y fallar la segunda, así que usa HTTP siempre que puedas.'],
      archivo:'sondas.py',
      src:String.raw`import socket
import time
import urllib.error
import urllib.request

SIN_PROXY = urllib.request.build_opener(urllib.request.ProxyHandler({}))


def tcp(destino, plazo):
    maquina, puerto = destino.rsplit(":", 1)
    with socket.create_connection((maquina, int(puerto)), timeout=plazo):
        return True


def http(destino, plazo):
    with SIN_PROXY.open(destino, timeout=plazo) as respuesta:
        return respuesta.status == 200


def medir(destino, plazo=2):
    """Devuelve (ok, milisegundos, motivo)."""
    inicio = time.perf_counter()
    try:
        ok, motivo = (http if destino.startswith("http") else tcp)(destino, plazo), ""
    except urllib.error.HTTPError as error:
        ok, motivo = False, f"respuesta {error.code}"
    except OSError as error:
        ok, motivo = False, str(getattr(error, "reason", error)) or type(error).__name__
    return ok, (time.perf_counter() - inicio) * 1000, motivo
`,
      orden:`python3 -c "from sondas import medir; print(medir('127.0.0.1:9'))"`,
      comprueba:['En casi cualquier equipo nadie escucha en el puerto 9, así que debe salir `False` con un motivo como «Connection refused». Vigila solo máquinas tuyas o con permiso de su responsable.'],
      prueba:()=>`python3 -c "from sondas import medir; r = medir('127.0.0.1:9'); print(r); assert not r[0] and r[2]"`},
    {t:'El vigilante con su página',
      p:['Cada servicio se comprueba en su propio hilo, para que uno lento no retrase a los demás. La página de estado se sirve en el puerto 8100. Edita `SERVICIOS` con los tuyos.'],
      archivo:'vigilar.py',
      src:String.raw`import html
import sys
import threading
import time
from collections import deque
from http.server import BaseHTTPRequestHandler, HTTPServer

from monitor import Vigilante, mensaje, percentil
from sondas import medir

CADA = float(sys.argv[1]) if len(sys.argv) > 1 else 30
SERVICIOS = {"web": "http://127.0.0.1:8001/", "puerto": "127.0.0.1:8001"}
DEPENDE = {"web": ["puerto"], "puerto": []}

candado = threading.Lock()
vigilantes = {s: Vigilante() for s in SERVICIOS}
tiempos = {s: deque(maxlen=1000) for s in SERVICIOS}
motivos, avisado = {}, ""


def vigilar(servicio, destino):
    global avisado
    while True:
        ok, ms, motivo = medir(destino)
        with candado:
            if ok:
                tiempos[servicio].append(ms)
            motivos[servicio] = motivo
            vigilantes[servicio].anotar(ok)
            aviso = mensaje({s for s, v in vigilantes.items() if v.estado == "caido"}, DEPENDE)
            if aviso != avisado:
                print(time.strftime("%H:%M:%S"), aviso.replace("\n", " | ") or "todo recuperado", flush=True)
                avisado = aviso
        time.sleep(CADA)


class Estado(BaseHTTPRequestHandler):
    def do_GET(self):
        with candado:
            filas = "".join(
                f"<tr><td>{html.escape(s)}<td>{v.estado}<td>{percentil(tiempos[s], 95) or 0:.0f} ms"
                f"<td>{html.escape(motivos.get(s, ''))}" for s, v in vigilantes.items())
        cuerpo = ('<!doctype html><html lang="es"><meta charset="utf-8"><meta http-equiv="refresh" content="10">'
                  '<meta name="viewport" content="width=device-width"><title>Estado</title>'
                  '<style>body{font:18px system-ui;margin:1rem}td,th{padding:.5rem;text-align:left}</style>'
                  "<h1>Estado</h1><table><tr><th>Servicio<th>Estado<th>p95<th>Último fallo" + filas + "</table>").encode()
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(cuerpo)))
        self.end_headers()
        self.wfile.write(cuerpo)

    def log_message(self, *datos):
        pass


for nombre, destino in SERVICIOS.items():
    threading.Thread(target=vigilar, args=(nombre, destino), daemon=True).start()
print("Estado en http://localhost:8100", flush=True)
HTTPServer(("127.0.0.1", 8100), Estado).serve_forever()
`,
      orden:'python3 -m http.server 8001 --bind 127.0.0.1\n\n# en otra terminal\npython3 vigilar.py 2',
      comprueba:[{pasos:[['Provoca una caída','Para el servidor del puerto 8001 con Ctrl+C. Con comprobaciones cada 2 segundos, el aviso debe llegar en unos 5 segundos y nombrar solo `puerto`.'],['Provoca un tropiezo','Páralo y arráncalo enseguida. No debe llegar ningún aviso.'],['Recupera','Vuelve a arrancarlo y espera el mensaje de recuperación.']]},'Como cada servicio va en su hilo, a veces saldrá primero un aviso de `web` y al momento otro de `puerto`. Esperar unos segundos antes de avisar para reunir los fallos lo soluciona.'],
      prueba:()=>`mkdir w; python3 -m http.server 8001 --bind 127.0.0.1 -d w >/dev/null 2>&1 & a=$!
python3 vigilar.py 0.2 > s & b=$!; trap 'kill $b $a 2>/dev/null || true' EXIT; sleep 2
curl -s --noproxy 127.0.0.1 http://127.0.0.1:8100/ | grep -q '<td>bien'
kill $a; sleep 2; cat s; grep -q 'puerto (afecta a web)' s
python3 -m http.server 8001 --bind 127.0.0.1 -d w >/dev/null 2>&1 & a=$!; sleep 2; grep -q 'todo recuperado' s`}
  ],
  memoria:['Escribe la guía de guardia en una página. Para cada servicio: qué significa que esté caído, qué se mira primero y a quién se llama si no se arregla en veinte minutos. Añade el objetivo de disponibilidad, los minutos de margen al mes y qué hará el equipo cuando se agote.'],
  rubrica:[['Los cinco pasos pasan todas las pruebas con mi código',3],['He provocado una caída y ha llegado un solo aviso con la causa',3],['He medido el tiempo entre la caída y el aviso',1],['La guía dice qué hacer, no solo qué ha fallado',2],['Sé calcular de memoria el margen de un 99,5 % mensual',1]],
  seguir:['Vigila al vigilante: si se para, nadie lo sabrá. Haz que otra máquina compruebe su página.','Guarda los cambios de estado en un archivo y calcula la disponibilidad real de una semana.','Avisa cuando a un certificado le queden menos de quince días. Mira [[19.06]].','Instala Prometheus o Uptime Kuma en tu equipo y busca dónde está cada una de tus cinco piezas.']
})
