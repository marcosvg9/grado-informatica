dato('motor3d',{
  titulo:'Motor gráfico 3D',
  ruta:'Videojuegos',
  horas:9,
  archivo:'motor.py',
  resumen:'Un motor que convierte triángulos en píxeles sin usar la tarjeta gráfica: giros, cámara, relleno, profundidad y luz. Termina con un cubo que gira en una página web generada por tu programa.',
  requiere:['02.03','22.01','22.02','22.03'],
  encargo:[
    'Una escuela quiere enseñar cómo se dibuja un videojuego por dentro. Los motores comerciales lo esconden todo y en una hora de clase no da tiempo ni a instalarlos. Te piden un motor diminuto, en un solo archivo, en el que se pueda poner el dedo en cada línea.',
    'El recorrido es el mismo que hace una tarjeta gráfica millones de veces por segundo:',
    {pasos:[['Girar','Cada vértice del objeto cambia de posición.'],['Proyectar','Lo que está lejos se dibuja más pequeño.'],['Rellenar','Un triángulo se convierte en píxeles.'],['Comparar profundidades','Lo que está delante tapa lo de detrás.'],['Iluminar','Cada cara se aclara u oscurece según mira a la luz.']]},
    'Los ejes: la `x` va hacia la derecha, la `y` hacia arriba y la `z` se aleja de la cámara.'
  ],
  decision:{
    p:['Para que lo cercano tape a lo lejano hay dos caminos: ordenar los triángulos y pintar de atrás hacia delante, o guardar la profundidad de cada píxel y comparar. ¿Cuál eliges? Busca un caso en el que ordenar no funcione.'],
    respuesta:['Guardar la profundidad de cada píxel. Ordenar falla cuando dos triángulos se atraviesan: una parte del primero está delante del segundo y otra parte, detrás. No hay ningún orden correcto. También falla con tres triángulos que se tapan en círculo.','El precio es la memoria, un número más por píxel, y que se calculan píxeles que luego quedan tapados. Con objetos transparentes vuelve el problema del orden, porque hay que mezclar los colores de atrás hacia delante.']
  },
  pasos:[
    {t:'Girar con matrices',fichas:['02.03','02.05','22.02'],
      p:['Una matriz de 3 × 3 guarda un giro. Multiplicar dos matrices junta dos giros en uno, y así cada vértice se transforma una sola vez.',
        {codigo:'giro_x(a) = 1    0       0         giro_y(a) =  cos a  0  sen a\n            0  cos a  -sen a                      0    1    0\n            0  sen a   cos a                   -sen a  0  cos a'},
        'Escribe `aplicar(m, p)`, que transforma un punto, `producto(a, b)`, que multiplica dos matrices, y los dos giros. El ángulo va en radianes.'],
      plantilla:String.raw`import math


def aplicar(m, p):
    return p


def producto(a, b):
    return a


def giro_x(a):
    return [[1, 0, 0], [0, 1, 0], [0, 0, 1]]


def giro_y(a):
    return [[1, 0, 0], [0, 1, 0], [0, 0, 1]]


def red(p, cifras=3):
    """Redondea un punto para poder compararlo."""
    return tuple(round(c, cifras) + 0.0 for c in p)
`,
      solucion:String.raw`import math


def aplicar(m, p):
    return tuple(f[0] * p[0] + f[1] * p[1] + f[2] * p[2] for f in m)


def producto(a, b):
    return [[sum(a[i][k] * b[k][j] for k in range(3)) for j in range(3)] for i in range(3)]


def giro_x(a):
    c, s = math.cos(a), math.sin(a)
    return [[1, 0, 0], [0, c, -s], [0, s, c]]


def giro_y(a):
    c, s = math.cos(a), math.sin(a)
    return [[c, 0, s], [0, 1, 0], [-s, 0, c]]


def red(p, cifras=3):
    """Redondea un punto para poder compararlo."""
    return tuple(round(c, cifras) + 0.0 for c in p)
`,
      casos:[
        ['aplicar([[1, 2, 3], [0, 1, 0], [2, 0, 1]], (1, 2, 3))','(14, 2, 5)'],['producto([[1, 2, 0], [0, 1, 0], [0, 0, 1]], [[1, 0, 0], [3, 1, 0], [0, 0, 1]])','[[7, 2, 0], [3, 1, 0], [0, 0, 1]]'],
        ['red(aplicar(giro_y(math.pi / 2), (1, 0, 0)))','(0, 0, -1)'],['red(aplicar(giro_x(math.pi / 2), (0, 1, 0)))','(0, 0, 1)'],
        ['red(aplicar(producto(giro_x(0.4), giro_y(0.7)), (1, 2, 3))) == red(aplicar(giro_x(0.4), aplicar(giro_y(0.7), (1, 2, 3))))','True'],
        ['round(sum(c * c for c in aplicar(giro_y(1.1), (1, 2, 2))), 6)','9']],
      pista:'Cada coordenada nueva es el producto escalar de una fila de la matriz con el punto. En `producto`, la celda `[i][j]` combina la fila `i` de la primera con la columna `j` de la segunda.',
      comentario:'La penúltima prueba dice qué significa multiplicar: `producto(X, Y)` gira primero con Y y después con X. El orden importa. La última comprueba que girar no estira: la distancia al centro no cambia.'},
    {t:'Pasar de 3D a la pantalla',fichas:['22.03','22.01'],
      p:['La cámara está a `distancia` por delante del centro y mira hacia él. Un punto con profundidad `z + distancia` se dibuja dividido entre esa profundidad: al doble de distancia, la mitad de tamaño.',
        'Escribe `proyectar(p, ancho, alto, foco, distancia=4, pixel=1)`. Devuelve `(x, y, profundidad)`:',
        {codigo:'x = ancho / 2 + foco · px / profundidad / pixel\ny = alto / 2  - foco · py / profundidad'},
        'La `y` cambia de signo porque en la pantalla crece hacia abajo. `pixel` es la anchura de un píxel respecto a su altura: las letras de una terminal son la mitad de anchas que altas, y ahí vale 0,5. Si la profundidad es menor de 0,1, devuelve `None`: el punto está detrás de la cámara.'],
      plantilla:String.raw`def proyectar(p, ancho, alto, foco, distancia=4, pixel=1):
    return None
`,
      solucion:String.raw`def proyectar(p, ancho, alto, foco, distancia=4, pixel=1):
    x, y, z = p
    profundidad = z + distancia
    if profundidad < 0.1:
        return None
    return (ancho / 2 + foco * x / profundidad / pixel,
            alto / 2 - foco * y / profundidad, profundidad)
`,
      casos:[
        ['proyectar((0, 0, 0), 100, 60, 40)','(50, 30, 4)'],['proyectar((1, 1, 0), 100, 60, 40)','(60, 20, 4)'],['proyectar((1, 1, 4), 100, 60, 40)','(55, 25, 8)'],
        ['proyectar((1, 0, 0), 100, 60, 40, 4, 0.5)','(70, 30, 4)'],['proyectar((0, 0, -4), 100, 60, 40)','None'],['proyectar((0, 0, -9), 100, 60, 40)','None']],
      pista:'Comprueba la profundidad antes de dividir.',
      comentario:'Un punto detrás de la cámara no da error al dividir: sale una posición invertida que parece válida. Los motores recortan el triángulo por el plano cercano. Aquí se descarta entero, que para un objeto centrado basta.'},
    {t:'Rellenar un triángulo',fichas:['22.04','02.02'],
      p:['La función `lado(a, b, p)` dice a qué lado de la recta que va de `a` a `b` está `p`. Es positiva a un lado, negativa al otro y 0 sobre la recta. Un punto está dentro del triángulo si queda al mismo lado de los tres bordes.',
        {codigo:'lado(a, b, p) = (bx - ax)·(py - ay) - (by - ay)·(px - ax)'},
        'Escribe `pixeles(a, b, c, ancho, alto)`. Devuelve una lista de `(x, y, pa, pb, pc)` con los píxeles cuyo centro, en `(x + 0.5, y + 0.5)`, está dentro o en el borde. `pa`, `pb` y `pc` son los pesos de cada vértice y suman 1. Mira solo el rectángulo que contiene al triángulo, sin salirte de la pantalla. Un triángulo sin área no tiene píxeles.'],
      plantilla:String.raw`def lado(a, b, p):
    return 0


def pixeles(a, b, c, ancho, alto):
    return None


def dibujo(a, b, c, ancho, alto):
    puntos = {(p[0], p[1]) for p in pixeles(a, b, c, ancho, alto)}
    return "/".join("".join("#" if (x, y) in puntos else "." for x in range(ancho)) for y in range(alto))
`,
      solucion:String.raw`def lado(a, b, p):
    return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])


def pixeles(a, b, c, ancho, alto):
    area = lado(a, b, c)
    if area == 0:
        return []
    xs, ys = [a[0], b[0], c[0]], [a[1], b[1], c[1]]
    salida = []
    for y in range(max(0, int(min(ys))), min(alto, int(max(ys)) + 1)):
        for x in range(max(0, int(min(xs))), min(ancho, int(max(xs)) + 1)):
            p = (x + 0.5, y + 0.5)
            pa, pb, pc = lado(b, c, p) / area, lado(c, a, p) / area, lado(a, b, p) / area
            if pa >= 0 and pb >= 0 and pc >= 0:
                salida.append((x, y, pa, pb, pc))
    return salida


def dibujo(a, b, c, ancho, alto):
    puntos = {(p[0], p[1]) for p in pixeles(a, b, c, ancho, alto)}
    return "/".join("".join("#" if (x, y) in puntos else "." for x in range(ancho)) for y in range(alto))
`,
      casos:[
        ['lado((0, 0), (2, 0), (0, 3))','6'],['dibujo((0, 0), (4, 0), (0, 4), 4, 4)','"####/###./##../#..."'],['dibujo((0, 0), (0, 4), (4, 0), 4, 4)','"####/###./##../#..."'],
        ['dibujo((-5, -5), (20, -5), (-5, 20), 3, 2)','"###/###"'],['pixeles((0, 0), (2, 2), (4, 4), 5, 5)','[]'],['pixeles((9, 9), (12, 9), (9, 12), 5, 5)','[]'],
        ['[round(sum(p[2:]), 6) for p in pixeles((0, 0), (2, 0), (0, 2), 2, 2)]','[1, 1, 1]']],
      pista:'El peso de `a` es el área del triángulo que forman `b`, `c` y el punto, dividida entre el área total. Al dividir, el signo se compensa y sirven los dos sentidos de giro.',
      comentario:'Cada píxel se calcula sin mirar a los demás. Por eso una tarjeta gráfica puede hacer miles a la vez. Un detalle que aquí se ignora: un píxel justo en el borde común de dos triángulos se pinta dos veces. Los motores usan una regla de desempate para que cada píxel sea de uno solo.'},
    {t:'Que lo cercano tape a lo lejano',fichas:['22.04','11.01'],
      p:['Escribe la clase `Lienzo(ancho, alto)`. Guarda una lista de colores, que empieza a 0, y otra de cercanías, que también empieza a 0. La cercanía es `1 / profundidad`: mayor cuanto más cerca.',
        'Su método `triangulo(a, b, c, color)` recibe tres puntos `(x, y, profundidad)`. En cada píxel calcula `pa/za + pb/zb + pc/zc` y pinta solo si supera la cercanía guardada.'],
      plantilla:String.raw`class Lienzo:
    def __init__(self, ancho, alto):
        self.ancho, self.alto = ancho, alto
        self.color = [0] * (ancho * alto)
        self.cerca = [0] * (ancho * alto)

    def triangulo(self, a, b, c, color):
        pass

    def filas(self):
        n = self.ancho
        return [self.color[i * n:(i + 1) * n] for i in range(self.alto)]


def cruce(orden):
    """Dos triángulos que se atraviesan. orden es '12' o '21'."""
    l = Lienzo(4, 1)
    for t in orden:
        if t == "1":
            l.triangulo((-9, -9, 2), (9, -9, 2), (0, 30, 2), 1)
        else:
            l.triangulo((0, -20, 1), (4, 0, 4), (0, 20, 1), 2)
    return l.filas()[0]
`,
      solucion:String.raw`class Lienzo:
    def __init__(self, ancho, alto):
        self.ancho, self.alto = ancho, alto
        self.color = [0] * (ancho * alto)
        self.cerca = [0] * (ancho * alto)

    def triangulo(self, a, b, c, color):
        for x, y, pa, pb, pc in pixeles(a, b, c, self.ancho, self.alto):
            cercania = pa / a[2] + pb / b[2] + pc / c[2]
            i = y * self.ancho + x
            if cercania > self.cerca[i]:
                self.cerca[i], self.color[i] = cercania, color

    def filas(self):
        n = self.ancho
        return [self.color[i * n:(i + 1) * n] for i in range(self.alto)]


def cruce(orden):
    """Dos triángulos que se atraviesan. orden es '12' o '21'."""
    l = Lienzo(4, 1)
    for t in orden:
        if t == "1":
            l.triangulo((-9, -9, 2), (9, -9, 2), (0, 30, 2), 1)
        else:
            l.triangulo((0, -20, 1), (4, 0, 4), (0, 20, 1), 2)
    return l.filas()[0]
`,
      casos:[['cruce("12")','[2, 2, 2, 1]'],['cruce("21")','[2, 2, 2, 1]'],['cruce("1")','[1, 1, 1, 1]'],['Lienzo(2, 2).filas()','[[0, 0], [0, 0]]']],
      pista:'La posición del píxel en la lista es `y * ancho + x`.',
      comentario:'El resultado es el mismo en cualquier orden, aunque los triángulos se atraviesen. Se interpola `1 / z` y no `z` porque tras la perspectiva `1 / z` varía de forma lineal en la pantalla, y `z` no. Con `z` los cruces saldrían torcidos.'},
    {t:'Dar luz a las caras',fichas:['22.06','02.02'],
      p:['La normal de una cara es la flecha perpendicular a ella. Con el orden de vértices de este motor, `(b - a) × (c - a)` apunta hacia fuera del objeto. Escribe:',
        {lista:['`normal(a, b, c)`: esa flecha con longitud 1.','`brillo(n, luz)`: el producto escalar con la dirección hacia la luz, que tiene longitud 1. Si es negativo, 0. Añade una luz ambiente: el resultado es `0.2 + 0.8 · producto`.','`se_ve(n, a, distancia)`: verdadero si la cara mira a la cámara, que está en `(0, 0, -distancia)`. Mira el signo del producto escalar entre la normal y el vector que va de la cámara al vértice.']},
        '`dibujar` ya está hecha y une los cinco pasos.'],
      plantilla:String.raw`def normal(a, b, c):
    return (0, 0, -1)


def brillo(n, luz):
    return 1


def se_ve(n, a, distancia):
    return None


def cubo():
    """Doce triángulos, dos por cara, con las normales hacia fuera."""
    caras = []
    for eje in range(3):
        for signo in (-1, 1):
            def punto(u, v):
                p = [0, 0, 0]
                p[eje], p[(eje + 1) % 3], p[(eje + 2) % 3] = signo, u * signo, v
                return tuple(p)
            a, b, c, d = punto(-1, -1), punto(1, -1), punto(1, 1), punto(-1, 1)
            caras += [(a, b, c), (a, c, d)]
    return caras


LUZ = (-0.48, 0.6, -0.64)


def dibujar(malla, m, ancho, alto, foco, distancia=4, pixel=1):
    lienzo = Lienzo(ancho, alto)
    for cara in malla:
        a, b, c = [aplicar(m, p) for p in cara]
        n = normal(a, b, c)
        if se_ve(n, a, distancia):
            puntos = [proyectar(p, ancho, alto, foco, distancia, pixel) for p in (a, b, c)]
            if None not in puntos:
                lienzo.triangulo(puntos[0], puntos[1], puntos[2], brillo(n, LUZ))
    return lienzo
`,
      solucion:String.raw`def resta(a, b):
    return (a[0] - b[0], a[1] - b[1], a[2] - b[2])


def escalar(a, b):
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]


def normal(a, b, c):
    u, v = resta(b, a), resta(c, a)
    n = (u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0])
    largo = math.sqrt(escalar(n, n))
    return tuple(x / largo for x in n) if largo else (0, 0, 0)


def brillo(n, luz):
    return 0.2 + 0.8 * max(0, escalar(n, luz))


def se_ve(n, a, distancia):
    return escalar(n, resta(a, (0, 0, -distancia))) < 0


def cubo():
    """Doce triángulos, dos por cara, con las normales hacia fuera."""
    caras = []
    for eje in range(3):
        for signo in (-1, 1):
            def punto(u, v):
                p = [0, 0, 0]
                p[eje], p[(eje + 1) % 3], p[(eje + 2) % 3] = signo, u * signo, v
                return tuple(p)
            a, b, c, d = punto(-1, -1), punto(1, -1), punto(1, 1), punto(-1, 1)
            caras += [(a, b, c), (a, c, d)]
    return caras


LUZ = (-0.48, 0.6, -0.64)


def dibujar(malla, m, ancho, alto, foco, distancia=4, pixel=1):
    lienzo = Lienzo(ancho, alto)
    for cara in malla:
        a, b, c = [aplicar(m, p) for p in cara]
        n = normal(a, b, c)
        if se_ve(n, a, distancia):
            puntos = [proyectar(p, ancho, alto, foco, distancia, pixel) for p in (a, b, c)]
            if None not in puntos:
                lienzo.triangulo(puntos[0], puntos[1], puntos[2], brillo(n, LUZ))
    return lienzo
`,
      casos:[
        ['normal((0, 0, 0), (3, 0, 0), (0, 5, 0))','(0, 0, 1)'],['normal((0, 0, 0), (0, 5, 0), (3, 0, 0))','(0, 0, -1)'],['normal((1, 1, 1), (1, 1, 1), (0, 0, 0))','(0, 0, 0)'],
        ['round(brillo((0, 0, 1), (0, 0, 1)), 6)','1'],['brillo((0, 0, 1), (0, 0, -1))','0.2'],
        ['all(sum(n * p for n, p in zip(normal(a, b, c), a)) > 0.99 for a, b, c in cubo())','True'],
        ['sum(se_ve(normal(a, b, c), a, 4) for a, b, c in cubo())','2'],['se_ve((0, 0, 0), (0, 0, 0), 4)','False'],
        ['len(set(dibujar(cubo(), producto(giro_x(-0.5), giro_y(0.6)), 40, 40, 40).color))','4']],
      pista:'Si la normal y la mirada van en sentidos contrarios, su producto escalar es negativo y la cara se ve.',
      comentario:'De frente solo se ven 2 de los 12 triángulos y, girado, 6. Descartar los demás antes de rellenarlos ahorra más de la mitad del trabajo. La última prueba cuenta cuatro tonos: el fondo y tres caras con luz distinta.'}
  ],
  demo:{
    p:['El cubo dibujado con letras. Cambia los ángulos, acerca la cámara con `distancia=3` o añade una pirámide a la malla.'],
    src:String.raw`ANCHO, ALTO = 56, 26
tonos = " .:-=+*#%@"
imagen = dibujar(cubo(), producto(giro_x(-0.55), giro_y(0.65)), ANCHO, ALTO, 27, pixel=0.5)
for fila in imagen.filas():
    print("".join(tonos[min(9, int(c * 10))] for c in fila).rstrip())
print("Píxeles pintados:", sum(1 for c in imagen.color if c))
`,
    observa:['Se distinguen tres caras por su tono. La arista más cercana sale más larga que las del fondo: es la perspectiva del paso 2.']
  },
  ordenador:[
    {t:'Guardar imágenes de verdad',
      p:['Un PNG es una cabecera, los píxeles comprimidos y unas sumas de control. Cabe en una función, sin instalar nada. El programa dibuja una vuelta completa y la mete en una página que la reproduce.'],
      archivo:'girar.py',
      src:String.raw`import base64
import json
import math
import struct
import sys
import time
import zlib
from pathlib import Path

from motor import cubo, dibujar, giro_x, giro_y, producto

LADO = int(sys.argv[1]) if len(sys.argv) > 1 else 200
CUADROS = int(sys.argv[2]) if len(sys.argv) > 2 else 48


def png(filas):
    """Imagen en grises. Cada valor va de 0 a 1."""
    def trozo(tipo, datos):
        return struct.pack(">I", len(datos)) + tipo + datos + struct.pack(">I", zlib.crc32(tipo + datos))
    crudo = b"".join(b"\0" + bytes(min(255, int(v * 255)) for v in fila) for fila in filas)
    cabecera = struct.pack(">IIBBBBB", len(filas[0]), len(filas), 8, 0, 0, 0, 0)
    return (b"\x89PNG\r\n\x1a\n" + trozo(b"IHDR", cabecera)
            + trozo(b"IDAT", zlib.compress(crudo)) + trozo(b"IEND", b""))


inicio, imagenes = time.perf_counter(), []
for i in range(CUADROS):
    m = producto(giro_x(-0.5), giro_y(2 * math.pi * i / CUADROS))
    imagenes.append(png(dibujar(cubo(), m, LADO, LADO, LADO).filas()))
total = time.perf_counter() - inicio
Path("cubo.png").write_bytes(imagenes[0])
datos = json.dumps(["data:image/png;base64," + base64.b64encode(i).decode() for i in imagenes])
Path("cubo.html").write_text(f"""<!doctype html><html lang="es"><meta charset="utf-8"><title>Cubo</title>
<body style="background:#000;display:grid;place-items:center;height:100vh;margin:0"><img id="i" alt="Un cubo que gira">
<script>const c={datos};let n=0;setInterval(()=>i.src=c[n=(n+1)%c.length],40)</script></html>""", encoding="utf-8")
print(f"{CUADROS} imágenes de {LADO}x{LADO} en {total:.1f} s: {CUADROS / total:.1f} por segundo")
`,
      orden:'python3 girar.py',
      comprueba:['Abre `cubo.html`. Anota cuántas imágenes por segundo calcula tu ordenador. Un juego necesita al menos 30 y con muchos más triángulos. Duplica el lado de la imagen y mira cuánto baja: el trabajo crece con el número de píxeles.'],
      prueba:()=>`python3 girar.py 60 4; python3 - <<'P'
import struct, zlib
d = open('cubo.png', 'rb').read(); n = struct.unpack('>I', d[33:37])[0]
f = zlib.decompress(d[41:41 + n]); assert len(f) == 61 * 60 and len(set(f)) >= 3, len(set(f))
assert open('cubo.html').read().count('data:image') == 4
P`},
    {t:'Dibujar un modelo de otra persona',
      p:['El formato OBJ es texto: las líneas `v x y z` son vértices y las `f 1 2 3`, caras que los citan contando desde 1. Este programa lee uno, lo centra y lo ajusta al tamaño del cubo.'],
      archivo:'modelo.py',
      src:String.raw`import sys
from pathlib import Path

from girar import png
from motor import dibujar, giro_x, giro_y, producto


def leer_obj(texto):
    vertices, malla = [], []
    for linea in texto.splitlines():
        partes = linea.split()
        if partes[:1] == ["v"]:
            # OBJ usa la z hacia la cámara. Se invierte para nuestros ejes.
            x, y, z = map(float, partes[1:4])
            vertices.append((x, y, -z))
        elif partes[:1] == ["f"]:
            n = [int(p.split("/")[0]) for p in partes[1:]]
            n = [i - 1 if i > 0 else len(vertices) + i for i in n]
            # Al invertir un eje, el sentido de giro también se invierte.
            malla += [(vertices[n[0]], vertices[n[i + 1]], vertices[n[i]]) for i in range(1, len(n) - 1)]
    bajos = [min(v[k] for v in vertices) for k in range(3)]
    altos = [max(v[k] for v in vertices) for k in range(3)]
    escala = 2 / max(a - b for a, b in zip(altos, bajos))
    def ajustar(v):
        return tuple((v[k] - (altos[k] + bajos[k]) / 2) * escala for k in range(3))
    return [tuple(map(ajustar, cara)) for cara in malla]


if __name__ == "__main__":
    malla = leer_obj(Path(sys.argv[1]).read_text())
    imagen = dibujar(malla, producto(giro_x(-0.3), giro_y(0.6)), 400, 400, 500)
    Path("modelo.png").write_bytes(png(imagen.filas()))
    print(len(malla), "triángulos en modelo.png")
`,
      orden:'python3 modelo.py modelo.obj',
      comprueba:['Escribe a mano el OBJ de una pirámide: cinco vértices y cinco caras. Si una cara no se ve, sus vértices están en el orden contrario. Al importar de `girar.py` se ejecuta también ese programa. Arréglalo moviendo su parte principal a un bloque `if __name__ == "__main__":`.'],
      prueba:()=>`printf 'v -1 0 1\\nv 1 0 1\\nv 1 0 -1\\nv -1 0 -1\\nv 0 2 0\\nf 1 2 5\\nf 2 3 5\\nf 3 4 5\\nf 4 1 5\\nf 4 3 2 1\\n' > p.obj
python3 - <<'P'
import sys; sys.argv = ['girar.py', '20', '1']
from modelo import leer_obj
from motor import normal
m = leer_obj(open('p.obj').read()); assert len(m) == 6
for a, b, c in m:
    n = normal(a, b, c); g = [sum(p[k] for p in (a, b, c)) / 3 - (0, -.5, 0)[k] for k in range(3)]
    assert sum(x * y for x, y in zip(n, g)) > 0, (a, b, c, n)
P`}
  ],
  memoria:['Escribe la guía de la clase en una página, para alguien de bachillerato. Sigue a un solo vértice del cubo desde sus coordenadas hasta el píxel, con todos los números. Termina con la medida de tu ordenador y una explicación de por qué una tarjeta gráfica tarda miles de veces menos.'],
  rubrica:[['Los cinco pasos pasan todas las pruebas con mi código',3],['La página con el cubo que gira funciona',2],['He dibujado un modelo escrito por mí',2],['La guía sigue un vértice con números correctos',2],['Sé dibujar en papel dos triángulos que no se pueden ordenar',1]],
  seguir:['Suaviza la luz: calcula una normal por vértice y mezcla el brillo con los pesos del paso 3.','Añade una textura de cuadros. Corrige la perspectiva como en [[22.05]].','Haz el bucle de juego: separa el tiempo de la simulación del de dibujo, según [[22.08]].','Rehaz los pasos 3 a 5 en un shader de WebGL y compara la velocidad. Mira [[22.07]].']
})
