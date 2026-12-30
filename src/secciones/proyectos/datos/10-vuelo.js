dato('vuelo',{
  titulo:'Simulador de vuelo',
  ruta:'Robótica',
  horas:9,
  archivo:'vuelo.py',
  resumen:'La física de una avioneta vista de perfil, un piloto automático que mantiene la altitud y unos sensores con ruido. Lo pruebas en cientos de vuelos con turbulencia antes de fiarte de él.',
  requiere:['02.07','23.03','23.07','30.06'],
  encargo:[
    'Un equipo universitario diseña un piloto automático para una avioneta no tripulada. Antes de volar nada, quieren un simulador donde estrellarse salga gratis. Tiene que responder a una pregunta: ¿el control sube de 1.000 a 1.200 metros sin entrar en pérdida, aunque los sensores fallen un poco y el aire se mueva?',
    'Entrar en pérdida es lo que ocurre cuando el ala ataca el aire con demasiado ángulo: deja de sustentar y el avión cae. Un piloto automático impaciente lo provoca al intentar subir deprisa.',
    {tabla:{cab:['Dato del avión','Valor'],filas:[['Masa','1.000 kg'],['Superficie del ala','16 m²'],['Empuje máximo','3.000 N'],['Ángulo de pérdida','15°']]}},
    {nota:'El modelo es de perfil y muy simplificado, con valores redondeados del orden de los de una avioneta. Sirve para aprender control y no para entrenar pilotos ni para volar un aparato real.'}
  ],
  decision:{
    p:['Tienes dos formas de saber la altitud. El barómetro mide la altitud y tiembla unos metros. El variómetro mide la velocidad de subida, es muy suave y tiene un pequeño error constante. Si solo pudieras usar una, ¿cuál? ¿Y si puedes usar las dos?'],
    respuesta:['Solo una: el barómetro. Se equivoca, pero su error no crece. Sumar la velocidad de subida arrastra el error constante: 0,2 m/s de desvío son 120 metros en diez minutos.','Con las dos se aprovecha lo mejor de cada una: la suavidad del variómetro para los segundos y la referencia del barómetro para los minutos. Es el filtro complementario del último paso.']
  },
  pasos:[
    {t:'Las fuerzas del aire',fichas:['30.01','02.01'],
      p:['El aire empuja más cuanto más denso es y más rápido vas. Escribe estas funciones con las fórmulas dadas. Los ángulos de ataque van en grados.',
        {codigo:'densidad(h)  = 1,225 · (1 - 0,0000225577 · h)^{4,2559}\ncl(alfa)     = 0,3 + 0,085 · alfa                si alfa ≤ 15\n             = máximo(0,6, 1,575 - 0,1·(alfa-15)) si alfa > 15\ncd(alfa)     = 0,03 + 0,055 · cl²\npresión      = densidad · v² / 2\nsustentación = presión · 16 · cl      resistencia = presión · 16 · cd'.replace('^{4,2559}','^4,2559')},
        '`fuerzas(v, h, alfa)` devuelve `(sustentación, resistencia)`. `perdida(h)` devuelve la velocidad mínima a la que el ala puede sostener el peso, con el mayor `cl` posible, que es 1,575.'],
      plantilla:String.raw`import math

MASA, ALA, G, EMPUJE_MAX = 1000, 16, 9.81, 3000


def densidad(h):
    return 1.225


def cl(alfa):
    return 0


def cd(alfa):
    return 0


def fuerzas(v, h, alfa):
    return 0, 0


def perdida(h):
    return 0
`,
      solucion:String.raw`import math

MASA, ALA, G, EMPUJE_MAX = 1000, 16, 9.81, 3000


def densidad(h):
    return 1.225 * (1 - 2.25577e-5 * h) ** 4.2559


def cl(alfa):
    if alfa <= 15:
        return 0.3 + 0.085 * alfa
    return max(0.6, 1.575 - 0.1 * (alfa - 15))


def cd(alfa):
    return 0.03 + 0.055 * cl(alfa) ** 2


def fuerzas(v, h, alfa):
    presion = densidad(h) * v * v / 2
    return presion * ALA * cl(alfa), presion * ALA * cd(alfa)


def perdida(h):
    return math.sqrt(2 * MASA * G / (densidad(h) * ALA * 1.575))
`,
      casos:[
        ['round(densidad(0), 3)','1.225'],['round(densidad(3000), 3)','0.909'],['round(cl(15), 3)','1.575'],['round(cl(20), 3)','1.075'],['cl(60)','0.6'],['round(cd(0), 5)','0.03495'],
        ['round(fuerzas(50, 0, 4)[0])','15680'],['round(fuerzas(50, 0, 4)[1])','1287'],['round(fuerzas(100, 0, 4)[0] / fuerzas(50, 0, 4)[0], 6)','4'],['round(perdida(0), 1)','25.2'],['perdida(2000) > perdida(0)','True']],
      pista:'Para la velocidad de pérdida, iguala la sustentación al peso, `MASA · G`, y despeja `v`.',
      comentario:'Al doble de velocidad, cuatro veces más fuerza. Y a 2.000 metros hay que ir más rápido para no caer, porque hay menos aire. Son 25 m/s a nivel del mar, unos 91 km/h.'},
    {t:'Volar recto',fichas:['30.03','02.04'],
      p:['En vuelo recto y estable, las fuerzas se compensan. El empuje se inclina con el morro y ayuda un poco a sostener:',
        {codigo:'sustentación + empuje · sen(alfa) = peso\nempuje · cos(alfa)                = resistencia'},
        'Escribe `crucero(v, h)`, que devuelve el par `(alfa, empuje)` que cumple las dos. Cada una depende de la otra, así que se resuelve repitiendo: empieza con empuje 0, calcula el `cl` necesario, despeja `alfa`, recalcula el empuje y vuelve a empezar 30 veces. Si `alfa` pasa de 15 o el empuje pasa del máximo, lanza `ValueError`: el avión no puede volar así.'],
      plantilla:String.raw`def crucero(v, h):
    return None


def falla(funcion, *datos):
    try:
        funcion(*datos)
    except ValueError:
        return True
    return False
`,
      solucion:String.raw`def crucero(v, h):
    alfa = empuje = 0
    presion = densidad(h) * v * v / 2
    for _ in range(30):
        necesario = (MASA * G - empuje * math.sin(math.radians(alfa))) / (presion * ALA)
        alfa = (necesario - 0.3) / 0.085
        if not -10 <= alfa <= 15:
            raise ValueError("velocidad imposible para esta altitud")
        empuje = fuerzas(v, h, alfa)[1] / math.cos(math.radians(alfa))
    if empuje > EMPUJE_MAX:
        raise ValueError("falta empuje")
    return alfa, empuje


def falla(funcion, *datos):
    try:
        funcion(*datos)
    except ValueError:
        return True
    return False
`,
      casos:[
        ['(lambda c: round(fuerzas(50, 1000, c[0])[0] + c[1] * math.sin(math.radians(c[0]))))(crucero(50, 1000))','9810'],
        ['(lambda c: round(c[1] * math.cos(math.radians(c[0])) - fuerzas(50, 1000, c[0])[1], 6) == 0)(crucero(50, 1000))','True'],
        ['crucero(35, 1000)[0] > crucero(60, 1000)[0]','True'],['falla(crucero, 20, 1000)','True'],['falla(crucero, 110, 0)','True'],
        ['crucero(40, 1000)[1] < crucero(60, 1000)[1]','True']],
      pista:'`cl = 0,3 + 0,085 · alfa`, así que `alfa = (cl - 0,3) / 0,085`. Para usar `math.sin` pasa los grados a radianes.',
      comentario:'Se llama iteración de punto fijo y aquí converge deprisa porque el empuje influye poco en la sustentación. En otros problemas puede alejarse de la solución. Volar despacio exige más ángulo, y ahí está el peligro: menos margen antes de los 15°.'},
    {t:'Hacer que el tiempo avance',fichas:['30.05','30.06'],
      p:['El estado es `(x, h, v, g)`: distancia, altitud, velocidad y ángulo de la trayectoria en radianes, positivo al subir. Sus cambios por segundo son:',
        {codigo:"x' = v · cos g\nh' = v · sen g\nv' = (empuje · cos alfa - resistencia) / masa - G · sen g\ng' = (sustentación + empuje · sen alfa) / (masa · v) - G · cos g / v"},
        'Escribe `cambios(e, alfa, empuje)` y `avanzar(e, alfa, empuje, dt)` con el método de Runge-Kutta de orden 4: mide el cambio al principio, dos veces en el medio y al final, y combina con pesos 1, 2, 2, 1.'],
      plantilla:String.raw`def cambios(e, alfa, empuje):
    x, h, v, g = e
    return (0, 0, 0, 0)


def avanzar(e, alfa, empuje, dt):
    return e


def volar(e, alfa, empuje, segundos, dt=0.1):
    for _ in range(round(segundos / dt)):
        e = avanzar(e, alfa, empuje, dt)
    return e
`,
      solucion:String.raw`def cambios(e, alfa, empuje):
    x, h, v, g = e
    sube, frena = fuerzas(v, h, alfa)
    a = math.radians(alfa)
    return (v * math.cos(g), v * math.sin(g),
            (empuje * math.cos(a) - frena) / MASA - G * math.sin(g),
            (sube + empuje * math.sin(a)) / (MASA * v) - G * math.cos(g) / v)


def avanzar(e, alfa, empuje, dt):
    def desde(k, parte):
        return tuple(a + b * dt * parte for a, b in zip(e, k))
    k1 = cambios(e, alfa, empuje)
    k2 = cambios(desde(k1, 0.5), alfa, empuje)
    k3 = cambios(desde(k2, 0.5), alfa, empuje)
    k4 = cambios(desde(k3, 1), alfa, empuje)
    return tuple(a + dt * (p + 2 * q + 2 * r + s) / 6 for a, p, q, r, s in zip(e, k1, k2, k3, k4))


def volar(e, alfa, empuje, segundos, dt=0.1):
    for _ in range(round(segundos / dt)):
        e = avanzar(e, alfa, empuje, dt)
    return e
`,
      casos:[
        ['[round(c, 6) == 0 for c in cambios((0, 1000, 50, 0), *crucero(50, 1000))]','[False, True, True, True]'],
        ['abs(volar((0, 1000, 50, 0), *crucero(50, 1000), 20)[1] - 1000) < 0.01','True'],['round(volar((0, 1000, 50, 0), *crucero(50, 1000), 20)[0])','1000'],
        ['volar((0, 1000, 50, 0), 4, 0, 20)[1] < 1000','True'],
        ['abs(volar((0, 1000, 50, 0), 6, 1000, 8, 0.2)[1] - volar((0, 1000, 50, 0), 6, 1000, 8, 0.1)[1]) < 0.001','True']],
      pista:'`desde(k, parte)` es el estado tras avanzar una parte del paso con el cambio `k`. El último usa el paso completo.',
      comentario:'La primera comprobación es la mejor que puedes hacer en una simulación: en equilibrio no debe cambiar nada. La última reduce el paso a la mitad y exige el mismo resultado. Si no saliera igual, el paso sería demasiado grande para fiarse.'},
    {t:'El piloto automático',fichas:['23.07','23.06'],
      p:['El control va en cascada. Primero decide cuánto quiere subir según lo que falta. Después mueve el morro para conseguir esa subida. El motor se ocupa de la velocidad.',
        {codigo:'subida  = limitar(0,004 · (h_objetivo - h), -0,08, 0,08)       radianes\nalfa    = limitar(alfa_crucero + 60 · (subida - g), -2, 11)    grados\nempuje  = limitar(empuje_crucero + 400 · (v_objetivo - v) + MASA · G · sen(subida), 0, 3000)'},
        'Escribe `limitar(valor, minimo, maximo)` y `piloto(e, objetivo, referencia)`, que devuelve `(alfa, empuje)`. `objetivo` es `(h, v)` y `referencia`, el resultado de `crucero`.'],
      plantilla:String.raw`def limitar(valor, minimo, maximo):
    return valor


def piloto(e, objetivo, referencia):
    return referencia


def mision(e, objetivo, segundos, dt=0.1):
    """Vuela con el piloto. Devuelve la lista de (estado, alfa)."""
    referencia, diario = crucero(objetivo[1], objetivo[0]), []
    for _ in range(round(segundos / dt)):
        alfa, empuje = piloto(e, objetivo, referencia)
        e = avanzar(e, alfa, empuje, dt)
        diario.append((e, alfa))
    return diario
`,
      solucion:String.raw`def limitar(valor, minimo, maximo):
    return max(minimo, min(maximo, valor))


def piloto(e, objetivo, referencia):
    x, h, v, g = e
    subida = limitar(0.004 * (objetivo[0] - h), -0.08, 0.08)
    alfa = limitar(referencia[0] + 60 * (subida - g), -2, 11)
    empuje = referencia[1] + 400 * (objetivo[1] - v) + MASA * G * math.sin(subida)
    return alfa, limitar(empuje, 0, EMPUJE_MAX)


def mision(e, objetivo, segundos, dt=0.1):
    """Vuela con el piloto. Devuelve la lista de (estado, alfa)."""
    referencia, diario = crucero(objetivo[1], objetivo[0]), []
    for _ in range(round(segundos / dt)):
        alfa, empuje = piloto(e, objetivo, referencia)
        e = avanzar(e, alfa, empuje, dt)
        diario.append((e, alfa))
    return diario
`,
      casos:[
        ['[limitar(v, 0, 10) for v in (-3, 4, 12)]','[0, 4, 10]'],['piloto((0, 1000, 50, 0), (1000, 50), (3, 900))','(3, 900)'],
        ['piloto((0, 0, 50, 0), (5000, 50), (3, 900))[0] <= 11','True'],['piloto((0, 1000, 99, 0), (1000, 50), (3, 900))[1]','0'],
        ['abs(mision((0, 1000, 50, 0), (1200, 50), 120, 0.2)[-1][0][1] - 1200) < 1','True'],['max(e[1] for e, _ in mision((0, 1000, 50, 0), (1200, 50), 120, 0.2)) < 1203','True'],
        ['min(e[2] for e, _ in mision((0, 1000, 50, 0), (1200, 50), 120, 0.2)) > perdida(1200) * 1.3','True']],
      pista:'Empieza por `limitar` y copia las tres líneas de la fórmula. Si el avión oscila, revisa los signos: el error es objetivo menos medida.',
      comentario:'Los límites son la parte que salva el avión. `alfa` nunca pasa de 11°, cuatro menos que la pérdida, por muy lejos que esté el objetivo. La última prueba exige volar siempre un 30 % por encima de la velocidad de pérdida.'},
    {t:'Fiarse de sensores que mienten un poco',fichas:['23.03','23.08'],
      p:['El piloto no conoce la altitud real. Escribe la clase `Altimetro(h, confianza=0.02)`. Su método `medir(barometro, variometro, dt)` actualiza la estimación y la devuelve:',
        {codigo:'previsto   = estimada + variometro · dt\nestimada   = previsto + confianza · (barometro - previsto)'},
        'Escribe también `error_medio(estimadas, reales)`: la media de las diferencias en valor absoluto.'],
      plantilla:String.raw`class Altimetro:
    def __init__(self, h, confianza=0.02):
        self.estimada, self.confianza = h, confianza

    def medir(self, barometro, variometro, dt):
        return self.estimada


def error_medio(estimadas, reales):
    return None


def ensayo(confianza, n=600, dt=0.1):
    """Una subida de 2 m/s. El barómetro tiembla y el variómetro marca 0,2 de más."""
    sensor, estimadas, reales = Altimetro(1000, confianza), [], []
    for i in range(1, n + 1):
        real = 1000 + 2 * i * dt
        tiembla = 5 * math.sin(i * 2.399) + 3 * math.sin(i * 1.113)
        estimadas.append(sensor.medir(real + tiembla, 2.2, dt))
        reales.append(real)
    return error_medio(estimadas, reales)
`,
      solucion:String.raw`class Altimetro:
    def __init__(self, h, confianza=0.02):
        self.estimada, self.confianza = h, confianza

    def medir(self, barometro, variometro, dt):
        previsto = self.estimada + variometro * dt
        self.estimada = previsto + self.confianza * (barometro - previsto)
        return self.estimada


def error_medio(estimadas, reales):
    return sum(abs(a - b) for a, b in zip(estimadas, reales)) / len(reales)


def ensayo(confianza, n=600, dt=0.1):
    """Una subida de 2 m/s. El barómetro tiembla y el variómetro marca 0,2 de más."""
    sensor, estimadas, reales = Altimetro(1000, confianza), [], []
    for i in range(1, n + 1):
        real = 1000 + 2 * i * dt
        tiembla = 5 * math.sin(i * 2.399) + 3 * math.sin(i * 1.113)
        estimadas.append(sensor.medir(real + tiembla, 2.2, dt))
        reales.append(real)
    return error_medio(estimadas, reales)
`,
      casos:[
        ['Altimetro(100, 0).medir(500, 2, 0.5)','101'],['Altimetro(100, 1).medir(500, 2, 0.5)','500'],['Altimetro(100, 0.5).medir(102, 0, 1)','101'],['error_medio([1, 5], [2, 2])','2'],
        ['ensayo(0.02) < 1.2','True'],['ensayo(1) > 3','True'],['ensayo(0) > 5','True']],
      pista:'Con confianza 0 solo cuenta el variómetro y con 1, solo el barómetro. Comprueba tus fórmulas con esos dos extremos.',
      comentario:'El variómetro solo acaba 12 metros desviado tras un minuto. El barómetro solo tiembla más de tres. Juntos quedan en torno a un metro. La confianza se elige probando, y depende de cuánto tiemble cada sensor.'}
  ],
  demo:{
    p:['La misión completa: subir 200 metros con sensores imperfectos. Cambia la confianza a `1` y mira qué le pasa al ángulo de ataque.'],
    src:String.raw`objetivo, dt = (1200, 50), 0.1
referencia = crucero(objetivo[1], objetivo[0])
e, sensor = (0, 1000, 50, 0), Altimetro(1000, 0.02)
alfas = []
print("  seg    altitud  velocidad   alfa")
for i in range(1200):
    tiembla = 5 * math.sin(i * 2.399) + 3 * math.sin(i * 1.113)
    estimada = sensor.medir(e[1] + tiembla, e[2] * math.sin(e[3]) + 0.2, dt)
    alfa, empuje = piloto((e[0], estimada, e[2], e[3]), objetivo, referencia)
    alfas.append(alfa)
    e = avanzar(e, alfa, empuje, dt)
    if (i + 1) % 150 == 0:
        print(f"{(i + 1) * dt:5.0f} {e[1]:10.1f} {e[2]:10.1f} {alfa:6.1f}")
saltos = sum(abs(b - a) for a, b in zip(alfas, alfas[1:])) / len(alfas)
print(f"Alfa máximo: {max(alfas):.1f}   Movimiento medio del mando: {saltos:.3f} grados")
print(f"Velocidad de pérdida: {perdida(1200):.1f} m/s")
`,
    observa:['El avión se queda un poco por debajo de 1.200 metros. No es un fallo del control: el variómetro marca 0,2 de más y el filtro cree que va más alto. Un control perfecto con una medida sesgada lleva con precisión al sitio equivocado.']
  },
  ordenador:[
    {t:'Quinientos vuelos con turbulencia',
      p:['Un vuelo bueno no demuestra nada. Este programa repite la misión con ráfagas y ruido al azar, y cuenta en cuántas se incumple alguna condición de seguridad. La ráfaga cambia el ángulo con el que el aire llega al ala.'],
      archivo:'campana.py',
      src:String.raw`import math
import random
import sys

from vuelo import Altimetro, avanzar, crucero, perdida, piloto

VUELOS = int(sys.argv[1]) if len(sys.argv) > 1 else 500
RAFAGA = float(sys.argv[2]) if len(sys.argv) > 2 else 1.0
OBJETIVO, DT = (1200, 50), 0.1
REFERENCIA = crucero(OBJETIVO[1], OBJETIVO[0])


def vuelo(semilla):
    azar = random.Random(semilla)
    e, sensor, rafaga = (0, 1000, 50, 0), Altimetro(1000), 0
    sesgo = azar.gauss(0, 0.1)
    minimo, mayor_alfa = 99, 0
    for _ in range(1500):
        # La ráfaga se parece a la del instante anterior: el aire no cambia de golpe.
        rafaga = 0.97 * rafaga + azar.gauss(0, RAFAGA * math.sqrt(1 - 0.97 ** 2))
        barometro = e[1] + azar.gauss(0, 4)
        variometro = e[2] * math.sin(e[3]) + sesgo + azar.gauss(0, 0.2)
        alfa, empuje = piloto((e[0], sensor.medir(barometro, variometro, DT), e[2], e[3]), OBJETIVO, REFERENCIA)
        real = alfa + math.degrees(math.atan2(rafaga, e[2]))
        e = avanzar(e, real, empuje, DT)
        if e[2] < 10 or e[1] < 0:  # fuera de lo que el modelo sabe calcular
            return {"altitud": True, "velocidad": True, "alfa": True}
        minimo, mayor_alfa = min(minimo, e[2]), max(mayor_alfa, real)
    return {"altitud": abs(e[1] - OBJETIVO[0]) > 15, "velocidad": minimo < 1.2 * perdida(1200),
            "alfa": mayor_alfa > 15}


resultados = [vuelo(s) for s in range(VUELOS)]
for condicion in ("altitud", "velocidad", "alfa"):
    malos = sum(r[condicion] for r in resultados)
    print(f"{condicion:<10} incumplida en {malos} de {VUELOS} vuelos")
malos = sum(any(r.values()) for r in resultados)
p = (malos + 2) / (VUELOS + 4)
error = 1.96 * math.sqrt(p * (1 - p) / (VUELOS + 4))
print(f"Vuelos con algún problema: {100 * malos / VUELOS:.1f} % (entre {100 * max(0, p - error):.1f} y {100 * min(1, p + error):.1f} %)")
`,
      orden:'python3 campana.py 500 1\npython3 campana.py 500 4',
      comprueba:['El segundo número es la fuerza de las ráfagas en metros por segundo. Súbelo hasta que aparezcan fallos y anota el límite. Que no falle ninguno de 500 no significa que la probabilidad sea cero: mira el intervalo de la última línea.'],
      prueba:()=>'python3 campana.py 40 2; python3 campana.py 40 12'},
    {t:'Un registro para mirarlo con calma',
      p:['Guarda un vuelo en CSV y dibújalo. Los números finales no enseñan si el mando ha estado temblando; una gráfica, sí. Puedes abrir el archivo con una hoja de cálculo o con pandas.'],
      archivo:'registro.py',
      src:String.raw`import csv

from vuelo import mision

DT = 0.1
with open("vuelo.csv", "w", newline="", encoding="utf-8") as f:
    hoja = csv.writer(f)
    hoja.writerow(["segundo", "distancia", "altitud", "velocidad", "subida", "alfa"])
    for i, ((x, h, v, g), alfa) in enumerate(mision((0, 1000, 50, 0), (1200, 50), 120, DT)):
        hoja.writerow([round((i + 1) * DT, 1)] + [round(n, 3) for n in (x, h, v, g, alfa)])
print("vuelo.csv listo")
`,
      orden:'python3 registro.py',
      comprueba:['Dibuja la altitud y el ángulo de ataque en función del tiempo. Marca en qué segundo deja de estar limitado el ángulo de subida y empieza a acercarse con suavidad.'],
      prueba:()=>'python3 registro.py; test $(wc -l < vuelo.csv) = 1201'}
  ],
  memoria:['Escribe el informe para el equipo en una página. Responde a la pregunta del encargo con el resultado de los 500 vuelos y su intervalo. Indica a partir de qué ráfaga deja de ser seguro. Enumera tres cosas que el modelo no tiene en cuenta y di cuál añadirías primero antes de volar algo de verdad.'],
  rubrica:[['Los cinco pasos pasan todas las pruebas con mi código',3],['He ejecutado 500 vuelos con dos fuerzas de ráfaga',2],['He encontrado a partir de qué ráfaga falla',2],['El informe da un porcentaje con su intervalo',1],['El informe dice qué deja fuera el modelo',2]],
  seguir:['Corrige el desvío final: estima el error del variómetro además de la altitud, como hace un filtro de Kalman.','Añade viento de frente y compara el consumo a distintas altitudes.','Provoca un fallo del barómetro en el minuto uno y diseña qué debe hacer el piloto.','Pásalo a un dron de cuatro hélices siguiendo [[23.10]].']
})
