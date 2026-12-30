dato('recomendador',{
  titulo:'Sistema de recomendación',
  ruta:'Inteligencia artificial',
  horas:9,
  archivo:'recomendador.py',
  resumen:'Un recomendador de películas que aprende de las valoraciones, explica cada sugerencia y se compara con una regla sencilla para demostrar que aporta algo.',
  requiere:['02.02','04.01','21.01','21.03'],
  encargo:[
    'Un cineclub tiene un cuaderno con las notas del 1 al 5 que sus socios dan a cada película. Quieren sugerir a cada persona qué ver después. Alguien propone «usar inteligencia artificial» y otra persona pregunta si no bastaría con recomendar las mejor valoradas. Es una buena pregunta, y tu trabajo es responderla con datos.',
    'Construirás las dos opciones: una regla sencilla, que solo mira lo exigente que es cada persona y lo querida que es cada película, y un modelo que busca parecidos entre películas. Después medirás cuál se equivoca menos con notas que no ha visto.',
    {codigo:'         Alien  Blade  Coco  Dune  Emma\nana        5      5      1     4     .\nleo        4      5      2     5     .\neva        1      .      5     .     4\nmax        .      2      4     .     5\nsol        5      .      1     .     .'}
  ],
  decision:{
    p:['El modelo acertará más con unas personas que con otras. Antes de verlo, decide qué error te preocupa más: recomendar algo que no gusta o no recomendar nunca lo que tiene pocas notas. ¿Qué película del cuaderno saldrá perjudicada?'],
    respuesta:['Para un cineclub, una mala recomendación cuesta dos horas y se olvida. Dejar fuera lo poco visto tiene un efecto más lento: lo popular se recomienda, se ve más, recibe más notas y se recomienda más. Lo que nadie ha valorado no aparece nunca. Dune y Emma parten con desventaja, porque solo tienen dos notas cada una.','El error medio que vas a calcular no ve ese problema, porque solo mide notas que existen. Una mejora sencilla es reservar un hueco de la lista para títulos con pocas valoraciones y decirlo.']
  },
  pasos:[
    {t:'La regla sencilla',fichas:['04.01','21.01'],
      p:['Toda nota mezcla tres cosas: la media general, lo generosa que es la persona y lo buena que es la película. Escribe `aprender(v)`, que devuelve `(media, peliculas, personas)`:',
        {codigo:'media     = media de todas las notas\nb[pelic]  = suma(nota - media) / (n + 2)\nb[pers]   = suma(nota - media - b[pelic]) / (n + 2)'},
        'El 2 frena las conclusiones con pocos datos: una película con un solo 5 no debe parecer la mejor de todas. Después escribe `base(modelo, persona, pelicula)`, que suma las tres partes. Quien no aparezca aporta 0.'],
      plantilla:String.raw`FRENO = 2


def aprender(v):
    """v es {persona: {pelicula: nota}}"""
    return 0, {}, {}


def base(modelo, persona, pelicula):
    return None


CUADERNO = {
    "ana": {"Alien": 5, "Blade": 5, "Coco": 1, "Dune": 4},
    "leo": {"Alien": 4, "Blade": 5, "Coco": 2, "Dune": 5},
    "eva": {"Alien": 1, "Coco": 5, "Emma": 4},
    "max": {"Blade": 2, "Coco": 4, "Emma": 5},
    "sol": {"Alien": 5, "Coco": 1},
}
`,
      solucion:String.raw`FRENO = 2


def aprender(v):
    """v es {persona: {pelicula: nota}}"""
    todas = [(p, x, nota) for p, notas in v.items() for x, nota in notas.items()]
    if not todas:
        return 3, {}, {}
    media = sum(nota for _, _, nota in todas) / len(todas)
    suma, n = {}, {}
    for _, x, nota in todas:
        suma[x] = suma.get(x, 0) + nota - media
        n[x] = n.get(x, 0) + 1
    peliculas = {x: suma[x] / (n[x] + FRENO) for x in suma}
    personas = {}
    for p, notas in v.items():
        resto = sum(nota - media - peliculas[x] for x, nota in notas.items())
        personas[p] = resto / (len(notas) + FRENO)
    return media, peliculas, personas


def base(modelo, persona, pelicula):
    media, peliculas, personas = modelo
    return media + peliculas.get(pelicula, 0) + personas.get(persona, 0)


CUADERNO = {
    "ana": {"Alien": 5, "Blade": 5, "Coco": 1, "Dune": 4},
    "leo": {"Alien": 4, "Blade": 5, "Coco": 2, "Dune": 5},
    "eva": {"Alien": 1, "Coco": 5, "Emma": 4},
    "max": {"Blade": 2, "Coco": 4, "Emma": 5},
    "sol": {"Alien": 5, "Coco": 1},
}
`,
      casos:[
        ['aprender({"a": {"x": 5, "y": 3}, "b": {"x": 4}})[0]','4'],['aprender({"a": {"x": 5, "y": 3}, "b": {"x": 4}})[1]["x"]','0.25'],
        ['round(aprender({"a": {"x": 5, "y": 3}, "b": {"x": 4}})[2]["b"], 4)','-0.0833'],
        ['base(aprender({"a": {"x": 5, "y": 3}, "b": {"x": 4}}), "nadie", "x")','4.25'],['base(aprender({"a": {"x": 4}}), "nadie", "nada")','4'],
        ['aprender({})','(3, {}, {})']],
      pista:'Haz una lista con todas las ternas `(persona, película, nota)`. Calcula primero lo de las películas, porque lo de las personas lo necesita.',
      comentario:'Esta regla no sabe nada de gustos: daría a todo el mundo el mismo orden de películas. Es la referencia que hay que superar. Un modelo complicado que no gane a esto no merece el trabajo de mantenerlo.'},
    {t:'Medir el parecido entre películas',fichas:['02.02','27.02'],
      p:['Dos películas se parecen si las personas que puntuaron las dos se desviaron en el mismo sentido. Se trabaja con lo que queda al restar la regla sencilla: `resto = nota - base`.',
        {codigo:'parecido = suma(ra · rb) / raíz(suma(ra²) · suma(rb²)) · n / (n + 2)'},
        'La suma recorre solo a las `n` personas que puntuaron ambas. El último factor desconfía de los parecidos con pocas personas. Escribe `restos(v, modelo)`, con la forma `{película: {persona: resto}}`, y `parecido(r, a, b)`. Sin personas en común, el parecido es 0.'],
      plantilla:String.raw`import math


def restos(v, modelo):
    return {}


def parecido(r, a, b):
    return None
`,
      solucion:String.raw`import math


def restos(v, modelo):
    r = {}
    for p, notas in v.items():
        for x, nota in notas.items():
            r.setdefault(x, {})[p] = nota - base(modelo, p, x)
    return r


def parecido(r, a, b):
    comunes = [p for p in r.get(a, {}) if p in r.get(b, {})]
    arriba = sum(r[a][p] * r[b][p] for p in comunes)
    abajo = math.sqrt(sum(r[a][p] ** 2 for p in comunes) * sum(r[b][p] ** 2 for p in comunes))
    if abajo == 0:
        return 0
    return arriba / abajo * len(comunes) / (len(comunes) + FRENO)
`,
      casos:[
        ['parecido({"x": {"a": 1, "b": -1}, "y": {"a": 2, "b": -2}}, "x", "y")','0.5'],['parecido({"x": {"a": 1, "b": -1}, "y": {"a": -2, "b": 2}}, "x", "y")','-0.5'],
        ['parecido({"x": {"a": 1}, "y": {"b": 1}}, "x", "y")','0'],['parecido({"x": {"a": 1}}, "x", "z")','0'],
        ['sorted(restos(CUADERNO, aprender(CUADERNO))["Emma"])','["eva", "max"]'],
        ['parecido(restos(CUADERNO, aprender(CUADERNO)), "Alien", "Coco") < -0.5','True'],['parecido(restos(CUADERNO, aprender(CUADERNO)), "Alien", "Blade") > 0','True']],
      pista:'Es la similitud del coseno entre dos vectores, usando solo las posiciones que ambos tienen. Si el divisor es cero, devuelve 0.',
      comentario:'Alien y Coco salen opuestas porque quien adora una puntúa bajo la otra. El modelo no sabe que una es de terror y la otra infantil: lo deduce de las notas. Sin el factor `n / (n + 2)`, una sola persona en común daría siempre 1 o -1.'},
    {t:'Predecir una nota',fichas:['21.01','21.04'],
      p:['Para predecir la nota de una persona a una película, busca entre las que ya ha puntuado las que más se parecen y mira cómo se desvió en ellas.',
        {codigo:'nota = base + suma(parecido · resto) / suma(|parecido|)'},
        'Escribe `predecir(v, modelo, r, persona, pelicula, vecinas=3)`. Usa las `vecinas` de mayor parecido en valor absoluto, sin contar la propia película. Si no hay ninguna con parecido distinto de 0, devuelve la base. El resultado se limita siempre al intervalo de 1 a 5.'],
      plantilla:String.raw`def predecir(v, modelo, r, persona, pelicula, vecinas=3):
    return None


def preparar(v):
    modelo = aprender(v)
    return v, modelo, restos(v, modelo)
`,
      solucion:String.raw`def predecir(v, modelo, r, persona, pelicula, vecinas=3):
    cercanas = [(parecido(r, pelicula, x), r[x][persona])
                for x in v.get(persona, {}) if x != pelicula]
    cercanas = sorted([c for c in cercanas if c[0] != 0], key=lambda c: -abs(c[0]))[:vecinas]
    nota = base(modelo, persona, pelicula)
    if cercanas:
        nota += sum(s * resto for s, resto in cercanas) / sum(abs(s) for s, _ in cercanas)
    return max(1, min(5, nota))


def preparar(v):
    modelo = aprender(v)
    return v, modelo, restos(v, modelo)
`,
      casos:[
        ['predecir(*preparar(CUADERNO), "sol", "Blade") > base(aprender(CUADERNO), "sol", "Blade")','True'],
        ['predecir(*preparar(CUADERNO), "eva", "Blade") < base(aprender(CUADERNO), "eva", "Blade")','True'],
        ['predecir(*preparar(CUADERNO), "nadie", "Blade") == base(aprender(CUADERNO), "nadie", "Blade")','True'],
        ['1 <= predecir(*preparar(CUADERNO), "ana", "Emma") <= 5','True'],
        ['predecir({"a": {"x": 5}}, (5, {"y": 2}, {}), {"x": {"a": 0}}, "a", "y")','5']],
      pista:'Un parecido negativo también informa: si odias Coco y Alien es su opuesta, el producto de dos negativos suma.',
      comentario:'Al dividir por la suma de valores absolutos, el ajuste es una media ponderada y no puede dispararse. Limitar a 1 y 5 evita anunciar un 5,7, que no existe en la escala.'},
    {t:'Recomendar y explicar',fichas:['12.05','24.10'],
      p:['Escribe `recomendar(v, persona, cuantas=3)`. Devuelve una lista de pares `(película, motivo)` con lo que la persona no ha visto, de mayor a menor nota prevista y alfabéticamente si empatan.',
        'El motivo es el título ya visto que más empuja la nota hacia arriba, es decir, el de mayor `parecido · resto`, si es positivo. Si no hay ninguno, el motivo es `"bien valorada en general"`. Así funciona también con quien llega nuevo.'],
      plantilla:String.raw`def recomendar(v, persona, cuantas=3):
    v, modelo, r = preparar(v)
    return []
`,
      solucion:String.raw`def recomendar(v, persona, cuantas=3):
    v, modelo, r = preparar(v)
    vistas = v.get(persona, {})
    notas = {x: predecir(v, modelo, r, persona, x) for x in r if x not in vistas}
    elegidas = sorted(notas, key=lambda x: (-notas[x], x))[:cuantas]
    salida = []
    for x in elegidas:
        empujes = sorted([(-parecido(r, x, y) * r[y][persona], y) for y in vistas])
        motivo = empujes[0][1] if empujes and empujes[0][0] < 0 else "bien valorada en general"
        salida.append((x, motivo))
    return salida
`,
      casos:[
        ['[x for x, _ in recomendar(CUADERNO, "sol")][-1]','"Emma"'],['len(recomendar(CUADERNO, "sol", 1))','1'],
        ['set(x for x, _ in recomendar(CUADERNO, "ana"))','{"Emma"}'],['[m for _, m in recomendar(CUADERNO, "nueva", 2)]','["bien valorada en general", "bien valorada en general"]'],
        ['recomendar({"a": {"x": 5}}, "a")','[]'],['recomendar(CUADERNO, "sol")[0][1] in CUADERNO["sol"]','True']],
      pista:'Guarda los empujes con el signo cambiado, para que al ordenar el mayor quede primero.',
      comentario:'La explicación sale del mismo cálculo que la nota. Una frase bonita que no reflejara el cálculo sería peor que no explicar nada, porque la persona corregiría sus gustos en el sitio equivocado.'},
    {t:'Comprobar si el modelo aporta algo',fichas:['21.02','21.03','04.06'],
      p:['Escribe `evaluar(v, pruebas)`. `pruebas` es una lista de pares `(persona, película)` cuya nota está en `v`. Para cada par, quita esa nota, aprende con el resto y predícela.',
        'Devuelve `(error_base, error_modelo)`: la media de los errores en valor absoluto de cada opción. Los datos originales no pueden quedar modificados.'],
      plantilla:String.raw`def sin(v, persona, pelicula):
    """Copia de v sin esa nota."""
    return v


def evaluar(v, pruebas):
    return None


TODAS = [(p, x) for p in CUADERNO for x in CUADERNO[p]]
`,
      solucion:String.raw`def sin(v, persona, pelicula):
    """Copia de v sin esa nota."""
    copia = {p: dict(notas) for p, notas in v.items()}
    del copia[persona][pelicula]
    return copia


def evaluar(v, pruebas):
    error_base = error_modelo = 0
    for persona, pelicula in pruebas:
        real = v[persona][pelicula]
        datos, modelo, r = preparar(sin(v, persona, pelicula))
        error_base += abs(real - max(1, min(5, base(modelo, persona, pelicula))))
        error_modelo += abs(real - predecir(datos, modelo, r, persona, pelicula))
    return error_base / len(pruebas), error_modelo / len(pruebas)


TODAS = [(p, x) for p in CUADERNO for x in CUADERNO[p]]
`,
      casos:[
        ['sin(CUADERNO, "sol", "Coco")["sol"]','{"Alien": 5}'],['len(sin(CUADERNO, "sol", "Coco")["ana"])','4'],
        ['evaluar(CUADERNO, TODAS)[1] < evaluar(CUADERNO, TODAS)[0]','True'],['CUADERNO["sol"]["Coco"]','1'],
        ['round(evaluar({"a": {"x": 4, "y": 4}, "b": {"x": 4}}, [("b", "x")])[0], 2)','0.0']],
      pista:'La copia tiene que ser nueva también por dentro. `dict(v)` copia solo la primera capa, y borrar una nota tocaría el cuaderno original.',
      comentario:'Si predices una nota que el modelo ya ha visto, el error sale artificialmente bajo. Se llama fuga de datos y es el fallo más habitual en estos proyectos. Con 16 notas la conclusión es muy frágil: en tu ordenador la repetirás con muchas más.'}
  ],
  demo:{
    p:['Recomendaciones para cada persona y el veredicto. Añade tus notas al cuaderno y mira qué te sugiere y por qué.'],
    src:String.raw`for persona in ["ana", "eva", "sol", "nueva"]:
    print(persona)
    for pelicula, motivo in recomendar(CUADERNO, persona, 2):
        print(f"   {pelicula}: {motivo}")

error_base, error_modelo = evaluar(CUADERNO, TODAS)
print(f"Error de la regla sencilla: {error_base:.2f}")
print(f"Error del modelo:           {error_modelo:.2f}")
`,
    observa:['El modelo se equivoca menos en este cuaderno, donde los gustos son muy marcados y casi de manual. No es una prueba de que ganará con datos reales.']
  },
  ordenador:[
    {t:'Medir con miles de notas',
      p:['MovieLens es una colección de notas reales que publica la Universidad de Minnesota para investigación. Descarga la versión pequeña, «ml-latest-small», de grouplens.org y copia `ratings.csv` en tu carpeta. Lee antes sus condiciones de uso.',
        'El programa separa las notas por fecha: aprende con las antiguas y se examina con las recientes, que es lo que ocurriría de verdad. Si no encuentra el archivo, genera uno de prueba con gustos inventados.'],
      archivo:'medir.py',
      src:String.raw`import csv
import random
import sys
from pathlib import Path

from recomendador import base, predecir, preparar


def inventar(personas=120, peliculas=40):
    azar, filas = random.Random(1), []
    for p in range(personas):
        for x in azar.sample(range(peliculas), 15):
            afinidad = 1 if p % 2 == x % 2 else -1
            nota = min(5, max(1, round(3.2 + afinidad + azar.gauss(0, 0.7))))
            filas.append((azar.random(), f"p{p}", f"x{x}", nota))
    return filas


archivo = Path("ratings.csv")
if archivo.exists():
    with archivo.open(encoding="utf-8", newline="") as f:
        filas = [(int(d["timestamp"]), d["userId"], d["movieId"], float(d["rating"])) for d in csv.DictReader(f)]
else:
    print("No está ratings.csv. Uso datos inventados.")
    filas = inventar()

filas.sort()
corte = int(len(filas) * 0.9)
v = {}
for _, persona, pelicula, nota in filas[:corte]:
    v.setdefault(persona, {})[pelicula] = nota
datos, modelo, r = preparar(v)

pruebas = [f for f in filas[corte:] if f[1] in v and f[2] in r]
if not pruebas:
    sys.exit("No quedan notas para examinar")
pruebas = random.Random(2).sample(pruebas, min(1000, len(pruebas)))
error_base = sum(abs(n - max(1, min(5, base(modelo, p, x)))) for _, p, x, n in pruebas) / len(pruebas)
error_modelo = sum(abs(n - predecir(datos, modelo, r, p, x, 20)) for _, p, x, n in pruebas) / len(pruebas)
print(f"{corte} notas para aprender, {len(pruebas)} para examinar de {len(filas) - corte} posibles")
print(f"Regla sencilla: {error_base:.3f}")
print(f"Modelo:         {error_modelo:.3f}")
`,
      orden:'python3 medir.py',
      comprueba:['Ejecútalo primero sin el archivo. En los datos inventados hay dos grupos con gustos opuestos, y el modelo debe ganar con claridad. Después repítelo con las notas reales, donde la diferencia será mucho menor. Prueba con 5, 20 y 50 vecinas y anota los tres resultados.',
        {nota:'Las notas de MovieLens empiezan en 0,5, y este código limita las predicciones a un mínimo de 1. Cámbialo en tu copia y mira si mejora el error.'}],
      prueba:()=>`python3 medir.py > s; cat s; python3 - <<'P'
t=open('s').read().split(); b=float(t[t.index('sencilla:')+1]); m=float(t[t.index('Modelo:')+1]); assert m<b-0.2,(b,m)
P
{ echo userId,movieId,rating,timestamp; for u in 1 2 3 4 5 6; do for m in 1 2 3 4 5; do echo $u,$m,$(( (u*m)%5+1 )).0,$((u*m+m*7)); done; done; } > ratings.csv
python3 medir.py | grep -q '^27 notas'`},
    {t:'Decidir con tu propia prueba',
      p:['Pide a cinco personas que puntúen quince películas que hayan visto. Oculta tres notas de cada una, prevé cuáles serán con las dos opciones y compáralas. Pídeles permiso y guarda un apodo en lugar del nombre: la lista de lo que alguien ve dice bastante de esa persona.'],
      comprueba:['Anota un caso en el que el modelo falle por más de dos puntos y busca qué película vecina lo ha provocado.']}
  ],
  memoria:['Responde en una página a la pregunta del cineclub: ¿merece la pena el modelo frente a recomendar las mejor valoradas? Da los errores de las dos opciones con los datos de prueba, explica cómo los separaste y describe a quién le funciona peor. Termina con tu recomendación, que puede ser quedarse con la regla sencilla.'],
  rubrica:[['Los cinco pasos pasan todas las pruebas con mi código',3],['He medido las dos opciones con notas que no habían visto',3],['He probado tres números de vecinas y anotado los resultados',1],['La memoria da una recomendación y la sostiene con cifras',2],['Sé enseñar un fallo del modelo y su causa',1]],
  seguir:['Factoriza la matriz con descenso de gradiente y compáralo con las vecinas. Parte de [[02.09]].','Evalúa la lista y no la nota: ¿cuántas de las cinco primeras le gustaron de verdad?','Reserva un hueco para títulos con menos de cinco notas y mide cuánto empeora el error.','Añade el género como dato inicial para películas sin valoraciones.']
})
