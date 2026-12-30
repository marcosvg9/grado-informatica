dato('recuperacion',{
  titulo:'Plan de recuperación probado',
  ruta:'Ciberseguridad defensiva',
  horas:8,
  archivo:'recuperacion.py',
  resumen:'Un plan para volver a trabajar después de un cifrado malicioso, un borrado o una avería. Incluye el orden de restauración, la revisión de las copias y un simulacro cronometrado en tu ordenador.',
  requiere:['19.09','19.10','07.09'],
  encargo:[
    'Una clínica dental de doce personas hace copias cada noche en un disco conectado al servidor. Un lunes, el servidor y el disco amanecen cifrados. Nadie había probado nunca a restaurar. Tardan nueve días en volver a dar citas.',
    'Otra clínica te contrata para que no le pase lo mismo. No quiere otro programa de copias: quiere saber cuánto trabajo perdería, cuánto tardaría en volver y en qué orden tiene que levantar las cosas. Y quiere verlo probado.',
    {tabla:{cab:['Medida','Pregunta que responde'],filas:[['RPO','¿Cuántas horas de datos aceptas perder?'],['RTO','¿Cuántas horas aceptas estar sin el servicio?']]}},
    {nota:'Todo el simulacro usa datos inventados dentro de una carpeta que creas para él. No lo ejecutes sobre archivos tuyos.'}
  ],
  decision:{
    p:['La clínica tiene dinero para una sola mejora: copias cada hora en lugar de cada noche, o una copia semanal en un disco que se desconecta y se guarda fuera. ¿Cuál compras primero?'],
    respuesta:['La copia desconectada. Las copias cada hora reducen lo que pierdes en una avería, pero si siguen en un disco conectado, quien cifre el servidor cifrará también todas las copias, sean una o veinticuatro. Pasarías de perder un día a perderlo todo.','Con la copia semanal pierdes como mucho siete días, que duele y se puede soportar. El siguiente paso, cuando haya presupuesto, es acortar ese plazo con una copia remota que no se pueda borrar ni modificar durante un tiempo.']
  },
  pasos:[
    {t:'En qué orden se levanta todo',fichas:['03.08','11.10','19.10'],
      p:['La agenda necesita la base de datos, y la base de datos necesita la red. Restaurarlas al revés es perder el tiempo. Cada sistema tiene un nombre, un RTO en horas y una lista de los sistemas que necesita.',
        'Escribe `orden(sistemas)`. En cada momento, de los sistemas que ya tienen listo lo que necesitan, elige el de menor RTO y, si empatan, el primero por orden alfabético. Si hay un círculo de dependencias o falta un sistema en el inventario, lanza `ValueError`.',
        'Escribe también `incoherentes(sistemas)`: los nombres de los que prometen volver antes que algo que necesitan.'],
      plantilla:String.raw`CLINICA = {
    "red": {"rto": 2, "necesita": []},
    "base": {"rto": 4, "necesita": ["red"]},
    "agenda": {"rto": 4, "necesita": ["base"]},
    "correo": {"rto": 24, "necesita": ["red"]},
    "radiografias": {"rto": 8, "necesita": ["red", "base"]},
}


def orden(sistemas):
    return []


def incoherentes(sistemas):
    return None


def falla(funcion, *datos):
    try:
        funcion(*datos)
    except ValueError:
        return True
    return False
`,
      solucion:String.raw`CLINICA = {
    "red": {"rto": 2, "necesita": []},
    "base": {"rto": 4, "necesita": ["red"]},
    "agenda": {"rto": 4, "necesita": ["base"]},
    "correo": {"rto": 24, "necesita": ["red"]},
    "radiografias": {"rto": 8, "necesita": ["red", "base"]},
}


def orden(sistemas):
    hechos = []
    while len(hechos) < len(sistemas):
        listos = [n for n, s in sistemas.items()
                  if n not in hechos and all(x in hechos for x in s["necesita"])]
        if not listos:
            raise ValueError("dependencia circular o sistema sin inventariar")
        hechos.append(min(listos, key=lambda n: (sistemas[n]["rto"], n)))
    return hechos


def incoherentes(sistemas):
    return sorted(n for n, s in sistemas.items()
                  if any(sistemas[x]["rto"] > s["rto"] for x in s["necesita"]))


def falla(funcion, *datos):
    try:
        funcion(*datos)
    except ValueError:
        return True
    return False
`,
      casos:[
        ['orden(CLINICA)','["red", "base", "agenda", "radiografias", "correo"]'],['orden({})','[]'],
        ['falla(orden, {"a": {"rto": 1, "necesita": ["b"]}, "b": {"rto": 1, "necesita": ["a"]}})','True'],
        ['falla(orden, {"a": {"rto": 1, "necesita": ["z"]}})','True'],['incoherentes(CLINICA)','[]'],
        ['incoherentes({"web": {"rto": 1, "necesita": ["base"]}, "base": {"rto": 6, "necesita": []}})','["web"]']],
      pista:'Repite: reúne los que tienen todas sus dependencias hechas, elige uno y añádelo. Si no hay ninguno y aún faltan, no se puede continuar.',
      comentario:'Es un orden topológico con prioridad. El segundo resultado suele sorprender: muchas empresas prometen la web en una hora sin darse cuenta de que depende de una base de datos que tarda seis.'},
    {t:'Revisar dónde están las copias',fichas:['19.10','19.01'],
      p:['La regla 3-2-1 pide tres ejemplares de los datos, contando el original, en dos tipos de soporte y uno en otro lugar. Contra un cifrado malicioso se añade una condición: que uno no se pueda modificar desde el equipo afectado.',
        'Escribe `revisar(ejemplares)`, que devuelve la lista de fallos en este orden: `"menos de 3 ejemplares"`, `"un solo tipo de soporte"`, `"todo en el mismo lugar"`, `"todo se puede modificar"`.'],
      plantilla:String.raw`ANTES = [
    {"soporte": "servidor", "lugar": "clinica", "aislado": False},
    {"soporte": "disco", "lugar": "clinica", "aislado": False},
]


def revisar(ejemplares):
    return None
`,
      solucion:String.raw`ANTES = [
    {"soporte": "servidor", "lugar": "clinica", "aislado": False},
    {"soporte": "disco", "lugar": "clinica", "aislado": False},
]


def revisar(ejemplares):
    pruebas = [
        (len(ejemplares) >= 3, "menos de 3 ejemplares"),
        (len({e["soporte"] for e in ejemplares}) >= 2, "un solo tipo de soporte"),
        (len({e["lugar"] for e in ejemplares}) >= 2, "todo en el mismo lugar"),
        (any(e["aislado"] for e in ejemplares), "todo se puede modificar"),
    ]
    return [fallo for bien, fallo in pruebas if not bien]
`,
      casos:[
        ['revisar(ANTES)','["menos de 3 ejemplares", "todo en el mismo lugar", "todo se puede modificar"]'],
        ['revisar(ANTES + [{"soporte": "disco", "lugar": "casa", "aislado": True}])','[]'],
        ['revisar(ANTES + [{"soporte": "nube", "lugar": "remoto", "aislado": False}])','["todo se puede modificar"]'],
        ['len(revisar([]))','4']],
      pista:'Un conjunto cuenta valores distintos: `len({e["lugar"] for e in ejemplares})`.',
      comentario:'La tercera prueba es la situación más común hoy: hay copia en la nube, pero se sincroniza sola. Si el equipo cifra sus archivos, la nube recibe los archivos cifrados. Sincronizar no es hacer una copia.'},
    {t:'Qué copias conservar',fichas:['07.09','12.08'],
      p:['Guardarlo todo no cabe, y guardar solo las últimas es peligroso: un fallo puede tardar semanas en descubrirse. Se conservan las `d` copias más recientes, la última de cada una de las `s` semanas más recientes y la última de cada uno de los `m` meses más recientes.',
        'Escribe `conservar(fechas, d, s, m)`. Recibe fechas como `"2026-03-02"`, una por día, y devuelve las que se quedan, de la más antigua a la más reciente. Cuentan solo las semanas y los meses en los que hay alguna copia.',
        'La función `semana` ya está hecha: da el mismo número a todos los días de lunes a domingo.'],
      plantilla:String.raw`import datetime


def semana(fecha):
    a, m, d = [int(x) for x in fecha.split("-")]
    return (datetime.date(a, m, d).toordinal() - 1) // 7


def conservar(fechas, d, s, m):
    return []


MARZO = [f"2026-03-{dia:02d}" for dia in range(1, 32)]
`,
      solucion:String.raw`import datetime


def semana(fecha):
    a, m, d = [int(x) for x in fecha.split("-")]
    return (datetime.date(a, m, d).toordinal() - 1) // 7


def ultimas(fechas, grupo, cuantos):
    """La última fecha de cada uno de los grupos más recientes."""
    ultima = {}
    for f in sorted(fechas):
        ultima[grupo(f)] = f
    return sorted(ultima.values(), reverse=True)[:cuantos]


def conservar(fechas, d, s, m):
    quedan = set(ultimas(fechas, lambda f: f, d))
    quedan.update(ultimas(fechas, semana, s))
    quedan.update(ultimas(fechas, lambda f: f[:7], m))
    return sorted(quedan)


MARZO = [f"2026-03-{dia:02d}" for dia in range(1, 32)]
`,
      casos:[
        ['conservar(MARZO, 3, 0, 0)','["2026-03-29", "2026-03-30", "2026-03-31"]'],
        ['conservar(MARZO, 0, 3, 0)','["2026-03-22", "2026-03-29", "2026-03-31"]'],
        ['conservar(["2026-01-30", "2026-02-27"] + MARZO, 2, 2, 3)','["2026-01-30", "2026-02-27", "2026-03-29", "2026-03-30", "2026-03-31"]'],
        ['conservar(["2026-03-02"], 7, 4, 12)','["2026-03-02"]'],['conservar([], 7, 4, 12)','[]']],
      pista:'Las tres reglas son la misma con distinto grupo: el día, la semana o el mes. Escribe una función que reciba cómo agrupar.',
      comentario:'Una misma copia puede cumplir varias reglas, y por eso se usa un conjunto. Antes de borrar de verdad, imprime la lista de lo que se borraría y revísala: es la clase de función en la que un signo cambiado sale carísimo.'},
    {t:'Detectar que algo va mal',fichas:['26.08','19.09'],
      p:['Un manifiesto es una lista de archivos con su huella SHA-256. Comparar el de ayer con el de hoy dice qué ha cambiado. Escribe `comparar(antes, ahora)`, que recibe dos diccionarios `{ruta: huella}` y devuelve un diccionario con las listas ordenadas `faltan`, `cambian` y `nuevos`.',
        'Después escribe `sospechoso(antes, ahora, limite)`: verdadero si la parte de archivos de ayer que faltan o cambian supera el límite. Un cifrado masivo toca casi todo de golpe, algo que el trabajo normal no hace.'],
      plantilla:String.raw`def comparar(antes, ahora):
    return {}


def sospechoso(antes, ahora, limite=0.3):
    return None
`,
      solucion:String.raw`def comparar(antes, ahora):
    return {
        "faltan": sorted(r for r in antes if r not in ahora),
        "cambian": sorted(r for r in antes if r in ahora and ahora[r] != antes[r]),
        "nuevos": sorted(r for r in ahora if r not in antes),
    }


def sospechoso(antes, ahora, limite=0.3):
    if not antes:
        return False
    d = comparar(antes, ahora)
    return (len(d["faltan"]) + len(d["cambian"])) / len(antes) > limite
`,
      casos:[
        ['comparar({"a": "1", "b": "2"}, {"a": "1", "b": "3", "c": "4"})','{"faltan": [], "cambian": ["b"], "nuevos": ["c"]}'],
        ['comparar({"a": "1"}, {"a.cifrado": "9"})','{"faltan": ["a"], "cambian": [], "nuevos": ["a.cifrado"]}'],
        ['sospechoso({"a": "1", "b": "2"}, {"a.x": "9", "b.x": "8"})','True'],['sospechoso({"a": "1", "b": "2", "c": "3", "d": "4"}, {"a": "0", "b": "2", "c": "3", "d": "4"})','False'],
        ['sospechoso({}, {"a": "1"})','False'],['sospechoso({"a": "1"}, {"a": "1", "b": "2"})','False']],
      pista:'Los archivos nuevos no cuentan para la sospecha, pero un archivo renombrado aparece dos veces: como nuevo y como ausente.',
      comentario:'El aviso tiene que parar la rotación. Si la copia de esta noche contiene archivos cifrados y la rotación borra la más antigua, cada noche pierdes una copia buena. También habrá falsas alarmas, por ejemplo al reorganizar carpetas, y alguien tendrá que mirarlas.'},
    {t:'Elegir qué restaurar',fichas:['18.03','19.10'],
      p:['Las copias completas contienen todo. Las incrementales, solo lo que cambió desde la anterior, así que dependen de toda la cadena. Cada copia tiene `hora`, `tipo` y `sana`, según si se pudo verificar.',
        'Escribe `cadena(copias, limite)`. Devuelve las horas de las copias que hay que restaurar, en orden, para llegar al momento más reciente sin pasar de `limite`. Parte de una completa sana y añade las incrementales siguientes hasta la primera dañada o hasta la próxima completa. Si dos caminos llegan a la misma hora, elige el de menos copias. Si no hay ninguna completa sana, devuelve `[]`.'],
      plantilla:String.raw`def cadena(copias, limite):
    return None


def copias(texto):
    """'C0 I6 I12x' son una completa y dos incrementales; x marca una copia dañada."""
    salida = []
    for t in texto.split():
        salida.append({"tipo": t[0], "hora": int(t[1:].strip("x")), "sana": not t.endswith("x")})
    return salida
`,
      solucion:String.raw`def cadena(copias, limite):
    posibles, actual = [], []
    for c in sorted(copias, key=lambda c: c["hora"]):
        if c["hora"] > limite:
            break
        if c["tipo"] == "C":
            # Una completa dañada también corta: las siguientes dependen de ella.
            actual = [c["hora"]] if c["sana"] else []
        elif actual:
            actual = actual + [c["hora"]] if c["sana"] else []
        if actual:
            posibles.append(actual)
    return max(posibles, key=lambda p: (p[-1], -len(p))) if posibles else []


def copias(texto):
    """'C0 I6 I12x' son una completa y dos incrementales; x marca una copia dañada."""
    salida = []
    for t in texto.split():
        salida.append({"tipo": t[0], "hora": int(t[1:].strip("x")), "sana": not t.endswith("x")})
    return salida
`,
      casos:[
        ['cadena(copias("C0 I6 I12 I18"), 13)','[0, 6, 12]'],['cadena(copias("C0 I6x I12 I18"), 20)','[0]'],
        ['cadena(copias("C0 I6 C12 I18"), 20)','[12, 18]'],['cadena(copias("C0 I6 C12x I18"), 20)','[0, 6]'],
        ['cadena(copias("C0x I6"), 20)','[]'],['cadena(copias("C10"), 5)','[]']],
      pista:'Recorre las copias por hora y mantén la cadena actual. Una dañada la vacía hasta la próxima completa. Guarda cada cadena válida que vayas formando.',
      comentario:'En el segundo caso, una sola copia dañada a las 6 inutiliza las de las 12 y las 18, que están perfectas. Las cadenas largas ahorran espacio y añaden fragilidad. Por eso conviene una completa cada pocos días y verificar todas, no solo la última.'}
  ],
  demo:{
    p:['Un incidente completo: el cifrado empieza a la hora 52 y nadie lo ve hasta la 61. Cambia las copias y mira cuánto trabajo se pierde.'],
    src:String.raw`historial = copias("C0 I12 I24 C36 I48 I60")
inicio_ataque, deteccion = 52, 61
elegidas = cadena(historial, inicio_ataque)
print("Copias que se restauran:", elegidas)
print("Trabajo perdido (horas):", deteccion - elegidas[-1])

reloj = 0
for nombre, horas in zip(orden(CLINICA), [1, 2, 0.5, 3, 1]):
    reloj += horas
    objetivo = CLINICA[nombre]["rto"]
    print(f"{nombre:<13} listo a las {reloj:4.1f} h, objetivo {objetivo:>2} h: {'bien' if reloj <= objetivo else 'TARDE'}")
`,
    observa:['La copia de la hora 60 está sana según su huella, pero contiene archivos ya cifrados. Por eso el límite es el inicio del ataque y no el momento en que se descubre. Averiguar ese inicio es una parte del trabajo que ningún programa hace solo.']
  },
  ordenador:[
    {t:'Copiar, verificar y restaurar',
      p:['Este programa guarda copias completas comprimidas junto a su manifiesto. La restauración se niega a tocar una carpeta que ya tenga contenido y verifica cada archivo al terminar.'],
      archivo:'copiar.py',
      src:String.raw`import hashlib
import json
import sys
import tarfile
import time
from pathlib import Path

from recuperacion import comparar, sospechoso


def manifiesto(carpeta):
    return {str(f.relative_to(carpeta)): hashlib.sha256(f.read_bytes()).hexdigest()
            for f in sorted(carpeta.rglob("*")) if f.is_file()}


def listas(almacen):
    return sorted(almacen.glob("*.json"))


def copiar(origen, almacen):
    almacen.mkdir(exist_ok=True)
    ahora = manifiesto(origen)
    if listas(almacen) and sospechoso(json.loads(listas(almacen)[-1].read_text()), ahora):
        sys.exit("ALTO: ha cambiado demasiado desde la última copia. Revísalo antes de continuar.")
    nombre = str(time.time_ns())
    with tarfile.open(almacen / f"{nombre}.tar.gz", "w:gz") as tar:
        tar.add(origen, arcname=".")
    # El manifiesto se escribe al final: sin él, la copia se considera incompleta.
    (almacen / f"{nombre}.json").write_text(json.dumps(ahora))
    print("copia", nombre, "con", len(ahora), "archivos")


def restaurar(almacen, destino):
    if destino.exists() and any(destino.iterdir()):
        sys.exit("El destino no está vacío")
    for lista in reversed(listas(almacen)):
        try:
            with tarfile.open(lista.with_suffix(".tar.gz")) as tar:
                tar.extractall(destino, filter="data")
        except (OSError, EOFError, tarfile.TarError) as error:
            sys.exit(f"La copia {lista.stem} está dañada ({type(error).__name__}). Vacía el destino, apártala y repite.")
        diferencias = comparar(json.loads(lista.read_text()), manifiesto(destino))
        if any(diferencias.values()):
            sys.exit(f"La copia {lista.stem} no coincide con su manifiesto: {diferencias}")
        print("restaurada y verificada", lista.stem)
        return
    sys.exit("No hay copias completas")


if __name__ == "__main__":
    if len(sys.argv) != 4 or sys.argv[1] not in ("copiar", "restaurar"):
        sys.exit("Uso: copiar.py copiar ORIGEN ALMACEN | copiar.py restaurar ALMACEN DESTINO")
    {"copiar": copiar, "restaurar": restaurar}[sys.argv[1]](Path(sys.argv[2]), Path(sys.argv[3]))
`,
      comprueba:['Necesita una versión de Python con el parámetro `filter` de `tarfile`, que impide que un archivo comprimido escriba fuera del destino. Está en Python 3.12 y en las últimas revisiones de las anteriores.'],
      prueba:()=>`mkdir o; echo hola > o/a; python3 copiar.py copiar o al; python3 copiar.py restaurar al de; diff -r o de
if python3 copiar.py restaurar al de; then exit 1; fi
f=$(ls al/*.tar.gz); head -c 40 $f > t; mv t $f; if python3 copiar.py restaurar al d2 2> e; then exit 1; fi; grep -q dañada e`},
    {t:'El simulacro',
      p:['El programa crea una clínica de mentira en una carpeta nueva, hace una copia, destroza los datos y cronometra la vuelta. Lo ejecutas entero con una orden.'],
      archivo:'simulacro.py',
      src:String.raw`import subprocess
import sys
import tempfile
import time
from pathlib import Path


def ejecutar(*datos):
    r = subprocess.run([sys.executable, "copiar.py", *map(str, datos)], capture_output=True, text=True)
    print("  ", (r.stdout + r.stderr).strip())
    return r.returncode


with tempfile.TemporaryDirectory() as carpeta:
    raiz = Path(carpeta)
    datos, almacen, nuevo = raiz / "datos", raiz / "almacen", raiz / "nuevo"
    datos.mkdir()
    for i in range(300):
        (datos / f"paciente{i:03d}.txt").write_text(f"Ficha inventada {i}\n" * 200)
    print("1. Copia normal")
    assert ejecutar("copiar", datos, almacen) == 0
    print("2. Se dañan todos los archivos")
    for f in datos.iterdir():
        f.write_bytes(bytes(255 - b for b in f.read_bytes()))
    print("3. La copia de la noche tiene que negarse")
    assert ejecutar("copiar", datos, almacen) != 0
    print("4. Restauración en un sitio limpio")
    inicio = time.perf_counter()
    assert ejecutar("restaurar", almacen, nuevo) == 0
    print(f"   {time.perf_counter() - inicio:.2f} segundos")
    assert (nuevo / "paciente007.txt").read_text().startswith("Ficha inventada 7")
    print("Simulacro superado")
`,
      orden:'python3 simulacro.py',
      comprueba:['Repítelo con 3.000 archivos y calcula cuánto tardaría con el volumen real de una clínica. A ese tiempo hay que sumar conseguir otro equipo, instalar el sistema y cambiar todas las contraseñas, que suele ser la parte más larga.'],
      prueba:()=>'python3 simulacro.py > s; grep -q superado s'}
  ],
  memoria:['Escribe el plan que la clínica imprimirá en papel, porque el día del incidente los ordenadores no funcionarán. Una página: a quién se llama primero, qué se desconecta y qué no se apaga, en qué orden se levantan los sistemas, dónde está la copia aislada y quién tiene la clave. Añade una tabla con el RPO y el RTO prometidos y los medidos en tu simulacro.'],
  rubrica:[['Los cinco pasos pasan todas las pruebas con mi código',3],['El simulacro termina bien en mi ordenador y tengo su tiempo',2],['He probado a restaurar una copia dañada y el programa lo dice',2],['El plan cabe en una página y se entiende sin saber informática',2],['He dado el plan a otra persona y ha sabido qué hacer primero',1]],
  seguir:['Cifra las copias con una herramienta contrastada y decide dónde guardas la clave. Repasa [[19.05]] y [[19.07]].','Añade copias incrementales a `copiar.py` y usa `cadena` para restaurarlas.','Organiza un simulacro de mesa: cuenta el incidente por fases a tres personas y anota qué dudas aparecen.','Haz una restauración real de tus propias fotos en otra carpeta y comprueba diez al azar.']
})
