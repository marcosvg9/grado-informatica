dato('minidb',{
  titulo:'Mini base de datos',
  ruta:null,
  horas:9,
  archivo:'minidb.py',
  resumen:'Una base de datos con registros empaquetados en bytes, un diario que sobrevive a los cortes de luz, un índice ordenado y un SELECT que decide cómo buscar.',
  requiere:['11.08','15.04','15.07','15.08'],
  encargo:[
    'Un taller guarda sus piezas en un archivo que se reescribe entero con cada cambio. Un corte de luz a mitad de la escritura dejó el archivo vacío. Desde entonces hacen una copia antes de cada cambio, y con 80.000 piezas cada venta tarda varios segundos.',
    'Podrían usar SQLite, y deberían. Te piden construir una versión pequeña para que el equipo entienda qué hace por ellos una base de datos y por qué no conviene improvisarla.',
    {tabla:{cab:['Pieza','Problema que resuelve'],filas:[['Codificación','Guardar un registro en bytes y detectar si está dañado'],['Diario','No perder lo confirmado ni dejar cambios a medias'],['Índice','Encontrar sin leerlo todo'],['Plan','Elegir el camino más corto para cada consulta']]}}
  ],
  decision:{
    p:['Un cliente compra dos piezas distintas en la misma venta. El programa guarda la primera y se va la luz antes de la segunda. Al volver, ¿qué debe haber en la base de datos? ¿Cómo sabrá el programa que faltaba algo?'],
    respuesta:['Ninguna de las dos. La venta es una unidad: o está entera o no está. Con una sola pieza guardada, el almacén y la caja no cuadran y nadie sabe por qué.','Para distinguirlo hace falta una marca de final. Los cambios se escriben en el diario y, al terminar, se escribe «confirmado». Al arrancar, los cambios sin su marca se ignoran. El cliente solo recibe el ticket cuando la marca ya está en el disco.']
  },
  pasos:[
    {t:'Registros en bytes',fichas:['01.06','26.05'],
      p:['Cada registro se guarda como: largo del contenido en 4 bytes, suma de control en 4 bytes y contenido. La suma permite detectar una escritura a medias.',
        'Usa listas de números de 0 a 255 en lugar de `bytes`, para que funcione igual en la página. Escribe:',
        {lista:['`numero(n)`: 4 bytes, el más importante primero. `leer_numero(b)`: lo contrario.','`control(b)`: empieza con `a = 1` y `s = 0`. Por cada byte, `a = (a + byte) % 65521` y `s = (s + a) % 65521`. Devuelve `s · 65536 + a`. Es el algoritmo Adler-32.','`empaquetar(texto)` y `desempaquetar(b)`. La segunda devuelve `(textos, bytes_buenos)`: lee registros hasta el primero incompleto o dañado y dice cuántos bytes eran correctos.']}],
      plantilla:String.raw`def numero(n):
    return [0, 0, 0, 0]


def leer_numero(b):
    return 0


def control(b):
    return 1


def empaquetar(texto):
    return []


def desempaquetar(b):
    return [], 0
`,
      solucion:String.raw`def numero(n):
    return [n // 256 ** i % 256 for i in (3, 2, 1, 0)]


def leer_numero(b):
    n = 0
    for x in b:
        n = n * 256 + x
    return n


def control(b):
    a, s = 1, 0
    for x in b:
        a = (a + x) % 65521
        s = (s + a) % 65521
    return s * 65536 + a


def empaquetar(texto):
    contenido = list(texto.encode("utf-8"))
    return numero(len(contenido)) + numero(control(contenido)) + contenido


def desempaquetar(b):
    textos, i = [], 0
    while i + 8 <= len(b):
        fin = i + 8 + leer_numero(b[i:i + 4])
        contenido = b[i + 8:fin]
        if fin > len(b) or control(contenido) != leer_numero(b[i + 4:i + 8]):
            break
        textos.append(bytes(contenido).decode("utf-8"))
        i = fin
    return textos, i
`,
      casos:[
        ['numero(258)','[0, 0, 1, 2]'],['leer_numero([1, 0, 0, 0])','16777216'],['control(list("Wikipedia".encode("utf-8")))','300286872'],['len(empaquetar("ñ"))','10'],
        ['desempaquetar(empaquetar("uno") + empaquetar("año"))','(["uno", "año"], 23)'],['desempaquetar((empaquetar("uno") + empaquetar("dos"))[:-1])','(["uno"], 11)'],
        ['desempaquetar(empaquetar("uno")[:-1] + [0])','([], 0)'],['desempaquetar([])','([], 0)']],
      pista:'El byte de la posición `i`, contando desde la derecha, es `n // 256**i % 256`.',
      comentario:'El penúltimo caso cambia un solo byte y la suma lo detecta. Esta suma protege de accidentes, no de alguien que quiera engañarte: quien modifique el contenido puede recalcularla. Para eso haría falta un código con clave, como en [[26.08]].'},
    {t:'El diario y la recuperación',fichas:['15.07','07.09'],
      p:['El diario es una lista de textos con tres formas: `P n clave valor` guarda, `B n clave` borra y `C n` confirma la transacción número `n`.',
        'Escribe `recuperar(diario)`, que devuelve el diccionario `{clave: valor}` con los efectos de las transacciones confirmadas y nada más. Los cambios se aplican cuando aparece su `C`, en ese orden. Las claves no llevan espacios; los valores, sí.',
        'Después escribe la clase `Base(diario)`, que arranca recuperando ese diario. `guardar(cambios)` recibe una lista de pares `(clave, valor)`, donde un valor `None` significa borrar. Escribe el diario, después el `C`, y solo entonces cambia `self.datos`.'],
      plantilla:String.raw`def recuperar(diario):
    return {}


class Base:
    def __init__(self, diario=None):
        self.diario = list(diario or [])
        self.datos = recuperar(self.diario)
        # El número de la siguiente transacción debe ser mayor que todos los usados.
        self.siguiente = 1

    def guardar(self, cambios):
        pass


def con_corte(cuantos):
    """Dos ventas, y la luz se va con solo ese número de líneas escritas."""
    b = Base()
    b.guardar([("tornillo", "10 cajas"), ("tuerca", "5")])
    b.guardar([("tornillo", "9 cajas"), ("tuerca", None)])
    return Base(b.diario[:cuantos])
`,
      solucion:String.raw`def recuperar(diario):
    datos, pendientes = {}, {}
    for linea in diario:
        partes = linea.split(" ", 3)
        orden, n = partes[0], int(partes[1])
        if orden == "C":
            for clave, valor in pendientes.pop(n, []):
                aplicar(datos, clave, valor)
        else:
            pendientes.setdefault(n, []).append((partes[2], partes[3] if orden == "P" else None))
    return datos


def aplicar(datos, clave, valor):
    if valor is None:
        datos.pop(clave, None)
    else:
        datos[clave] = valor


class Base:
    def __init__(self, diario=None):
        self.diario = list(diario or [])
        self.datos = recuperar(self.diario)
        # El número de la siguiente transacción debe ser mayor que todos los usados.
        self.siguiente = 1 + max([int(l.split(" ")[1]) for l in self.diario] + [0])

    def guardar(self, cambios):
        n = str(self.siguiente)
        self.siguiente += 1
        for clave, valor in cambios:
            self.diario.append("B " + n + " " + clave if valor is None else "P " + n + " " + clave + " " + valor)
        self.diario.append("C " + n)
        for clave, valor in cambios:
            aplicar(self.datos, clave, valor)


def con_corte(cuantos):
    """Dos ventas, y la luz se va con solo ese número de líneas escritas."""
    b = Base()
    b.guardar([("tornillo", "10 cajas"), ("tuerca", "5")])
    b.guardar([("tornillo", "9 cajas"), ("tuerca", None)])
    return Base(b.diario[:cuantos])
`,
      casos:[
        ['recuperar(["P 1 a hola", "C 1"])','{"a": "hola"}'],['recuperar(["P 1 a 1", "P 2 a 2", "C 2", "C 1"])','{"a": "1"}'],['con_corte(6).datos','{"tornillo": "9 cajas"}'],['con_corte(5).datos','{"tornillo": "10 cajas", "tuerca": "5"}'],
        ['con_corte(2).datos','{}'],['recuperar(["B 1 nada", "C 1"])','{}'],
        ['(lambda b: [b.guardar([("x", "1")]), Base(b.diario).datos][1])(con_corte(5))','{"tornillo": "10 cajas", "tuerca": "5", "x": "1"}']],
      pista:'Guarda los cambios de cada transacción en una lista aparte. Al ver su `C`, aplícalos y olvida la lista. `linea.split(" ", 3)` respeta los espacios del valor.',
      comentario:'La última prueba atrapa un fallo sutil. Tras el corte quedan en el diario cambios huérfanos de la transacción 2. Si la siguiente reutiliza el número 2, su `C` los resucitaría.'},
    {t:'Un índice ordenado',fichas:['11.08','12.03','15.08'],
      p:['Un diccionario encuentra una clave exacta y no sabe responder «entre 10 y 20 euros». Para eso hace falta orden. Escribe la clase `Indice`, que guarda pares `(valor, clave)` ordenados en `self.pares`:',
        {lista:['`poner(valor, clave)` y `quitar(valor, clave)`.','`rango(desde, hasta)`: las claves con valor entre los dos, ambos incluidos, ordenadas por valor y después por clave. `None` en un extremo significa sin límite.']},
        'Usa búsqueda binaria, con el módulo `bisect`, tanto para insertar como para buscar.'],
      plantilla:String.raw`from bisect import bisect_left, insort


class Indice:
    def __init__(self):
        self.pares = []

    def poner(self, valor, clave):
        pass

    def quitar(self, valor, clave):
        pass

    def rango(self, desde=None, hasta=None):
        return None


def indice_de(*pares):
    i = Indice()
    for valor, clave in pares:
        i.poner(valor, clave)
    return i
`,
      solucion:String.raw`from bisect import bisect_left, insort


class Indice:
    def __init__(self):
        self.pares = []

    def poner(self, valor, clave):
        insort(self.pares, (valor, clave))

    def quitar(self, valor, clave):
        i = bisect_left(self.pares, (valor, clave))
        if i < len(self.pares) and self.pares[i] == (valor, clave):
            self.pares.pop(i)

    def rango(self, desde=None, hasta=None):
        i = 0 if desde is None else bisect_left(self.pares, (desde, ""))
        claves = []
        while i < len(self.pares) and (hasta is None or self.pares[i][0] <= hasta):
            claves.append(self.pares[i][1])
            i += 1
        return claves


def indice_de(*pares):
    i = Indice()
    for valor, clave in pares:
        i.poner(valor, clave)
    return i
`,
      casos:[
        ['indice_de((3, "c"), (1, "a"), (2, "b")).rango()','["a", "b", "c"]'],['indice_de((3, "c"), (1, "a"), (2, "b")).rango(2, 3)','["b", "c"]'],['indice_de((2, "z"), (2, "a")).rango(2, 2)','["a", "z"]'],
        ['indice_de((1, "a")).rango(2)','[]'],['indice_de((1, "a"), (9, "b")).rango(None, 5)','["a"]'],['(lambda i: [i.quitar(2, "a"), i.quitar(7, "x"), i.rango()][2])(indice_de((2, "a"), (2, "b")))','["b"]']],
      pista:'Las tuplas se comparan por el primer elemento y después por el segundo. `(desde, "")` va delante de cualquier par con ese valor.',
      comentario:'Buscar cuesta unas 17 comparaciones con 80.000 piezas. Insertar en una lista obliga a desplazar lo que viene detrás. Las bases de datos usan árboles B, que hacen lo mismo en bloques del tamaño que lee el disco. La idea está en [[11.08]].'},
    {t:'Entender una consulta',fichas:['14.03','15.04'],
      p:['Escribe `entender(texto)` para consultas con esta forma. Todo lo que va entre corchetes es opcional:',
        {codigo:'SELECT columnas FROM tabla [WHERE condición [AND condición …]] [ORDER BY columna] [LIMIT n]'.replace(' …','')},
        'Una condición es `columna operador valor`, con los operadores `=`, `<`, `>`, `<=` y `>=`. El valor es un número entero o un texto entre comillas simples. Puede haber varios `AND`. Las palabras clave valen en mayúsculas o minúsculas.',
        'Devuelve un diccionario con `columnas` (lista), `tabla`, `donde` (lista de tuplas), `orden` (o `None`) y `limite` (o `None`). Si algo no encaja, lanza `ValueError`.'],
      plantilla:String.raw`import re


def trozos(texto):
    """Separa la consulta en palabras, números, textos y símbolos."""
    return re.findall(r"'[^']*'|\w+|<=|>=|[^\s\w]", texto)


def entender(texto):
    t = trozos(texto)
    return None


def falla(funcion, *datos):
    try:
        funcion(*datos)
    except ValueError:
        return True
    return False
`,
      solucion:String.raw`import re


def trozos(texto):
    """Separa la consulta en palabras, números, textos y símbolos."""
    return re.findall(r"'[^']*'|\w+|<=|>=|[^\s\w]", texto)


def entender(texto):
    t, clave = trozos(texto), ["SELECT", "FROM", "WHERE", "AND", "ORDER", "BY", "LIMIT"]
    i = [0]

    def es(palabra):
        return i[0] < len(t) and t[i[0]].upper() == palabra

    def tomar(palabra=None):
        if i[0] >= len(t) or (palabra and not es(palabra)):
            raise ValueError("esperaba " + (palabra or "algo más"))
        i[0] += 1
        return t[i[0] - 1]

    def nombre():
        n = tomar()
        if n.upper() in clave or not (n[0].isalpha() or n[0] == "_"):
            raise ValueError("nombre no válido: " + n)
        return n

    def valor():
        v = tomar()
        if v[0] == "'" and len(v) > 1:
            return v[1:-1]
        signo = 1
        if v == "-":
            signo, v = -1, tomar()
        if not v.isdigit():
            raise ValueError("valor no válido: " + v)
        return signo * int(v)

    tomar("SELECT")
    columnas = [tomar("*")] if es("*") else [nombre()]
    while es(",") and columnas != ["*"]:
        tomar(",")
        columnas.append(nombre())
    tomar("FROM")
    q = {"columnas": columnas, "tabla": nombre(), "donde": [], "orden": None, "limite": None}
    if es("WHERE"):
        while es("WHERE") or es("AND"):
            tomar()
            columna, operador = nombre(), tomar()
            if operador not in ("=", "<", ">", "<=", ">="):
                raise ValueError("operador no válido: " + operador)
            q["donde"].append((columna, operador, valor()))
    if es("ORDER"):
        tomar("ORDER")
        tomar("BY")
        q["orden"] = nombre()
    if es("LIMIT"):
        tomar("LIMIT")
        q["limite"] = valor()
    if i[0] < len(t):
        raise ValueError("sobra " + t[i[0]])
    return q


def falla(funcion, *datos):
    try:
        funcion(*datos)
    except ValueError:
        return True
    return False
`,
      casos:[
        ['entender("SELECT * FROM piezas")','{"columnas": ["*"], "tabla": "piezas", "donde": [], "orden": None, "limite": None}'],
        ['entender("select nombre, precio from piezas where precio >= 10 and tipo = \'rosca fina\' order by precio limit 5")','{"columnas": ["nombre", "precio"], "tabla": "piezas", "donde": [("precio", ">=", 10), ("tipo", "=", "rosca fina")], "orden": "precio", "limite": 5}'],
        ['entender("SELECT a FROM t WHERE b < -3")["donde"]','[("b", "<", -3)]'],['falla(entender, "SELECT FROM piezas")','True'],['falla(entender, "SELECT a FROM t WHERE b")','True'],['falla(entender, "SELECT a FROM t; DROP")','True'],['falla(entender, "")','True']],
      pista:'Lleva una posición y dos ayudas: una que mire la palabra siguiente y otra que la consuma o falle. En la página no existe `nonlocal`, así que guarda la posición en una lista de un elemento.',
      comentario:'Comprobar que no sobra nada al final es tan importante como lo demás. Sin eso, `SELECT a FROM t; DROP` se aceptaría en silencio e ignorando la mitad.'},
    {t:'Elegir el camino y ejecutar',fichas:['15.08','12.01'],
      p:['La clase `Tabla` guarda filas y mantiene un índice por cada columna indicada. Escribe `consultar(tabla, texto)`, que devuelve `(filas, plan, leidas)`:',
        {pasos:[['Elige','Busca la primera condición del `WHERE` cuya columna tenga índice. El plan es `"índice precio"` o, si no hay ninguna, `"recorrido completo"`.'],['Reúne candidatas','Con el índice, usa `rango` y acepta alguna de más. Sin él, todas las claves en orden. `leidas` es cuántas candidatas hay.'],['Filtra, ordena, recorta y elige columnas','Comprueba todas las condiciones en cada candidata, también la del índice.']]},
        'Cada resultado es un diccionario con las columnas pedidas. Si una columna no existe, lanza `ValueError`.'],
      plantilla:String.raw`class Tabla:
    def __init__(self, columnas, indices=()):
        self.columnas = list(columnas)
        self.filas = {}
        self.indices = {c: Indice() for c in indices}

    def poner(self, clave, *valores):
        self.quitar(clave)
        self.filas[clave] = dict(zip(self.columnas, valores))
        for c in self.indices:
            self.indices[c].poner(self.filas[clave][c], clave)

    def quitar(self, clave):
        fila = self.filas.pop(clave, None)
        if fila:
            for c in self.indices:
                self.indices[c].quitar(fila[c], clave)


def cumple(fila, condicion):
    return False


def consultar(tabla, texto):
    q = entender(texto)
    return [], "", 0


def taller(n=200):
    t = Tabla(["nombre", "precio", "tipo"], ["precio"])
    for i in range(n):
        t.poner(f"p{i:04d}", f"pieza {i}", i * 37 % 101, "rosca" if i % 4 else "clavo")
    return t
`,
      solucion:String.raw`class Tabla:
    def __init__(self, columnas, indices=()):
        self.columnas = list(columnas)
        self.filas = {}
        self.indices = {c: Indice() for c in indices}

    def poner(self, clave, *valores):
        self.quitar(clave)
        self.filas[clave] = dict(zip(self.columnas, valores))
        for c in self.indices:
            self.indices[c].poner(self.filas[clave][c], clave)

    def quitar(self, clave):
        fila = self.filas.pop(clave, None)
        if fila:
            for c in self.indices:
                self.indices[c].quitar(fila[c], clave)


def cumple(fila, condicion):
    columna, operador, valor = condicion
    x = fila[columna]
    if operador == "=":
        return x == valor
    if operador == "<":
        return x < valor
    if operador == ">":
        return x > valor
    return x <= valor if operador == "<=" else x >= valor


def consultar(tabla, texto):
    q = entender(texto)
    pedidas = tabla.columnas if q["columnas"] == ["*"] else q["columnas"]
    for c in list(pedidas) + [d[0] for d in q["donde"]] + ([q["orden"]] if q["orden"] else []):
        if c not in tabla.columnas:
            raise ValueError("no existe la columna " + c)
    candidatas, plan = sorted(tabla.filas), "recorrido completo"
    for columna, operador, valor in q["donde"]:
        if columna in tabla.indices:
            desde = valor if operador in ("=", ">", ">=") else None
            hasta = valor if operador in ("=", "<", "<=") else None
            candidatas, plan = tabla.indices[columna].rango(desde, hasta), "índice " + columna
            break
    filas = [tabla.filas[k] for k in candidatas]
    filas = [f for f in filas if all(cumple(f, d) for d in q["donde"])]
    if q["orden"]:
        filas = sorted(filas, key=lambda f: f[q["orden"]])
    if q["limite"] is not None:
        filas = filas[:max(0, q["limite"])]
    return [{c: f[c] for c in pedidas} for f in filas], plan, len(candidatas)


def taller(n=200):
    t = Tabla(["nombre", "precio", "tipo"], ["precio"])
    for i in range(n):
        t.poner(f"p{i:04d}", f"pieza {i}", i * 37 % 101, "rosca" if i % 4 else "clavo")
    return t
`,
      casos:[
        ['consultar(taller(), "SELECT nombre FROM piezas WHERE precio = 37")','([{"nombre": "pieza 1"}, {"nombre": "pieza 102"}], "índice precio", 2)'],['consultar(taller(), "SELECT nombre FROM piezas WHERE nombre = \'pieza 7\'")','([{"nombre": "pieza 7"}], "recorrido completo", 200)'],
        ['consultar(taller(), "SELECT nombre FROM piezas WHERE tipo = \'clavo\' AND precio <= 2")[1:]','("índice precio", 6)'],['len(consultar(taller(), "SELECT * FROM piezas WHERE precio > 90 LIMIT 3")[0])','3'],
        ['[f["precio"] for f in consultar(taller(5), "SELECT precio FROM piezas ORDER BY precio")[0]]','[0, 10, 37, 47, 74]'],['consultar(Tabla(["a"]), "SELECT * FROM x")','([], "recorrido completo", 0)'],
        ['falla(consultar, taller(5), "SELECT color FROM piezas")','True'],['(lambda t: [t.poner("p0001", "nueva", 5, "rosca"), len(consultar(t, "SELECT * FROM p WHERE precio = 37")[0])][1])(taller())','1']],
      pista:'Para `>` puedes pedir al índice `rango(valor, None)`, que incluye el propio valor. El filtro posterior lo quita.',
      comentario:'La diferencia entre leer 2 filas y leer 200 crece con la tabla. Pero el índice no siempre gana: si la condición deja pasar casi todo, ir saltando por el índice es peor que leer seguido. Las bases de datos guardan estadísticas para decidirlo.'}
  ],
  demo:{
    p:['El plan de varias consultas y una recuperación tras un corte. Crea un índice por `nombre` y mira cómo cambia la segunda línea.'],
    src:String.raw`t = taller(1000)
for consulta in ["SELECT nombre, precio FROM piezas WHERE precio = 50 LIMIT 2",
                 "SELECT nombre FROM piezas WHERE nombre = 'pieza 7'",
                 "SELECT nombre FROM piezas WHERE precio >= 95 AND tipo = 'clavo' ORDER BY nombre LIMIT 3"]:
    filas, plan, leidas = consultar(t, consulta)
    print(f"{plan}: lee {leidas} filas y devuelve {len(filas)}")
    print("   ", filas[0])

bytes_guardados = []
base = Base()
base.guardar([("tornillo", "10"), ("tuerca", "5")])
base.guardar([("tornillo", "9"), ("tuerca", "4")])
for linea in base.diario:
    bytes_guardados += empaquetar(linea)
for corte in (len(bytes_guardados), len(bytes_guardados) - 3, 30):
    lineas, buenos = desempaquetar(bytes_guardados[:corte])
    print(f"corte en {corte:>3} bytes: {len(lineas)} líneas sanas, datos {Base(lineas).datos}")
`,
    observa:['Tres bytes de menos anulan la segunda venta entera, y es lo correcto: su confirmación no llegó al disco. En ningún corte aparece el tornillo actualizado sin la tuerca.']
  },
  ordenador:[
    {t:'En un disco de verdad',
      p:['`ArchivoBase` guarda el diario en un archivo y llama a `fsync` antes de dar por buena una venta. Al abrir, recorta lo que quedara a medias. Cuando el diario crece mucho, `compactar` escribe otro con el estado actual y lo cambia de golpe.'],
      archivo:'disco.py',
      src:String.raw`import os

from minidb import Base, desempaquetar, empaquetar


class ArchivoBase(Base):
    def __init__(self, ruta):
        self.ruta = ruta
        crudo = open(ruta, "rb").read() if os.path.exists(ruta) else b""
        lineas, buenos = desempaquetar(list(crudo))
        self.archivo = open(ruta, "r+b" if crudo else "w+b")
        self.archivo.truncate(buenos)
        self.archivo.seek(buenos)
        Base.__init__(self, lineas)

    def guardar(self, cambios):
        for clave, valor in cambios:
            if not clave or " " in clave:
                raise ValueError("la clave no puede estar vacía ni llevar espacios")
        n = str(self.siguiente)
        self.siguiente += 1
        lineas = [f"B {n} {c}" if v is None else f"P {n} {c} {v}" for c, v in cambios] + [f"C {n}"]
        self.archivo.write(b"".join(bytes(empaquetar(l)) for l in lineas))
        self.archivo.flush()
        os.fsync(self.archivo.fileno())
        # Ya está en el disco. A partir de aquí se puede contestar al cliente.
        for clave, valor in cambios:
            if valor is None:
                self.datos.pop(clave, None)
            else:
                self.datos[clave] = valor

    def compactar(self):
        nuevo = self.ruta + ".nuevo"
        with open(nuevo, "wb") as f:
            for l in [f"P 1 {c} {v}" for c, v in self.datos.items()] + ["C 1"]:
                f.write(bytes(empaquetar(l)))
            f.flush()
            os.fsync(f.fileno())
        self.archivo.close()
        os.replace(nuevo, self.ruta)
        ArchivoBase.__init__(self, self.ruta)

    def cerrar(self):
        self.archivo.close()
`,
      orden:`python3 -c "from disco import ArchivoBase; b = ArchivoBase('t.db'); b.guardar([('tuerca', '5')]); b.cerrar(); print(ArchivoBase('t.db').datos)"`,
      comprueba:['Repítelo cambiando el valor y mira cómo crece el archivo. Mide cuántas ventas por segundo admite tu disco y prueba después sin `fsync`: irá mucho más rápido y habrás dejado de prometer nada.'],
      prueba:()=>`python3 - <<'P'
from disco import ArchivoBase
b = ArchivoBase('t.db')
for i in range(50): b.guardar([('a', str(i)), ('b', f'x {i}')])
b.guardar([('b', None)]); b.compactar(); assert b.datos == {'a': '49'}; b.guardar([('c', '1')]); b.cerrar()
b = ArchivoBase('t.db'); assert b.datos == {'a': '49', 'c': '1'}, b.datos; b.cerrar()
P`},
    {t:'Matarla cien veces',
      p:['Un proceso guarda ventas de dos piezas que siempre deben coincidir y escribe cada número confirmado. Otro lo mata en un momento al azar, abre el archivo y comprueba dos cosas: que las piezas coinciden y que no falta nada de lo confirmado.'],
      archivo:'matar.py',
      src:String.raw`import os
import random
import subprocess
import sys
import time

from disco import ArchivoBase

if sys.argv[1:] == ["vender"]:
    b = ArchivoBase("prueba.db")
    n = int(b.datos.get("tornillo", "0"))
    while True:
        n += 1
        b.guardar([("tornillo", str(n)), ("tuerca", str(n))])
        print(n, flush=True)

VECES = int(sys.argv[1]) if len(sys.argv) > 1 else 100
if os.path.exists("prueba.db"):
    os.remove("prueba.db")
for vez in range(VECES):
    p = subprocess.Popen([sys.executable, __file__, "vender"], stdout=subprocess.PIPE, text=True)
    time.sleep(0.15 + random.random() * 0.1)
    p.kill()
    confirmadas = [l for l in p.communicate()[0].split("\n")[:-1]]
    if vez % 2:  # además, un final a medio escribir
        with open("prueba.db", "ab") as f:
            f.write(os.urandom(random.randrange(1, 40)))
    b = ArchivoBase("prueba.db")
    tornillo, tuerca = int(b.datos.get("tornillo", 0)), int(b.datos.get("tuerca", 0))
    if len(b.diario) > 3000:
        b.compactar()
    b.cerrar()
    assert tornillo == tuerca, "venta a medias"
    assert tornillo >= int(confirmadas[-1] if confirmadas else 0), "se ha perdido una venta confirmada"
print(f"{VECES} cortes superados y {tornillo} ventas")
`,
      orden:'python3 matar.py 100',
      comprueba:['Matar el proceso no es lo mismo que cortar la luz: el sistema operativo sigue vivo y termina de escribir lo que tenía pendiente. Por eso esta prueba pasaría incluso sin `fsync`. Escríbelo en la memoria como un límite de tu comprobación.'],
      prueba:()=>'python3 matar.py 12'}
  ],
  memoria:['Escribe una página para convencer al taller de que use SQLite. Explica con tu proyecto qué cuatro problemas resuelve y qué le falta a tu versión: varios usuarios a la vez, tablas que no caben en memoria, tipos y permisos, entre otras. Incluye tus medidas de ventas por segundo con y sin `fsync`.'],
  rubrica:[['Los cinco pasos pasan todas las pruebas con mi código',3],['La base ha superado cien cortes en mi ordenador',2],['He medido la velocidad con y sin fsync',1],['He añadido un índice y comparado las filas leídas',2],['La memoria dice qué no demuestra la prueba de los cortes',2]],
  seguir:['Añade `INSERT`, `UPDATE` y `DELETE` a `entender` y pásalos por el diario.','Haz que el planificador estime cuántas filas dará cada condición y elija la más selectiva.','Sustituye la lista ordenada por un árbol B con nodos de cien entradas.','Lee el diario de escritura de SQLite, llamado WAL, y compáralo con el tuyo.']
})
