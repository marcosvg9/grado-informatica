dato('buscador',{
  titulo:'Motor de búsqueda con pruebas',
  ruta:'Ingeniería del software',
  horas:8,
  archivo:'buscador.py',
  resumen:'Un buscador de documentos con índice invertido, orden por relevancia BM25 y fragmentos resaltados. Lo construyes con pruebas y mides con números si los resultados son buenos.',
  requiere:['11.06','12.02','17.07','17.09'],
  encargo:[
    'Una biblioteca municipal tiene miles de fichas de texto y un buscador que las lee todas en cada consulta. Tarda varios segundos y, además, pone los resultados en el orden en que se dieron de alta. Te piden otro que responda al momento y que ponga primero lo que la persona busca.',
    'La parte difícil no es encontrar documentos que contengan una palabra. Es ordenarlos y poder demostrar que un cambio mejora el orden en lugar de empeorarlo.',
    {tabla:{cab:['Pieza','Qué resuelve'],filas:[['Índice invertido','Ir de una palabra a sus documentos sin leerlos todos'],['BM25','Decidir qué documento va primero'],['Fragmento','Enseñar por qué ha salido ese resultado'],['Evaluación','Saber si el orden es bueno']]}}
  ],
  decision:{
    p:['Una persona busca `bici eléctrica` y ningún documento tiene las dos palabras, pero veinte tienen una. ¿Devuelves una lista vacía o esos veinte? Decide y piensa a quién perjudica cada opción.'],
    respuesta:['Este buscador devuelve documentos que tengan cualquiera de las palabras y deja que la puntuación suba los que tienen más. Una lista vacía obliga a adivinar qué palabra sobra.','El coste es el ruido: aparecerán documentos poco relacionados al final. Si la biblioteca fuera un archivo jurídico, donde se buscan combinaciones exactas, sería razonable exigir todas las palabras. Una salida intermedia es exigirlas todas y, solo si no hay resultados, relajar la condición y avisarlo.']
  },
  pasos:[
    {t:'Dividir el texto en términos',fichas:['01.04','14.02'],
      p:['El buscador no compara textos, compara términos. Escribe `terminos(texto)`, que devuelve la lista de palabras en minúsculas y sin tildes, sin signos de puntuación y sin las palabras de `VACIAS`.',
        'La `ñ` se conserva, porque «año» y «ano» son palabras distintas. Los números también son términos.'],
      plantilla:String.raw`VACIAS = {"de", "la", "el", "en", "y", "a", "los", "las", "un", "una", "del", "con"}


def terminos(texto):
    return []
`,
      solucion:String.raw`VACIAS = {"de", "la", "el", "en", "y", "a", "los", "las", "un", "una", "del", "con"}
LETRAS = "abcdefghijklmnñopqrstuvwxyz0123456789"
TILDES = {"á": "a", "é": "e", "í": "i", "ó": "o", "ú": "u", "ü": "u"}


def terminos(texto):
    palabras, actual = [], ""
    for c in texto.lower() + " ":
        c = TILDES.get(c, c)
        if c in LETRAS:
            actual += c
        elif actual:
            palabras.append(actual)
            actual = ""
    return [p for p in palabras if p not in VACIAS]
`,
      casos:[
        ['terminos("La Bicicleta eléctrica, en 2024.")','["bicicleta", "electrica", "2024"]'],['terminos("AÑO")','["año"]'],
        ['terminos("pan-y-vino")','["pan", "vino"]'],['terminos("de la")','[]'],['terminos("")','[]'],['terminos("Pingüino")','["pinguino"]']],
      pista:'Recorre el texto letra a letra y acumula. Añadir un espacio al final evita tratar aparte la última palabra.',
      comentario:'La misma función se usa para indexar y para leer la consulta. Es una regla que conviene no romper: si el índice guarda `electrica` y la consulta busca `eléctrica`, no hay resultado y nada avisa del fallo. Las letras de otros alfabetos separan palabras, lo que basta para textos en español y falla con los demás.'},
    {t:'Construir el índice invertido',fichas:['11.06','15.08'],
      p:['Escribe la clase `Indice`. Con `agregar(nombre, texto)` incorpora un documento. Guarda tres cosas:',
        {lista:['`apariciones`: de cada término, un diccionario de documento a número de veces.','`largos`: el número de términos de cada documento.','`textos`: el texto original, para enseñar fragmentos.']},
        'Si se agrega un documento que ya existía, la versión nueva sustituye a la anterior por completo.'],
      plantilla:String.raw`class Indice:
    def __init__(self):
        self.apariciones = {}
        self.largos = {}
        self.textos = {}

    def agregar(self, nombre, texto):
        pass

    def quitar(self, nombre):
        pass


def con(documentos):
    indice = Indice()
    for nombre, texto in documentos:
        indice.agregar(nombre, texto)
    return indice
`,
      solucion:String.raw`class Indice:
    def __init__(self):
        self.apariciones = {}
        self.largos = {}
        self.textos = {}

    def agregar(self, nombre, texto):
        self.quitar(nombre)
        lista = terminos(texto)
        self.largos[nombre] = len(lista)
        self.textos[nombre] = texto
        for t in lista:
            veces = self.apariciones.setdefault(t, {})
            veces[nombre] = veces.get(nombre, 0) + 1

    def quitar(self, nombre):
        if nombre not in self.textos:
            return
        for t in set(terminos(self.textos[nombre])):
            del self.apariciones[t][nombre]
            if not self.apariciones[t]:
                del self.apariciones[t]
        del self.textos[nombre]
        del self.largos[nombre]


def con(documentos):
    indice = Indice()
    for nombre, texto in documentos:
        indice.agregar(nombre, texto)
    return indice
`,
      casos:[
        ['con([("a", "pan y pan"), ("b", "pan duro")]).apariciones','{"pan": {"a": 2, "b": 1}, "duro": {"b": 1}}'],
        ['con([("a", "pan y pan")]).largos','{"a": 2}'],
        ['con([("a", "pan"), ("a", "vino")]).apariciones','{"vino": {"a": 1}}'],
        ['con([("a", "pan"), ("a", "vino")]).textos','{"a": "vino"}'],
        ['con([("a", "")]).largos','{"a": 0}']],
      pista:'`setdefault(t, {})` devuelve el diccionario del término y lo crea si faltaba. Para sustituir, primero quita la versión antigua.',
      comentario:'Al quitar un documento solo se visitan sus propios términos, que se obtienen del texto guardado. Sin guardar el texto habría que recorrer todo el índice. Es el intercambio habitual: más memoria a cambio de menos tiempo.'},
    {t:'Ordenar por relevancia',fichas:['12.05','27.08'],
      p:['BM25 combina tres ideas. Una palabra rara dice más que una corriente. Repetir una palabra suma, pero cada vez menos. Un documento largo contiene más palabras por azar, así que se compensa.',
        {codigo:'idf(t)     = ln(1 + (N - n + 0,5) / (n + 0,5))\npuntos(t)  = idf · f · (k + 1) / (f + k · (1 - b + b · largo / media))'},
        '`N` es el número de documentos, `n` los que contienen el término y `f` las veces que sale en este. Usa `k = 1.5` y `b = 0.75`.',
        'Escribe `buscar(indice, consulta, cuantos)`. Devuelve los nombres ordenados de más a menos puntos y, en caso de empate, por orden alfabético.'],
      plantilla:String.raw`import math


def puntuar(indice, consulta):
    """Devuelve {documento: puntos} para los que tienen algún término."""
    return {}


def buscar(indice, consulta, cuantos=10):
    puntos = puntuar(indice, consulta)
    return []


BIBLIOTECA = [
    ("huerto", "El huerto urbano en macetas. Riego del huerto y abono del huerto."),
    ("riego", "Riego por goteo"),
    ("bici", "Rutas en bici por la ciudad y taller de bici"),
    ("pan", "Pan de masa madre en casa. Harina, agua, sal y tiempo para el pan."),
]
`,
      solucion:String.raw`import math


def puntuar(indice, consulta, k=1.5, b=0.75):
    """Devuelve {documento: puntos} para los que tienen algún término."""
    puntos, total = {}, len(indice.largos)
    media = sum(indice.largos.values()) / total if total else 0
    for t in set(terminos(consulta)):
        veces = indice.apariciones.get(t, {})
        idf = math.log(1 + (total - len(veces) + 0.5) / (len(veces) + 0.5))
        for doc, f in veces.items():
            freno = f + k * (1 - b + b * indice.largos[doc] / media)
            puntos[doc] = puntos.get(doc, 0) + idf * f * (k + 1) / freno
    return puntos


def buscar(indice, consulta, cuantos=10):
    puntos = puntuar(indice, consulta)
    return sorted(puntos, key=lambda doc: (-puntos[doc], doc))[:cuantos]


BIBLIOTECA = [
    ("huerto", "El huerto urbano en macetas. Riego del huerto y abono del huerto."),
    ("riego", "Riego por goteo"),
    ("bici", "Rutas en bici por la ciudad y taller de bici"),
    ("pan", "Pan de masa madre en casa. Harina, agua, sal y tiempo para el pan."),
]
`,
      casos:[
        ['buscar(con(BIBLIOTECA), "riego")','["riego", "huerto"]'],['buscar(con(BIBLIOTECA), "riego huerto")','["huerto", "riego"]'],
        ['buscar(con(BIBLIOTECA), "submarino")','[]'],['buscar(con(BIBLIOTECA), "de la")','[]'],['buscar(Indice(), "pan")','[]'],
        ['buscar(con([("b", "pan"), ("a", "pan")]), "pan")','["a", "b"]'],['len(buscar(con(BIBLIOTECA), "riego pan bici", 2))','2'],
        ['round(puntuar(con([("a", "pan"), ("b", "vino")]), "pan")["a"], 4)','0.6931']],
      pista:'Solo tienes que visitar los documentos que aparecen en `indice.apariciones[t]`. Para el orden, usa la clave `(-puntos, nombre)`.',
      comentario:'Con `riego`, gana el documento corto que solo habla de eso. Con `riego huerto`, gana el que trata las dos cosas. El trabajo depende de cuántos documentos contienen los términos, no del tamaño de la biblioteca.'},
    {t:'Enseñar el fragmento',fichas:['25.03','28.01'],
      p:['Un título solo no basta para decidir si abrir un resultado. Escribe `fragmento(texto, consulta, ancho)`, que devuelve un trozo de `ancho` palabras seguidas con el mayor número de aciertos, y marca los aciertos entre corchetes.',
        'Si hay varios trozos empatados, devuelve el primero. Si el texto es más corto que el ancho, devuélvelo entero.'],
      plantilla:String.raw`def fragmento(texto, consulta, ancho=8):
    buscados = set(terminos(consulta))
    palabras = texto.split()
    return ""
`,
      solucion:String.raw`def fragmento(texto, consulta, ancho=8):
    buscados = set(terminos(consulta))
    palabras = texto.split()
    acierto = [any(t in buscados for t in terminos(p)) for p in palabras]
    mejor, mejor_suma, suma = 0, -1, 0
    for i, a in enumerate(acierto):
        suma += a
        if i >= ancho:
            suma -= acierto[i - ancho]
        inicio = max(0, i - ancho + 1)
        if suma > mejor_suma and (i >= ancho - 1 or i == len(palabras) - 1):
            mejor, mejor_suma = inicio, suma
    return " ".join("[" + p + "]" if a else p
                    for p, a in list(zip(palabras, acierto))[mejor:mejor + ancho])
`,
      casos:[
        ['fragmento("uno dos pan tres", "pan", 2)','"dos [pan]"'],['fragmento("Pan, vino y queso", "vino pan", 8)','"[Pan,] [vino] y queso"'],
        ['fragmento("a1 pan d1 e1 pan vino", "pan vino", 3)','"e1 [pan] [vino]"'],
        ['fragmento("sin nada que ver", "pan", 2)','"sin nada"'],['fragmento("", "pan")','""'],['fragmento("La canción", "cancion")','"La [canción]"']],
      pista:'Marca primero con verdadero o falso qué palabras son aciertos. Después desliza una ventana: suma la que entra y resta la que sale.',
      comentario:'La ventana deslizante recorre el texto una vez. Contar los aciertos de cada trozo desde cero multiplicaría el trabajo por el ancho. Se comparan términos, pero se muestra la palabra original con su tilde y su mayúscula.'},
    {t:'Medir si el orden es bueno',fichas:['21.03','17.07'],
      p:['Para mejorar algo hay que medirlo. Una persona de la biblioteca ha apuntado, para varias consultas, qué documentos eran los buenos. Con esa lista escribe dos medidas:',
        {lista:['`precision(resultados, buenos, k)`: qué parte de los `k` primeros resultados son buenos. Divide siempre entre `k`.','`puesto_inverso(resultados, buenos)`: 1 dividido entre el puesto del primer resultado bueno, o 0 si no hay ninguno.']},
        'Y `evaluar(indice, juicios)`, que devuelve la media del puesto inverso de todas las consultas.'],
      plantilla:String.raw`def precision(resultados, buenos, k):
    return None


def puesto_inverso(resultados, buenos):
    return None


def evaluar(indice, juicios):
    # juicios es una lista de pares (consulta, conjunto de documentos buenos)
    return None
`,
      solucion:String.raw`def precision(resultados, buenos, k):
    return sum(1 for r in resultados[:k] if r in buenos) / k


def puesto_inverso(resultados, buenos):
    for puesto, r in enumerate(resultados, 1):
        if r in buenos:
            return 1 / puesto
    return 0


def evaluar(indice, juicios):
    return sum(puesto_inverso(buscar(indice, consulta), buenos)
               for consulta, buenos in juicios) / len(juicios)
`,
      casos:[
        ['precision(["a", "b", "c"], {"a", "c"}, 2)','0.5'],['precision(["a"], {"a"}, 4)','0.25'],
        ['puesto_inverso(["a", "b", "c"], {"b", "c"})','0.5'],['puesto_inverso(["a"], {"z"})','0'],
        ['evaluar(con(BIBLIOTECA), [("riego", {"riego"}), ("riego huerto", {"riego"})])','0.75'],
        ['evaluar(con(BIBLIOTECA), [("submarino", {"pan"})])','0']],
      pista:'`enumerate(resultados, 1)` numera desde 1, que es como se cuentan los puestos.',
      comentario:'Con esta función puedes cambiar `k`, `b` o la lista de palabras vacías y ver si la media sube. Usa consultas distintas para ajustar y para dar la nota final. Si ajustas y evalúas con las mismas, la nota saldrá mejor de lo que es.'}
  ],
  demo:{
    p:['Prueba tus propias consultas. Después añade un documento que haga perder el primer puesto a uno bueno y explica por qué ha pasado.'],
    src:String.raw`indice = con(BIBLIOTECA)
for consulta in ["riego", "huerto con riego", "BICI", "harina de trigo"]:
    print("»", consulta)
    puntos = puntuar(indice, consulta)
    for nombre in buscar(indice, consulta, 3):
        print(f"  {puntos[nombre]:.2f}  {nombre}: {fragmento(indice.textos[nombre], consulta, 6)}")

juicios = [("riego", {"riego"}), ("bici", {"bici"}), ("pan casero", {"pan"})]
print(f"Puesto inverso medio: {evaluar(indice, juicios):.2f}")
`,
    observa:['`harina de trigo` encuentra el documento del pan aunque no diga «trigo». Es la consecuencia de la decisión inicial: basta con que coincida una palabra.']
  },
  ordenador:[
    {t:'Indexar una carpeta de verdad',
      p:['Este programa recorre una carpeta, indexa sus archivos `.txt` y `.md` y guarda el resultado en `indice.json`. Al volver a ejecutarlo solo procesa lo que ha cambiado, según la fecha de cada archivo.'],
      archivo:'buscar.py',
      src:String.raw`import json
import sys
import time
from pathlib import Path

from buscador import Indice, buscar, fragmento

GUARDADO = Path("indice.json")


def cargar():
    indice, fechas = Indice(), {}
    if GUARDADO.exists():
        datos = json.loads(GUARDADO.read_text(encoding="utf-8"))
        indice.apariciones, indice.largos, indice.textos = datos["apariciones"], datos["largos"], datos["textos"]
        fechas = datos["fechas"]
    return indice, fechas


def actualizar(indice, fechas, carpeta):
    vistos = {}
    for archivo in sorted(carpeta.rglob("*")):
        if archivo.suffix in (".txt", ".md") and archivo.is_file():
            nombre, fecha = str(archivo.relative_to(carpeta)), archivo.stat().st_mtime
            vistos[nombre] = fecha
            if fechas.get(nombre) != fecha:
                indice.agregar(nombre, archivo.read_text(encoding="utf-8", errors="replace"))
                print("indexado", nombre)
    for nombre in set(indice.textos) - set(vistos):
        indice.quitar(nombre)
        print("retirado", nombre)
    provisional = GUARDADO.with_suffix(".nuevo")
    provisional.write_text(json.dumps({"apariciones": indice.apariciones, "largos": indice.largos,
                                       "textos": indice.textos, "fechas": vistos}), encoding="utf-8")
    provisional.replace(GUARDADO)


if __name__ == "__main__":
    if len(sys.argv) < 3:
        sys.exit("Uso: python3 buscar.py CARPETA palabras...")
    indice, fechas = cargar()
    actualizar(indice, fechas, Path(sys.argv[1]))
    consulta = " ".join(sys.argv[2:])
    inicio = time.perf_counter()
    resultados = buscar(indice, consulta, 5)
    ms = (time.perf_counter() - inicio) * 1000
    for nombre in resultados:
        print(f"{nombre}\n    {fragmento(indice.textos[nombre], consulta, 12)}")
    print(f"{len(resultados)} resultados entre {len(indice.textos)} documentos en {ms:.2f} ms")
`,
      orden:'python3 buscar.py ~/Documentos presupuesto obra',
      comprueba:['Ejecútalo dos veces seguidas: la segunda no debe indexar nada. Borra un archivo y comprueba que desaparece de los resultados. El índice se escribe en un archivo provisional que sustituye al bueno al terminar, así un corte a mitad no lo deja roto.'],
      prueba:()=>`mkdir d; echo 'El huerto urbano' > d/a.txt; echo 'Pan de molde' > d/b.md
python3 buscar.py d huerto > s; grep -q '\\[huerto\\]' s
test "$(python3 buscar.py d huerto | grep -c indexado || true)" = 0
rm d/a.txt; python3 buscar.py d huerto > s; grep -q 'retirado a.txt' s; grep -q '^0 resultados entre 1' s`},
    {t:'Pruebas y control de versiones',
      p:['Crea un repositorio y sube cada paso en un commit propio. Antes de cambiar una función, escribe una prueba que falle. Estas dos comprueban propiedades, no ejemplos sueltos: deben cumplirse con documentos cualesquiera.'],
      archivo:'test_buscador.py',
      src:String.raw`import random
import unittest

from buscador import Indice, buscar, con, terminos

PALABRAS = "pan vino queso huerto riego bici ruta sal agua masa".split()


def al_azar(azar, cuantos):
    return [(f"d{i}", " ".join(azar.choices(PALABRAS, k=azar.randint(1, 30)))) for i in range(cuantos)]


class PruebasBuscador(unittest.TestCase):
    def test_encuentra_lo_mismo_que_leerlo_todo(self):
        azar = random.Random(7)
        for _ in range(50):
            documentos, palabra = al_azar(azar, 20), azar.choice(PALABRAS)
            esperado = {n for n, texto in documentos if palabra in terminos(texto)}
            self.assertEqual(set(buscar(con(documentos), palabra, 100)), esperado)

    def test_quitar_todo_deja_el_indice_vacio(self):
        documentos = al_azar(random.Random(3), 20)
        indice = con(documentos)
        for nombre, _ in documentos:
            indice.quitar(nombre)
        self.assertEqual((indice.apariciones, indice.largos, indice.textos), ({}, {}, {}))

    def test_indice_vacio(self):
        self.assertEqual(buscar(Indice(), "pan"), [])


if __name__ == "__main__":
    unittest.main()
`,
      orden:'git init\npython3 -m unittest\ngit add buscador.py buscar.py test_buscador.py\ngit commit -m "Buscador con índice invertido y BM25"',
      comprueba:['La primera prueba compara tu índice con el método lento y evidente, que es leer todos los documentos. Es una forma muy útil de comprobar una versión rápida de algo.'],
      prueba:()=>'python3 -m unittest 2>&1 | grep -q "^OK"'}
  ],
  memoria:['Escribe una página para la persona responsable de la biblioteca. Incluye la medida de calidad con al menos diez consultas que hayas juzgado tú, dos consultas en las que el buscador falla y qué cambiarías para arreglarlas. Di también cuánto tarda y con cuántos documentos lo has medido.'],
  rubrica:[['Los cinco pasos pasan todas las pruebas con mi código',3],['He indexado una carpeta real y medido el tiempo',2],['He juzgado diez consultas y calculado la media',2],['Tengo un commit por cambio y una prueba escrita antes que el código',2],['Sé explicar con un ejemplo por qué una palabra rara pesa más',1]],
  seguir:['Tolera erratas: sugiere el término del índice con menor distancia de edición. Mira [[12.09]].','Recorta plurales sencillos y comprueba con tus juicios si mejora o empeora.','Añade autocompletado con un trie, explicado en [[25.04]].','Compara tus resultados con los de una búsqueda por embeddings, como en [[27.08]].']
})
