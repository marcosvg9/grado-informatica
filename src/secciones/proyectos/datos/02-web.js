dato('web',{
  titulo:'Web con usuarios y base de datos',
  ruta:'Desarrollo full stack',
  horas:10,
  archivo:'nucleo.py',
  resumen:'Una web de notas con registro, inicio de sesión y permisos. Escribes sin framework las piezas que un framework hace por ti: rutas, formularios, plantillas seguras y control de acceso.',
  requiere:['15.04','16.01','16.08','16.09','19.04'],
  encargo:[
    'Una asociación de barrio quiere un tablón de notas en su web. Cada persona tiene su cuenta, escribe notas y decide si son privadas o las ve todo el mundo. La versión anterior la hizo un voluntario y acabó mal: cambiando el número de la dirección, cualquiera leía las notas privadas de los demás.',
    'Te piden una web pequeña en la que eso no pueda pasar. Vas a escribirla sin instalar nada, para ver qué hace cada pieza. Cuando luego uses Flask, Django o Express, reconocerás todas las partes.',
    {pasos:[['El núcleo, en la página','Funciones que reciben datos y devuelven datos. No saben nada de la red, y por eso se prueban en milisegundos.'],['El servidor, en tu ordenador','Un proceso que escucha peticiones, llama al núcleo y guarda en SQLite.']]}
  ],
  decision:{
    p:['Alguien pide `/notas/7`, que existe pero es privada y de otra persona. ¿Qué responde el servidor: 403 (prohibido) o 404 (no existe)? Escribe qué aprende un curioso con cada respuesta.'],
    respuesta:['Las dos impiden leer la nota. La diferencia es lo que cuentan: con un 403 confirmas que la nota 7 existe, y probando números cualquiera puede saber cuántas notas privadas hay. Con un 404 la respuesta es la misma para lo que no existe y para lo que no puedes ver.','Este proyecto responde 404. El inconveniente es que un usuario legítimo que ha entrado con otra cuenta no entiende por qué ha «desaparecido» su nota. En una herramienta interna, donde todos saben qué hay, un 403 con un mensaje útil puede ser mejor.']
  },
  pasos:[
    {t:'Plantillas que no ejecutan lo que escribe el usuario',fichas:['16.01','19.08'],
      p:['Si una nota contiene `<script>` y la insertas tal cual en la página, el navegador de quien la lea ejecutará ese código. Se llama XSS y se evita convirtiendo los caracteres especiales al escribir el HTML.',
        'Escribe `escapar(texto)`, que cambia `&`, `<`, `>`, `"` y `\'` por `&amp;`, `&lt;`, `&gt;`, `&quot;` y `&#39;`. Después escribe `rellenar(plantilla, datos)`, que sustituye cada `{{nombre}}` por su valor ya escapado.'],
      plantilla:String.raw`def escapar(texto):
    return texto


def rellenar(plantilla, datos):
    # cambia cada {{clave}} por el valor escapado
    return plantilla
`,
      solucion:String.raw`def escapar(texto):
    texto = str(texto)
    for malo, bueno in [("&", "&amp;"), ("<", "&lt;"), (">", "&gt;"),
                        ('"', "&quot;"), ("'", "&#39;")]:
        texto = texto.replace(malo, bueno)
    return texto


def rellenar(plantilla, datos):
    trozos = plantilla.split("{{")
    salida = [trozos[0]]
    for trozo in trozos[1:]:
        clave, _, resto = trozo.partition("}}")
        salida.append(escapar(datos[clave.strip()]) + resto)
    return "".join(salida)
`,
      casos:[
        ['escapar("<b>")','"&lt;b&gt;"'],['escapar("a & b")','"a &amp; b"'],['escapar("&lt;")','"&amp;lt;"'],
        ['rellenar("<p>{{texto}}</p>", {"texto": "<script>"})','"<p>&lt;script&gt;</p>"'],
        ['rellenar("{{a}}-{{ b }}", {"a": 1, "b": 2})','"1-2"'],
        ['rellenar("{{a}}{{b}}", {"a": "{{b}}", "b": "x"})','"{{b}}x"']],
      pista:'El `&` tiene que ir el primero. Si lo cambias al final, vuelves a tocar los `&lt;` que acabas de escribir.',
      comentario:'El último caso comprueba que el valor de un usuario no se interpreta como plantilla. Con `replace` clave a clave, alguien que escribiera `{{b}}` en su nota podría sacar otros datos. Al trocear la plantilla una sola vez, los valores nunca se vuelven a leer.'},
    {t:'Entender un formulario',fichas:['16.07','08.08'],
      p:['El navegador envía los formularios en una sola línea: `titulo=Hola+mundo&texto=50%25`. Los espacios viajan como `+` y los caracteres especiales como `%` y dos cifras hexadecimales, que son bytes en UTF-8.',
        'Escribe `descifrar(texto)` y `leer_formulario(cuerpo)`, que devuelve un diccionario. Si una clave se repite, vale la última.'],
      plantilla:String.raw`def descifrar(texto):
    # junta los bytes en una lista y conviértelos al final con bytes(lista).decode("utf-8")
    return texto


def leer_formulario(cuerpo):
    return {}
`,
      solucion:String.raw`def descifrar(texto):
    datos, i = [], 0
    while i < len(texto):
        if texto[i] == "%" and es_hex(texto[i + 1:i + 3]):
            datos.append(int(texto[i + 1:i + 3], 16))
            i += 3
        else:
            datos.extend(list((" " if texto[i] == "+" else texto[i]).encode("utf-8")))
            i += 1
    return bytes(datos).decode("utf-8")


def es_hex(par):
    return len(par) == 2 and all(c in "0123456789abcdefABCDEF" for c in par)


def leer_formulario(cuerpo):
    datos = {}
    for par in cuerpo.split("&"):
        if par:
            clave, _, valor = par.partition("=")
            datos[descifrar(clave)] = descifrar(valor)
    return datos
`,
      casos:[
        ['descifrar("Hola+mundo")','"Hola mundo"'],['descifrar("50%25")','"50%"'],['descifrar("ma%C3%B1ana")','"mañana"'],['descifrar("100%")','"100%"'],['descifrar("1%2B1")','"1+1"'],
        ['leer_formulario("titulo=Hola+mundo&texto=a%26b")','{"titulo": "Hola mundo", "texto": "a&b"}'],
        ['leer_formulario("a=1&a=2&vacio=")','{"a": "2", "vacio": ""}'],['leer_formulario("")','{}']],
      pista:'Una letra con tilde ocupa dos bytes, así que no puedes convertir cada `%XX` en una letra por separado. Reúne todos los bytes y descodifica una vez.',
      comentario:'Primero se separa por `&` y `=`, y después se descifra. Al revés, un `%26` dentro de un texto se convertiría en `&` y partiría el campo en dos. En el servidor real usarás `urllib.parse.parse_qs`, que hace esto mismo.'},
    {t:'Validar en el servidor',fichas:['16.07','28.08'],
      p:['Las comprobaciones del navegador ayudan a quien rellena el formulario, pero no protegen: cualquiera puede enviar la petición a mano. El servidor decide.',
        'Escribe `validar_registro(datos, existentes)`. Devuelve un diccionario con un mensaje por cada campo que falla, vacío si todo está bien.',
        {lista:['`usuario`: de 3 a 20 caracteres, solo letras de la `a` a la `z`, cifras y guion bajo. Se compara en minúsculas con `existentes`.','`clave`: al menos 12 caracteres y distinta del nombre de usuario.','Mensajes: `"formato"`, `"ocupado"`, `"corta"` e `"igual al usuario"`.']}],
      plantilla:String.raw`def validar_registro(datos, existentes):
    errores = {}
    usuario = datos.get("usuario", "").lower()
    clave = datos.get("clave", "")
    # completa aquí
    return None
`,
      solucion:String.raw`def validar_registro(datos, existentes):
    errores = {}
    usuario = datos.get("usuario", "").lower()
    clave = datos.get("clave", "")
    permitidos = "abcdefghijklmnopqrstuvwxyz0123456789_"
    if not 3 <= len(usuario) <= 20 or not all(c in permitidos for c in usuario):
        errores["usuario"] = "formato"
    elif usuario in existentes:
        errores["usuario"] = "ocupado"
    if clave.lower() == usuario:
        errores["clave"] = "igual al usuario"
    elif len(clave) < 12:
        errores["clave"] = "corta"
    return errores
`,
      casos:[
        ['validar_registro({"usuario": "ana_9", "clave": "cuatro gatos verdes"}, ["leo"])','{}'],
        ['validar_registro({"usuario": "Leo", "clave": "cuatro gatos verdes"}, ["leo"])','{"usuario": "ocupado"}'],
        ['validar_registro({"usuario": "a;b", "clave": "corta"}, [])','{"usuario": "formato", "clave": "corta"}'],
        ['validar_registro({}, [])','{"usuario": "formato", "clave": "igual al usuario"}'],
        ['validar_registro({"usuario": "mariadelmar_1", "clave": "MariaDelMar_1"}, [])','{"clave": "igual al usuario"}'],
        ['validar_registro({"usuario": "ana", "clave": "123456789012"}, [])','{}']],
      pista:'Usa `datos.get("usuario", "")`: una petición manipulada puede llegar sin ese campo, y eso no debe provocar un error interno.',
      comentario:'Devuelve todos los fallos a la vez para que la persona no los descubra de uno en uno. El último caso muestra un límite: `123456789012` cumple las reglas y es una clave pésima. La mejora habitual es rechazar las que aparecen en listas de claves filtradas, no exigir símbolos raros.'},
    {t:'Llevar cada petición a su función',fichas:['16.08','10.07'],
      p:['Escribe la clase `Rutas`. Con `poner(metodo, patron, funcion)` registras una ruta como `/notas/<id>`. Con `buscar(metodo, camino)` obtienes `(código, función, parámetros)`:',
        {lista:['200, la función y un diccionario con las partes variables, si coincide.','405 si el camino existe pero con otro método.','404 si no coincide ninguna. En estos dos casos la función es `None` y los parámetros, `{}`.']}],
      plantilla:String.raw`class Rutas:
    def __init__(self):
        self.rutas = []

    def poner(self, metodo, patron, funcion):
        self.rutas.append((metodo, patron.split("/"), funcion))

    def buscar(self, metodo, camino):
        return None


def ejemplo():
    r = Rutas()
    r.poner("GET", "/", "portada")
    r.poner("GET", "/notas/<id>", "ver")
    r.poner("POST", "/notas/<id>", "guardar")
    r.poner("GET", "/notas/nueva", "nueva")
    return r
`,
      solucion:String.raw`class Rutas:
    def __init__(self):
        self.rutas = []

    def poner(self, metodo, patron, funcion):
        self.rutas.append((metodo, patron.split("/"), funcion))

    def buscar(self, metodo, camino):
        partes, existe, mejor = camino.split("/"), False, None
        for m, patron, funcion in self.rutas:
            datos = encaja(patron, partes)
            if datos is None:
                continue
            existe = True
            # Con menos partes variables, la ruta es más concreta.
            if m == metodo and (mejor is None or len(datos) < len(mejor[2])):
                mejor = (200, funcion, datos)
        return mejor or (405 if existe else 404, None, {})


def encaja(patron, partes):
    if len(patron) != len(partes):
        return None
    datos = {}
    for p, valor in zip(patron, partes):
        if p.startswith("<") and valor:
            datos[p[1:-1]] = valor
        elif p != valor:
            return None
    return datos


def ejemplo():
    r = Rutas()
    r.poner("GET", "/", "portada")
    r.poner("GET", "/notas/<id>", "ver")
    r.poner("POST", "/notas/<id>", "guardar")
    r.poner("GET", "/notas/nueva", "nueva")
    return r
`,
      casos:[
        ['ejemplo().buscar("GET", "/")','(200, "portada", {})'],['ejemplo().buscar("GET", "/notas/7")','(200, "ver", {"id": "7"})'],
        ['ejemplo().buscar("POST", "/notas/7")','(200, "guardar", {"id": "7"})'],['ejemplo().buscar("GET", "/notas/nueva")','(200, "nueva", {})'],
        ['ejemplo().buscar("DELETE", "/notas/7")','(405, None, {})'],['ejemplo().buscar("GET", "/otra")','(404, None, {})'],['ejemplo().buscar("GET", "/notas/")','(404, None, {})']],
      pista:'Escribe una función aparte que compare un patrón con un camino y devuelva los parámetros, o `None` si no encaja. Fíjate en que un diccionario vacío es un acierto sin parámetros.',
      comentario:'`/notas/nueva` encaja con dos rutas. Aquí gana la más concreta, sin que importe el orden de registro. Otros frameworks eligen la primera que encaja, y entonces el orden sí cambia el resultado.'},
    {t:'Decidir quién puede hacer qué',fichas:['19.04','19.01'],
      p:['Aquí se cierra el fallo de la web anterior. Escribe `puede(usuario, accion, nota)` con estas reglas. `usuario` es `None` si nadie ha entrado.',
        {tabla:{cab:['Quién','leer','editar y borrar'],filas:[['La dueña de la nota','sí','sí'],['Otra persona o alguien sin cuenta','solo si es pública','no']]}},
        'Cualquier otra acción se niega. Después escribe `visibles(usuario, notas)`, que filtra una lista con esa misma función.'],
      plantilla:String.raw`def puede(usuario, accion, nota):
    # nota es un diccionario: {"duena": "ana", "publica": False, "titulo": "..."}
    return None


def visibles(usuario, notas):
    return None
`,
      solucion:String.raw`def puede(usuario, accion, nota):
    es_duena = usuario is not None and usuario == nota["duena"]
    if accion == "leer":
        return es_duena or nota["publica"]
    if accion in ("editar", "borrar"):
        return es_duena
    return False


def visibles(usuario, notas):
    return [n for n in notas if puede(usuario, "leer", n)]
`,
      casos:[
        ['puede("ana", "leer", {"duena": "ana", "publica": False})','True'],['puede("leo", "leer", {"duena": "ana", "publica": False})','False'],
        ['puede("leo", "leer", {"duena": "ana", "publica": True})','True'],['puede("leo", "editar", {"duena": "ana", "publica": True})','False'],
        ['puede(None, "leer", {"duena": None, "publica": False})','False'],['puede("ana", "exportar", {"duena": "ana", "publica": True})','False'],
        ['len(visibles("leo", [{"duena": "ana", "publica": False}, {"duena": "ana", "publica": True}, {"duena": "leo", "publica": False}]))','2']],
      pista:'Termina la función con `return False`. Así, una acción que nadie había previsto queda negada.',
      comentario:'El caso con `None` en los dos lados parece rebuscado, pero ocurre: una nota cuya dueña borró la cuenta puede quedarse sin nombre, y entonces `None == None` la abriría a cualquier visitante. La regla vive en un solo sitio y todas las páginas pasan por ella.'}
  ],
  demo:{
    p:['Una petición completa sin red: buscas la ruta, compruebas el permiso y rellenas la plantilla. Cambia `quien` por `"ana"` y mira cómo aparece la nota privada.'],
    src:String.raw`notas = {
    "1": {"duena": "ana", "publica": True, "titulo": "Fiesta <b>el sábado</b>"},
    "2": {"duena": "ana", "publica": False, "titulo": "Claves del local"},
}


def ver(usuario, datos):
    nota = notas.get(datos["id"])
    if nota is None or not puede(usuario, "leer", nota):
        return 404, "No existe"
    return 200, rellenar("<h1>{{titulo}}</h1>", nota)


rutas = Rutas()
rutas.poner("GET", "/notas/<id>", ver)
quien = "leo"
for metodo, camino in [("GET", "/notas/1"), ("GET", "/notas/2"), ("GET", "/notas/3"), ("DELETE", "/notas/1")]:
    codigo, funcion, datos = rutas.buscar(metodo, camino)
    cuerpo = ""
    if funcion:
        codigo, cuerpo = funcion(quien, datos)
    print(f"{metodo:<7}{camino:<10}{codigo} {cuerpo}")
`,
    observa:['La nota 2, que es privada, y la 3, que no existe, dan la misma respuesta. Y el `<b>` del título llega como texto, no como negrita.']
  },
  ordenador:[
    {t:'Guardar en SQLite',
      p:['`almacen.py` es la única parte que conoce la base de datos. Dos detalles sostienen la seguridad: los valores viajan aparte de la consulta, con `?`, y la clave no se guarda, sino el resultado de `scrypt` con una sal distinta por usuario. Repasa [[26.08]] si te suena raro.'],
      archivo:'almacen.py',
      src:String.raw`import hashlib
import hmac
import secrets
import sqlite3

TABLAS = """
CREATE TABLE IF NOT EXISTS usuarios (nombre TEXT PRIMARY KEY, sal BLOB NOT NULL, huella BLOB NOT NULL);
CREATE TABLE IF NOT EXISTS sesiones (
  ficha TEXT PRIMARY KEY, usuario TEXT NOT NULL REFERENCES usuarios,
  creada TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS notas (
  id INTEGER PRIMARY KEY, duena TEXT NOT NULL REFERENCES usuarios,
  titulo TEXT NOT NULL, publica INTEGER NOT NULL DEFAULT 0);
"""


def huella(clave, sal):
    return hashlib.scrypt(clave.encode(), salt=sal, n=2**14, r=8, p=1)


class Almacen:
    def __init__(self, archivo):
        self.db = sqlite3.connect(archivo)
        self.db.row_factory = sqlite3.Row
        self.db.execute("PRAGMA foreign_keys = ON")
        self.db.executescript(TABLAS)

    def usuarios(self):
        return [f["nombre"] for f in self.db.execute("SELECT nombre FROM usuarios")]

    def registrar(self, nombre, clave):
        sal = secrets.token_bytes(16)
        with self.db:
            self.db.execute("INSERT INTO usuarios VALUES (?, ?, ?)", (nombre, sal, huella(clave, sal)))

    def entrar(self, nombre, clave):
        """Devuelve una ficha de sesión, o None si los datos no son correctos."""
        fila = self.db.execute("SELECT * FROM usuarios WHERE nombre = ?", (nombre,)).fetchone()
        # Se calcula siempre la huella para tardar parecido exista o no el usuario.
        calculada = huella(clave, fila["sal"] if fila else b"0" * 16)
        if not fila or not hmac.compare_digest(calculada, fila["huella"]):
            return None
        ficha = secrets.token_urlsafe(32)
        with self.db:
            self.db.execute("INSERT INTO sesiones (ficha, usuario) VALUES (?, ?)", (ficha, nombre))
        return ficha

    def salir(self, ficha):
        with self.db:
            self.db.execute("DELETE FROM sesiones WHERE ficha = ?", (ficha,))

    def quien(self, ficha):
        fila = self.db.execute("SELECT usuario FROM sesiones WHERE ficha = ? "
                               "AND creada > datetime('now', '-7 days')", (ficha,)).fetchone()
        return fila["usuario"] if fila else None

    def crear_nota(self, duena, titulo, publica):
        with self.db:
            return self.db.execute("INSERT INTO notas (duena, titulo, publica) VALUES (?, ?, ?)",
                                   (duena, titulo, int(publica))).lastrowid

    def nota(self, numero):
        fila = self.db.execute("SELECT * FROM notas WHERE id = ?", (numero,)).fetchone()
        return dict(fila) if fila else None

    def notas(self):
        return [dict(f) for f in self.db.execute("SELECT * FROM notas ORDER BY id DESC")]
`,
      orden:`python3 -c "from almacen import Almacen; a = Almacen(':memory:'); a.registrar('ana', 'cuatro gatos verdes'); print(a.entrar('ana', 'otra'), len(a.entrar('ana', 'cuatro gatos verdes')))"`,
      comprueba:['Tiene que salir `None 43`: la clave incorrecta no entra y la correcta recibe una ficha de 43 caracteres al azar.'],
      prueba:()=>`test "$(python3 -c "from almacen import Almacen; a = Almacen(':memory:'); a.registrar('ana', 'cuatro gatos verdes'); print(a.entrar('ana', 'otra'), len(a.entrar('ana', 'cuatro gatos verdes')))")" = "None 43"`},
    {t:'El servidor',
      p:['Une el núcleo y el almacén. La sesión viaja en una cookie `HttpOnly`, que el código JavaScript de la página no puede leer. `SameSite=Lax` evita que otra web envíe formularios en tu nombre.',
        'Es un servidor para aprender: atiende las peticiones de una en una y solo en tu ordenador. Para publicarlo harían falta HTTPS, el atributo `Secure` en la cookie, un límite de intentos y un servidor de producción.'],
      archivo:'servidor.py',
      src:String.raw`import sys
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, HTTPServer

from almacen import Almacen
from nucleo import Rutas, leer_formulario, puede, rellenar, validar_registro, visibles

PAGINA = """<!doctype html><html lang="es"><meta charset="utf-8"><title>Tablón</title>
<style>body{font:18px system-ui;max-width:40rem;margin:2rem auto;padding:0 1rem}
input{font:inherit;display:block;margin:.3rem 0 1rem}</style><body>%s</body></html>"""
ACCESO = """<form method="post" action="/%s"><h2>%s</h2>
<label>Usuario <input name="usuario" required></label>
<label>Clave <input name="clave" type="password" required></label><button>%s</button></form>"""
NUEVA = """<form method="post" action="/notas"><label>Nota <input name="titulo" required></label>
<label>Pública <input name="publica" type="checkbox"></label><button>Guardar</button></form>
<form method="post" action="/salir"><button>Salir</button></form>"""

almacen = Almacen(sys.argv[2] if len(sys.argv) > 2 else "tablon.db")
rutas = Rutas()


def portada(usuario, partes, datos):
    filas = "".join(rellenar('<li><a href="/notas/{{id}}">{{titulo}}</a> de {{duena}}</li>', n)
                    for n in visibles(usuario, almacen.notas()))
    formularios = NUEVA if usuario else (ACCESO % ("entrar", "Entrar", "Entrar")
                                         + ACCESO % ("registro", "Crear cuenta", "Crear"))
    return 200, "<h1>Tablón</h1><ul>" + filas + "</ul>" + formularios, {}


def ver(usuario, partes, datos):
    nota = almacen.nota(partes["id"])
    if nota is None or not puede(usuario, "leer", nota):
        return 404, "<h1>No existe</h1>", {}
    return 200, rellenar("<h1>{{titulo}}</h1><p>De {{duena}}</p>", nota), {}


def registro(usuario, partes, datos):
    errores = validar_registro(datos, almacen.usuarios())
    if errores:
        filas = "".join(rellenar("<li>{{campo}}: {{motivo}}</li>", {"campo": c, "motivo": m})
                        for c, m in errores.items())
        return 422, "<h1>Revisa los datos</h1><ul>" + filas + "</ul>", {}
    almacen.registrar(datos["usuario"].lower(), datos["clave"])
    return entrar(usuario, partes, datos)


def entrar(usuario, partes, datos):
    ficha = almacen.entrar(datos.get("usuario", "").lower(), datos.get("clave", ""))
    if ficha is None:
        return 401, "<h1>Usuario o clave incorrectos</h1>", {}
    return 303, "", {"Location": "/", "Set-Cookie": f"sesion={ficha}; HttpOnly; SameSite=Lax; Path=/"}


def salir(usuario, partes, datos):
    almacen.salir(datos["_sesion"])
    return 303, "", {"Location": "/", "Set-Cookie": "sesion=; Max-Age=0; Path=/"}


def guardar(usuario, partes, datos):
    if usuario is None:
        return 401, "<h1>Entra primero</h1>", {}
    if not datos.get("titulo", "").strip():
        return 422, "<h1>Escribe algo</h1>", {}
    numero = almacen.crear_nota(usuario, datos["titulo"].strip()[:200], "publica" in datos)
    return 303, "", {"Location": f"/notas/{numero}"}


rutas.poner("GET", "/", portada)
rutas.poner("GET", "/notas/<id>", ver)
rutas.poner("POST", "/notas", guardar)
rutas.poner("POST", "/registro", registro)
rutas.poner("POST", "/entrar", entrar)
rutas.poner("POST", "/salir", salir)


class Peticion(BaseHTTPRequestHandler):
    def atender(self):
        largo = int(self.headers.get("Content-Length", 0))
        if largo > 100_000:
            return self.responder(413, "<h1>Demasiado grande</h1>", {})
        datos = leer_formulario(self.rfile.read(largo).decode("utf-8", "replace"))
        cookie = SimpleCookie(self.headers.get("Cookie", "")).get("sesion")
        datos["_sesion"] = cookie.value if cookie else ""
        codigo, funcion, partes = rutas.buscar(self.command, self.path.split("?")[0])
        if funcion is None:
            return self.responder(codigo, f"<h1>Error {codigo}</h1>", {})
        self.responder(*funcion(almacen.quien(datos["_sesion"]), partes, datos))

    do_GET = do_POST = atender

    def responder(self, codigo, cuerpo, cabeceras):
        contenido = (PAGINA % cuerpo).encode("utf-8")
        self.send_response(codigo)
        for nombre, valor in {"Content-Type": "text/html; charset=utf-8",
                              "Content-Length": str(len(contenido)), **cabeceras}.items():
            self.send_header(nombre, valor)
        self.end_headers()
        self.wfile.write(contenido)


if __name__ == "__main__":
    puerto = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    print(f"Abre http://localhost:{puerto}")
    HTTPServer(("127.0.0.1", puerto), Peticion).serve_forever()
`,
      orden:'python3 servidor.py',
      comprueba:[{pasos:[['Crea dos cuentas','Usa una ventana normal y otra privada, para tener dos sesiones a la vez.'],['Repite el ataque','Con la primera cuenta guarda una nota privada y copia su dirección. Ábrela con la segunda: tiene que salir «No existe».'],['Prueba el XSS','Guarda una nota pública con `<script>alert(1)</script>`. Debe verse como texto.'],['Reinicia','Para el servidor con Ctrl+C y vuelve a arrancarlo. Las notas siguen ahí.']]}],
      prueba:()=>`python3 servidor.py 18211 t.db >/dev/null 2>&1 & s=$!; trap "kill $s" EXIT; sleep 1
u=http://127.0.0.1:18211; c="curl -s --noproxy 127.0.0.1"
$c -c a -o /dev/null -d 'usuario=Ana&clave=cuatro+gatos+verdes' $u/registro
$c -c l -o /dev/null -d 'usuario=leo&clave=cuatro+gatos+rojos' $u/registro
$c -b a -o /dev/null -d 'titulo=secreta' $u/notas
$c -b a -o /dev/null -d 'titulo=<script>x&publica=on' $u/notas
$c -b a $u/notas/1 | grep -q secreta
test "$($c -b l -o /dev/null -w '%{http_code}' $u/notas/1)" = 404
$c -b l $u/ | grep -q '&lt;script&gt;x'
test "$($c -o /dev/null -w '%{http_code}' -d 'usuario=ana&clave=mala' $u/entrar)" = 401
test "$($c -o /dev/null -w '%{http_code}' -d 'titulo=x' $u/notas)" = 401
test "$($c -o /dev/null -w '%{http_code}' -d 'usuario=ana&clave=x' $u/registro)" = 422
$c -b a -o /dev/null -X POST $u/salir -d ''
test "$($c -b a -o /dev/null -w '%{http_code}' $u/notas/1)" = 404`}
  ],
  memoria:['Escribe una página para quien mantenga la web después de ti. Dibuja el camino de una petición desde el navegador hasta la base de datos y señala en qué punto exacto se comprueba el permiso. Enumera tres cosas que faltan antes de publicarla y ordénalas por riesgo.'],
  rubrica:[['Los cinco pasos pasan todas las pruebas con mi código',3],['La web funciona en mi ordenador con dos cuentas',2],['He repetido el ataque a la nota privada y ha fallado',2],['He añadido el borrado de notas y usa la función «puede»',2],['La memoria ordena por riesgo lo que falta',1]],
  seguir:['Añade edición y borrado. Son dos rutas más, y las dos deben pasar por `puede`.','Limita los intentos de entrada por usuario y por minuto.','Rehaz el servidor con Flask o Django y anota qué archivos desaparecen.','Escribe una prueba automática que arranque el servidor en un puerto libre y repita el ataque. La ficha [[17.08]] explica cómo.']
})
