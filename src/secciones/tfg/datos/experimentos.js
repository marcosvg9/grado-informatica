// Programas de los TFG. Si cambias uno, ejecuta node src/secciones/tfg/actualizar.mjs y revisa las cifras de lineas.js.
dato('codigo',{
ordenacion:String.raw`# Escenario: "azar" o "casi" (un 5 % de elementos cambiado de sitio)
ESCENARIO = "azar"
N, SEMILLAS = 256, [1, 2, 3]
UMBRALES = [1, 4, 8, 16, 32, 64]

def aleatorios(semilla):
    x = semilla
    while True:
        x = (x * 1664525 + 1013904223) % 2**32
        yield x // 65536

def datos(semilla):
    g = aleatorios(semilla)
    if ESCENARIO == "azar":
        return [next(g) for _ in range(N)]
    a = list(range(N))
    for _ in range(N // 40):
        i, j = next(g) % N, next(g) % N
        a[i], a[j] = a[j], a[i]
    return a

def insercion(a, coste):
    for i in range(1, len(a)):
        x, j = a[i], i
        while j > 0:
            coste[0] += 1              # comparación
            if a[j - 1] <= x:
                break
            a[j] = a[j - 1]
            coste[1] += 1              # movimiento
            j -= 1
        a[j] = x
        coste[1] += 1
    return a

def hibrida(a, umbral, coste):
    if len(a) <= umbral:
        return insercion(a, coste)
    m = len(a) // 2
    izq = hibrida(a[:m], umbral, coste)
    der = hibrida(a[m:], umbral, coste)
    coste[1] += len(a)                 # copia a las dos mitades
    sale, i, j = [], 0, 0
    while i < len(izq) and j < len(der):
        coste[0] += 1
        if izq[i] <= der[j]:
            sale.append(izq[i])
            i += 1
        else:
            sale.append(der[j])
            j += 1
    coste[1] += len(a)                 # escritura del resultado
    return sale + izq[i:] + der[j:]

print("umbral  comparaciones  movimientos  total")
for u in UMBRALES:
    coste = [0, 0]
    for s in SEMILLAS:
        a = datos(s)
        assert hibrida(a[:], u, coste) == sorted(a)
    c, m = [v / len(SEMILLAS) for v in coste]
    print(f"{u:6d}  {c:13.1f}  {m:11.1f}  {c + m:7.1f}")`,
cache:String.raw`# Escenario: "popular" (unas páginas se piden mucho) o "recorrido" (se intercala un barrido)
ESCENARIO = "popular"
PAGINAS, PETICIONES = 60, 1500
TAMANOS = [5, 10, 20, 40]

def aleatorios(semilla):
    x = semilla
    while True:
        x = (x * 1664525 + 1013904223) % 2**32
        yield x / 2**32

def traza():
    g = aleatorios(7)
    pesos = [1 / (k + 1) for k in range(PAGINAS)]
    acumulado, s = [], 0
    for p in pesos:
        s += p / sum(pesos)
        acumulado.append(s)
    pide, barrido = [], 0
    for _ in range(PETICIONES):
        if ESCENARIO == "recorrido" and next(g) < 0.5:
            pide.append(100 + barrido % 50)
            barrido += 1
        else:
            r, k = next(g), 0
            while k < PAGINAS - 1 and acumulado[k] < r:
                k += 1
            pide.append(k)
    return pide

def simple(pide, tam, renovar):
    cola, aciertos = [], 0            # el primero de la cola es la víctima
    for p in pide:
        if p in cola:
            aciertos += 1
            if renovar:               # LRU mueve la página usada al final
                cola.remove(p)
                cola.append(p)
        else:
            if len(cola) == tam:
                cola.pop(0)
            cola.append(p)
    return aciertos

def optima(pide, tam):                # Belady: conoce el futuro
    siguiente, visto = [0] * len(pide), {}
    for i in range(len(pide) - 1, -1, -1):
        siguiente[i] = visto.get(pide[i], 10**6)
        visto[pide[i]] = i
    cache, aciertos = {}, 0
    for i, p in enumerate(pide):
        if p in cache:
            aciertos += 1
        elif len(cache) == tam:
            lejos = max(cache.values())
            for q in cache:
                if cache[q] == lejos:
                    victima = q
                    break
            del cache[victima]
        cache[p] = siguiente[i]
    return aciertos

pide = traza()
print("tamaño   FIFO    LRU  óptima   (% de aciertos)")
for t in TAMANOS:
    f, l, o = simple(pide, t, False), simple(pide, t, True), optima(pide, t)
    assert o >= max(f, l)
    print(f"{t:6d}  {100*f/len(pide):5.1f}  {100*l/len(pide):5.1f}  {100*o/len(pide):6.1f}")`,
reintentos:String.raw`# Escenario: capacidad del servidor en peticiones por turno, 5 o 20
CAPACIDAD = 5
CLIENTES, SEMILLAS = 100, [1, 2, 3, 4, 5]
TOPE = 64                             # espera máxima, en turnos

def aleatorios(semilla):
    x = semilla
    while True:
        x = (x * 1664525 + 1013904223) % 2**32
        yield x // 65536

def espera(regla, intento, g):
    base = min(TOPE, 2 ** intento)
    if regla == "fija":
        return 4
    if regla == "exponencial":
        return base
    return 1 + next(g) % base         # exponencial con azar

def simular(regla, semilla):
    g = aleatorios(semilla)
    agenda = {0: [(c, 0) for c in range(CLIENTES)]}
    turno = intentos = atendidos = 0
    while atendidos < CLIENTES:
        llegan = agenda.pop(turno, [])
        intentos += len(llegan)
        # El servidor atiende a unos pocos y rechaza al resto
        for k, (c, n) in enumerate(llegan):
            if k < CAPACIDAD:
                atendidos += 1
                fin = turno
            else:
                t = turno + espera(regla, n + 1, g)
                agenda.setdefault(t, []).append((c, n + 1))
        turno += 1
    return intentos, fin

print("regla         intentos por cliente  último atendido (turno)")
for regla in ["fija", "exponencial", "con azar"]:
    r = [simular(regla, s) for s in SEMILLAS]
    i = sum(a for a, _ in r) / len(r) / CLIENTES
    f = sum(b for _, b in r) / len(r)
    print(f"{regla:12s}  {i:20.2f}  {f:23.1f}")`,
bloom:String.raw`import math
# Escenario: "mezcla" (función hash cuidada) o "simple" (resto de la división)
ESCENARIO = "mezcla"
N, CONSULTAS = 300, 1000

def mezcla(x, i):
    h = (x + 1 + i * 40503) % 65536
    for c in (40503, 30011, 52711):   # multiplica y combina mitades
        h = (h * c + i) % 65536
        h = h ^ (h >> 7)
    return h

def posiciones(x, m, k):
    if ESCENARIO == "mezcla":
        return [mezcla(x, i) % m for i in range(k)]
    return [(x + i) % m for i in range(k)]

# Las claves son números de pedido con saltos de 8. Las consultas, pedidos que no existen.
guardadas = [8 * i for i in range(N)]
ausentes = [8 * (N + i) for i in range(CONSULTAS)]

print("bits/clave  k  falsos positivos  teoría")
for bits in [4, 8, 12]:
    m = bits * N
    k = max(1, round(bits * math.log(2)))
    filtro = [False] * m
    for x in guardadas:
        for p in posiciones(x, m, k):
            filtro[p] = True
    esta = lambda x: all([filtro[p] for p in posiciones(x, m, k)])
    assert all([esta(x) for x in guardadas])   # nunca hay falsos negativos
    fp = sum([1 for x in ausentes if esta(x)]) / CONSULTAS
    teoria = (1 - math.exp(-k * N / m)) ** k
    print(f"{bits:10d}  {k}  {100*fp:14.2f} %  {100*teoria:4.2f} %")`,
fuga:String.raw`# Escenario: SENAL = 0 (nada que aprender) o 0.5 (cinco variables sí informan)
SENAL = 0
CASOS, VARIABLES, ELEGIDAS, PLIEGUES = 40, 80, 5, 5
SEMILLAS = [1, 2, 3, 4, 5, 6]

def aleatorios(semilla):
    x = semilla
    while True:
        x = (x * 1664525 + 1013904223) % 2**32
        yield x / 2**32

def crear(semilla):
    g = aleatorios(semilla)
    y = [i % 2 for i in range(CASOS)]
    X = [[next(g) + next(g) + next(g) - 1.5 + (SENAL * y[i] if v < 5 else 0)
          for v in range(VARIABLES)] for i in range(CASOS)]
    return X, y

def medias(X, y, filas, columnas):
    a = [X[i] for i in filas if y[i] == 0]
    b = [X[i] for i in filas if y[i] == 1]
    return [(v, sum([f[v] for f in a]) / len(a), sum([f[v] for f in b]) / len(b))
            for v in columnas]

def elegir(X, y, filas):              # las variables con más diferencia de medias
    m = medias(X, y, filas, range(VARIABLES))
    m.sort(key=lambda t: (-abs(t[2] - t[1]), t[0]))
    return [t[0] for t in m[:ELEGIDAS]]

def evaluar(X, y, dentro):
    todas, aciertos = list(range(CASOS)), 0
    fijas = elegir(X, y, todas)       # ha visto también los casos de prueba
    for p in range(PLIEGUES):
        prueba = [i for i in todas if (i // 2) % PLIEGUES == p]
        entrena = [i for i in todas if (i // 2) % PLIEGUES != p]
        columnas = elegir(X, y, entrena) if dentro else fijas
        m = medias(X, y, entrena, columnas)
        for i in prueba:              # clase cuyo centro queda más cerca
            d0 = sum([(X[i][v] - a) ** 2 for v, a, _ in m])
            d1 = sum([(X[i][v] - b) ** 2 for v, _, b in m])
            aciertos += (d1 < d0) == (y[i] == 1)
    return 100 * aciertos / CASOS

print("semilla  selección fuera  selección dentro")
fuera, dentro = [], []
for s in SEMILLAS:
    X, y = crear(s)
    fuera.append(evaluar(X, y, False))
    dentro.append(evaluar(X, y, True))
    print(f"{s:7d}  {fuera[-1]:13.1f} %  {dentro[-1]:14.1f} %")
n = len(SEMILLAS)
print(f"  media  {sum(fuera)/n:13.1f} %  {sum(dentro)/n:14.1f} %")`,
mutantes:String.raw`# Escenario: "limites" compara con valores frontera; "ampliada" añade los contiguos
ESCENARIO = "limites"
SEMILLAS = list(range(1, 11))

def aleatorios(semilla):
    x = semilla
    while True:
        x = (x * 1664525 + 1013904223) % 2**32
        yield x // 65536

ORIGINAL = {"tramo1": 5, "tramo2": 20, "gratis": 50, "bajo": 4, "medio": 7,
            "alto": 12, "op1": "<=", "op2": "<=", "op3": ">=", "extra": 3}

def cumple(a, op, b):
    return a <= b if op == "<=" else a < b if op == "<" else a >= b if op == ">=" else a > b

def envio(peso, importe, isla, c):
    if cumple(importe, c["op3"], c["gratis"]) and not isla:
        return 0
    if cumple(peso, c["op1"], c["tramo1"]):
        precio = c["bajo"]
    elif cumple(peso, c["op2"], c["tramo2"]):
        precio = c["medio"]
    else:
        precio = c["alto"]
    return precio + (c["extra"] if isla else 0)

# Cada mutante cambia una sola cosa del original
mutantes = []
for campo, valor in ORIGINAL.items():
    if campo[:2] == "op":
        mutantes.append(dict(ORIGINAL, **{campo: valor[0]}))
        mutantes.append(dict(ORIGINAL, **{campo: {"<=": ">", ">=": "<"}[valor]}))
    else:
        for d in (-1, 1):
            mutantes.append(dict(ORIGINAL, **{campo: valor + d}))

def detectados(casos):
    return sum([1 for m in mutantes
                if any([envio(p, i, z, m) != envio(p, i, z, ORIGINAL) for p, i, z in casos])])

lineas = [(3, 60, False), (3, 10, False), (10, 10, False), (30, 10, True)]
limites = [(5, 10, False), (20, 10, False), (21, 10, True), (1, 50, False)]
if ESCENARIO == "ampliada":
    limites += [(6, 10, False), (1, 49, False)]

def al_azar(n, semilla):
    g = aleatorios(semilla)
    return [(1 + next(g) % 40, next(g) % 100, next(g) % 2 == 1) for _ in range(n)]

total = len(mutantes)
print(f"mutantes creados: {total}")
print("suite                casos  detectados")
for nombre, casos in [("cubre las líneas", lineas), ("valores límite", limites)]:
    print(f"{nombre:19s}  {len(casos):5d}  {100*detectados(casos)/total:8.1f} %")
for n in [len(limites), 20, 50]:
    d = sum([detectados(al_azar(n, s)) for s in SEMILLAS]) / len(SEMILLAS)
    print(f"al azar (media)      {n:5d}  {100*d/total:8.1f} %")`,
privacidad:String.raw`# Escenario: municipio de 2000 o de 200 habitantes en la muestra
HABITANTES = 2000
CODIGOS = 5

def aleatorios(semilla):
    x = semilla
    while True:
        x = (x * 1664525 + 1013904223) % 2**32
        yield x // 65536

g = aleatorios(11)
personas = [(next(g) % CODIGOS, 1940 + next(g) % 70, 1 + next(g) % 12, next(g) % 2)
            for _ in range(HABITANTES)]    # código postal, año, mes, sexo

publicaciones = [
    ("código, año, mes y sexo", lambda p: p),
    ("código, año y sexo", lambda p: (p[0], p[1], p[3])),
    ("código, década y sexo", lambda p: (p[0], p[1] // 10, p[3])),
    ("década y sexo", lambda p: (p[1] // 10, p[3])),
]

print("datos publicados          únicas  en grupos < 5  grupo menor")
for nombre, ver in publicaciones:
    grupos = {}
    for p in personas:
        clave = ver(p)
        grupos[clave] = grupos.get(clave, 0) + 1
    tam = list(grupos.values())
    unicas = sum([1 for t in tam if t == 1])
    pocas = sum([t for t in tam if t < 5])
    print(f"{nombre:24s}  {100*unicas/HABITANTES:4.1f} %  {100*pocas/HABITANTES:11.1f} %  {min(tam):11d}")`,
tokens:String.raw`# Escenario: idioma del texto con el que se entrena el vocabulario, "en" o "mixto"
ENTRENA = "en"
FUSIONES = [0, 20, 40, 80]

EN = """the river runs from the mountain to the sea and the people of the valley
use the water for the fields and for the houses in the summer there is less rain
and the level of the river goes down so the farmers have to share the water when
the winter comes the snow covers the mountain and the river grows again"""
ES = """el río baja de la montaña al mar y la gente del valle usa el agua para los
campos y para las casas en verano llueve menos y el nivel del río baja así que los
agricultores tienen que repartir el agua cuando llega el invierno la nieve cubre
la montaña y el río vuelve a crecer"""
PRUEBA = {
    "inglés": "the people share the water of the river when there is less snow",
    "español": "la gente reparte el agua del río cuando hay menos nieve",
}

def palabras(texto):
    cuenta = {}
    for p in texto.split():
        p = tuple(p) + ("_",)
        cuenta[p] = cuenta.get(p, 0) + 1
    return cuenta

def unir(p, par):
    sale, i = [], 0
    while i < len(p):
        if i + 1 < len(p) and (p[i], p[i + 1]) == par:
            sale.append(p[i] + p[i + 1])
            i += 2
        else:
            sale.append(p[i])
            i += 1
    return tuple(sale)

def aprender(texto, n):
    vocab, reglas = palabras(texto), []
    for _ in range(n):
        pares = {}
        for p, veces in vocab.items():
            for i in range(len(p) - 1):
                par = (p[i], p[i + 1])
                pares[par] = pares.get(par, 0) + veces
        if not pares:
            break
        mayor = max(pares.values())
        mejor = min([q for q in pares if pares[q] == mayor])
        reglas.append(mejor)
        nuevo = {}
        for p, veces in vocab.items():
            nuevo[unir(p, mejor)] = veces
        vocab = nuevo
    return reglas

def contar(frase, reglas):
    total = 0
    for p in frase.split():
        p = tuple(p) + ("_",)
        for r in reglas:
            p = unir(p, r)
        total += len(p)
    return total

mitad = EN[:len(EN) // 2] + " " + ES[:len(ES) // 2]
reglas = aprender(EN if ENTRENA == "en" else mitad, max(FUSIONES))
print("fusiones  inglés  español  (tokens por palabra)")
for n in FUSIONES:
    r = [contar(f, reglas[:n]) / len(f.split()) for f in PRUEBA.values()]
    print(f"{n:8d}  {r[0]:6.2f}  {r[1]:7.2f}")`
})
