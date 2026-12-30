dato('gastos',{
  titulo:'Gestor de gastos',
  ruta:'Programación desde cero',
  horas:6,
  archivo:'gastos.py',
  resumen:'Un programa que lee los gastos de una casa desde un archivo de texto, rechaza las líneas mal escritas, suma por categoría y avisa cuando te pasas del presupuesto.',
  requiere:['09.02','09.04','09.05','09.06','09.07'],
  encargo:[
    'Lucía y Óscar comparten piso. Apuntan los gastos en un archivo, una línea por compra, y a fin de mes nadie se fía de la suma. Te piden un programa que lea ese archivo y responda a tres preguntas: cuánto se ha gastado, en qué y si alguna categoría ha superado su límite.',
    {codigo:'2026-03-02;comida;12,50;Mercado\n2026-03-05;casa;430,00;Alquiler\n2026-03-05;comida;sin precio;Panadería'},
    'La tercera línea está mal. El programa no puede pararse ahí, pero tampoco puede esconder el fallo: si calla, el total saldrá bajo y nadie sabrá por qué.',
    {tabla:{cab:['Entrega','Qué tiene que cumplir'],filas:[
      ['Programa','Lee el archivo, informa y enumera las líneas rechazadas con su número'],
      ['Pruebas','Cubren los casos límite que decidas'],
      ['Memoria','Media página que explique tus decisiones a otra persona']]}}
  ],
  decision:{
    p:['¿Cómo vas a guardar los importes: como decimales (`12.5`) o como céntimos enteros (`1250`)? Piensa qué pasa al sumar muchos importes y al comparar el total con el límite exacto.'],
    respuesta:['Céntimos enteros. Un `float` guarda 0,10 de forma aproximada, y la suma de muchas aproximaciones puede quedar una fracción de céntimo por encima o por debajo del límite. La comparación «¿has gastado más de 200 €?» fallaría justo en el caso que más importa, el del límite exacto.','El precio de usar enteros es convertir al leer y al mostrar. Son dos funciones pequeñas, y el resto del programa trabaja con sumas exactas. Lo explica la ficha [[06.02]].']
  },
  pasos:[
    {t:'Leer una línea',fichas:['09.02','09.10'],
      p:['Empieza por lo más pequeño: convertir una línea en un gasto. Escribe `leer_gasto(linea)`, que devuelve un diccionario con las claves `fecha`, `categoria`, `centimos` y `nota`.',
        {lista:['La categoría se guarda en minúsculas y sin espacios sobrantes.','El importe puede llevar coma o punto y uno o dos decimales: `12,5` son 1250 céntimos.','Si faltan campos, la fecha no tiene la forma `AAAA-MM-DD` o el importe no es un número positivo, lanza `ValueError` con un mensaje que ayude a corregir la línea.']},
        'La función `falla` ya está escrita. Sirve para probar que una línea se rechaza.'],
      plantilla:String.raw`def a_centimos(texto):
    """Convierte '12,50' en 1250. Lanza ValueError si no es un importe positivo."""
    # 1. cambia la coma por un punto y separa euros y decimales
    # 2. comprueba que solo hay cifras y como mucho dos decimales
    return 0


def leer_gasto(linea):
    partes = [p.strip() for p in linea.split(";")]
    # completa aquí
    return None


def falla(funcion, *datos):
    try:
        funcion(*datos)
    except ValueError:
        return True
    return False
`,
      solucion:String.raw`def a_centimos(texto):
    """Convierte '12,50' en 1250. Lanza ValueError si no es un importe positivo."""
    euros, punto, decimales = texto.strip().replace(",", ".").partition(".")
    if not euros.isdigit() or (punto and not decimales.isdigit()) or len(decimales) > 2:
        raise ValueError("importe no válido: " + texto)
    total = int(euros) * 100 + int((decimales + "00")[:2])
    if total == 0:
        raise ValueError("el importe es cero")
    return total


def leer_gasto(linea):
    partes = [p.strip() for p in linea.split(";")]
    if len(partes) != 4:
        raise ValueError("se esperaban 4 campos y hay " + str(len(partes)))
    fecha, categoria, importe, nota = partes
    trozos = fecha.split("-")
    if [len(t) for t in trozos] != [4, 2, 2] or not all(t.isdigit() for t in trozos):
        raise ValueError("fecha no válida: " + fecha)
    if not (1 <= int(trozos[1]) <= 12 and 1 <= int(trozos[2]) <= 31):
        raise ValueError("fecha no válida: " + fecha)
    if not categoria:
        raise ValueError("falta la categoría")
    return {"fecha": fecha, "categoria": categoria.lower(),
            "centimos": a_centimos(importe), "nota": nota}


def falla(funcion, *datos):
    try:
        funcion(*datos)
    except ValueError:
        return True
    return False
`,
      casos:[
        ['a_centimos("12,50")','1250'],['a_centimos("12.5")','1250'],['a_centimos("430")','43000'],['a_centimos("0,05")','5'],
        ['falla(a_centimos, "1,234")','True'],['falla(a_centimos, "-3")','True'],['falla(a_centimos, "0,00")','True'],
        ['leer_gasto("2026-03-02; Comida ;12,50;Mercado")','{"fecha": "2026-03-02", "categoria": "comida", "centimos": 1250, "nota": "Mercado"}'],
        ['falla(leer_gasto, "2026-03-02;comida;12,50")','True'],['falla(leer_gasto, "2/3/2026;comida;12,50;Mercado")','True'],['falla(leer_gasto, "2026-13-02;comida;12,50;Mercado")','True']],
      pista:'`"12.5".partition(".")` devuelve `("12", ".", "5")`. Para completar los decimales, añade ceros por la derecha y quédate con los dos primeros caracteres.',
      comentario:'Toda la validación está en la entrada. El resto del programa puede dar por bueno cualquier gasto que reciba, y no tendrás que repetir comprobaciones en cada suma. Queda un hueco conocido: el 31 de febrero se acepta. En tu ordenador lo cierra `datetime.date.fromisoformat`.'},
    {t:'Leer el archivo sin perder errores',fichas:['09.07','09.09'],
      p:['Escribe `cargar(texto)`. Recibe todo el contenido del archivo y devuelve dos listas: los gastos correctos y los errores. Cada error es un par `(número de línea, mensaje)`.',
        'La primera línea es la 1. Las líneas vacías y las que empiezan por `#` se saltan, pero cuentan para la numeración: quien corrige el archivo busca la línea que le muestra su editor.'],
      plantilla:String.raw`def cargar(texto):
    gastos, errores = [], []
    for numero, linea in enumerate(texto.split("\n"), 1):
        pass  # completa aquí
    return gastos, errores
`,
      solucion:String.raw`def cargar(texto):
    gastos, errores = [], []
    for numero, linea in enumerate(texto.split("\n"), 1):
        linea = linea.strip()
        if not linea or linea.startswith("#"):
            continue
        try:
            gastos.append(leer_gasto(linea))
        except ValueError as error:
            errores.append((numero, str(error)))
    return gastos, errores
`,
      casos:[
        ['len(cargar("2026-03-02;comida;12,50;Mercado\\n2026-03-05;casa;430;Alquiler")[0])','2'],
        ['[n for n, _ in cargar("# marzo\\n\\n2026-03-02;comida;x;Pan\\n2026-03-05;casa;430;Alquiler\\nhola")[1]]','[3, 5]'],
        ['len(cargar("# marzo\\n\\n2026-03-02;comida;x;Pan\\n2026-03-05;casa;430;Alquiler\\nhola")[0])','1'],
        ['cargar("")','([], [])']],
      pista:'Pon el `try` dentro del bucle. Si lo pones fuera, el primer error corta la lectura entera.',
      comentario:'Se captura `ValueError` y nada más. Un `except Exception` también atraparía un error de programación tuyo, por ejemplo un nombre mal escrito, y lo presentaría como si el archivo estuviera mal.'},
    {t:'Sumar por mes y categoría',fichas:['09.05','11.06'],
      p:['Escribe `por_categoria(gastos, mes)`, con el mes como `"2026-03"`. Devuelve una lista de pares `(categoría, céntimos)` ordenada de mayor a menor. Si dos categorías empatan, van por orden alfabético.',
        'El criterio del empate parece un detalle, pero sin él el informe podría cambiar de orden sin que cambien los datos.'],
      plantilla:String.raw`def por_categoria(gastos, mes):
    totales = {}
    # completa aquí
    return []
`,
      solucion:String.raw`def por_categoria(gastos, mes):
    totales = {}
    for g in gastos:
        if g["fecha"][:7] == mes:
            totales[g["categoria"]] = totales.get(g["categoria"], 0) + g["centimos"]
    return sorted(totales.items(), key=lambda par: (-par[1], par[0]))
`,
      casos:[
        ['por_categoria(cargar("2026-03-02;comida;10;a\\n2026-03-09;comida;5;b\\n2026-03-05;casa;430;c")[0], "2026-03")','[("casa", 43000), ("comida", 1500)]'],
        ['por_categoria(cargar("2026-03-02;ocio;10;a\\n2026-03-09;agua;10;b")[0], "2026-03")','[("agua", 1000), ("ocio", 1000)]'],
        ['por_categoria(cargar("2026-02-28;comida;10;a")[0], "2026-03")','[]']],
      pista:'`totales.get(categoria, 0)` da el acumulado o 0 si todavía no existe. Para ordenar por dos criterios, usa como clave la tupla `(-total, nombre)`.',
      comentario:'Recorre la lista una vez, así que el coste crece en proporción al número de gastos. La alternativa de recorrerla una vez por categoría da lo mismo y hace más trabajo.'},
    {t:'Avisar del presupuesto',fichas:['09.04','17.07'],
      p:['Escribe `avisos(totales, limites)`. Recibe el resultado del paso anterior y un diccionario con el límite de cada categoría en céntimos. Devuelve una lista de pares `(categoría, exceso)` con las que han superado su límite, en el mismo orden que `totales`.',
        'Gastar justo el límite no es pasarse. Una categoría sin límite no genera aviso.'],
      plantilla:String.raw`def avisos(totales, limites):
    # completa aquí
    return None
`,
      solucion:String.raw`def avisos(totales, limites):
    return [(categoria, centimos - limites[categoria])
            for categoria, centimos in totales
            if categoria in limites and centimos > limites[categoria]]
`,
      casos:[
        ['avisos([("casa", 43000), ("comida", 21050)], {"comida": 20000, "casa": 50000})','[("comida", 1050)]'],
        ['avisos([("comida", 20000)], {"comida": 20000})','[]'],
        ['avisos([("ocio", 9000)], {"comida": 20000})','[]'],
        ['avisos([("ocio", 1)], {"ocio": 0})','[("ocio", 1)]']],
      pista:'Comprueba primero que la categoría está en `limites`. Si preguntas con `if limites.get(categoria)`, un límite de 0 se confunde con no tener límite.',
      comentario:'El último caso es el que más se olvida. En Python, 0 cuenta como falso, así que hay que distinguir «límite cero» de «sin límite» preguntando por la clave.'},
    {t:'Presentar el informe',fichas:['09.03','01.07'],
      p:['Falta la salida. Escribe `euros(centimos)`, que devuelve el importe con coma y dos decimales, y `barra(parte, total, ancho)`, que devuelve tantas `#` como corresponda a esa parte, redondeando hacia abajo.',
        'Después completa `informe`, que devuelve el texto entero. No imprime nada: así puedes probarlo y decidir más tarde si va a la pantalla o a un archivo.',
        {codigo:'casa          430,00 ###################\ncomida         15,00 \nTotal         445,00'}],
      plantilla:String.raw`def euros(centimos):
    return ""


def barra(parte, total, ancho=20):
    return ""


def informe(gastos, mes):
    totales = por_categoria(gastos, mes)
    # una línea por categoría: f"{nombre:<10}{euros(c):>10} {barra(c, suma)}"
    # y al final f"{'Total':<10}{euros(suma):>10}"
    return ""
`,
      solucion:String.raw`def euros(centimos):
    return f"{centimos // 100},{centimos % 100:02d}"


def barra(parte, total, ancho=20):
    return "#" * (parte * ancho // total) if total else ""


def informe(gastos, mes):
    totales = por_categoria(gastos, mes)
    suma = sum(c for _, c in totales)
    lineas = [f"{nombre:<10}{euros(c):>10} {barra(c, suma)}" for nombre, c in totales]
    lineas.append(f"{'Total':<10}{euros(suma):>10}")
    return "\n".join(lineas)
`,
      casos:[
        ['euros(1205)','"12,05"'],['euros(7)','"0,07"'],['barra(50, 200)','"#####"'],['barra(0, 0)','""'],
        ['informe(cargar("2026-03-05;casa;30;a\\n2026-03-02;comida;10;b")[0], "2026-03").split("\\n")[-1].split()','["Total", "40,00"]'],
        ['informe(cargar("2026-03-05;casa;30;a\\n2026-03-02;comida;10;b")[0], "2026-03").count("#")','20'],
        ['informe([], "2026-03").split()','["Total", "0,00"]']],
      pista:'`//` da los euros y `%` los céntimos. Usa `:02d` para que 7 céntimos salgan como `07`. Cuida el mes sin gastos, que dividiría por cero.',
      comentario:'Separar el cálculo de la presentación es la decisión que más se agradece después. El mismo `informe` servirá para la terminal, para un correo o para una prueba automática.'}
  ],
  demo:{
    p:['Aquí se une todo. Cambia los datos, añade una línea mal escrita y mira qué dice el programa.'],
    src:String.raw`TEXTO = """# Gastos de marzo
2026-03-01;casa;430,00;Alquiler
2026-03-02;comida;62,35;Compra grande
2026-03-05;comida;sin precio;Panadería
2026-03-07;ocio;24,00;Cine
2026-03-14;comida;148,90;Compra grande
2026-03-20;transporte;21,80;Abono
2026-04-01;casa;430,00;Alquiler"""

gastos, errores = cargar(TEXTO)
print(informe(gastos, "2026-03"))
print()
for categoria, exceso in avisos(por_categoria(gastos, "2026-03"), {"comida": 20000, "ocio": 3000}):
    print(f"Aviso: {categoria} supera el límite en {euros(exceso)} euros")
for numero, mensaje in errores:
    print(f"Línea {numero} rechazada: {mensaje}")
`,
    observa:['La comida suma 211,25 € y supera el límite en 11,25 €. La panadería no está en esa suma, y el programa lo dice. El alquiler de abril tampoco aparece, porque es de otro mes.']
  },
  ordenador:[
    {t:'Un programa para la terminal',
      p:['En tu ordenador los gastos vienen de un archivo de verdad. Este programa importa tu código, lee el archivo que le indiques y termina con un código distinto de cero si había líneas rechazadas. Así otro programa puede saber que algo fue mal.'],
      archivo:'ver_gastos.py',
      src:String.raw`import argparse
import sys
from pathlib import Path

from gastos import avisos, cargar, euros, informe, por_categoria

LIMITES = {"comida": 20000, "ocio": 3000}


def main():
    opciones = argparse.ArgumentParser(description="Resume los gastos de un mes")
    opciones.add_argument("archivo", type=Path)
    opciones.add_argument("mes", help="por ejemplo 2026-03")
    datos = opciones.parse_args()
    try:
        texto = datos.archivo.read_text(encoding="utf-8")
    except FileNotFoundError:
        sys.exit(f"No existe el archivo {datos.archivo}")
    gastos, errores = cargar(texto)
    print(informe(gastos, datos.mes))
    for categoria, exceso in avisos(por_categoria(gastos, datos.mes), LIMITES):
        print(f"Aviso: {categoria} supera el límite en {euros(exceso)} euros")
    for numero, mensaje in errores:
        print(f"Línea {numero} rechazada: {mensaje}", file=sys.stderr)
    return 1 if errores else 0


if __name__ == "__main__":
    sys.exit(main())
`,
      orden:'python3 ver_gastos.py marzo.txt 2026-03',
      comprueba:['Crea antes `marzo.txt` con tus propias líneas. Prueba también con un nombre de archivo que no exista: debe salir un mensaje claro y no una traza de Python.'],
      prueba:()=>`printf '2026-03-01;casa;430,00;Alquiler\\n2026-03-02;comida;250;Compra\\nmal\\n' > marzo.txt
codigo=0; python3 ver_gastos.py marzo.txt 2026-03 > s.txt 2>&1 || codigo=$?
test $codigo -eq 1; grep -q 'supera el límite en 50,00' s.txt; grep -q 'Línea 3' s.txt
python3 ver_gastos.py nada.txt 2026-03 2>&1 | grep -q 'No existe' || true`},
    {t:'Pruebas que se quedan',
      p:['Las comprobaciones de la página desaparecen al cerrarla. Pásalas a un archivo que puedas ejecutar cada vez que cambies algo. Añade al menos dos casos tuyos.'],
      archivo:'test_gastos.py',
      src:String.raw`import unittest

from gastos import avisos, cargar, leer_gasto


class PruebasGastos(unittest.TestCase):
    def test_importe_con_un_decimal(self):
        self.assertEqual(leer_gasto("2026-03-02;ocio;3,5;Cafe")["centimos"], 350)

    def test_una_linea_mala_no_detiene_la_lectura(self):
        gastos, errores = cargar("mal\n2026-03-02;ocio;3;Cafe")
        self.assertEqual(len(gastos), 1)
        self.assertEqual(errores[0][0], 1)

    def test_el_limite_exacto_no_avisa(self):
        self.assertEqual(avisos([("ocio", 3000)], {"ocio": 3000}), [])


if __name__ == "__main__":
    unittest.main()
`,
      orden:'python3 -m unittest',
      comprueba:['Tiene que terminar en `OK`. Después cambia un `>` por `>=` en `avisos` y vuelve a ejecutarlas: si ninguna prueba falla, tus pruebas no protegen esa regla.'],
      prueba:()=>'python3 -m unittest 2>&1 | grep -q "^OK"'}
  ],
  memoria:['Escribe media página para Lucía y Óscar. Explica qué hace el programa con una línea mal escrita, por qué los importes se guardan en céntimos y qué no controla todavía. Incluye un ejemplo con números que puedan comprobar con una calculadora.'],
  rubrica:[['Los cinco pasos pasan todas las pruebas con mi código',3],['El programa funciona en mi ordenador con un archivo mío',2],['He añadido al menos dos pruebas propias',2],['La memoria explica una limitación concreta',2],['Sé explicar en voz alta por qué 0 no es lo mismo que «sin límite»',1]],
  seguir:['Reparte los gastos: añade quién pagó cada compra y calcula quién debe cuánto a quién.','Guarda los gastos en SQLite en lugar de en un archivo de texto. Las fichas [[15.01]] y [[15.04]] te dan la base.','Sigue con el proyecto «Web con usuarios y base de datos», que añade cuentas y permisos.']
})
