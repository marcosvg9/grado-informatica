dato('indicadores',{
  titulo:'Panel de indicadores económicos',
  ruta:'Ciencia de datos',
  horas:8,
  archivo:'indicadores.py',
  resumen:'Un programa que lee series económicas, calcula variaciones sin inventar los datos que faltan y genera una página con gráficos y una frase de lectura para cada indicador.',
  requiere:['04.01','20.01','20.05','20.06'],
  encargo:[
    'Una revista local publica cada mes un recuadro con el paro, los precios y las visitas a hoteles. Lo prepara una persona a mano y ya ha habido dos rectificaciones: una por comparar diciembre con noviembre y anunciar un «desplome», y otra por tratar un dato sin publicar como si fuera un cero.',
    'Te piden un panel que se genere solo a partir de los archivos y en el que esos dos errores no puedan repetirse.',
    {nota:'Los números de este proyecto son inventados y sirven para practicar. En la última parte los cambias por series oficiales, por ejemplo las del INE.'}
  ],
  decision:{
    p:['El dato de mayo todavía no se ha publicado y el panel sale hoy. ¿Qué haces con el hueco: pones un cero, repites el de abril, estimas uno o lo dejas vacío? Piensa cómo afecta cada opción a la media móvil y al gráfico.'],
    respuesta:['Se deja vacío y se dice. Un cero hunde la media y la línea. Repetir abril afirma que nada cambió, y nadie lo ha medido. Estimarlo puede ser útil, pero entonces es una previsión y debe aparecer marcada como tal.','La consecuencia práctica es que cada cálculo tiene que saber qué hacer con un hueco. Aquí la regla es la misma en todos: si falta un dato necesario, el resultado también es un hueco. La ficha [[20.10]] trata estas decisiones.']
  },
  pasos:[
    {t:'Leer la serie y respetar los huecos',fichas:['20.01','20.03'],
      p:['Cada archivo tiene una cabecera y una línea por mes: `2025-01;1.234,5`. El punto separa miles y la coma, decimales. Un dato sin publicar aparece vacío, como `..` o como `n.d.`.',
        'Escribe `numero(texto)`, que devuelve un `float` o `None`, y `leer_serie(texto)`, que devuelve una lista de pares `(mes, valor)` ordenada por mes. Si un mes está repetido, lanza `ValueError`: elegir uno en silencio sería inventar.'],
      plantilla:String.raw`def numero(texto):
    return 0


def leer_serie(texto):
    serie = []
    for linea in texto.strip().split("\n")[1:]:
        pass
    return serie


def falla(funcion, *datos):
    try:
        funcion(*datos)
    except ValueError:
        return True
    return False
`,
      solucion:String.raw`def numero(texto):
    texto = texto.strip()
    if texto in ("", "..", "n.d."):
        return None
    return float(texto.replace(".", "").replace(",", "."))


def leer_serie(texto):
    serie = []
    for linea in texto.strip().split("\n")[1:]:
        mes, valor = linea.split(";")
        serie.append((mes.strip(), numero(valor)))
    meses = [m for m, _ in serie]
    if len(set(meses)) != len(meses):
        raise ValueError("hay meses repetidos")
    return sorted(serie, key=lambda par: par[0])


def falla(funcion, *datos):
    try:
        funcion(*datos)
    except ValueError:
        return True
    return False
`,
      casos:[
        ['numero("1.234,5")','1234.5'],['numero("-0,4")','-0.4'],['numero("..")','None'],['numero(" ")','None'],['falla(numero, "doce")','True'],
        ['leer_serie("mes;valor\\n2025-02;2,5\\n2025-01;3")','[("2025-01", 3.0), ("2025-02", 2.5)]'],
        ['leer_serie("mes;valor\\n2025-01;n.d.")','[("2025-01", None)]'],['falla(leer_serie, "mes;valor\\n2025-01;1\\n2025-01;2")','True']],
      pista:'Quita primero los puntos de los miles y cambia después la coma por un punto. Al revés borrarías los decimales.',
      comentario:'`None` es distinto de `0`, y esa diferencia es todo el proyecto. Los meses en formato `AAAA-MM` se ordenan bien como texto, porque el año va delante y las cifras son siempre las mismas.'},
    {t:'Comparar con el mismo mes del año anterior',fichas:['20.06','04.01'],
      p:['Los hoteles se llenan en agosto todos los años. Comparar agosto con julio mide el calendario, no la economía. La variación interanual compara cada mes con el mismo mes del año anterior.',
        'Escribe `interanual(serie)`. Devuelve los pares `(mes, porcentaje)` de los meses que tienen el año anterior en la serie. Busca por nombre de mes, no doce posiciones atrás: si falta una línea, contar posiciones compara meses distintos sin avisar.'],
      plantilla:String.raw`def hace_un_ano(mes):
    # "2025-03" -> "2024-03"
    return mes


def interanual(serie):
    valores = dict(serie)
    return []
`,
      solucion:String.raw`def hace_un_ano(mes):
    return str(int(mes[:4]) - 1) + mes[4:]


def interanual(serie):
    valores = dict(serie)
    salida = []
    for mes, valor in serie:
        previo = hace_un_ano(mes)
        if previo not in valores:
            continue
        base = valores[previo]
        cambio = None if valor is None or not base else 100 * (valor - base) / base
        salida.append((mes, cambio))
    return salida
`,
      casos:[
        ['hace_un_ano("2025-03")','"2024-03"'],
        ['interanual([("2024-01", 100.0), ("2024-02", 50.0), ("2025-01", 110.0), ("2025-02", 40.0)])','[("2025-01", 10.0), ("2025-02", -20.0)]'],
        ['interanual([("2024-01", 100.0), ("2025-01", None)])','[("2025-01", None)]'],['interanual([("2024-01", 0.0), ("2025-01", 5.0)])','[("2025-01", None)]'],
        ['interanual([("2024-02", 100.0), ("2025-01", 110.0)])','[]']],
      pista:'Convierte la serie en un diccionario para buscar cada mes directamente.',
      comentario:'Si el año anterior fue 0, el porcentaje no existe: pasar de 0 a 5 no es «subir un 500 %». También se devuelve `None`. Con valores negativos el porcentaje engaña, así que para saldos usa la diferencia y no esta función.'},
    {t:'Suavizar con una media móvil',fichas:['20.06','04.06'],
      p:['Un mes suelto puede subir por una feria o por cómo caen los festivos. La media de los últimos doce meses quita ese ruido y también la estacionalidad.',
        'Escribe `media_movil(serie, n)`. Cada resultado es la media del mes y de los `n - 1` anteriores. Si no hay suficientes meses o falta algún dato en la ventana, el resultado es `None`. Devuelve tantos pares como la serie original.'],
      plantilla:String.raw`def media_movil(serie, n=12):
    return []
`,
      solucion:String.raw`def media_movil(serie, n=12):
    salida = []
    for i, (mes, _) in enumerate(serie):
        ventana = [v for _, v in serie[max(0, i - n + 1):i + 1]]
        completa = len(ventana) == n and None not in ventana
        salida.append((mes, sum(ventana) / n if completa else None))
    return salida
`,
      casos:[
        ['media_movil([("a", 1.0), ("b", 2.0), ("c", 6.0)], 2)','[("a", None), ("b", 1.5), ("c", 4.0)]'],
        ['media_movil([("a", 1.0), ("b", None), ("c", 6.0), ("d", 8.0)], 2)','[("a", None), ("b", None), ("c", None), ("d", 7.0)]'],
        ['media_movil([], 12)','[]'],['media_movil([("a", 3.0)], 1)','[("a", 3.0)]']],
      pista:'Para el mes `i`, la ventana va de `i - n + 1` a `i`. Cuida los primeros meses, donde ese inicio sería negativo y Python contaría desde el final.',
      comentario:'La media móvil llega tarde: refleja el centro de la ventana, que con doce meses queda casi medio año atrás. Sirve para ver la tendencia y no para anunciar un cambio reciente. Dilo en el panel.'},
    {t:'Redactar la lectura sin exagerar',fichas:['20.04','28.06'],
      p:['El panel lleva una frase por indicador. Escribe `coma(valor)`, que da un decimal con coma, y `lectura(nombre, serie, umbral)`, que mira la última variación interanual disponible:',
        {lista:['Si es `None`, termina en `sin dato comparable`.','Si su tamaño no llega al umbral, termina en `se mantiene (+0,3 % interanual)`.','Si lo alcanza, termina en `sube 4,0 % interanual` o `baja 4,0 % interanual`.']},
        'El formato completo es `Visitas, 2025-03: sube 4,0 % interanual`. Si no hay ninguna comparación posible, usa el último mes de la serie y `sin dato comparable`.'],
      plantilla:String.raw`def coma(valor):
    return ""


def lectura(nombre, serie, umbral=1.0):
    return ""
`,
      solucion:String.raw`def coma(valor):
    return f"{valor:.1f}".replace(".", ",")


def lectura(nombre, serie, umbral=1.0):
    cambios = interanual(serie)
    mes, cambio = cambios[-1] if cambios else (serie[-1][0], None)
    if cambio is None:
        texto = "sin dato comparable"
    elif abs(cambio) < umbral:
        signo = "+" if cambio > 0 else ""
        texto = f"se mantiene ({signo}{coma(cambio)} % interanual)"
    else:
        texto = f"{'sube' if cambio > 0 else 'baja'} {coma(abs(cambio))} % interanual"
    return f"{nombre}, {mes}: {texto}"
`,
      casos:[
        ['coma(4)','"4,0"'],
        ['lectura("Visitas", [("2024-03", 100.0), ("2025-03", 104.0)])','"Visitas, 2025-03: sube 4,0 % interanual"'],
        ['lectura("Paro", [("2024-03", 100.0), ("2025-03", 90.0)])','"Paro, 2025-03: baja 10,0 % interanual"'],
        ['lectura("Precios", [("2024-03", 1000.0), ("2025-03", 1003.0)])','"Precios, 2025-03: se mantiene (+0,3 % interanual)"'],
        ['lectura("Paro", [("2024-03", 100.0), ("2025-03", None)])','"Paro, 2025-03: sin dato comparable"'],
        ['lectura("Paro", [("2025-03", 90.0)])','"Paro, 2025-03: sin dato comparable"']],
      pista:'Escribe `baja 10,0 %` con el valor absoluto. «Baja un -10 %» diría lo contrario de lo que quieres.',
      comentario:'La frase describe y no explica. «El paro baja por la temporada turística» necesitaría otra evidencia. El umbral es una decisión editorial: escríbelo en la memoria y no lo cambies cada mes según convenga al titular.'},
    {t:'Dibujar el gráfico',fichas:['20.05','28.06'],
      p:['Un SVG es texto, así que puedes generarlo con lo que ya sabes. Escribe `escala(valor, minimo, maximo, desde, hasta)`, que lleva un valor de un intervalo a otro, y `tramos(serie, ancho, alto)`, que devuelve una lista de tramos. Cada tramo es una lista de puntos `(x, y)` enteros.',
        'Un hueco corta la línea y empieza un tramo nuevo. En SVG la `y` crece hacia abajo, así que el valor máximo tiene `y = 0`. Si todos los valores son iguales, dibújalos a media altura.'],
      plantilla:String.raw`def escala(valor, minimo, maximo, desde, hasta):
    return None


def tramos(serie, ancho=600, alto=200):
    return []


def grafico(serie, titulo, ancho=600, alto=200):
    lineas = "".join('<polyline fill="none" stroke="#0e6e62" stroke-width="3" points="'
                     + " ".join(f"{x},{y}" for x, y in t) + '"/>' for t in tramos(serie, ancho, alto))
    return f'<svg viewBox="-5 -5 {ancho + 10} {alto + 10}" role="img" aria-label="{titulo}">{lineas}</svg>'
`,
      solucion:String.raw`def escala(valor, minimo, maximo, desde, hasta):
    if maximo == minimo:
        return (desde + hasta) / 2
    return desde + (valor - minimo) * (hasta - desde) / (maximo - minimo)


def tramos(serie, ancho=600, alto=200):
    conocidos = [v for _, v in serie if v is not None]
    if not conocidos:
        return []
    bajo, alto_valor = min(conocidos), max(conocidos)
    salida, actual = [], []
    for i, (_, v) in enumerate(serie):
        if v is None:
            if actual:
                salida.append(actual)
            actual = []
        else:
            x = escala(i, 0, len(serie) - 1, 0, ancho)
            actual.append((int(x), int(escala(v, bajo, alto_valor, alto, 0))))
    return salida + [actual] if actual else salida


def grafico(serie, titulo, ancho=600, alto=200):
    lineas = "".join('<polyline fill="none" stroke="#0e6e62" stroke-width="3" points="'
                     + " ".join(f"{x},{y}" for x, y in t) + '"/>' for t in tramos(serie, ancho, alto))
    return f'<svg viewBox="-5 -5 {ancho + 10} {alto + 10}" role="img" aria-label="{titulo}">{lineas}</svg>'
`,
      casos:[
        ['escala(5, 0, 10, 0, 100)','50'],['escala(5, 0, 10, 100, 0)','50'],['escala(3, 3, 3, 0, 100)','50'],
        ['tramos([("a", 0.0), ("b", 10.0), ("c", 5.0)], 100, 50)','[[(0, 50), (50, 0), (100, 25)]]'],
        ['tramos([("a", 0.0), ("b", None), ("c", 10.0)], 100, 50)','[[(0, 50)], [(100, 0)]]'],
        ['tramos([("a", None)], 100, 50)','[]'],['tramos([("a", 7.0), ("b", 7.0)], 100, 50)','[[(0, 25), (100, 25)]]'],
        ['grafico([("a", 1.0), ("b", 2.0)], "Paro").count("<polyline")','1']],
      pista:'Para invertir la vertical, llama a `escala` con `desde=alto` y `hasta=0`.',
      comentario:'El eje no empieza en cero, y eso agranda los cambios. En una línea es aceptable si se escriben los valores mínimo y máximo al lado, como harás en la página. En un gráfico de barras no lo es, porque la longitud representa la cantidad.'}
  ],
  demo:{
    p:['Una serie de dos años con un mes sin publicar. Cambia el valor de `2025-04` por un número y mira qué cálculos cambian.'],
    src:String.raw`VISITAS = """mes;valor
2024-01;410,0
2024-02;432,5
2024-03;520,0
2024-04;610,0
2024-05;655,0
2025-01;421,0
2025-02;430,0
2025-03;561,6
2025-04;n.d.
2025-05;648,5"""

serie = leer_serie(VISITAS)
media = dict(media_movil(serie, 3))
cambio = dict(interanual(serie))
print("mes       valor  media3  interanual")
for mes, valor in serie:
    celdas = [valor, media[mes], cambio.get(mes)]
    print(mes, *(f"{coma(c) if c is not None else '-':>8}" for c in celdas))
print(lectura("Visitas", serie))
print("Tramos del gráfico:", len(tramos(serie)))
`,
    observa:['Un solo hueco vacía tres medias móviles de tres meses, y aquí la serie termina antes de recuperarse. Fíjate también en enero de 2025: la media mezcla enero con abril y mayo de 2024, porque faltan de junio a diciembre. La función cuenta filas, no meses. ¿Cómo lo detectarías? Y mayo baja un 0,99 %, que se escribe como -1,0 pero no llega al umbral.']
  },
  ordenador:[
    {t:'Generar el panel',
      p:['El programa lee todos los `.csv` de la carpeta `datos` y escribe `panel.html`. Antes de calcular comprueba que no falte ningún mes en medio, que es el problema que has visto en la demostración.'],
      archivo:'panel.py',
      src:String.raw`import html
import sys
from pathlib import Path

from indicadores import coma, grafico, leer_serie, lectura


def siguiente(mes):
    ano, m = int(mes[:4]), int(mes[5:])
    return f"{ano + m // 12}-{m % 12 + 1:02d}"


def saltos(serie):
    return [a for (a, _), (b, _) in zip(serie, serie[1:]) if siguiente(a) != b]


def bloque(archivo):
    serie, nombre = leer_serie(archivo.read_text(encoding="utf-8")), archivo.stem.capitalize()
    if saltos(serie):
        raise ValueError(f"faltan meses después de {', '.join(saltos(serie))}")
    valores = [v for _, v in serie if v is not None]
    vacios = len(serie) - len(valores)
    titulo = html.escape(nombre)
    return f"""<section><h2>{titulo}</h2><p>{html.escape(lectura(nombre, serie))}</p>{grafico(serie, titulo)}
<p><small>De {serie[0][0]} a {serie[-1][0]}. Mínimo {coma(min(valores))}, máximo {coma(max(valores))}.
Meses sin publicar: {vacios}.</small></p></section>"""


partes, errores = [], 0
for archivo in sorted(Path("datos").glob("*.csv")):
    try:
        partes.append(bloque(archivo))
    except ValueError as error:
        errores += 1
        print(f"{archivo.name}: {error}", file=sys.stderr)
Path("panel.html").write_text("""<!doctype html><html lang="es"><meta charset="utf-8"><title>Indicadores</title>
<style>body{font:17px system-ui;max-width:50rem;margin:2rem auto;padding:0 1rem}section{margin:3rem 0}</style>
<h1>Indicadores</h1>""" + "".join(partes) + "</html>", encoding="utf-8")
print(f"panel.html con {len(partes)} indicadores")
sys.exit(1 if errores else 0)
`,
      orden:'mkdir datos\npython3 panel.py',
      comprueba:['Guarda en `datos` un archivo por indicador y abre `panel.html` en el navegador. Quita una línea intermedia de uno: el programa debe rechazar ese indicador, nombrar el mes y publicar los demás.'],
      prueba:()=>`mkdir datos; printf 'mes;valor\\n2024-11;1\\n2024-12;2\\n2025-01;..\\n2025-02;4' > datos/paro.csv
python3 panel.py; grep -q '<polyline' panel.html; grep -q 'sin publicar: 1' panel.html
printf 'mes;valor\\n2024-01;1\\n2024-03;2' > datos/roto.csv
if python3 panel.py 2> e.txt; then exit 1; fi; grep -q 'después de 2024-01' e.txt; grep -q Paro panel.html`},
    {t:'Cambiar a datos oficiales',
      p:['Descarga tres series mensuales, por ejemplo del INE. En sus tablas eliges la serie, pulsas descargar y escoges CSV separado por `;`. Los meses suelen venir como `2025M03`, así que tendrás que convertirlos.',
        'Guarda el archivo original sin tocar en `originales` y escribe un programa que cree la versión de `datos`. Si mañana hay una duda, podrás rehacer el camino completo. Apunta la dirección, el nombre exacto de la serie y la fecha de descarga.'],
      comprueba:['Elige un mes al azar y comprueba a mano su variación interanual con el dato que publica el propio organismo. Si no coincide, revisa si estás comparando una serie original con otra corregida de estacionalidad.']}
  ],
  memoria:['Escribe la nota metodológica del panel en una página: qué serie es cada una y de dónde sale, qué se hace con los datos que faltan, qué umbral separa «se mantiene» de «sube» y por qué. Termina con una frase que el panel no permite afirmar aunque lo parezca.'],
  rubrica:[['Los cinco pasos pasan todas las pruebas con mi código',3],['El panel funciona con tres series oficiales',3],['Conservo los originales y puedo rehacer los datos',1],['He contrastado una variación con la cifra publicada',2],['La memoria incluye algo que el panel no permite afirmar',1]],
  seguir:['Corrige `media_movil` para que cuente meses de calendario y no filas.','Añade una tabla accesible debajo de cada gráfico, para quien no pueda verlo. Mira [[16.03]].','Programa la descarga y la generación mensual, con los pasos separados que describe [[20.07]].','Rehaz los cálculos con pandas y comprueba que dan lo mismo.']
})
