dato('mercados',{
  titulo:'Simulador de mercados',
  ruta:'Análisis financiero cuantitativo',
  horas:10,
  archivo:'mercado.py',
  resumen:'Un mercado simulado con su libro de órdenes, precios al azar que se pueden repetir y un banco de pruebas para estrategias. Sirve para descubrir por qué casi todas las que parecen ganar no ganan.',
  requiere:['04.05','04.10','20.06','30.09'],
  encargo:[
    'Un club de inversión de estudiantes ha encontrado una estrategia que, según su hoja de cálculo, habría ganado un 40 % al año. Antes de poner dinero, alguien sensato te pide que la revises.',
    'Los fallos habituales en estas pruebas son cuatro: usar un dato que ese día aún no se conocía, olvidar las comisiones, mirar solo la ganancia y no el riesgo, y probar cien estrategias para enseñar la mejor. Vas a construir un simulador en el que puedas provocar cada uno y medir cuánto engaña.',
    {nota:'Todo es simulado y con fines de aprendizaje. Nada de lo que hagas aquí es una recomendación de inversión ni predice precios reales.'}
  ],
  decision:{
    p:['Creas un mercado en el que los precios suben y bajan al azar, sin ninguna tendencia. Pruebas en él cien estrategias distintas durante un año. ¿Cuántas crees que acabarán ganando? ¿Y cuánto ganará la mejor? Apunta dos números.'],
    respuesta:['Sin comisiones, alrededor de la mitad acabará por encima de cero solo por azar. Si fueran cien apuestas independientes con una volatilidad del 20 %, la mejor rondaría el 50 % sin tener ningún mérito, porque es el máximo de cien sorteos. Si se parecen entre sí, como las de este proyecto, el efecto es menor y sigue existiendo.','La lección es que «esta estrategia ganó un 40 %» no dice nada si no sabes cuántas se probaron antes. En la parte del ordenador lo medirás con tus propias funciones.']
  },
  pasos:[
    {t:'Un azar que se puede repetir',fichas:['04.04','26.07'],
      p:['Para comparar dos estrategias necesitas el mismo mercado, así que el azar tiene que poder repetirse. Un generador congruencial calcula cada número a partir del anterior:',
        {codigo:'estado  = (1664525 · estado + 1013904223) mod 2³²\nuniforme = estado / 2³²'},
        'Escribe la clase `Azar(semilla)` con `uniforme()`, entre 0 y 1, y `normal()`, con media 0 y desviación 1. Para la normal usa dos uniformes: `raíz(-2 · ln(1 - u1)) · cos(2π · u2)`.'],
      plantilla:String.raw`import math


class Azar:
    def __init__(self, semilla):
        self.estado = semilla

    def uniforme(self):
        return 0

    def normal(self):
        return 0


def media(xs):
    return sum(xs) / len(xs)


def desviacion(xs):
    m = media(xs)
    return math.sqrt(sum((x - m) ** 2 for x in xs) / (len(xs) - 1))


def tirar(que, n, semilla=1):
    azar = Azar(semilla)
    return [azar.normal() if que == "normal" else azar.uniforme() for _ in range(n)]
`,
      solucion:String.raw`import math


class Azar:
    def __init__(self, semilla):
        self.estado = semilla

    def uniforme(self):
        self.estado = (1664525 * self.estado + 1013904223) % 2 ** 32
        return self.estado / 2 ** 32

    def normal(self):
        u1, u2 = self.uniforme(), self.uniforme()
        return math.sqrt(-2 * math.log(1 - u1)) * math.cos(2 * math.pi * u2)


def media(xs):
    return sum(xs) / len(xs)


def desviacion(xs):
    m = media(xs)
    return math.sqrt(sum((x - m) ** 2 for x in xs) / (len(xs) - 1))


def tirar(que, n, semilla=1):
    azar = Azar(semilla)
    return [azar.normal() if que == "normal" else azar.uniforme() for _ in range(n)]
`,
      casos:[
        ['(lambda a: [a.uniforme(), a.estado][1])(Azar(1))','1015568748'],['tirar("uniforme", 5, 7) == tirar("uniforme", 5, 7)','True'],['tirar("uniforme", 5, 7) == tirar("uniforme", 5, 8)','False'],
        ['all(0 <= u < 1 for u in tirar("uniforme", 500))','True'],['abs(media(tirar("normal", 2000))) < 0.08','True'],['abs(desviacion(tirar("normal", 2000)) - 1) < 0.08','True']],
      pista:'Guarda el estado nuevo en `self.estado` antes de devolver el número. Se usa `1 - u1` porque `u1` puede ser 0 y el logaritmo de 0 no existe.',
      comentario:'Con la misma semilla sale siempre la misma secuencia. Este generador es suficiente para aprender. Para trabajo serio usa el de `random` o NumPy, y nunca uno de estos para claves: quien vea un número puede calcular todos los siguientes.'},
    {t:'Generar un mercado',fichas:['04.10','20.06','30.01'],
      p:['El modelo más usado multiplica el precio cada día por un factor al azar. Con una tendencia anual `mu`, una volatilidad anual `sigma` y 252 días de mercado:',
        {codigo:'factor = exp((mu - sigma²/2) / 252 + sigma · z / raíz(252))     z es normal'},
        'Escribe `trayectoria(precio, mu, sigma, dias, azar)`, que devuelve `dias + 1` precios empezando por el inicial, y `rendimientos(precios)`, con el cambio relativo de cada día respecto al anterior.'],
      plantilla:String.raw`def trayectoria(precio, mu, sigma, dias, azar):
    return [precio]


def rendimientos(precios):
    return []
`,
      solucion:String.raw`def trayectoria(precio, mu, sigma, dias, azar):
    precios = [precio]
    for _ in range(dias):
        factor = math.exp((mu - sigma ** 2 / 2) / 252 + sigma * azar.normal() / math.sqrt(252))
        precios.append(precios[-1] * factor)
    return precios


def rendimientos(precios):
    return [b / a - 1 for a, b in zip(precios, precios[1:])]
`,
      casos:[
        ['len(trayectoria(100, 0, 0.2, 252, Azar(1)))','253'],['trayectoria(100, 0, 0.2, 0, Azar(1))','[100]'],['round(trayectoria(100, 0.1, 0, 252, Azar(1))[-1], 4)','110.5171'],
        ['min(trayectoria(100, 0, 0.8, 1000, Azar(3))) > 0','True'],['rendimientos([100, 110, 99])[0] > 0','True'],['[round(r, 6) for r in rendimientos([100, 150, 75])]','[0.5, -0.5]'],
        ['abs(desviacion(rendimientos(trayectoria(100, 0, 0.2, 1500, Azar(5)))) * math.sqrt(252) - 0.2) < 0.015','True']],
      pista:'La volatilidad crece con la raíz del tiempo y por eso se divide entre la raíz de 252. La tendencia crece con el tiempo y se divide entre 252.',
      comentario:'Subir un 50 % y bajar un 50 % no te deja donde estabas: acabas con 75. De ahí viene el término `sigma²/2`. El modelo se queda corto en algo importante: los mercados reales tienen días extremos con mucha más frecuencia que una normal.'},
    {t:'El libro de órdenes',fichas:['11.09','30.09'],
      p:['El precio sale de cruzar órdenes. Escribe la clase `Libro`. `enviar(lado, precio, cantidad)`, con lado `"compra"` o `"venta"`, devuelve la lista de `(precio, cantidad)` de lo que se ha cruzado al momento. Lo que sobra queda esperando.',
        {lista:['Una compra se cruza con las ventas de precio igual o menor, empezando por la más barata.','Una venta se cruza con las compras de precio igual o mayor, empezando por la más cara.','A igual precio, va antes la que llegó primero.','El cruce se hace al precio de la orden que estaba esperando.']},
        '`mejores()` devuelve `(mejor compra, mejor venta)`, con `None` donde no haya. Los precios van en céntimos enteros.'],
      plantilla:String.raw`class Libro:
    def __init__(self):
        self.compras = []
        self.ventas = []

    def enviar(self, lado, precio, cantidad):
        return []

    def mejores(self):
        return None


def sesion(*ordenes):
    """'c100x5' compra 5 a 100 y 'v101x3' vende 3 a 101."""
    libro, cruces = Libro(), []
    for o in ordenes:
        precio, cantidad = o[1:].split("x")
        cruces += libro.enviar("compra" if o[0] == "c" else "venta", int(precio), int(cantidad))
    return cruces, libro.mejores()
`,
      solucion:String.raw`class Libro:
    def __init__(self):
        self.compras = []
        self.ventas = []

    def enviar(self, lado, precio, cantidad):
        es_compra = lado == "compra"
        enfrente = self.ventas if es_compra else self.compras
        cruces = []
        while cantidad and enfrente:
            mejor = enfrente[0]
            if (mejor[0] > precio) if es_compra else (mejor[0] < precio):
                break
            n = min(cantidad, mejor[1])
            cruces.append((mejor[0], n))
            cantidad -= n
            mejor[1] -= n
            if mejor[1] == 0:
                enfrente.pop(0)
        if cantidad:
            propio = self.compras if es_compra else self.ventas
            i = 0
            while i < len(propio) and ((propio[i][0] >= precio) if es_compra else (propio[i][0] <= precio)):
                i += 1
            propio.insert(i, [precio, cantidad])
        return cruces

    def mejores(self):
        return (self.compras[0][0] if self.compras else None,
                self.ventas[0][0] if self.ventas else None)


def sesion(*ordenes):
    """'c100x5' compra 5 a 100 y 'v101x3' vende 3 a 101."""
    libro, cruces = Libro(), []
    for o in ordenes:
        precio, cantidad = o[1:].split("x")
        cruces += libro.enviar("compra" if o[0] == "c" else "venta", int(precio), int(cantidad))
    return cruces, libro.mejores()
`,
      casos:[
        ['sesion("c100x5", "v102x5")','([], (100, 102))'],['sesion("v102x5", "v101x5", "c105x7")','([(101, 5), (102, 2)], (None, 102))'],['sesion("c100x5", "c101x5", "v99x7")','([(101, 5), (100, 2)], (100, None))'],
        ['sesion("v101x2", "c101x5")','([(101, 2)], (101, None))'],['sesion("v101x1", "v101x2", "c101x2")','([(101, 1), (101, 1)], (None, 101))'],['sesion()','([], (None, None))']],
      pista:'Mantén cada lista ordenada con la mejor orden en la posición 0. Al insertar, pasa por delante de las que tienen el mismo precio.',
      comentario:'La compra a 105 paga 101 y 102, no 105. También se ve un coste oculto: al comprar 7 unidades has movido el precio. Cuanto mayor es la orden, peor sale el precio medio. Una prueba que supone comprar cualquier cantidad al último precio es optimista.'},
    {t:'Probar una estrategia sin hacer trampas',fichas:['20.06','21.02'],
      p:['La estrategia clásica compara dos medias: si la de los últimos días supera a la de un plazo más largo, está dentro del mercado (1), y si no, fuera (0). Escribe `senales(precios, corta, larga)`, que da un 1 o un 0 por día usando los precios hasta ese día incluido. Sin suficientes días para la larga, 0.',
        'Escribe `patrimonio(precios, senal, comision)`. Empieza en 1. La señal del día `i` se conoce al cierre, así que decide lo que ganas entre `i` y `i + 1`. Cada vez que la posición cambia pagas `comision`, una parte del patrimonio, antes de aplicar el rendimiento. Antes de empezar estás fuera.'],
      plantilla:String.raw`def senales(precios, corta, larga):
    return []


def patrimonio(precios, senal, comision=0.001):
    valores = [1]
    return valores
`,
      solucion:String.raw`def senales(precios, corta, larga):
    salida = []
    for i in range(len(precios)):
        if i + 1 < larga:
            salida.append(0)
            continue
        rapida = media(precios[i + 1 - corta:i + 1])
        lenta = media(precios[i + 1 - larga:i + 1])
        salida.append(1 if rapida > lenta else 0)
    return salida


def patrimonio(precios, senal, comision=0.001):
    valores, dentro = [1], 0
    for i in range(len(precios) - 1):
        valor = valores[-1]
        if senal[i] != dentro:
            valor *= 1 - comision
            dentro = senal[i]
        if dentro:
            valor *= precios[i + 1] / precios[i]
        valores.append(valor)
    return valores
`,
      casos:[
        ['senales([1, 2, 3, 2, 1], 1, 2)','[0, 1, 1, 0, 0]'],['senales([1, 2], 1, 3)','[0, 0]'],['patrimonio([100, 200, 100], [0, 0, 0])','[1, 1, 1]'],
        ['patrimonio([100, 200, 100], [1, 0, 0], 0)','[1, 2, 2]'],['patrimonio([100, 200, 100], [0, 1, 1], 0)','[1, 1, 0.5]'],['[round(v, 6) for v in patrimonio([100, 100, 100], [1, 0, 1], 0.01)]','[1, 0.99, 0.9801]'],
        ['senales([1, 2, 3, 9], 1, 2)[:3] == senales([1, 2, 3, 0], 1, 2)[:3]','True']],
      pista:'El rendimiento entre `i` y `i + 1` lo gobierna `senal[i]`. Si usas `senal[i + 1]`, estás decidiendo hoy con el precio de mañana.',
      comentario:'La última prueba es la que detecta trampas: cambia el futuro y comprueba que las señales pasadas no se mueven. Puedes aplicarla a cualquier estrategia, aunque no entiendas cómo está hecha.'},
    {t:'Medir el riesgo además de la ganancia',fichas:['04.01','04.07'],
      p:['Escribe tres medidas sobre una lista de patrimonios diarios:',
        {lista:['`anual(valores)`: la rentabilidad anual equivalente, `(final / inicial)^(252 / días) - 1`. Los días son los tramos, uno menos que los valores.','`caida(valores)`: la mayor pérdida desde un máximo anterior, como número positivo. Es lo peor que habrías tenido que aguantar.','`sharpe(valores)`: la media de los rendimientos diarios entre su desviación, multiplicada por la raíz de 252. Si la desviación es 0, devuelve 0.']}],
      plantilla:String.raw`def anual(valores):
    return None


def caida(valores):
    return None


def sharpe(valores):
    return None
`,
      solucion:String.raw`def anual(valores):
    return (valores[-1] / valores[0]) ** (252 / (len(valores) - 1)) - 1


def caida(valores):
    maximo, peor = valores[0], 0
    for v in valores:
        maximo = max(maximo, v)
        peor = max(peor, 1 - v / maximo)
    return peor


def sharpe(valores):
    r = rendimientos(valores)
    d = desviacion(r)
    return media(r) / d * math.sqrt(252) if d > 0 else 0
`,
      casos:[
        ['round(anual([1] * 252 + [1.1]), 6)','0.1'],['round(anual([1] * 126 + [1.1]), 6)','0.21'],['caida([1, 2, 1, 3, 2.4])','0.5'],['caida([1, 2, 3])','0'],
        ['sharpe([1, 1, 1])','0'],['sharpe([1, 1.02, 1.03, 1.06]) > 0','True'],['round(sharpe([1, 1.1, 0.99]), 6)','0']],
      pista:'Para la caída, recorre una vez llevando el máximo hasta el momento.',
      comentario:'Una caída del 50 % necesita una subida del 100 % para recuperarse. En la práctica casi nadie aguanta una así sin vender. El Sharpe con un año de datos es muy impreciso: su error típico ronda 1, así que un valor de 0,8 es compatible con no tener ningún mérito.'}
  ],
  demo:{
    p:['La estrategia de medias en tres mercados sin tendencia, con y sin comisión, frente a comprar y no tocar nada. Prueba otras semillas y otros plazos.'],
    src:String.raw`print("semilla  cambios  sin com.  con com.  comprar  peor caída")
for semilla in (1, 2, 3):
    precios = trayectoria(100, 0, 0.2, 504, Azar(semilla))
    s = senales(precios, 5, 20)
    cambios = sum(a != b for a, b in zip([0] + s, s))
    limpia, real = patrimonio(precios, s, 0), patrimonio(precios, s, 0.002)
    comprar = patrimonio(precios, [1] * len(precios), 0.002)
    print(f"{semilla:>7}{cambios:>9}{anual(limpia):>10.1%}{anual(real):>10.1%}{anual(comprar):>9.1%}{caida(real):>12.1%}")
`,
    observa:['Fíjate en la distancia entre las columnas con y sin comisión. No depende de la suerte: depende de cuántas veces entras y sales. Los resultados cambian mucho de una semilla a otra, y en ninguno de los tres mercados había nada que descubrir.']
  },
  ordenador:[
    {t:'La mejor de cien',
      p:['Este programa repite el error del club. Crea un mercado sin tendencia, prueba cien combinaciones de medias, se queda con la mejor y la sigue usando al año siguiente. Lo hace en muchos mercados distintos para que el resultado no dependa de uno.'],
      archivo:'cien.py',
      src:String.raw`import sys

from mercado import Azar, anual, media, patrimonio, senales, trayectoria

MERCADOS = int(sys.argv[1]) if len(sys.argv) > 1 else 200
COMISION = float(sys.argv[2]) if len(sys.argv) > 2 else 0.001
PLAZOS = [(c, l) for c in range(1, 11) for l in range(15, 65, 5)]

elegida, despues, positivas = [], [], []
for semilla in range(MERCADOS):
    precios = trayectoria(100, 0, 0.2, 504, Azar(semilla * 7919 + 1))
    primero = precios[:253]
    notas = []
    for corta, larga in PLAZOS:
        notas.append((anual(patrimonio(primero, senales(primero, corta, larga), COMISION)), corta, larga))
    positivas.append(sum(n[0] > 0 for n in notas))
    mejor, corta, larga = max(notas)
    # El segundo año usa el pasado para calcular las medias, pero solo se mide desde el día 252.
    s = senales(precios, corta, larga)
    elegida.append(mejor)
    despues.append(anual(patrimonio(precios[252:], s[252:], COMISION)))
print(f"{len(PLAZOS)} estrategias en {MERCADOS} mercados sin tendencia")
print(f"Estrategias que ganan el primer año: {media(positivas):.0f} de {len(PLAZOS)}")
print(f"La mejor, el año en que se eligió:   {media(elegida):+.1%}")
print(f"Esa misma, el año siguiente:         {media(despues):+.1%}")
`,
      orden:'python3 cien.py 200',
      comprueba:['Compara las dos últimas líneas con los números que apuntaste al principio. Las cien estrategias se parecen mucho entre sí, así que no equivalen a cien sorteos independientes. Con estrategias más variadas, la mejor sería aún más llamativa.'],
      prueba:()=>'python3 cien.py 12'},
    {t:'Repetirlo con precios reales',
      p:['Consigue un CSV de precios diarios de un índice en una fuente que permita descargarlos y anota de dónde sale. Pon los datos en dos columnas, `fecha;cierre`. El programa elige los plazos con la primera mitad y los examina con la segunda.'],
      archivo:'real.py',
      src:String.raw`import csv
import sys

from mercado import anual, caida, patrimonio, senales, sharpe

COMISION = 0.001
with open(sys.argv[1], encoding="utf-8", newline="") as f:
    filas = sorted((d["fecha"], float(d["cierre"].replace(",", "."))) for d in csv.DictReader(f, delimiter=";"))
precios, mitad = [p for _, p in filas], len(filas) // 2
if len(precios) < 300 or min(precios) <= 0:
    sys.exit("Hacen falta al menos 300 precios positivos")


def nota(desde, hasta, plazos):
    s = senales(precios[:hasta], *plazos)
    return patrimonio(precios[desde:hasta], s[desde:hasta], COMISION)


plazos = max(((c, l) for c in (1, 5, 10, 20) for l in (50, 100, 150)), key=lambda p: anual(nota(0, mitad, p)))
print(f"De {filas[0][0]} a {filas[-1][0]}. Plazos elegidos con la primera mitad: {plazos}")
for nombre, valores in [
        ("Primera mitad", nota(0, mitad, plazos)),
        ("Segunda mitad", nota(mitad, len(precios), plazos)),
        ("Comprar y esperar, segunda mitad", patrimonio(precios[mitad:], [1] * (len(precios) - mitad), COMISION))]:
    print(f"{nombre:<34}{anual(valores):+8.1%} al año, caída {caida(valores):.1%}, Sharpe {sharpe(valores):.2f}")
`,
      orden:'python3 real.py precios.csv',
      comprueba:['Mira los resultados de la segunda mitad una sola vez. Si después vuelves a cambiar los plazos para mejorarla, deja de ser un examen. Ten en cuenta también que un índice no incluye las empresas que desaparecieron, y que sin dividendos comprar y esperar sale peor de lo que fue.'],
      prueba:()=>`python3 - <<'P'
from mercado import *
with open('p.csv', 'w') as f:
    f.write('fecha;cierre\\n')
    for i, p in enumerate(trayectoria(100, .05, .2, 599, Azar(4))): f.write(f'{i:05d};{p:.2f}\\n')
P
python3 real.py p.csv`}
  ],
  memoria:['Escribe la respuesta al club en una página. Explica con tus resultados cuánto puede ganar por puro azar la mejor de cien estrategias. Di qué tres preguntas les harías sobre su 40 %. Describe qué prueba tendría que superar antes de que te pareciera creíble, aunque no te comprometas a que después funcione.'],
  rubrica:[['Los cinco pasos pasan todas las pruebas con mi código',3],['He medido lo que gana la mejor de cien el año de la elección y el siguiente',3],['He comprobado con una prueba que ninguna señal usa el futuro',2],['La respuesta al club se entiende sin saber de finanzas',1],['No he vuelto a ajustar tras mirar la segunda mitad',1]],
  seguir:['Sustituye la normal por sacudidas con más días extremos y mide cómo cambia la peor caída.','Haz que la estrategia opere contra tu libro de órdenes y calcula el coste de mover el precio.','Valora una opción con 10.000 trayectorias y compara con la fórmula de Black y Scholes.','Optimiza el reparto entre tres activos con [[25.09]] y pruébalo fuera de la muestra.']
})
