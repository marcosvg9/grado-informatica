// Bloque 22 · Gráficos y videojuegos
ampliar('22.01',{
minutos:55,
clave:'En un juego, casi todo son flechas: dónde estás, hacia dónde miras, a qué velocidad vas. Con restar, medir, normalizar y multiplicar vectores se responde a preguntas como «¿me ve el enemigo?» sin usar apenas trigonometría.',
objetivos:['Distinguir un punto de un desplazamiento.','Obtener dirección y distancia entre dos objetos.','Usar el producto escalar para medir ángulos.','Usar el producto vectorial para saber el lado y la perpendicular.'],
requiere:['02.02','09.03'],
abre:['22.02','22.06','22.09'],
desarrollo:[
{t:'Puntos y flechas',p:[
'Un personaje está en (2, 1) y un enemigo en (8, 9). Son dos **puntos**: posiciones respecto a un origen que alguien eligió. Si restas el primero al segundo obtienes (6, 8), que es una **flecha**: cuánto hay que desplazarse para ir de uno a otro.',
'La diferencia importa. Sumar un desplazamiento a un punto da otro punto. Sumar dos posiciones no significa nada. Para recordar el orden de la resta: destino menos origen.',
{lista:['Posición nueva = posición + velocidad × tiempo.','Desplazamiento de A a B = B − A.','Punto medio = A + (B − A) / 2.']},
{nota:'Comprueba siempre los ejes. En las matemáticas del colegio la Y crece hacia arriba. En casi todas las pantallas crece hacia abajo. En 3D unos motores usan Y como altura y otros Z.'}]},
{t:'Longitud y dirección',p:[
'La longitud de (6, 8) sale con Pitágoras: √(36 + 64) = 10. Es la distancia al enemigo. Si divides el vector entre su longitud queda (0,6, 0,8), que mide 1 y conserva la dirección. Se llama vector **unitario** y la operación, **normalizar**.',
'Sirve para separar hacia dónde de cuánto. Para perseguir a 3 unidades por segundo, multiplica la dirección unitaria por 3. Si te olvidas de normalizar, el personaje corre más cuanto más lejos está. El mismo fallo hace que en muchos juegos caminar en diagonal sea un 41 % más rápido: (1, 1) mide 1,41.',
'Para comparar distancias no hace falta la raíz. Si 100 < 144, también 10 < 12. Con miles de objetos se nota.']},
{t:'Producto escalar: cuánto coinciden dos direcciones',p:[
'Se multiplican las componentes y se suman. Con vectores unitarios, el resultado es el coseno del ángulo que forman:',
{tabla:{cab:['Valor','Significado'],filas:[['1','Misma dirección'],['Entre 0 y 1','Menos de 90 grados'],['0','Perpendiculares'],['Negativo','Más de 90 grados: está detrás'],['−1','Direcciones opuestas']]}},
'¿Ve el enemigo al jugador? Toma la dirección en la que mira y la dirección hacia el jugador, las dos unitarias. Si su producto supera el coseno de la mitad del ángulo de visión, está dentro del cono. El mismo cálculo decide cuánta luz recibe una superficie, como verás en [[22.06]].',
'También da la **proyección**: cuánto de un vector va en una dirección. Con ella se desliza a un personaje a lo largo de una pared en vez de pararlo en seco.',
{figura:'<svg viewBox="0 0 560 285" role="img" aria-label="Un guardia con un cono de visión de 70 grados y tres jugadores con productos escalares 0,94, 0,34 y −0,77"><path d="M230 165L385.6 56A190 190 0 0 1 385.6 274Z" fill="#b4edcf" fill-opacity=".55"/><path d="M230 165L436 165" stroke="#103b34" stroke-width="2.5" fill="none"/><path d="M445 165L434 170L434 160Z" fill="#103b34"/><text x="452" y="170" fill="#10312b">mirada</text><path d="M230 165L352.2 120.5" stroke="#0e6e62" stroke-width="2" stroke-dasharray="5 5" fill="none"/><circle cx="352.2" cy="120.5" r="8" fill="#0e6e62"/><text x="366.2" y="112.5" fill="#0e6e62">0,94</text><path d="M230 165L274.5 42.8" stroke="#aa491d" stroke-width="2" stroke-dasharray="5 5" fill="none"/><circle cx="274.5" cy="42.8" r="8" fill="#aa491d"/><text x="288.5" y="47.8" fill="#aa491d">0,34</text><path d="M230 165L130.4 81.4" stroke="#aa491d" stroke-width="2" stroke-dasharray="5 5" fill="none"/><circle cx="130.4" cy="81.4" r="8" fill="#aa491d"/><text x="116.4" y="86.4" text-anchor="end" fill="#aa491d">−0,77</text><circle cx="230" cy="165" r="13" fill="#103b34"/><text x="208" y="170" text-anchor="end" fill="#10312b">guardia</text></svg>',pie:'Cono de 70 grados: ve a quien supere cos 35° ≈ 0,82. Un valor negativo está a su espalda.'}]},
{t:'Producto vectorial: el lado y la perpendicular',p:[
'En 2D, el número a_{x}·b_{y} − a_{y}·b_{x} indica si b queda a un lado o al otro de a. Con la Y hacia arriba, positivo es a la izquierda. Un coche usa ese signo para saber hacia qué lado girar.',
'En 3D el resultado es un vector perpendicular a los dos. Con dos aristas de un triángulo da su **normal**, la dirección hacia la que mira la cara. El orden importa: al cambiarlo, la normal apunta al lado contrario.']}
],
formal:[
{n:'Longitud',f:'|v| = √(v_{x}^{2} + v_{y}^{2} + v_{z}^{2})',d:'La distancia entre A y B es |B − A|.'},
{n:'Vector unitario',f:'û = v / |v|',d:'No existe para el vector cero. Compruébalo antes de dividir.'},
{n:'Producto escalar',f:'a · b = a_{x}b_{x} + a_{y}b_{y} + a_{z}b_{z} = |a|·|b|·cos θ',d:'Con unitarios es directamente cos θ.'},
{n:'Producto vectorial en 2D',f:'a × b = a_{x}b_{y} − a_{y}b_{x}',d:'Su valor absoluto es el área del paralelogramo y su signo indica el lado.'},
{n:'Interpolación lineal',f:'P(t) = A + t·(B − A), con t entre 0 y 1',d:'Con t = 0 estás en A, con 1 en B y con 0,5 en el medio.'}],
ejemplo:{t:'¿Te ve el guardia?',p:[
'El guardia está en (2, 1), mira hacia (1, 0), ve hasta 12 unidades y su cono es de 90 grados, 45 a cada lado. Tú estás en (8, 9).',
{pasos:[
['Vector hacia ti','(8, 9) − (2, 1) = (6, 8).'],
['Distancia','10. Es menor que 12, así que estás a su alcance.'],
['Dirección unitaria','(0,6, 0,8).'],
['Producto con su mirada','0,6 × 1 + 0,8 × 0 = 0,6.'],
['Compara','cos 45° = 0,707. Como 0,6 < 0,707, estás fuera del cono.']]}],
traza:{cab:['Tu posición','Vector','Distancia','Coseno','¿Te ve?'],filas:[['(8, 9)','(6, 8)','10','0,6','No, por ángulo'],['(8, 4)','(6, 3)','6,7','0,894','Sí'],['(15, 1)','(13, 0)','13','1','No, por distancia'],['(0, 1)','(−2, 0)','2','−1','No, estás detrás']]},
fin:['No se ha calculado ningún ángulo. Basta con comparar cosenos, y el del cono se calcula una sola vez.','El signo del producto vectorial (1, 0) × (6, 8) = 8 es positivo: estás a su izquierda. Es el lado al que debe girar.']},
codigo:[{t:'Persecución y cono de visión',p:['El guardia gira hacia donde se mueve el jugador y lo persigue a velocidad constante cuando lo ve.'],
src:String.raw`import math

def resta(a, b): return (a[0] - b[0], a[1] - b[1])
def suma(a, b): return (a[0] + b[0], a[1] + b[1])
def por(v, k): return (v[0] * k, v[1] * k)
def punto(a, b): return a[0] * b[0] + a[1] * b[1]
def largo(v): return math.hypot(v[0], v[1])

def unitario(v):
    n = largo(v)
    return (v[0] / n, v[1] / n) if n > 0 else (0.0, 0.0)

LIMITE = math.cos(math.radians(45))

def ve(guardia, mirada, jugador, alcance=12):
    hacia = resta(jugador, guardia)
    return largo(hacia) <= alcance and punto(unitario(hacia), mirada) >= LIMITE

guardia, mirada, jugador = (2.0, 1.0), (1.0, 0.0), (8.0, 9.0)
for segundo in range(7):
    visto = ve(guardia, mirada, jugador)
    d = largo(resta(jugador, guardia))
    print(f"t={segundo} jugador ({jugador[0]:.1f}, {jugador[1]:.1f}) distancia {d:5.2f} {'LO VE' if visto else '-'}")
    if visto:
        mirada = unitario(resta(jugador, guardia))
        guardia = suma(guardia, por(mirada, min(3, d)))
    jugador = suma(jugador, (0.5, -1.5))

print("diagonal sin normalizar:", round(largo((1, 1)), 3))`,
observa:['El `min(3, d)` evita que el guardia se pase de largo cuando está a menos de un paso. Sin él, oscilaría alrededor del jugador.','Cambia la mirada inicial a (0.0, 1.0). Lo ve desde el primer instante. Al final lo pierde porque el jugador le pasa por el lado y queda fuera del cono.']}],
ejercicios:[
{p:'¿Qué distancia hay entre (1, 2, 2) y (4, 6, 14)?',r:13,pista:'Resta y usa Pitágoras con tres términos.',sol:'El vector es (3, 4, 12). 9 + 16 + 144 = 169, y su raíz es 13.',py:'import math\nprint(math.dist((1,2,2),(4,6,14)))'},
{p:'Los vectores unitarios (0,6, 0,8) y (0,8, 0,6) forman un ángulo. ¿Cuál es su coseno?',r:0.96,tol:0.001,pista:'Producto escalar.',sol:'0,48 + 0,48 = 0,96, que corresponde a unos 16 grados.',py:'print(0.6*0.8+0.8*0.6)'},
{p:'Un personaje debe moverse a 5 unidades por segundo en la dirección (3, 4). ¿Cuánto vale la componente X de su velocidad?',r:3,pista:'Normaliza y multiplica por 5.',sol:'La longitud de (3, 4) es 5. La dirección es (0,6, 0,8) y la velocidad (3, 4).',py:'import math\nprint(3/math.hypot(3,4)*5)'}],
reto:{t:'¿Hacia qué lado giro?',p:['Completa `girar(pos, mirada, objetivo)`. Con la Y hacia arriba, devuelve `"izquierda"`, `"derecha"`, `"recto"` si el objetivo está justo delante, o `"media vuelta"` si está justo detrás. Si el objetivo coincide con la posición, devuelve `"recto"`. Todos los datos son enteros.'],
plantilla:String.raw`def girar(pos, mirada, objetivo):
    dx, dy = objetivo[0] - pos[0], objetivo[1] - pos[1]
    # El signo del producto vectorial da el lado; el escalar, delante o detrás
    return ""`,
solucion:String.raw`def girar(pos, mirada, objetivo):
    dx, dy = objetivo[0] - pos[0], objetivo[1] - pos[1]
    lado = mirada[0] * dy - mirada[1] * dx
    if lado > 0:
        return "izquierda"
    if lado < 0:
        return "derecha"
    delante = mirada[0] * dx + mirada[1] * dy
    return "recto" if delante >= 0 else "media vuelta"`,
casos:[['girar((0, 0), (1, 0), (5, 3))','"izquierda"'],['girar((0, 0), (1, 0), (5, -3))','"derecha"'],['girar((2, 2), (0, 1), (2, 9))','"recto"'],['girar((2, 2), (0, 1), (2, 0))','"media vuelta"'],['girar((1, 1), (1, 1), (1, 1))','"recto"'],['girar((0, 0), (0, -1), (4, -1))','"izquierda"']],
comentario:'Con decimales casi nunca saldría exactamente cero. En un juego se compara con un margen pequeño, para que el personaje no tiemble al apuntar.'},
practica:['Los motores traen vectores con todas estas operaciones: `Vector3` en Unity y en Godot, `FVector` en Unreal. Aprende los nombres de su documentación y deja de escribir `x`, `y` y `z` por separado.','Dibuja los vectores en pantalla mientras programas. Una línea que muestre hacia dónde mira el guardia encuentra en un segundo un signo cambiado que en los números tardarías una hora en ver.','Fuera de los juegos usan lo mismo la robótica, los mapas, la animación y los programas de diseño. También la búsqueda por similitud en textos se basa en el producto escalar.'],
errores:[
['Restar al revés','A − B apunta de B a A. El personaje huye en vez de perseguir.'],
['Normalizar sin comprobar el cero','Si los dos objetos coinciden, divides entre cero y las posiciones acaban siendo «nan».'],
['Mezclar grados y radianes','Las funciones trigonométricas de casi todos los lenguajes esperan radianes.'],
['Usar el producto escalar sin normalizar para comparar ángulos','El resultado depende también de las longitudes.']],
test:[
['El producto escalar de la mirada y la dirección al jugador es −0,3. ¿Dónde está?',['Delante','Detrás','Justo al lado'],1,'Un valor negativo indica más de 90 grados.'],
['¿Qué da B − A?',['El punto medio','La flecha de A a B','La flecha de B a A'],1,'Destino menos origen.'],
['¿Por qué comparar distancias al cuadrado?',['Porque da el mismo orden sin calcular la raíz','Porque el resultado es más exacto','Porque así se tiene en cuenta el ángulo'],0,'Las distancias son positivas y elevar al cuadrado conserva el orden.'],
['Caminas pulsando arriba y derecha a la vez y vas más rápido. ¿Qué falta?',['Multiplicar por el tiempo','Normalizar la dirección','Sumar las dos velocidades'],1,'(1, 1) mide 1,41 y no 1.'],
['¿Qué obtienes con el producto vectorial de dos aristas de un triángulo en 3D?',['Un vector contenido en la cara','Un vector perpendicular a la cara','La proyección de una sobre otra'],1,'Es la normal, sin normalizar todavía.']],
fuentes:[['Godot · Matemáticas vectoriales','https://docs.godotengine.org/es/4.x/tutorials/math/vector_math.html'],['3Blue1Brown · Esencia del álgebra lineal (inglés)','https://www.3blue1brown.com/topics/linear-algebra'],['LearnOpenGL · Transformaciones (inglés)','https://learnopengl.com/Getting-started/Transformations']]
})

ampliar('22.02',{
minutos:65,
clave:'Mover, girar y escalar son multiplicaciones de matrices. Al encadenarlas, una sola matriz resume toda la secuencia y se aplica a miles de vértices. El orden importa: girar y luego mover no es lo mismo que mover y luego girar.',
objetivos:['Escribir matrices de escala, giro y traslación.','Explicar para qué sirve la cuarta coordenada.','Componer transformaciones en el orden correcto.','Transformar normales sin deformarlas.'],
requiere:['02.03','02.05','22.01'],
abre:['22.03','22.07'],
desarrollo:[
{t:'Un modelo, muchas copias',p:[
'Has modelado un árbol una vez, con el tronco en el origen. En el bosque hay quinientos, cada uno en su sitio, con su tamaño y su giro. No guardas quinientos modelos. Guardas uno y quinientas transformaciones.',
'Cada **transformación** es una receta para cambiar coordenadas. Las básicas son tres:',
{lista:['**Escala:** multiplica cada eje por un factor.','**Rotación:** gira alrededor de un eje.','**Traslación:** suma un desplazamiento.']},
'Las dos primeras se escriben como una matriz de 3 × 3 y mantienen el origen en su sitio. La traslación mueve el origen, y ninguna matriz de 3 × 3 puede hacerlo.']},
{t:'La cuarta coordenada',p:[
'El truco consiste en añadir un 1 al final de cada punto: (x, y, z, 1). Con una matriz de 4 × 4, ese 1 multiplica la última columna y suma el desplazamiento. Ya se puede expresar todo como multiplicación.',
'Las direcciones llevan un 0 en vez de un 1. Así la traslación no les afecta. Es lógico: «hacia el norte» sigue siendo hacia el norte aunque te muevas de ciudad. Estas son las **coordenadas homogéneas**.']},
{t:'El orden de la receta',p:[
'Un árbol está en el origen. Si lo giras 90 grados y después lo llevas a (5, 0), acaba en (5, 0) mirando a otro lado. Si primero lo llevas a (5, 0) y después giras alrededor del origen, acaba en (0, 5): ha dado un cuarto de vuelta como un planeta.',
'Con vectores en columna, la matriz de la derecha se aplica primero. En M = T · R · S el punto se escala, después se gira y al final se mueve. Es el orden habitual para colocar objetos, porque escala y giro ocurren alrededor del centro del modelo.',
{nota:'Algunas bibliotecas escriben los vectores en fila y las matrices se leen de izquierda a derecha. Mira la documentación antes de copiar una fórmula y prueba con un punto cuyo resultado conozcas.'}]},
{t:'Padres e hijos',p:[
'La mano sigue al brazo y el brazo al cuerpo. En un **grafo de escena**, cada objeto guarda su transformación respecto a su padre. La posición en el mundo se calcula multiplicando la cadena: M_{mundo} = M_{cuerpo} · M_{brazo} · M_{mano}.',
'Al girar el hombro, todo lo que cuelga se mueve sin tocarlo. Así funcionan los esqueletos animados y también las lunas de un planeta.']},
{t:'Giros en 3D y cuaterniones',p:[
'Describir un giro con tres ángulos (alrededor de X, de Y y de Z) es intuitivo y tiene un problema. Para ciertas posiciones dos ejes se alinean y se pierde un grado de libertad. Es el **bloqueo de cardán**.',
'Los motores guardan los giros como **cuaterniones**, cuatro números que evitan ese problema y permiten pasar con suavidad de una orientación a otra. No necesitas calcularlos a mano. Sí conviene saber que sus componentes no son grados y que no se editan una a una.']}
],
formal:[
{n:'Escala y traslación en 2D',f:'S = [s_{x} 0 0; 0 s_{y} 0; 0 0 1]      T = [1 0 t_{x}; 0 1 t_{y}; 0 0 1]',d:'El punto y coma separa filas. En 3D se añade una fila y una columna.'},
{n:'Giro de θ en 2D',f:'R = [cos θ  −sen θ  0; sen θ  cos θ  0; 0 0 1]',d:'En sentido contrario a las agujas del reloj con la Y hacia arriba.'},
{n:'Composición',f:'p\' = T · R · S · p',d:'Se lee de derecha a izquierda. En general A · B ≠ B · A.'},
{n:'Deshacer',f:'(T · R · S)^{−1} = S^{−1} · R^{−1} · T^{−1}',d:'Se deshace en orden inverso, como quitarse los zapatos antes que los calcetines.'},
{n:'Normales',f:'n\' = normalizar((M^{−1})^{T} · n)',d:'Hace falta si la escala no es igual en todos los ejes. Con giros y traslaciones basta usar M.'}],
ejemplo:{t:'Colocar una señal en el camino',p:[
'La punta de una flecha está en (1, 0) respecto a su centro. Quieres que mida el doble, que gire 90 grados y que quede en (5, 2).',
{pasos:[
['Escala','(1, 0) pasa a (2, 0).'],
['Gira','x\' = 2·0 − 0·1 = 0 e y\' = 2·1 + 0·0 = 2. Queda (0, 2).'],
['Mueve','(0, 2) + (5, 2) = (5, 4).']]}],
traza:{cab:['Orden','Tras el 1.º','Tras el 2.º','Final'],filas:[['Escalar, girar, mover','(2, 0)','(0, 2)','(5, 4)'],['Escalar, mover, girar','(2, 0)','(7, 2)','(−2, 7)'],['Mover, girar, escalar','(6, 2)','(−2, 6)','(−4, 12)']]},
fin:['Los tres órdenes usan las mismas operaciones y dan tres resultados. Solo el primero deja el centro de la flecha en (5, 2).','Compruébalo con el centro (0, 0): en el primer orden acaba en (5, 2), y en el tercero en (−4, 10).']},
codigo:[{t:'Matrices que se acumulan',p:['El programa construye las matrices, las combina y simula un planeta con su luna mediante transformaciones de padre e hijo.'],
src:String.raw`import math

def mult(A, B):
    return [[sum(A[i][k] * B[k][j] for k in range(3)) for j in range(3)] for i in range(3)]

def aplicar(M, x, y, w=1):
    return tuple(round(M[i][0] * x + M[i][1] * y + M[i][2] * w, 3) + 0.0 for i in range(2))

def T(x, y): return [[1, 0, x], [0, 1, y], [0, 0, 1]]
def S(a, b): return [[a, 0, 0], [0, b, 0], [0, 0, 1]]
def R(grados):
    a = math.radians(grados)
    return [[math.cos(a), -math.sin(a), 0], [math.sin(a), math.cos(a), 0], [0, 0, 1]]

M = mult(T(5, 2), mult(R(90), S(2, 2)))
print("escalar, girar, mover:", aplicar(M, 1, 0))
print("escalar, mover, girar:", aplicar(mult(R(90), mult(T(5, 2), S(2, 2))), 1, 0))
print("como dirección (w = 0):", aplicar(M, 1, 0, 0))

inversa = mult(S(0.5, 0.5), mult(R(-90), T(-5, -2)))
print("deshecho:", aplicar(mult(inversa, M), 1, 0))

print("día  planeta            luna")
for dia in range(0, 100, 30):
    planeta = mult(R(dia), T(10, 0))               # gira alrededor del sol
    luna = mult(planeta, mult(R(dia * 3), T(2, 0)))   # cuelga del planeta
    print(f"{dia:>3}  {str(aplicar(planeta, 0, 0)):<18} {aplicar(luna, 0, 0)}")`,
observa:['La luna nunca menciona al sol. Hereda el movimiento del planeta al multiplicar por su matriz.','Intercambia `R(dia)` y `T(10, 0)` en el planeta. Deja de orbitar y gira sobre sí mismo en (10, 0).']}],
ejercicios:[
{p:'Giras el punto (3, 0) 90 grados en sentido contrario al reloj y después lo mueves (1, 1). ¿Cuál es su coordenada Y final?',r:4,pista:'El giro lo lleva a (0, 3).',sol:'(0, 3) + (1, 1) = (1, 4).',py:'print(3+1)'},
{p:'¿Cuántas multiplicaciones de números hace el producto directo de dos matrices de 4 × 4?',r:64,u:'multiplicaciones',pista:'16 casillas con 4 productos cada una.',sol:'16 × 4 = 64. Compensa: aplicar una matriz combinada a 10.000 vértices cuesta la tercera parte que aplicar tres seguidas.',py:'print(4*4*4)'},
{p:'Un hijo está en (2, 0) respecto a su padre. El padre está en (10, 5) y tiene escala 3, sin giro. ¿Cuál es la coordenada X del hijo en el mundo?',r:16,pista:'La escala del padre afecta a la distancia del hijo.',sol:'10 + 3 × 2 = 16.',py:'print(10+3*2)'}],
reto:{t:'La cadena de transformaciones',p:['Completa `mundo(objetos, nombre)` para una escena 2D sin giros. `objetos` relaciona cada nombre con `(padre, x, y, escala)`, y el padre es `None` en la raíz. Devuelve `(x, y, escala)` en el mundo. La posición de un hijo se multiplica por la escala acumulada de su padre y se suma a la posición de este.'],
plantilla:String.raw`def mundo(objetos, nombre):
    padre, x, y, escala = objetos[nombre]
    # Si tiene padre, calcula primero la transformación del padre
    return x, y, escala`,
solucion:String.raw`def mundo(objetos, nombre):
    padre, x, y, escala = objetos[nombre]
    if padre is None:
        return x, y, escala
    px, py, pe = mundo(objetos, padre)
    return px + pe * x, py + pe * y, pe * escala`,
casos:[['mundo({"a": (None, 1, 2, 3)}, "a")','(1, 2, 3)'],['mundo({"a": (None, 10, 5, 3), "b": ("a", 2, 0, 1)}, "b")','(16, 5, 3)'],['mundo({"a": (None, 1, 0, 2), "b": ("a", 1, 0, 2), "c": ("b", 1, 1, 1)}, "c")','(7, 4, 4)'],['mundo({"a": (None, 0, 0, 0), "b": ("a", 9, 9, 5)}, "b")','(0, 0, 0)'],['mundo({"b": ("a", -1, 0, 1), "a": (None, 4, 4, 1)}, "b")','(3, 4, 1)']],
comentario:'La recursión sube hasta la raíz. Los motores guardan el resultado y solo lo recalculan cuando cambia algún antepasado.'},
practica:['En un motor rara vez multiplicas matrices a mano: cambias la posición local y él hace el resto. Lo que sí decides es el centro de cada modelo. Una puerta con el origen en el medio gira por el medio. Ponlo en la bisagra.','Evita escalas distintas por eje en objetos con hijos que giran. Aparecen deformaciones difíciles de explicar.','Si un objeto sale en un sitio extraño, prueba con la matriz identidad y ve añadiendo una transformación cada vez, mirando un punto que puedas calcular de cabeza.'],
errores:[
['Girar después de mover','El objeto orbita alrededor del origen. Gira primero, salvo que quieras justo eso.'],
['Tratar una dirección como un punto','Con w = 1 la traslación la altera. Usa w = 0.'],
['Transformar normales con la matriz del modelo','Con escala desigual dejan de ser perpendiculares y la luz sale mal.'],
['Sumar pequeños giros durante horas','Los errores de redondeo se acumulan y la matriz se deforma. Normaliza de vez en cuando o recalcula desde el ángulo.']],
test:[
['En M = T · R · S con vectores columna, ¿qué se aplica primero?',['La traslación','El giro','La escala'],2,'La matriz más cercana al punto actúa antes.'],
['¿Para qué se añade la cuarta coordenada?',['Para guardar la distancia a la cámara','Para expresar la traslación como multiplicación','Para girar alrededor de cualquier eje'],1,'Permite reunir todas las transformaciones en una sola matriz.'],
['¿Qué valor de w lleva una dirección?',['0','1','−1'],0,'Así la traslación no le afecta.'],
['Una puerta gira por su centro. ¿Qué corriges?',['El eje de giro','El origen del modelo','La escala del modelo'],1,'El giro ocurre alrededor del origen local.'],
['¿Cómo deshaces mover y después girar?',['Desgirar y después desmover','Desmover y después desgirar','Repetir las dos'],0,'Se invierte el orden: primero se deshace lo último.']],
fuentes:[['LearnOpenGL · Transformaciones (inglés)','https://learnopengl.com/Getting-started/Transformations'],['Godot · Matrices y transformaciones','https://docs.godotengine.org/es/4.x/tutorials/math/matrices_and_transforms.html'],['3Blue1Brown · Esencia del álgebra lineal (inglés)','https://www.3blue1brown.com/topics/linear-algebra']]
})

ampliar('22.03',{
minutos:60,
clave:'La pantalla es una ventana. Para saber en qué punto del cristal se ve un objeto, se traza la línea que lo une con el ojo. Lo que está el doble de lejos ocupa la mitad, y esa división entre la distancia es toda la perspectiva.',
objetivos:['Recorrer los espacios de coordenadas desde el modelo hasta el píxel.','Proyectar un punto en perspectiva.','Relacionar el campo de visión con lo que se ve.','Elegir bien los planos cercano y lejano.'],
requiere:['02.05','22.01','22.02'],
abre:['22.04','22.10','23.10'],
desarrollo:[
{t:'Mover la cámara es mover el mundo',p:[
'No existe una cámara dentro del ordenador. Existe la pregunta «¿cómo se ven las cosas desde aquí?». Se responde expresando todo respecto a la cámara: ella en el origen y mirando siempre en la misma dirección.',
'Si la cámara avanza dos metros, el efecto es idéntico a que el mundo retroceda dos metros. Por eso la **matriz de vista** es la inversa de la transformación que colocaría la cámara en la escena.',
{tabla:{cab:['Espacio','Origen','Se llega con'],filas:[['Modelo','Centro del objeto','Archivo del modelo'],['Mundo','Centro de la escena','Matriz de modelo'],['Vista','La cámara','Matriz de vista'],['Recorte','Volumen visible','Matriz de proyección'],['Pantalla','Una esquina de la imagen','División y escalado']]}}]},
{t:'La división que crea la perspectiva',p:[
'Imagina un cristal a distancia f del ojo y un árbol de altura y a distancia z. Por triángulos semejantes, su altura en el cristal es f·y/z. Si el árbol se aleja al doble, su imagen mide la mitad.',
'Esa división no es una operación lineal, así que una matriz sola no puede hacerla. La matriz de proyección coloca la distancia en la cuarta coordenada, w, y la tarjeta gráfica divide después entre ella. Para eso sirve w en la **división de perspectiva**.',
'En la proyección **ortográfica** no se divide. Los objetos miden igual a cualquier distancia. Se usa en planos, en juegos isométricos y en interfaces.',
{figura:'<svg viewBox="0 0 560 205" role="img" aria-label="Dos árboles iguales a distancias z y 2z: el lejano ocupa en el cristal la mitad que el cercano"><path d="M40 165L545 165" stroke="#8fa8a0" stroke-width="2" fill="none"/><path d="M40 165L280 75" stroke="#aa491d" stroke-width="2" stroke-dasharray="5 5" fill="none"/><path d="M40 165L520 75" stroke="#aa491d" stroke-width="2" stroke-dasharray="5 5" fill="none"/><path d="M280 165L280 93" stroke="#0e6e62" stroke-width="5" fill="none"/><path d="M266 109L280 75L294 109Z" fill="#0e6e62"/><path d="M520 165L520 93" stroke="#0e6e62" stroke-width="5" fill="none"/><path d="M506 109L520 75L534 109Z" fill="#0e6e62"/><rect x="157" y="55" width="6" height="110" fill="#8fa8a0"/><circle cx="40" cy="165" r="7" fill="#103b34"/><text x="40" y="191" text-anchor="middle" fill="#10312b">ojo</text><text x="160" y="191" text-anchor="middle" fill="#10312b">cristal, f</text><text x="280" y="191" text-anchor="middle" fill="#10312b">z</text><text x="520" y="191" text-anchor="middle" fill="#10312b">2z</text><circle cx="160" cy="120" r="5" fill="#aa491d"/><circle cx="160" cy="142.5" r="5" fill="#aa491d"/><text x="148" y="119" text-anchor="end" fill="#aa491d">1/2</text><text x="174" y="151" fill="#aa491d">1/4</text></svg>',pie:'Con el cristal a mitad de camino del primer árbol, este se ve a 1/2 de su altura. El segundo, al doble de distancia, a 1/4.'}]},
{t:'Campo de visión',p:[
'El **campo de visión** es el ángulo que abarca la cámara. Con uno amplio cabe más escena y cada cosa sale más pequeña, con los bordes estirados. Con uno estrecho el efecto es el de un teleobjetivo.',
'En la práctica se fija el ángulo vertical y el horizontal sale de la proporción de la pantalla. Así, quien juega en una pantalla ancha ve más por los lados y nadie pierde cielo.',
{nota:'En un monitor, un ángulo demasiado estrecho en primera persona marea a algunas personas. Ofrece un ajuste en las opciones.'}]},
{t:'Cerca, lejos y la profundidad',p:[
'Solo se dibuja lo que está entre un plano cercano y otro lejano. El volumen visible es una pirámide sin punta, y lo que queda fuera se descarta. Descartar pronto objetos enteros ahorra muchísimo trabajo.',
'Junto a la imagen se guarda la profundidad de cada píxel, que se usará en [[22.04]]. Ese valor no se reparte por igual: la división por z concentra casi toda la precisión cerca de la cámara. Con el plano cercano a 0,01 y el lejano a 10.000, dos paredes lejanas separadas unos centímetros reciben la misma profundidad y parpadean. Es la **pelea de profundidad**.',
'El remedio más eficaz es alejar el plano cercano. Pasar de 0,01 a 0,1 ayuda mucho más que acercar el lejano.']}
],
formal:[
{n:'Cadena completa',f:'p_{recorte} = P · V · M · p',d:'M coloca el modelo en el mundo, V lo pasa a la cámara y P prepara la perspectiva.'},
{n:'Proyección',f:'x\' = f · x / z      y\' = f · y / z',d:'z es la distancia hacia delante. Con z ≤ 0 el punto está detrás y hay que recortarlo antes de dividir.'},
{n:'Distancia focal',f:'f = 1 / tan(θ/2)',d:'θ es el campo de visión vertical. Con θ = 90° sale f = 1. El resultado va de −1 a 1.'},
{n:'Paso a píxeles',f:'px = (x\'/a + 1)·ancho/2      py = (1 − y\')·alto/2',d:'a es la proporción ancho/alto. El signo en py se debe a que la Y de la pantalla crece hacia abajo.'},
{n:'Profundidad guardada',f:'d(z) = (1/n − 1/z) / (1/n − 1/l)',d:'n y l son los planos cercano y lejano. Vale 0 en n y 1 en l, y crece muy deprisa al principio.'}],
ejemplo:{t:'De un punto en el espacio a un píxel',p:[
'La cámara está en el origen, con campo vertical de 90 grados y una imagen de 800 × 600. Un poste tiene la punta en x = 2, y = 3, a 6 metros.',
{pasos:[
['Distancia focal','tan 45° = 1, así que f = 1.'],
['Divide entre la distancia','x\' = 2/6 = 0,333 e y\' = 3/6 = 0,5.'],
['Corrige la proporción','a = 800/600 = 1,333. x\'/a = 0,25.'],
['Pasa a píxeles','px = 1,25 × 400 = 500. py = 0,5 × 300 = 150.']]}],
traza:{cab:['Distancia','x\'','y\'','Píxel'],filas:[['3','0,667','1','(600, 0)'],['6','0,333','0,5','(500, 150)'],['12','0,167','0,25','(450, 225)'],['600','0,003','0,005','(401, 298,5)']]},
fin:['Al alejarse, el punto se acerca al centro de la imagen, (400, 300). Todas las líneas que se alejan en paralelo acaban en el mismo sitio: es el punto de fuga.','A 3 metros la punta toca el borde superior. Más cerca se sale del encuadre.']},
codigo:[{t:'Un cubo en perspectiva',p:['El programa proyecta los ocho vértices de un cubo, los coloca en una cuadrícula de texto y compara las dos proyecciones. Después muestra cómo se reparte la profundidad.'],
src:String.raw`import math

ANCHO, ALTO = 44, 17

def proyectar(x, y, z, fov=60, perspectiva=True):
    f = 1 / math.tan(math.radians(fov) / 2)
    if z <= 0.1:
        return None                       # detrás de la cámara o demasiado cerca
    if perspectiva:
        x, y = f * x / z, f * y / z
    else:
        x, y = x / 2.6, y / 2.6
    return round((x / 1.3 + 1) * ANCHO / 2), round((1 - y) * ALTO / 2)

def dibujar(perspectiva):
    lienzo = [["."] * ANCHO for _ in range(ALTO)]
    for z, letra in ((7, "o"), (4, "#")):              # primero la cara de atrás
        for x in (-1.5, 1.5):
            for y in (-1.5, 1.5):
                p = proyectar(x, y, z, perspectiva=perspectiva)
                if p and 0 <= p[0] < ANCHO and 0 <= p[1] < ALTO:
                    lienzo[p[1]][p[0]] = letra
    for fila in lienzo:
        print("".join(fila))

print("Perspectiva: la cara de atrás (o) se ve más pequeña")
dibujar(True)
a = proyectar(1.5, 1.5, 4, perspectiva=False)
b = proyectar(1.5, 1.5, 7, perspectiva=False)
print("Ortográfica: delante", a, "y detrás", b, "coinciden:", a == b)

def profundidad(z, n, l):
    return (1 / n - 1 / z) / (1 / n - 1 / l)

print("distancia   n=0.01    n=0.5   (plano lejano 1000)")
for z in (1, 10, 100, 101):
    print(f"{z:>9} {profundidad(z, 0.01, 1000):.6f} {profundidad(z, 0.5, 1000):.6f}")`,
observa:['Con el plano cercano a 0,01, a 1 metro ya se ha gastado el 99 % del rango. Entre 100 y 101 metros la diferencia es de una millonésima. Con 0,5 es unas cincuenta veces mayor.','Cambia el campo de visión a 100. El cubo encoge.']}],
ejercicios:[
{p:'Con f = 1, un objeto mide 2 metros y está a 8. ¿Qué altura proyectada tiene?',r:0.25,tol:0.001,pista:'Divide entre la distancia.',sol:'2 / 8 = 0,25. A 16 metros sería 0,125.',py:'print(2/8)'},
{p:'¿Qué anchura horizontal abarca a 10 metros una cámara con campo horizontal de 90 grados?',r:20,u:'metros',pista:'A cada lado, 10 · tan 45°.',sol:'10 a cada lado, 20 en total.',py:'import math\nprint(round(2*10*math.tan(math.radians(45)),6))'},
{p:'Un punto con x\' = −0,5 (ya corregida la proporción) se dibuja en una imagen de 1.920 píxeles de ancho. ¿En qué columna cae?',r:480,u:'píxeles',pista:'(x + 1) · ancho / 2.',sol:'0,5 × 960 = 480, a un cuarto del ancho.',py:'print((-0.5+1)*1920/2)'}],
reto:{t:'Del espacio de la cámara al píxel',p:['Completa `a_pixel(p, ancho, alto)`. `p` es `(x, y, z)` en el espacio de la cámara, con z hacia delante y f = 1. Divide entre z, corrige la proporción y convierte a píxeles redondeando con `round`. Devuelve `None` si z es menor o igual que 0 o si el punto cae fuera de la imagen (px tiene que estar entre 0 y ancho − 1, y py entre 0 y alto − 1).'],
plantilla:String.raw`def a_pixel(p, ancho, alto):
    x, y, z = p
    # Descarta lo que está detrás antes de dividir
    return 0, 0`,
solucion:String.raw`def a_pixel(p, ancho, alto):
    x, y, z = p
    if z <= 0:
        return None
    px = round((x / z / (ancho / alto) + 1) * ancho / 2)
    py = round((1 - y / z) * alto / 2)
    if 0 <= px < ancho and 0 <= py < alto:
        return px, py
    return None`,
casos:[['a_pixel((2, 3, 6), 800, 600)','(500, 150)'],['a_pixel((0, 0, 5), 800, 600)','(400, 300)'],['a_pixel((0, 0, -5), 800, 600)','None'],['a_pixel((9, 0, 1), 800, 600)','None'],['a_pixel((0, 0, 0), 100, 100)','None'],['a_pixel((-1, 1, 1), 100, 100)','(0, 0)']],
comentario:'Sin la comprobación de z, un punto situado detrás aparecería reflejado delante. Es un error clásico al dibujar marcadores sobre objetivos del juego.'},
practica:['Los marcadores que señalan un objetivo en pantalla usan esta cadena. Los selectores con el ratón usan la inversa: del píxel sale un rayo hacia la escena y se busca qué toca primero.','Los mismos cálculos sirven para medir con cámaras reales. Un dron estima dónde está un objeto a partir de su posición en la foto, si se conoce la distancia focal.','Ajusta el plano cercano al tamaño de lo que hay en la escena. En un juego de naves basta un metro. En primera persona con un arma en la mano se necesitan centímetros, y algunos motores dibujan el arma aparte.'],
errores:[
['Dividir puntos que están detrás','Salen reflejados en el lado contrario. Recorta antes.'],
['Poner el plano cercano casi a cero','Se pierde precisión de profundidad y las superficies lejanas parpadean.'],
['Olvidar la proporción de la imagen','Los círculos salen como óvalos al cambiar de pantalla.'],
['Acercar la cámara o reducir el campo como si fuera lo mismo','Al acercarte cambia la relación de tamaños entre lo próximo y lo lejano. Al reducir el campo solo se amplía.']],
test:[
['Un objeto pasa de 5 a 15 metros. ¿Qué tamaño aparente tiene?',['La mitad','Un tercio','Un noveno'],1,'El tamaño lineal es inversamente proporcional a la distancia. El área sí baja a un noveno.'],
['¿Qué es la matriz de vista?',['La inversa de la transformación de la cámara','La que coloca cada objeto en el mundo','La que divide entre la distancia'],0,'Lleva el mundo al sistema de la cámara.'],
['¿Cuándo usas proyección ortográfica?',['En un plano o en una interfaz','En un juego en primera persona','En una carrera de coches'],0,'Conserva las medidas a cualquier distancia.'],
['Dos paredes lejanas parpadean entre sí. ¿Qué pruebas primero?',['Alejar el plano cercano','Subir el brillo','Ampliar el campo de visión'],0,'Recupera precisión en la zona lejana.'],
['¿Qué parte de la perspectiva no puede hacer una matriz por sí sola?',['La división entre la distancia','La traslación de la cámara','El giro en tres ejes'],0,'Es una operación no lineal que se hace después, con w.']],
fuentes:[['LearnOpenGL · Sistemas de coordenadas (inglés)','https://learnopengl.com/Getting-started/Coordinate-Systems'],['LearnOpenGL · Cámara (inglés)','https://learnopengl.com/Getting-started/Camera'],['MDN · Modelo, vista y proyección en WebGL (inglés)','https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_model_view_projection']]
})

ampliar('22.04',{
minutos:60,
clave:'La tarjeta gráfica dibuja triángulos. Para cada uno averigua qué píxeles cubre, mezcla los datos de sus tres esquinas y pregunta si hay algo más cerca. Repetido millones de veces por segundo, eso es una imagen en tiempo real.',
objetivos:['Decidir si un píxel está dentro de un triángulo.','Mezclar datos de los vértices con coordenadas baricéntricas.','Resolver qué se ve con un búfer de profundidad.','Reconocer el aliasing y las formas de suavizarlo.'],
requiere:['22.01','22.03'],
abre:['22.05','22.07'],
desarrollo:[
{t:'¿Por qué triángulos?',p:[
'Tres puntos siempre están en un plano. Con cuatro ya no es seguro: una mesa de cuatro patas puede cojear y un taburete de tres no. Un triángulo es además siempre convexo, y cualquier superficie se puede aproximar con muchos.',
'**Rasterizar** es convertir un triángulo, definido por tres puntos con decimales, en un conjunto de píxeles de una rejilla. La alternativa más conocida, el **trazado de rayos**, hace la pregunta al revés: para cada píxel, qué objeto toca el rayo que sale de él. Es más caro y da reflejos y sombras con naturalidad. Los juegos actuales combinan los dos.']},
{t:'¿Está dentro este píxel?',p:[
'Recorre el borde del triángulo en sentido contrario al reloj. Un punto está dentro si queda a la izquierda de los tres lados. El lado lo da el signo del producto vectorial de [[22.01]]. A esa cuenta se le llama **función de borde**.',
'Se comprueba el centro de cada píxel. Para no probar toda la pantalla se examina solo el rectángulo que encierra al triángulo.',
'Si dos triángulos comparten un lado, un píxel justo encima debe pertenecer a uno solo. Si lo dibujan los dos, se ve una costura en los objetos transparentes. Las tarjetas lo resuelven con una regla fija de desempate según hacia dónde mira el lado.',
{figura:'<svg viewBox="0 0 560 236" role="img" aria-label="Un triángulo sobre una cuadrícula: se pintan los píxeles cuyo centro queda dentro"><rect x="72" y="14" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="85" cy="27" r="2" fill="#8fa8a0"/><rect x="98" y="14" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="111" cy="27" r="2" fill="#8fa8a0"/><rect x="124" y="14" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="137" cy="27" r="2" fill="#8fa8a0"/><rect x="150" y="14" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="163" cy="27" r="2" fill="#8fa8a0"/><rect x="176" y="14" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="189" cy="27" r="2" fill="#8fa8a0"/><rect x="202" y="14" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="215" cy="27" r="2" fill="#8fa8a0"/><rect x="228" y="14" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="241" cy="27" r="2" fill="#8fa8a0"/><rect x="254" y="14" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="267" cy="27" r="2" fill="#8fa8a0"/><rect x="280" y="14" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="293" cy="27" r="2" fill="#8fa8a0"/><rect x="306" y="14" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="319" cy="27" r="2" fill="#8fa8a0"/><rect x="332" y="14" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="345" cy="27" r="2" fill="#8fa8a0"/><rect x="358" y="14" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="371" cy="27" r="2" fill="#8fa8a0"/><rect x="384" y="14" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="397" cy="27" r="2" fill="#8fa8a0"/><rect x="410" y="14" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="423" cy="27" r="2" fill="#8fa8a0"/><rect x="436" y="14" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="449" cy="27" r="2" fill="#8fa8a0"/><rect x="462" y="14" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="475" cy="27" r="2" fill="#8fa8a0"/><rect x="72" y="40" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="85" cy="53" r="2" fill="#8fa8a0"/><rect x="98" y="40" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="111" cy="53" r="2" fill="#8fa8a0"/><rect x="124" y="40" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="137" cy="53" r="2" fill="#8fa8a0"/><rect x="150" y="40" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="163" cy="53" r="2" fill="#8fa8a0"/><rect x="176" y="40" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="189" cy="53" r="2" fill="#8fa8a0"/><rect x="202" y="40" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="215" cy="53" r="2" fill="#8fa8a0"/><rect x="228" y="40" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="241" cy="53" r="2" fill="#0e6e62"/><rect x="254" y="40" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="267" cy="53" r="2" fill="#0e6e62"/><rect x="280" y="40" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="293" cy="53" r="2" fill="#8fa8a0"/><rect x="306" y="40" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="319" cy="53" r="2" fill="#8fa8a0"/><rect x="332" y="40" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="345" cy="53" r="2" fill="#8fa8a0"/><rect x="358" y="40" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="371" cy="53" r="2" fill="#8fa8a0"/><rect x="384" y="40" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="397" cy="53" r="2" fill="#8fa8a0"/><rect x="410" y="40" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="423" cy="53" r="2" fill="#8fa8a0"/><rect x="436" y="40" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="449" cy="53" r="2" fill="#8fa8a0"/><rect x="462" y="40" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="475" cy="53" r="2" fill="#8fa8a0"/><rect x="72" y="66" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="85" cy="79" r="2" fill="#8fa8a0"/><rect x="98" y="66" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="111" cy="79" r="2" fill="#8fa8a0"/><rect x="124" y="66" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="137" cy="79" r="2" fill="#8fa8a0"/><rect x="150" y="66" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="163" cy="79" r="2" fill="#8fa8a0"/><rect x="176" y="66" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="189" cy="79" r="2" fill="#8fa8a0"/><rect x="202" y="66" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="215" cy="79" r="2" fill="#0e6e62"/><rect x="228" y="66" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="241" cy="79" r="2" fill="#0e6e62"/><rect x="254" y="66" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="267" cy="79" r="2" fill="#0e6e62"/><rect x="280" y="66" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="293" cy="79" r="2" fill="#0e6e62"/><rect x="306" y="66" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="319" cy="79" r="2" fill="#0e6e62"/><rect x="332" y="66" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="345" cy="79" r="2" fill="#8fa8a0"/><rect x="358" y="66" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="371" cy="79" r="2" fill="#8fa8a0"/><rect x="384" y="66" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="397" cy="79" r="2" fill="#8fa8a0"/><rect x="410" y="66" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="423" cy="79" r="2" fill="#8fa8a0"/><rect x="436" y="66" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="449" cy="79" r="2" fill="#8fa8a0"/><rect x="462" y="66" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="475" cy="79" r="2" fill="#8fa8a0"/><rect x="72" y="92" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="85" cy="105" r="2" fill="#8fa8a0"/><rect x="98" y="92" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="111" cy="105" r="2" fill="#8fa8a0"/><rect x="124" y="92" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="137" cy="105" r="2" fill="#8fa8a0"/><rect x="150" y="92" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="163" cy="105" r="2" fill="#8fa8a0"/><rect x="176" y="92" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="189" cy="105" r="2" fill="#0e6e62"/><rect x="202" y="92" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="215" cy="105" r="2" fill="#0e6e62"/><rect x="228" y="92" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="241" cy="105" r="2" fill="#0e6e62"/><rect x="254" y="92" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="267" cy="105" r="2" fill="#0e6e62"/><rect x="280" y="92" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="293" cy="105" r="2" fill="#0e6e62"/><rect x="306" y="92" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="319" cy="105" r="2" fill="#0e6e62"/><rect x="332" y="92" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="345" cy="105" r="2" fill="#0e6e62"/><rect x="358" y="92" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="371" cy="105" r="2" fill="#8fa8a0"/><rect x="384" y="92" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="397" cy="105" r="2" fill="#8fa8a0"/><rect x="410" y="92" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="423" cy="105" r="2" fill="#8fa8a0"/><rect x="436" y="92" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="449" cy="105" r="2" fill="#8fa8a0"/><rect x="462" y="92" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="475" cy="105" r="2" fill="#8fa8a0"/><rect x="72" y="118" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="85" cy="131" r="2" fill="#8fa8a0"/><rect x="98" y="118" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="111" cy="131" r="2" fill="#8fa8a0"/><rect x="124" y="118" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="137" cy="131" r="2" fill="#8fa8a0"/><rect x="150" y="118" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="163" cy="131" r="2" fill="#0e6e62"/><rect x="176" y="118" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="189" cy="131" r="2" fill="#0e6e62"/><rect x="202" y="118" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="215" cy="131" r="2" fill="#0e6e62"/><rect x="228" y="118" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="241" cy="131" r="2" fill="#0e6e62"/><rect x="254" y="118" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="267" cy="131" r="2" fill="#0e6e62"/><rect x="280" y="118" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="293" cy="131" r="2" fill="#0e6e62"/><rect x="306" y="118" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="319" cy="131" r="2" fill="#0e6e62"/><rect x="332" y="118" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="345" cy="131" r="2" fill="#0e6e62"/><rect x="358" y="118" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="371" cy="131" r="2" fill="#0e6e62"/><rect x="384" y="118" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="397" cy="131" r="2" fill="#0e6e62"/><rect x="410" y="118" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="423" cy="131" r="2" fill="#8fa8a0"/><rect x="436" y="118" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="449" cy="131" r="2" fill="#8fa8a0"/><rect x="462" y="118" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="475" cy="131" r="2" fill="#8fa8a0"/><rect x="72" y="144" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="85" cy="157" r="2" fill="#8fa8a0"/><rect x="98" y="144" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="111" cy="157" r="2" fill="#8fa8a0"/><rect x="124" y="144" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="137" cy="157" r="2" fill="#8fa8a0"/><rect x="150" y="144" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="163" cy="157" r="2" fill="#0e6e62"/><rect x="176" y="144" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="189" cy="157" r="2" fill="#0e6e62"/><rect x="202" y="144" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="215" cy="157" r="2" fill="#0e6e62"/><rect x="228" y="144" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="241" cy="157" r="2" fill="#0e6e62"/><rect x="254" y="144" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="267" cy="157" r="2" fill="#0e6e62"/><rect x="280" y="144" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="293" cy="157" r="2" fill="#0e6e62"/><rect x="306" y="144" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="319" cy="157" r="2" fill="#0e6e62"/><rect x="332" y="144" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="345" cy="157" r="2" fill="#0e6e62"/><rect x="358" y="144" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="371" cy="157" r="2" fill="#0e6e62"/><rect x="384" y="144" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="397" cy="157" r="2" fill="#0e6e62"/><rect x="410" y="144" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="423" cy="157" r="2" fill="#0e6e62"/><rect x="436" y="144" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="449" cy="157" r="2" fill="#8fa8a0"/><rect x="462" y="144" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="475" cy="157" r="2" fill="#8fa8a0"/><rect x="72" y="170" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="85" cy="183" r="2" fill="#8fa8a0"/><rect x="98" y="170" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="111" cy="183" r="2" fill="#8fa8a0"/><rect x="124" y="170" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="137" cy="183" r="2" fill="#0e6e62"/><rect x="150" y="170" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="163" cy="183" r="2" fill="#0e6e62"/><rect x="176" y="170" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="189" cy="183" r="2" fill="#0e6e62"/><rect x="202" y="170" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="215" cy="183" r="2" fill="#0e6e62"/><rect x="228" y="170" width="26" height="26" fill="#b4edcf" stroke="#d5e0dc" stroke-width="1"/><circle cx="241" cy="183" r="2" fill="#0e6e62"/><rect x="254" y="170" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="267" cy="183" r="2" fill="#8fa8a0"/><rect x="280" y="170" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="293" cy="183" r="2" fill="#8fa8a0"/><rect x="306" y="170" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="319" cy="183" r="2" fill="#8fa8a0"/><rect x="332" y="170" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="345" cy="183" r="2" fill="#8fa8a0"/><rect x="358" y="170" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="371" cy="183" r="2" fill="#8fa8a0"/><rect x="384" y="170" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="397" cy="183" r="2" fill="#8fa8a0"/><rect x="410" y="170" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="423" cy="183" r="2" fill="#8fa8a0"/><rect x="436" y="170" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="449" cy="183" r="2" fill="#8fa8a0"/><rect x="462" y="170" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="475" cy="183" r="2" fill="#8fa8a0"/><rect x="72" y="196" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="85" cy="209" r="2" fill="#8fa8a0"/><rect x="98" y="196" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="111" cy="209" r="2" fill="#8fa8a0"/><rect x="124" y="196" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="137" cy="209" r="2" fill="#8fa8a0"/><rect x="150" y="196" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="163" cy="209" r="2" fill="#8fa8a0"/><rect x="176" y="196" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="189" cy="209" r="2" fill="#8fa8a0"/><rect x="202" y="196" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="215" cy="209" r="2" fill="#8fa8a0"/><rect x="228" y="196" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="241" cy="209" r="2" fill="#8fa8a0"/><rect x="254" y="196" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="267" cy="209" r="2" fill="#8fa8a0"/><rect x="280" y="196" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="293" cy="209" r="2" fill="#8fa8a0"/><rect x="306" y="196" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="319" cy="209" r="2" fill="#8fa8a0"/><rect x="332" y="196" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="345" cy="209" r="2" fill="#8fa8a0"/><rect x="358" y="196" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="371" cy="209" r="2" fill="#8fa8a0"/><rect x="384" y="196" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="397" cy="209" r="2" fill="#8fa8a0"/><rect x="410" y="196" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="423" cy="209" r="2" fill="#8fa8a0"/><rect x="436" y="196" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="449" cy="209" r="2" fill="#8fa8a0"/><rect x="462" y="196" width="26" height="26" fill="#ffffff" stroke="#d5e0dc" stroke-width="1"/><circle cx="475" cy="209" r="2" fill="#8fa8a0"/><path d="M103.2 203.8L451.6 154.4L235.8 29.6Z" fill="none" stroke="#aa491d" stroke-width="3"/></svg>',pie:'Se pintan los 40 píxeles cuyo centro cae dentro del triángulo, aunque el borde corte a otros.'}]},
{t:'Repartir colores y coordenadas',p:[
'Los tres valores de borde sirven para algo más. Divididos entre el área total dan tres pesos que suman 1, las **coordenadas baricéntricas**. Indican cuánto influye cada vértice en ese punto. En un vértice su peso es 1 y los otros 0. En el centro, un tercio cada uno.',
'Con ellos se mezcla cualquier dato: color, normal, coordenada de textura o profundidad. Si hay perspectiva, no basta mezclar en la pantalla, porque la mitad del triángulo en píxeles no es la mitad en el espacio. Se interpola dato/z y 1/z, y después se divide.']},
{t:'¿Quién está delante?',p:[
'Podrías dibujar primero lo lejano y encima lo cercano, como un pintor. Falla si dos objetos se atraviesan o se tapan en círculo, y obliga a ordenar.',
'El **búfer de profundidad** guarda, para cada píxel, la distancia de lo más cercano dibujado hasta ahora. Cuando llega un fragmento nuevo se compara. Si está más cerca, sustituye color y profundidad. Si no, se descarta. El orden de dibujo deja de importar.',
'Con objetos transparentes sí importa, porque hay que mezclar colores. Se dibujan al final, de lejos a cerca.']},
{t:'Dientes de sierra',p:[
'Un píxel se pinta entero o no se pinta, así que un borde inclinado parece una escalera. Es el **aliasing**. Se suaviza tomando varias muestras por píxel y promediando. Con MSAA se comprueba la cobertura en 4 puntos, pero el color se calcula una sola vez.',
'Muchos juegos usan en cambio la información de fotogramas anteriores. Sale barato y puede dejar un rastro en lo que se mueve deprisa.']}
],
formal:[
{n:'Función de borde',f:'E(A, B, P) = (B_{x} − A_{x})(P_{y} − A_{y}) − (B_{y} − A_{y})(P_{x} − A_{x})',d:'Es el doble del área con signo del triángulo ABP.'},
{n:'Dentro del triángulo',f:'E(A,B,P) ≥ 0,  E(B,C,P) ≥ 0,  E(C,A,P) ≥ 0',d:'Con los vértices en sentido contrario al reloj y la Y hacia arriba.'},
{n:'Coordenadas baricéntricas',f:'α = E(B,C,P)/E(A,B,C)   β = E(C,A,P)/E(A,B,C)   γ = 1 − α − β',d:'El valor en P es α·v_{A} + β·v_{B} + γ·v_{C}.'},
{n:'Corrección de perspectiva',f:'v = (α·v_{A}/z_{A} + β·v_{B}/z_{B} + γ·v_{C}/z_{C}) / (α/z_{A} + β/z_{B} + γ/z_{C})',d:'Sin ella, las texturas se deforman en superficies inclinadas.'},
{n:'Prueba de profundidad',f:'si z < Z[x, y]: Z[x, y] = z, C[x, y] = color',d:'Z empieza en infinito, o en el plano lejano.'}],
ejemplo:{t:'Un píxel en un triángulo',p:[
'El triángulo tiene A = (0, 0), B = (8, 0) y C = (0, 8). Los brillos de sus vértices son 0, 80 y 160. El punto es P = (2, 4).',
{pasos:[
['Área doble','E(A, B, C) = 8 × 8 − 0 = 64.'],
['Borde AB','8 × 4 − 0 × 2 = 32.'],
['Borde BC','(0 − 8)(4 − 0) − (8 − 0)(2 − 8) = −32 + 48 = 16.'],
['Borde CA','0 × (4 − 8) − (0 − 8)(2 − 0) = 16.'],
['Los tres son positivos: está dentro','α = 16/64 = 0,25, β = 16/64 = 0,25 y γ = 32/64 = 0,5.']]}],
traza:{cab:['Vértice','Peso','Brillo','Aporta'],filas:[['A','0,25','0','0'],['B','0,25','80','20'],['C','0,5','160','80'],['Suma','1','','100']]},
fin:['El píxel recibe brillo 100. Los tres bordes suman 64, el área total. Si uno fuera negativo, el punto estaría fuera por ese lado.']},
codigo:[{t:'Un rasterizador con profundidad',p:['Dos triángulos se atraviesan. Cada vértice lleva su profundidad y el programa decide píxel a píxel cuál se ve.'],
src:String.raw`ANCHO, ALTO = 40, 16
color = [["."] * ANCHO for _ in range(ALTO)]
prof = [[1e9] * ANCHO for _ in range(ALTO)]

def borde(a, b, p):
    return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])

def triangulo(a, b, c, letra):
    area = borde(a, b, c)
    if area < 0:
        b, c, area = c, b, -area          # los pone en sentido contrario al reloj
    if area == 0:
        return 0, 0
    x0, x1 = max(0, int(min(a[0], b[0], c[0]))), min(ANCHO - 1, int(max(a[0], b[0], c[0])))
    y0, y1 = max(0, int(min(a[1], b[1], c[1]))), min(ALTO - 1, int(max(a[1], b[1], c[1])))
    dentro = visibles = 0
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            p = (x + 0.5, y + 0.5)        # centro del píxel
            w = borde(b, c, p), borde(c, a, p), borde(a, b, p)
            if min(w) < 0:
                continue
            dentro += 1
            z = (w[0] * a[2] + w[1] * b[2] + w[2] * c[2]) / area
            if z < prof[y][x]:
                prof[y][x] = z
                color[y][x] = letra
                visibles += 1
    return dentro, visibles

print("A cubre y pinta:", triangulo((1, 1, 2), (38, 3, 9), (4, 15, 2), "A"))
print("B cubre y pinta:", triangulo((38, 14, 2), (2, 10, 9), (34, 1, 2), "B"))
for fila in reversed(color):
    print("".join(fila))`,
observa:['La frontera entre A y B es una línea limpia que nadie ha calculado: aparece al comparar profundidades.','Dibuja B antes que A. La imagen no cambia. Después sustituye `if z < prof[y][x]` por `if True` y verás que gana siempre el último.']}],
ejercicios:[
{p:'¿Cuánto vale la función de borde con A = (1, 1), B = (5, 1) y P = (3, 4)?',r:12,pista:'(5 − 1)(4 − 1) − (1 − 1)(3 − 1).',sol:'4 × 3 − 0 = 12. Positivo: P queda a la izquierda de A hacia B.',py:'print((5-1)*(4-1)-(1-1)*(3-1))'},
{p:'Un punto tiene pesos 0,2, 0,3 y 0,5 y los vértices valen 10, 20 y 40. ¿Qué valor le toca?',r:28,tol:0.001,pista:'Suma cada peso por su valor.',sol:'2 + 6 + 20 = 28.',py:'print(0.2*10+0.3*20+0.5*40)'},
{p:'Una pantalla de 1.920 × 1.080 guarda 4 bytes de profundidad por píxel. ¿Cuántos bytes ocupa ese búfer?',r:8294400,u:'bytes',pista:'Multiplica los tres números.',sol:'1.920 × 1.080 × 4 = 8.294.400, unos 8 MB. Con 4 muestras por píxel serían 33.',py:'print(1920*1080*4)'}],
reto:{t:'Contar los píxeles de un triángulo',p:['Completa `cubiertos(a, b, c)`. Los vértices tienen coordenadas enteras no negativas y pueden venir en cualquier sentido. Devuelve cuántos píxeles tienen su centro (x + 0,5, y + 0,5) dentro del triángulo o en su borde. Un triángulo sin área cubre 0.'],
plantilla:String.raw`def borde(a, b, p):
    return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])

def cubiertos(a, b, c):
    # Ojo con el sentido de los vértices
    return -1`,
solucion:String.raw`def borde(a, b, p):
    return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])

def cubiertos(a, b, c):
    area = borde(a, b, c)
    if area == 0:
        return 0
    if area < 0:
        b, c = c, b
    n = 0
    for x in range(min(a[0], b[0], c[0]), max(a[0], b[0], c[0])):
        for y in range(min(a[1], b[1], c[1]), max(a[1], b[1], c[1])):
            p = (x + 0.5, y + 0.5)
            if borde(a, b, p) >= 0 and borde(b, c, p) >= 0 and borde(c, a, p) >= 0:
                n += 1
    return n`,
casos:[['cubiertos((0, 0), (4, 0), (0, 4))','10'],['cubiertos((0, 0), (0, 4), (4, 0))','10'],['cubiertos((0, 0), (5, 5), (9, 9))','0'],['cubiertos((0, 0), (1, 0), (0, 1))','1'],['cubiertos((0, 0), (10, 0), (10, 6))','31']],
comentario:'El triángulo de 4 × 4 tiene área 8 y cubre 10 píxeles, porque los centros de la diagonal caen justo en el borde y aquí se cuentan. Una tarjeta los daría a uno solo de los triángulos vecinos.'},
practica:['En la tarjeta gráfica este trabajo está hecho en hardware. Tú decides cuántos triángulos envías y cuántas veces se pinta cada píxel. Dibujar primero los objetos cercanos evita calcular colores que después quedarían tapados.','Los modelos lejanos se sustituyen por versiones con menos triángulos. Cuando un triángulo ocupa menos de un píxel se trabaja mucho para no ver nada.','Si una cara desaparece, mira el sentido de sus vértices. Los motores descartan las caras que dan la espalda, y un modelo con el orden cambiado se ve hueco.'],
errores:[
['Mezclar sentidos horario y antihorario','La prueba de borde rechaza todo el triángulo o el motor oculta la cara.'],
['Comprobar la esquina en vez del centro','La figura sale desplazada medio píxel y aparecen huecos entre triángulos.'],
['Interpolar texturas sin corregir la perspectiva','Las líneas rectas se quiebran en el lado común de los triángulos.'],
['Esperar que la profundidad resuelva las transparencias','Un cristal dibujado antes tapa lo que hay detrás. Hay que ordenarlos.']],
test:[
['¿Qué hace el búfer de profundidad?',['Guarda la distancia de lo más cercano en cada píxel','Ordena los triángulos de lejos a cerca','Descarta los triángulos que miran hacia atrás'],0,'Permite decidir qué se ve sin ordenar los objetos.'],
['Un punto tiene un peso baricéntrico negativo. ¿Dónde está?',['Sobre un vértice','Fuera del triángulo','En una arista'],1,'Dentro, los tres pesos están entre 0 y 1.'],
['¿Qué es el aliasing?',['El aspecto escalonado de los bordes','El parpadeo de caras muy juntas','El corte entre dos fotogramas'],0,'Se debe a representar con una rejilla algo más fino que un píxel.'],
['¿En qué orden se dibujan los objetos transparentes?',['De cerca a lejos, antes que los opacos','De lejos a cerca, tras los opacos','En cualquier orden, con profundidad'],1,'Cada uno se mezcla con lo que ya hay detrás.'],
['¿Qué hace el trazado de rayos de forma distinta?',['Parte de cada píxel y busca qué objeto toca','Parte de cada triángulo y pinta sus píxeles','No necesita calcular la profundidad'],0,'La rasterización parte de cada triángulo y busca qué píxeles cubre.']],
fuentes:[['LearnOpenGL · Prueba de profundidad (inglés)','https://learnopengl.com/Advanced-OpenGL/Depth-testing'],['LearnOpenGL · Suavizado de bordes (inglés)','https://learnopengl.com/Advanced-OpenGL/Anti-Aliasing'],['Sokolov · Tinyrenderer, un rasterizador desde cero (inglés)','https://github.com/ssloy/tinyrenderer']]
})

ampliar('22.05',{
minutos:55,
clave:'Una textura es una imagen que se pega sobre la geometría. Cada vértice dice a qué punto de la imagen corresponde y el resto se calcula. Lo difícil es leerla bien cuando un píxel de pantalla cubre medio texel o cien.',
objetivos:['Asignar coordenadas UV a una superficie.','Comparar la lectura por vecino y la bilineal.','Explicar qué arreglan los mipmaps y cuánta memoria cuestan.','Estimar la memoria de vídeo de una escena.'],
requiere:['01.05','22.04'],
abre:['22.06','22.07'],
desarrollo:[
{t:'Detalle sin geometría',p:[
'Una pared de ladrillo modelada ladrillo a ladrillo necesita miles de triángulos. Dos triángulos y una foto dan casi el mismo resultado de lejos. Esa foto es la **textura**, y cada uno de sus puntos se llama **texel**, para no confundirlo con los píxeles de la pantalla.',
'Para pegarla hace falta un mapa. Cada vértice lleva unas coordenadas **UV**, normalmente entre 0 y 1, que indican el punto de la imagen que le corresponde. Dentro del triángulo se interpolan con los pesos de [[22.04]]. Como van de 0 a 1, puedes cambiar la imagen por otra más grande sin tocar el modelo.',
'Desplegar un personaje en un plano se parece a pelar una naranja y aplastar la piel. Habrá cortes y zonas estiradas. Los programas de modelado ayudan a colocar los cortes donde no se vean.']},
{t:'Leer entre texels',p:[
'Las coordenadas interpoladas casi nunca caen en el centro de un texel. Hay dos soluciones básicas:',
{lista:['**Vecino más cercano:** toma el texel donde cae. Al acercarse se ven cuadrados. Es justo lo que quieres en un juego con aspecto de los ochenta.','**Bilineal:** mezcla los cuatro texels próximos según la distancia. Se ve suave y algo borroso si te acercas mucho.']},
'¿Y si u vale 2,3? Depende del modo. **Repetir** usa la parte decimal y sirve para suelos y paredes. **Fijar al borde** estira el último texel.']},
{t:'Lejos: demasiados texels por píxel',p:[
'Un suelo de baldosas que se pierde en el horizonte tiene el problema contrario. Un solo píxel lejano cubre cientos de texels. Si lees uno, al moverte un poco lees otro muy distinto y el suelo hierve.',
'La solución es tener preparadas versiones reducidas: la imagen original, otra de la mitad de lado, otra de un cuarto, hasta llegar a 1 × 1. Son los **mipmaps**. La tarjeta elige el nivel en que un texel mide aproximadamente un píxel. Con filtrado **trilineal** mezcla los dos niveles más próximos para que no se note el salto.',
'La serie completa añade solo un tercio de memoria: 1 + 1/4 + 1/16 + … = 4/3.',
'En superficies muy inclinadas los mipmaps emborronan de más, porque reducen igual en los dos ejes. El filtrado **anisótropo** toma varias muestras a lo largo del eje alargado.']},
{t:'No solo color',p:[
'Una textura guarda números y pueden significar cualquier cosa: el color, la rugosidad, la transparencia o la dirección de la superficie. Un **mapa de normales** cambia cómo rebota la luz y simula relieve donde solo hay un plano.',
{nota:'Las imágenes de color suelen estar guardadas con una curva pensada para pantallas (sRGB). Un mapa de normales contiene datos y no hay que aplicársela. Marcar mal esa casilla es una causa habitual de iluminación rara.'}]}
],
formal:[
{n:'Texel que corresponde',f:'i = ⌊u · ancho⌋      j = ⌊v · alto⌋',d:'Para vecino más cercano. Con repetición se usa antes u − ⌊u⌋.'},
{n:'Interpolación bilineal',f:'c = (1−s)(1−t)·c_{00} + s(1−t)·c_{10} + (1−s)t·c_{01} + s·t·c_{11}',d:'s y t son las distancias, de 0 a 1, dentro del cuadro de cuatro texels.'},
{n:'Nivel de mipmap',f:'nivel = máx(0, log_{2}(texels por píxel))',d:'Si un píxel abarca 8 texels de lado, se usa el nivel 3.'},
{n:'Memoria con mipmaps',f:'bytes ≈ ancho · alto · bytes por texel · 4/3',d:'Los formatos comprimidos para tarjetas gráficas gastan entre 4 y 8 veces menos.'}],
ejemplo:{t:'Mezclar cuatro texels',p:[
'La coordenada cae a 0,25 del camino horizontal y a 0,5 del vertical entre cuatro texels con brillos 0, 100 (arriba) y 40, 200 (abajo).',
{pasos:[
['Mezcla la fila de arriba','0 + 0,25 × (100 − 0) = 25.'],
['Mezcla la fila de abajo','40 + 0,25 × (200 − 40) = 80.'],
['Mezcla las dos filas','25 + 0,5 × (80 − 25) = 52,5.']]}],
traza:{cab:['Texel','Peso','Brillo','Aporta'],filas:[['Arriba izquierda','0,75 × 0,5 = 0,375','0','0'],['Arriba derecha','0,25 × 0,5 = 0,125','100','12,5'],['Abajo izquierda','0,375','40','15'],['Abajo derecha','0,125','200','25'],['Suma','1','','52,5']]},
fin:['Tres mezclas lineales y la suma con cuatro pesos dan lo mismo. El vecino más cercano habría devuelto 0 o 40, según cómo desempate en vertical.']},
codigo:[{t:'Un ajedrez que se aleja',p:['El programa lee una textura de cuadros con distintos tamaños aparentes. Compara leer un texel con leer el mipmap adecuado mientras la cámara se desplaza muy poco.'],
src:String.raw`import math

LADO = 64
base = [[255 if (x // 4 + y // 4) % 2 else 0 for x in range(LADO)] for y in range(LADO)]

def mitad(t):
    n = len(t) // 2
    return [[(t[2*y][2*x] + t[2*y][2*x+1] + t[2*y+1][2*x] + t[2*y+1][2*x+1]) / 4
             for x in range(n)] for y in range(n)]

mipmaps = [base]
while len(mipmaps[-1]) > 1:
    mipmaps.append(mitad(mipmaps[-1]))
texels = sum(len(m) ** 2 for m in mipmaps)
print("lados:", [len(m) for m in mipmaps], f"memoria x{texels / LADO ** 2:.3f}")

def leer(t, u, v):
    n = len(t)
    return t[int(v % 1 * n) % n][int(u % 1 * n) % n]

def fila(texels_por_pixel, corrimiento, con_mip):
    nivel = max(0, round(math.log(texels_por_pixel) / math.log(2))) if con_mip else 0
    t = mipmaps[min(nivel, len(mipmaps) - 1)]
    paso = texels_por_pixel / LADO
    valores = [leer(t, (i + 0.5) * paso + corrimiento / LADO, 0.01) for i in range(24)]
    return "".join(" .:*#"[min(4, int(v / 51))] for v in valores)

for tpp in (1, 7):
    print(f"--- {tpp} texel(s) por píxel, tres posiciones de cámara")
    for c in (0, 1.5, 3):
        print(f"  directo [{fila(tpp, c, False)}]  mipmap [{fila(tpp, c, True)}]")`,
observa:['De cerca las dos lecturas coinciden. Con 7 texels por píxel, la lectura directa cambia por completo con un movimiento mínimo. El mipmap da un gris estable, que es lo que verías en la realidad.']}],
ejercicios:[
{p:'Una textura de 2.048 × 2.048 usa 4 bytes por texel y mipmaps. ¿Cuántos MB ocupa? Usa 1 MB = 1.048.576 bytes y redondea a un decimal.',r:21.3,tol:0.1,u:'MB',pista:'Son 16 MB sin mipmaps.',sol:'2.048^{2} × 4 = 16 MB. Con un tercio más, 21,3 MB. Un personaje con cuatro mapas así pasa de 85 MB sin comprimir.',py:'print(round(2048*2048*4*4/3/1048576,1))'},
{p:'Con repetición, ¿qué columna de una textura de 256 texels se lee en u = 3,75?',r:192,pista:'Quédate con la parte decimal.',sol:'0,75 × 256 = 192.',py:'print(int(3.75%1*256))'},
{p:'¿Cuántos niveles tiene la serie de mipmaps de una imagen de 1.024 × 1.024, contando el original y el de 1 × 1?',r:11,u:'niveles',pista:'log_{2} 1.024 = 10.',sol:'1.024, 512, 256… hasta 1. Son 10 reducciones más el original: 11.',py:'print(len([2**i for i in range(11)]))'}],
reto:{t:'Lectura bilineal',p:['Completa `bilineal(t, x, y)`. `t` es una matriz de brillos y `x`, `y` son coordenadas en texels, no negativas, donde el valor entero corresponde al centro de cada texel. Si algún vecino se sale por la derecha o por abajo, usa el del borde.'],
plantilla:String.raw`def bilineal(t, x, y):
    x0, y0 = int(x), int(y)
    # Vecinos, distancias y tres mezclas
    return t[y0][x0]`,
solucion:String.raw`def bilineal(t, x, y):
    x0, y0 = int(x), int(y)
    x1, y1 = min(x0 + 1, len(t[0]) - 1), min(y0 + 1, len(t) - 1)
    s, r = x - x0, y - y0
    arriba = t[y0][x0] + s * (t[y0][x1] - t[y0][x0])
    abajo = t[y1][x0] + s * (t[y1][x1] - t[y1][x0])
    return arriba + r * (abajo - arriba)`,
casos:[['bilineal([[0, 100], [40, 200]], 0.25, 0.5)','52.5'],['bilineal([[0, 100], [40, 200]], 0, 0)','0'],['bilineal([[0, 100], [40, 200]], 1, 1)','200'],['bilineal([[0, 100], [40, 200]], 1.5, 0.5)','150'],['bilineal([[8]], 0.5, 0.5)','8'],['bilineal([[0, 10, 20]], 1.5, 0)','15']],
comentario:'En t[fila][columna] la y va primero. Intercambiarlas es el error más común y con texturas cuadradas pasa inadvertido un buen rato.'},
practica:['Usa el mismo número de texels por metro en toda la escena. Una caja nítida junto a una pared borrosa llama la atención más que dos objetos igual de borrosos.','Reúne texturas pequeñas en una sola imagen, un **atlas**. La tarjeta trabaja mejor si no cambia de textura entre objetos. Deja un margen alrededor de cada pieza para que los mipmaps no mezclen vecinas.','Los formatos JPG y PNG ahorran disco. En la memoria de la tarjeta se descomprimen. Para ahorrar ahí hacen falta formatos como BC7 o ASTC, que tu motor genera al exportar.'],
errores:[
['Desactivar los mipmaps para ver más nitidez','De lejos la imagen hierve al moverse y el rendimiento baja, porque se leen texels muy separados.'],
['Usar texturas enormes en objetos pequeños','Gastan memoria sin que se aprecie. Ajusta el tamaño a los píxeles que ocuparán.'],
['Confundir texel con píxel','Coinciden solo si la imagen se ve a escala 1:1.'],
['Marcar un mapa de normales como imagen de color','Se le aplica una curva que altera las direcciones.']],
test:[
['¿Qué indican las coordenadas UV de un vértice?',['Su posición dentro del modelo en 3D','El punto de la imagen que le corresponde','El color que se mezcla con la imagen'],1,'Van normalmente de 0 a 1 y no dependen del tamaño de la imagen.'],
['¿Qué lectura conserva los bordes duros del arte de píxeles?',['Vecino más cercano','Bilineal','Trilineal con mipmaps'],0,'No mezcla colores.'],
['¿Qué problema resuelven los mipmaps?',['El parpadeo de texturas lejanas','Los píxeles gruesos de cerca','Las costuras entre dos texturas'],0,'Leen una versión reducida con la media ya calculada.'],
['¿Cuánta memoria añaden, aproximadamente?',['Un tercio','La mitad','Otro tanto'],0,'1/4 + 1/16 + 1/64 + … suma 1/3.'],
['Un suelo se ve borroso solo donde la vista es muy rasante. ¿Qué ayuda?',['El filtrado anisótropo','El filtrado bilineal','Una textura mayor'],0,'Toma más muestras en la dirección en que la textura se comprime.']],
fuentes:[['LearnOpenGL · Texturas (inglés)','https://learnopengl.com/Getting-started/Textures'],['LearnOpenGL · Mapas de normales (inglés)','https://learnopengl.com/Advanced-Lighting/Normal-Mapping'],['MDN · Texturas en WebGL (inglés)','https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/Tutorial/Using_textures_in_WebGL']]
})

ampliar('22.06',{
minutos:60,
clave:'El color que ves en un punto depende de cuánta luz le llega, de cómo la reparte su material y de dónde estás tú. Un modelo de iluminación es una fórmula que imita ese reparto con un coste que permita repetirlo en cada píxel.',
objetivos:['Calcular luz difusa con la ley del coseno.','Añadir brillo especular y luz ambiental.','Explicar cómo funciona un mapa de sombras.','Reconocer las ideas del renderizado basado en física.'],
requiere:['22.01','22.04','22.05'],
abre:['22.07','22.10'],
desarrollo:[
{t:'La inclinación reparte la luz',p:[
'Alumbra una mesa con una linterna desde arriba y verás un círculo intenso. Inclina la linterna y el círculo se estira: la misma luz se reparte en más superficie y cada punto recibe menos. Por la misma razón el sol del mediodía calienta más que el del atardecer.',
'La cantidad que recibe cada punto es proporcional al coseno del ángulo entre la **normal** de la superficie y la dirección hacia la luz. Con vectores unitarios es un producto escalar, el de [[22.01]]. Si sale negativo, la luz está detrás y se pone cero.',
'Una superficie mate reparte esa luz por igual en todas direcciones. Es la **reflexión difusa**, y se ve igual desde cualquier sitio.']},
{t:'El brillo depende de quién mira',p:[
'Una manzana encerada tiene una mancha clara que se desplaza cuando mueves la cabeza. Es la **reflexión especular**. Aparece donde la superficie actúa como espejo entre la luz y tu ojo.',
'El modelo de **Blinn-Phong** toma la dirección intermedia entre la luz y el observador, el **vector medio**. Cuanto más se parece a la normal, más brillo. Un exponente controla el tamaño de la mancha: con 8 es ancha, como en un plástico, y con 200 es un punto, como en una bola de billar.',
'Falta la luz que llega rebotada desde paredes y suelo. La versión más simple suma una constante, la luz **ambiental**. Es una trampa barata que evita sombras completamente negras.',
{figura:'<svg viewBox="0 0 560 222" role="img" aria-label="Vectores de Blinn-Phong en un punto: luz a la izquierda, ojo a la derecha, normal vertical y vector medio cerca de la normal"><rect x="60" y="195" width="440" height="14" fill="#8fa8a0"/><path d="M280 195L180.9 125.6" stroke="#aa491d" stroke-width="3" fill="none"/><path d="M173.5 120.4L185.4 122.6L179.7 130.8Z" fill="#aa491d"/><text x="163.5" y="112.4" text-anchor="middle" fill="#aa491d">L, luz</text><path d="M280 195L280 74" stroke="#103b34" stroke-width="3" fill="none"/><path d="M280 65L285 76L275 76Z" fill="#103b34"/><text x="246" y="55" text-anchor="middle" fill="#103b34">N, normal</text><path d="M280 195L396.9 163.7" stroke="#0e6e62" stroke-width="3" fill="none"/><path d="M405.6 161.4L396.2 169L393.7 159.4Z" fill="#0e6e62"/><text x="425.6" y="153.4" text-anchor="middle" fill="#0e6e62">V, ojo</text><path d="M280 195L301 75.8" stroke="#49645f" stroke-width="3" fill="none"/><path d="M302.6 67L305.6 78.7L295.7 76.9Z" fill="#49645f"/><text x="344.6" y="61" text-anchor="middle" fill="#49645f">H, media</text><circle cx="280" cy="195" r="6" fill="#103b34"/></svg>',pie:'H está a medio camino entre L y V. Cuanto más se acerca a N, más brilla el punto para ese ojo.'}]},
{t:'¿De dónde sale una sombra?',p:[
'La fórmula anterior solo mira el punto y la luz. No sabe si hay una columna en medio. El método más usado es el **mapa de sombras**: se dibuja la escena desde la posición de la luz y se guarda solo la profundidad. Después, para cada punto visible, se compara su distancia a la luz con la guardada. Si hay algo más cerca, está en sombra.',
'Es una textura, así que hereda sus problemas. Si tiene poca resolución, el borde sale dentado. Y si la comparación es demasiado estricta, una superficie se hace sombra a sí misma y aparecen rayas. Se corrige con un pequeño margen. Si te pasas, la sombra se despega del objeto.',
{figura:'<svg viewBox="0 0 560 236" role="img" aria-label="La luz llega directa a un punto del suelo, pero una columna tapa el rayo que va al otro"><rect x="40" y="195" width="510" height="12" fill="#8fa8a0"/><path d="M300 195L528 195L300 105Z" fill="#49645f" fill-opacity=".22"/><rect x="264" y="105" width="36" height="90" fill="#103b34"/><path d="M110 30L528 195" stroke="#8fa8a0" stroke-width="2" stroke-dasharray="5 5" fill="none"/><path d="M110 30L186 184.9" stroke="#0e6e62" stroke-width="2.5" fill="none"/><path d="M190 193L180.7 185.3L189.6 180.9Z" fill="#0e6e62"/><path d="M110 30L256 105.3" stroke="#aa491d" stroke-width="2.5" fill="none"/><path d="M264 109.4L251.9 108.8L256.5 99.9Z" fill="#aa491d"/><path d="M264 109.4L430 195" stroke="#aa491d" stroke-width="2" stroke-dasharray="5 5" fill="none"/><circle cx="430" cy="195" r="6" fill="#aa491d"/><circle cx="190" cy="195" r="6" fill="#0e6e62"/><circle cx="110" cy="30" r="11" fill="#e0a92e"/><text x="90" y="35" text-anchor="end" fill="#10312b">luz</text><text x="190" y="225" text-anchor="middle" fill="#0e6e62">iluminado</text><text x="430" y="225" text-anchor="middle" fill="#aa491d">en sombra</text></svg>',pie:'El mapa guarda la distancia de la luz a la columna. El punto naranja está más lejos en esa misma dirección, así que queda en sombra.'}]},
{t:'Materiales creíbles',p:[
'Con Blinn-Phong hay que retocar los números de cada objeto en cada escena. El **renderizado basado en física** usa parámetros con significado: el color base, la **rugosidad** y si es metal. Respeta dos reglas:',
{lista:['**Conservación de la energía:** una superficie no devuelve más luz de la que recibe. Si el brillo se ensancha, baja su intensidad.','**Efecto Fresnel:** casi todo refleja más cuando lo miras de refilón. Lo ves en un lago: a tus pies distingues el fondo y a lo lejos solo el cielo.']},
'Un material hecho así funciona de día, de noche y en un interior sin tocarlo.',
{nota:'La luz se suma en valores lineales. Las imágenes y pantallas usan una curva distinta. Si sumas sin convertir antes, las zonas intermedias salen oscuras y los brillos se queman. Los motores lo hacen por ti si las texturas están bien marcadas.'}]}
],
formal:[
{n:'Difusa (Lambert)',f:'D = k_{d} · máx(0, N · L)',d:'N es la normal y L la dirección hacia la luz, las dos unitarias.'},
{n:'Especular (Blinn-Phong)',f:'S = k_{s} · máx(0, N · H)^{p}      H = (L + V) / |L + V|',d:'V es la dirección hacia el ojo y p, el exponente de brillo.'},
{n:'Suma',f:'color = base · (A + D · luz) + S · luz',d:'A es la ambiental. Si el punto está en sombra, D y S valen cero.'},
{n:'Atenuación',f:'luz(d) = intensidad / d^{2}',d:'Para una luz puntual. Al doble de distancia llega la cuarta parte.'},
{n:'Fresnel (Schlick)',f:'F = F_{0} + (1 − F_{0})(1 − cos θ)^{5}',d:'F_{0} es el reflejo mirando de frente: cerca de 0,04 en plásticos y maderas, mucho mayor en metales.'}],
ejemplo:{t:'Un punto de una mesa',p:[
'La normal es N = (0, 1, 0). La luz está en la dirección (3, 4, 0) y miras desde arriba, V = (0, 1, 0). El material tiene base 0,6, ambiental 0,1, k_{d} = 1, k_{s} = 0,5 y exponente 32.',
{pasos:[
['Normaliza la luz','(3, 4, 0) / 5 = (0,6, 0,8, 0).'],
['Difusa','N · L = 0,8.'],
['Vector medio','L + V = (0,6, 1,8, 0), de longitud 1,897. N · H = 1,8 / 1,897 = 0,949.'],
['Especular','0,949^{32} = 0,185. Por 0,5 da 0,093.'],
['Suma','0,6 × (0,1 + 0,8) + 0,093 = 0,633.']]}],
traza:{cab:['Ángulo de la luz','Difusa','Especular antes de k_{s}','Color'],filas:[['0°','1','1','1,16'],['36,9°','0,8','0,185','0,633'],['60°','0,5','0,010','0,365'],['90°','0','0','0,06']]},
fin:['Con la luz de frente el resultado supera 1. Una pantalla no puede mostrarlo y se recorta. Los motores aplican una curva que comprime los valores altos en lugar de cortarlos.']},
codigo:[{t:'Una esfera iluminada',p:['Para cada punto de una esfera se calcula la normal y se aplica la fórmula. El resultado se convierte en un carácter más o menos denso.'],
src:String.raw`import math

def unit(v):
    n = math.sqrt(sum(a * a for a in v))
    return tuple(a / n for a in v)

def punto(a, b):
    return sum(x * y for x, y in zip(a, b))

def luz(N, L, V, base=0.6, amb=0.08, ks=0.5, p=32):
    difusa = max(0, punto(N, L))
    H = unit(tuple(a + b for a, b in zip(L, V)))
    brillo = ks * max(0, punto(N, H)) ** p if difusa > 0 else 0
    return base * (amb + difusa) + brillo

L = unit((-1, 1.2, 1))
V = (0, 0, 1)
TONOS = " .:-=+*#%@"

for fila in range(17):
    texto = ""
    for col in range(38):
        x, y = (col - 18.5) / 18, (8 - fila) / 8.4
        r2 = x * x + y * y
        if r2 > 1:
            texto += " "
        else:
            N = (x, y, math.sqrt(1 - r2))       # en una esfera, la normal es el propio punto
            texto += TONOS[min(9, 1 + int(luz(N, L, V) * 9))]
    print(texto.rstrip())

mesa = luz((0, 1, 0), unit((3, 4, 0)), (0, 1, 0), amb=0.1)
print("el ejemplo de la mesa:", round(mesa, 3))`,
observa:['La zona inferior derecha solo recibe luz ambiental y queda plana. Ahí se nota que una constante es una aproximación pobre.','Cambia el exponente a 4 y luego a 200. Mira cómo se extiende y se encoge el brillo.']}],
ejercicios:[
{p:'La luz forma 60 grados con la normal. ¿Qué fracción de la luz máxima recibe el punto?',r:0.5,tol:0.001,pista:'Coseno de 60 grados.',sol:'cos 60° = 0,5.',py:'import math\nprint(round(math.cos(math.radians(60)),4))'},
{p:'Una bombilla da intensidad 8 a un metro. ¿Cuánta llega a 4 metros?',r:0.5,tol:0.001,pista:'Divide entre el cuadrado de la distancia.',sol:'8 / 16 = 0,5.',py:'print(8/4**2)'},
{p:'Con F_{0} = 0,04, ¿qué fracción refleja la superficie si cos θ = 0,2? Usa Schlick y redondea a dos decimales.',r:0.35,tol:0.01,pista:'(1 − 0,2)^{5} = 0,32768.',sol:'0,04 + 0,96 × 0,32768 = 0,3546. De frente reflejaba el 4 % y de refilón más de un tercio.',py:'print(round(0.04+0.96*0.8**5,4))'}],
reto:{t:'Luz difusa de una cara',p:['Completa `difusa(a, b, c, luz)`. Los tres primeros son los vértices de un triángulo en sentido antihorario visto desde fuera. `luz` es la posición de la luz. Calcula la normal con el producto vectorial de b − a y c − a, y la dirección desde el vértice a hacia la luz. Devuelve max(0, N · L) redondeado a 3 decimales. Si el triángulo no tiene área o la luz está en a, devuelve 0.'],
plantilla:String.raw`import math

def difusa(a, b, c, luz):
    u = [b[i] - a[i] for i in range(3)]
    v = [c[i] - a[i] for i in range(3)]
    # Normal, dirección a la luz y producto escalar
    return 0`,
solucion:String.raw`import math

def difusa(a, b, c, luz):
    u = [b[i] - a[i] for i in range(3)]
    v = [c[i] - a[i] for i in range(3)]
    n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
    l = [luz[i] - a[i] for i in range(3)]
    ln = math.sqrt(sum(x * x for x in n))
    ll = math.sqrt(sum(x * x for x in l))
    if ln == 0 or ll == 0:
        return 0
    return round(max(0, sum(x * y for x, y in zip(n, l)) / (ln * ll)), 3)`,
casos:[['difusa((0,0,0), (1,0,0), (0,1,0), (0,0,5))','1'],['difusa((0,0,0), (0,1,0), (1,0,0), (0,0,5))','0'],['difusa((0,0,0), (1,0,0), (0,1,0), (3,0,4))','0.8'],['difusa((0,0,0), (2,0,0), (0,2,0), (5,0,0))','0'],['difusa((0,0,0), (1,1,1), (2,2,2), (0,0,5))','0']],
comentario:'El segundo caso es el mismo triángulo con los vértices al revés. La normal apunta al lado contrario y la cara queda a oscuras.'},
practica:['Si una escena se ve rara, dibuja las normales como colores. Casi siempre aparece ahí el fallo: una cara invertida, un vector sin normalizar o un mapa mal interpretado.','Las sombras cuestan porque obligan a dibujar la escena otra vez por cada luz. Para objetos que no se mueven se precalcula la luz y se guarda en texturas.','Elige una luz principal clara y otra suave de relleno. La fórmula no sustituye a la decisión de qué debe ver el jugador.'],
errores:[
['Usar normales sin normalizar','Al interpolarlas dentro del triángulo se acortan y la superficie se oscurece. Normaliza de nuevo en cada píxel.'],
['No recortar el coseno negativo','Las caras opuestas a la luz restan color.'],
['Creer que un mapa de normales crea geometría','El contorno del objeto sigue siendo liso. Solo cambia la luz.'],
['Subir la luz ambiental para arreglar una escena oscura','Todo queda plano. Añade otra luz o revisa la exposición.']],
test:[
['¿Qué parte cambia al moverte tú con la luz quieta?',['La difusa','La especular','La ambiental'],1,'Depende de la dirección hacia el observador.'],
['N · L vale −0,4. ¿Qué difusa recibe?',['0','0,4','−0,4'],0,'La luz está detrás de la superficie.'],
['¿Qué guarda un mapa de sombras?',['El color de la escena desde la luz','La profundidad vista desde la luz','Los puntos en sombra de la cámara'],1,'Se compara con la distancia del punto a la luz.'],
['Un exponente mayor en Blinn-Phong produce un brillo…',['Más pequeño y concentrado','Más grande y suave','Igual de grande y más intenso'],0,'La potencia cae más deprisa al alejarse de la dirección ideal.'],
['¿Por qué el lago refleja más a lo lejos?',['Porque está más frío','Por el efecto Fresnel','Porque hay más luz ambiental'],1,'La reflexión crece al mirar la superficie de refilón.']],
fuentes:[['LearnOpenGL · Iluminación básica (inglés)','https://learnopengl.com/Lighting/Basic-Lighting'],['LearnOpenGL · Teoría del renderizado basado en física (inglés)','https://learnopengl.com/PBR/Theory'],['MDN · Iluminación en WebGL (inglés)','https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/Tutorial/Lighting_in_WebGL']]
})

ampliar('22.07',{
minutos:65,
clave:'Un shader es un programa pequeño que se ejecuta a la vez en miles de vértices o píxeles. Cada ejecución trabaja sola, sin ver a sus vecinas. Esa limitación es la que permite repartir el trabajo y hacerlo todo a tiempo.',
objetivos:['Situar los shaders de vértice y de fragmento en el proceso de dibujo.','Distinguir datos por vértice, uniformes e interpolados.','Crear formas y patrones a partir de una coordenada.','Estimar el coste por fotograma.'],
requiere:['06.10','22.02','22.04','22.05'],
abre:['22.10'],
desarrollo:[
{t:'Dos millones de respuestas a la misma pregunta',p:[
'Una pantalla Full HD tiene 2.073.600 píxeles. A 60 imágenes por segundo son 124 millones de colores cada segundo. Un procesador con ocho núcleos no llega si además cada color necesita cien operaciones. Una tarjeta gráfica tiene miles de unidades sencillas que hacen la misma cuenta con datos distintos.',
'El programa que ejecutan es el **shader**. Se escribe como si solo hubiera un píxel: «dada mi posición, ¿de qué color soy?». El hardware lo lanza para todos. No puedes preguntar de qué color ha salido el de al lado, porque quizá se esté calculando ahora mismo.']},
{t:'Las etapas',p:[
{tabla:{cab:['Etapa','Se ejecuta','Trabajo'],filas:[['Shader de vértice','Una vez por vértice','Aplicar matrices y pasar datos'],['Rasterización','Hardware fijo','Decidir qué píxeles cubre e interpolar'],['Shader de fragmento','Una vez por píxel cubierto','Calcular el color'],['Mezcla y profundidad','Hardware fijo','Decidir si el color se queda']]}},
'Se habla de **fragmento** porque aún puede descartarse por la profundidad. Además existen los **shaders de cómputo**, que hacen cálculos sin dibujar triángulos. Con ellos se mueven partículas y se simulan fluidos.']},
{t:'Tres clases de datos',p:[
{lista:['**Atributos:** cambian en cada vértice. Posición, normal, UV.','**Uniformes:** iguales en todo el dibujo. La matriz de cámara, el tiempo, la posición de la luz.','**Interpolados:** los escribe el shader de vértice y llegan mezclados a cada fragmento.']},
'Así se ve en GLSL, el lenguaje de OpenGL y WebGL. HLSL y WGSL cambian la sintaxis y mantienen las ideas:',
{codigo:'// vértice\nin vec3 posicion;\nin vec2 uv;\nuniform mat4 mvp;\nout vec2 vUv;\nvoid main() {\n    vUv = uv;\n    gl_Position = mvp * vec4(posicion, 1.0);\n}\n\n// fragmento\nin vec2 vUv;\nuniform float tiempo;\nout vec4 color;\nvoid main() {\n    float onda = 0.5 + 0.5 * sin(20.0 * vUv.x + tiempo);\n    color = vec4(onda, 0.3, 0.6, 1.0);\n}'}]},
{t:'Dibujar con funciones',p:[
'Para pintar un círculo, un programa normal recorrería su contorno. Un shader hace la pregunta contraria: ¿a qué distancia del centro estoy? Si es menor que el radio, un color. Si no, otro.',
'Una **función de distancia con signo** da un número negativo dentro de la figura, cero en el borde y positivo fuera. Permite combinar formas con operaciones muy simples: el mínimo de dos distancias es la unión, el máximo es la intersección.',
'El corte brusco deja dientes de sierra. `smoothstep(a, b, x)` pasa de 0 a 1 con suavidad entre a y b. Con un margen de un píxel, el borde queda limpio.',
'Los `if` son válidos. Hay que saber que la tarjeta trabaja por grupos de píxeles y que, si en un grupo unos toman una rama y otros la otra, a menudo se pagan las dos.']}
],
formal:[
{n:'Posición final',f:'gl_Position = P · V · M · (x, y, z, 1)',d:'La única salida obligatoria del shader de vértice.'},
{n:'Salto suave',f:'t = limitar((x − a)/(b − a), 0, 1)      smoothstep = t^{2}(3 − 2t)',d:'Vale 0 por debajo de a y 1 por encima de b, sin esquinas.'},
{n:'Mezcla',f:'mix(c_{1}, c_{2}, t) = c_{1}·(1 − t) + c_{2}·t',d:'La interpolación lineal de siempre, aplicada a colores.'},
{n:'Distancia a un círculo',f:'d(p) = |p − centro| − radio',d:'Unión: mín(d_{1}, d_{2}). Intersección: máx(d_{1}, d_{2}). Resta: máx(d_{1}, −d_{2}).'},
{n:'Coste por segundo',f:'píxeles · capas · operaciones · fotogramas',d:'Las capas cuentan cuántas veces se pinta cada píxel. El humo y las partículas las disparan.'}],
ejemplo:{t:'El borde suave de un círculo',p:[
'El centro está en (0,5, 0,5), el radio es 0,3 y el borde se suaviza entre d = −0,02 y d = 0,02. ¿Qué cobertura tiene el fragmento (0,8, 0,51)?',
{pasos:[
['Distancia al centro','√(0,3^{2} + 0,01^{2}) = 0,3002.'],
['Distancia con signo','0,3002 − 0,3 = 0,0002. Casi en el borde.'],
['Normaliza','t = (0,0002 + 0,02) / 0,04 = 0,504.'],
['Suaviza','0,504^{2} × (3 − 1,008) = 0,506.'],
['Cobertura','1 − 0,506 = 0,494. Mitad figura, mitad fondo.']]}],
traza:{cab:['d','t','smoothstep','Cobertura'],filas:[['−0,05','0','0','1'],['−0,01','0,25','0,156','0,844'],['0','0,5','0,5','0,5'],['0,01','0,75','0,844','0,156'],['0,05','1','1','0']]},
fin:['El borde es una transición de cuatro centésimas. En una imagen de 100 píxeles ocupa cuatro píxeles. Para que mida siempre uno, el margen se calcula a partir del tamaño del píxel.']},
codigo:[{t:'Un simulador de shader de fragmento',p:['La función `fragmento` recibe solo su coordenada y el tiempo, como en una tarjeta. El bucle de abajo hace el papel del hardware.'],
src:String.raw`import math

def limitar(x, a, b): return max(a, min(b, x))

def smoothstep(a, b, x):
    t = limitar((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)

def circulo(x, y, cx, cy, r): return math.hypot(x - cx, y - cy) - r

def fragmento(u, v, tiempo):
    cara = circulo(u, v, 0, 0, 0.9)
    ojos = circulo(abs(u), v, 0.35, 0.3, 0.13)     # abs() refleja: un cálculo, dos ojos
    parpado = abs(v - 0.3) - 0.13 * abs(math.cos(tiempo))
    ojos = max(ojos, parpado)
    boca = max(abs(circulo(u, v, 0, 0, 0.55)) - 0.07, v + 0.1)
    figura = max(cara, -ojos, -boca)                       # resta ojos y boca
    return 1 - smoothstep(-0.05, 0.05, figura)

def dibujar(ancho, alto, tiempo):
    for fila in range(alto):
        texto = ""
        for col in range(ancho):
            u = 2 * (col + 0.5) / ancho - 1
            v = 1 - 2 * (fila + 0.5) / alto
            texto += " .:-=+*#%@"[int(fragmento(u, v, tiempo) * 9.99)]
        print(texto.rstrip())

print("tiempo 0"); dibujar(44, 21, 0.0)
print("coste de Full HD a 60 fotogramas con 100 operaciones:",
      f"{1920 * 1080 * 60 * 100 / 1e9:.1f} mil millones por segundo")`,
observa:['No hay ninguna orden de «dibuja un círculo». La cara aparece porque cada punto calcula lo suyo.','Cambia el tiempo a 1.4 y los ojos casi se cierran. En una tarjeta bastaría con cambiar el uniforme.']}],
ejercicios:[
{p:'¿Cuánto vale smoothstep(0, 1, 0,25)? Da tres decimales.',r:0.156,tol:0.001,pista:'t^{2}(3 − 2t).',sol:'0,0625 × 2,5 = 0,15625.',py:'t=0.25\nprint(t*t*(3-2*t))'},
{p:'Un modelo tiene 5.000 vértices y cubre 120.000 píxeles. ¿Cuántas veces se ejecuta el shader de fragmento si nada lo tapa y no hay suavizado?',r:120000,u:'veces',pista:'Una por píxel cubierto.',sol:'120.000. El de vértice se ejecuta alrededor de 5.000 veces. Por eso conviene mover cálculos al vértice cuando se puedan interpolar.',py:'print(120000)'},
{p:'Un punto está a 0,8 del centro de un círculo de radio 0,5. ¿Cuánto vale su distancia con signo?',r:0.3,tol:0.001,pista:'Distancia menos radio.',sol:'0,8 − 0,5 = 0,3. Es positivo, está fuera.',py:'print(round(0.8-0.5,3))'}],
reto:{t:'Una luna creciente',p:['Completa `luna(x, y)`. La luna es el círculo de centro (0, 0) y radio 1 al que se le resta otro de centro (0,5, 0) y radio 0,8. Devuelve la distancia con signo de la figura, max(d1, −d2), redondeada a 3 decimales.'],
plantilla:String.raw`import math

def luna(x, y):
    d1 = math.hypot(x, y) - 1
    # Resta el segundo círculo
    return round(d1, 3)`,
solucion:String.raw`import math

def luna(x, y):
    d1 = math.hypot(x, y) - 1
    d2 = math.hypot(x - 0.5, y) - 0.8
    return round(max(d1, -d2), 3)`,
casos:[['luna(0.5, 0)','0.8'],['luna(-0.8, 0)','-0.2'],['luna(-2, 0)','1'],['luna(-0.3, 0)','0'],['luna(3, 0)','2'],['luna(-0.5, 0)','-0.2']],
comentario:'El máximo de distancias da el signo correcto en todas partes, aunque lejos del borde el valor puede no ser la distancia exacta. Para dibujar es suficiente.'},
practica:['Puedes empezar sin instalar nada. Shadertoy y el editor de The Book of Shaders ejecutan fragmentos en el navegador, y los motores tienen editores visuales donde se conectan nodos.','No hay `print`. Para depurar, convierte el valor en color: rojo si es negativo, gris según la magnitud. Un fragmento que devuelve la normal como color te dice más que diez mensajes.','Prueba en el equipo más modesto que quieras admitir. La precisión por defecto en los móviles es menor y el mismo shader puede mostrar bandas o temblores.'],
errores:[
['Calcular en cada fragmento algo igual en toda la imagen','Hazlo una vez en la CPU y pásalo como uniforme.'],
['Esperar leer el píxel vecino recién calculado','Hace falta dibujar antes en una textura y leerla en una segunda pasada.'],
['Olvidar la proporción de la pantalla','Las distancias se deforman y los círculos salen ovalados.'],
['Compilar los shaders la primera vez que se usan','El juego da un tirón al aparecer cada efecto. Prepáralos durante la carga.']],
test:[
['¿Cuántas veces se ejecuta el shader de vértice de un modelo?',['Una por vértice, aproximadamente','Una por píxel que ocupa','Una por triángulo'],0,'El de fragmento es el que va por píxel.'],
['El tiempo transcurrido se envía como…',['Atributo','Uniforme','Textura de color'],1,'Es igual para todos los vértices y fragmentos del dibujo.'],
['¿Qué ventaja da que un fragmento no vea a sus vecinos?',['Se pueden calcular miles a la vez','Se pueden leer texturas más grandes','El color sale más exacto'],0,'Sin dependencias, el orden no importa.'],
['El mínimo de dos distancias con signo representa…',['La unión','La intersección','La resta'],0,'Basta con estar dentro de una de las dos.'],
['¿Para qué se usa smoothstep en un borde?',['Para suavizar la transición','Para calcular la distancia al borde','Para que quede más nítido'],0,'Sustituye el corte brusco por un cambio gradual.']],
fuentes:[['The Book of Shaders','https://thebookofshaders.com/?lan=es'],['LearnOpenGL · Shaders (inglés)','https://learnopengl.com/Getting-started/Shaders'],['Quilez · Funciones de distancia en 2D (inglés)','https://iquilezles.org/articles/distfunctions2d/']]
})

ampliar('22.08',{
minutos:55,
clave:'Un juego es un bucle que lee al jugador, avanza el mundo un poco y dibuja. El problema es ese «un poco». Si depende de lo rápido que sea el ordenador, el juego cambia de una máquina a otra. La solución es avanzar el mundo a pasos fijos y dibujar cuando se pueda.',
objetivos:['Escribir las tres fases del bucle.','Hacer que el movimiento no dependa de los fotogramas.','Aplicar un paso fijo con acumulador.','Repartir el tiempo disponible de un fotograma.'],
requiere:['09.05','02.07'],
abre:['22.09','22.10'],
desarrollo:[
{t:'Un programa que no espera',p:[
'Un formulario se queda quieto hasta que pulsas algo. En un juego los enemigos se mueven aunque sueltes el mando. Por eso su núcleo es un bucle que no se detiene:',
{pasos:[['Entrada','Mirar qué teclas y botones están pulsados ahora.'],['Actualizar','Mover, detectar choques, decidir qué hace cada personaje.'],['Dibujar','Mostrar el estado actual.']]},
'Cada vuelta es un **fotograma**. A 60 por segundo dura 16,7 milisegundos. Ahí tiene que caber todo: lógica, física, sonido y dibujo.']},
{t:'¿Cuánto avanzo en cada vuelta?',p:[
'La primera versión que todos escribimos es `x += 5`. A 60 fotogramas son 300 unidades por segundo. En una pantalla de 144 son 720 y el juego va más del doble de rápido.',
'La corrección es medir el tiempo desde la vuelta anterior, **dt**, y escribir `x += velocidad * dt`. Con velocidad constante funciona. Con aceleraciones, saltos y muelles, el resultado vuelve a cambiar según dt, porque la suma por pasos es una aproximación. Un salto puede alcanzar una plataforma en un ordenador y no en otro.',
'Además, si el juego se congela medio segundo, dt vale 0,5 y una bala avanza de golpe atravesando la pared.']},
{t:'Paso fijo con acumulador',p:[
'La idea es tratar el tiempo real como agua que llena un cubo. En cada vuelta echas el tiempo transcurrido. Mientras haya para un paso completo (por ejemplo, 20 ms), avanzas la simulación exactamente 20 ms y lo quitas del cubo. Lo que sobra se queda para la vuelta siguiente.',
'La simulación siempre da pasos iguales, así que se comporta igual en todas partes. A veces una vuelta no da ninguno y otras da dos.',
'Queda un detalle visual. Si dibujas la última posición simulada, a veces repetirás la misma imagen y otras saltarás. Se guarda la posición anterior y la actual, y se dibuja una mezcla según lo lleno que esté el cubo. Es la **interpolación**. El precio es ver el mundo con un paso de retraso.',
{figura:'<svg viewBox="0 0 560 206" role="img" aria-label="Tiempo acumulado en cuatro fotogramas, dividido en pasos de 20 milisegundos y un resto"><text x="98" y="53" text-anchor="end" fill="#49645f">Fotog. 1</text><rect x="111" y="34" width="62" height="28" rx="3" fill="#aa491d"/><text x="182" y="53" fill="#aa491d">16</text><text x="98" y="95" text-anchor="end" fill="#49645f">Fotog. 2</text><rect x="111" y="76" width="78" height="28" rx="3" fill="#b4edcf"/><text x="150" y="95" text-anchor="middle" fill="#10312b">20</text><rect x="191" y="76" width="78" height="28" rx="3" fill="#b4edcf"/><text x="230" y="95" text-anchor="middle" fill="#10312b">20</text><rect x="271" y="76" width="42" height="28" rx="3" fill="#aa491d"/><text x="322" y="95" fill="#aa491d">11</text><text x="98" y="137" text-anchor="end" fill="#49645f">Fotog. 3</text><rect x="111" y="118" width="78" height="28" rx="3" fill="#b4edcf"/><text x="150" y="137" text-anchor="middle" fill="#10312b">20</text><rect x="191" y="118" width="78" height="28" rx="3" fill="#b4edcf"/><text x="230" y="137" text-anchor="middle" fill="#10312b">20</text><rect x="271" y="118" width="78" height="28" rx="3" fill="#b4edcf"/><text x="310" y="137" text-anchor="middle" fill="#10312b">20</text><rect x="351" y="118" width="78" height="28" rx="3" fill="#b4edcf"/><text x="390" y="137" text-anchor="middle" fill="#10312b">20</text><rect x="431" y="118" width="78" height="28" rx="3" fill="#b4edcf"/><text x="470" y="137" text-anchor="middle" fill="#10312b">20</text><rect x="511" y="118" width="3" height="28" fill="#aa491d"/><text x="522" y="137" fill="#aa491d">1</text><text x="98" y="179" text-anchor="end" fill="#49645f">Fotog. 4</text><rect x="111" y="160" width="66" height="28" rx="3" fill="#aa491d"/><text x="186" y="179" fill="#aa491d">17</text><text x="110" y="20" fill="#0e6e62">pasos completos</text><text x="260" y="20" fill="#aa491d">resto que se guarda</text></svg>',pie:'Fotogramas de 16, 35, 90 y 16 ms con pasos de 20 ms. El resto de cada fila se suma a la siguiente.'}]},
{t:'Cuando no da tiempo',p:[
'Imagina que simular 20 ms cuesta 25 ms. En cada vuelta debes más tiempo que antes, das más pasos y tardas más todavía. Es la **espiral de la muerte**. Se evita poniendo un máximo: si una vuelta tarda demasiado, se descarta el resto y el juego se ralentiza un instante en vez de bloquearse.',
{nota:'La media de fotogramas por segundo engaña. Cincuenta y nueve imágenes en 10 ms y una en 400 ms dan una media alta y un tirón evidente. Mira el tiempo de los fotogramas peores.'}]}
],
formal:[
{n:'Tiempo disponible',f:'t = 1000 / fotogramas por segundo',d:'16,7 ms a 60, 11,1 ms a 90 y 6,9 ms a 144.'},
{n:'Movimiento independiente',f:'v ← v + a·dt      x ← x + v·dt',d:'Actualizar primero la velocidad (Euler semiimplícito) es más estable que hacerlo al revés.'},
{n:'Acumulador',f:'acum ← acum + mín(dt, tope);  mientras acum ≥ h: simular(h), acum ← acum − h',d:'h es el paso fijo.'},
{n:'Interpolación',f:'α = acum / h      x_{dibujo} = (1 − α)·x_{anterior} + α·x_{actual}',d:'α va de 0 a casi 1.'},
{n:'Suavizado sin depender de dt',f:'x ← objetivo + (x − objetivo)·e^{−k·dt}',d:'Sustituye al habitual x += (objetivo − x)·0,1, que cambia con los fotogramas.'}],
ejemplo:{t:'Cuatro fotogramas irregulares',p:[
'El paso fijo es de 20 ms. Los fotogramas tardan 16, 35, 90 y 16 ms. El cubo empieza vacío.',
{pasos:[
['Fotograma 1','Entran 16. No llega a 20: ningún paso. Quedan 16.'],
['Fotograma 2','16 + 35 = 51. Dos pasos (40). Quedan 11.'],
['Fotograma 3','11 + 90 = 101. Cinco pasos. Queda 1.'],
['Fotograma 4','1 + 16 = 17. Ninguno. Quedan 17.']]}],
traza:{cab:['Fotograma','Duración','Acumulado','Pasos','Resto','α'],filas:[['1','16','16','0','16','0,8'],['2','35','51','2','11','0,55'],['3','90','101','5','1','0,05'],['4','16','17','0','17','0,85']]},
fin:['Han pasado 157 ms y se han dado 7 pasos, 140 ms. Los 17 restantes esperan en el cubo. No se ha perdido ni inventado tiempo.']},
codigo:[{t:'El mismo salto en tres ordenadores',p:['Compara la altura máxima de un salto con paso variable y con paso fijo, a distintas velocidades de dibujo.'],
src:String.raw`GRAVEDAD, IMPULSO = -20.0, 9.0

def salto_variable(fps):
    y, v, mejor, dt = 0.0, IMPULSO, 0.0, 1 / fps
    while True:
        y += v * dt                       # posición primero: Euler sencillo
        v += GRAVEDAD * dt
        if y <= 0:
            return mejor
        mejor = max(mejor, y)

def salto_fijo(fps, h=0.02, tope=0.25):
    y = anterior = mejor = 0.0
    v, acum, t = IMPULSO, 0.0, 0.0
    while t < 2:
        dt = 1 / fps
        t += dt
        acum += min(dt, tope)
        while acum >= h:
            anterior = y
            v += GRAVEDAD * h
            y = max(0.0, y + v * h)
            acum -= h
            mejor = max(mejor, y)
        dibujo = anterior + (y - anterior) * acum / h     # esto es lo que se pinta
    return mejor

print("fps   variable   fijo   (exacta: 2.025)")
for fps in (15, 30, 60, 144):
    print(f"{fps:>3}   {salto_variable(fps):8.3f}   {salto_fijo(fps):.3f}")

def suavizar(fps, bien):
    import math
    x = 0.0
    for _ in range(fps):                  # un segundo
        x = 100 + (x - 100) * math.exp(-6 / fps) if bien else x + (100 - x) * 0.1
    return x

for fps in (30, 144):
    print(f"cámara a {fps}: con 0.1 fijo {suavizar(fps, False):.2f}, con exponencial {suavizar(fps, True):.2f}")`,
observa:['El paso variable da un salto distinto en cada equipo. Una plataforma a 2,2 de altura sería alcanzable solo en los lentos.','El paso fijo no da la altura exacta. Da la misma siempre, que es lo que el diseño del nivel necesita.']}],
ejercicios:[
{p:'¿Cuántos milisegundos hay por fotograma a 120 imágenes por segundo? Da un decimal.',r:8.3,tol:0.05,u:'ms',pista:'1000 / 120.',sol:'8,33 ms.',py:'print(round(1000/120,1))'},
{p:'Con paso fijo de 20 ms y 7 ms acumulados llega un fotograma de 58 ms. ¿Cuántos pasos se dan?',r:3,u:'pasos',pista:'Suma y divide sin decimales.',sol:'65 / 20 da 3 pasos y sobran 5 ms.',py:'print((7+58)//20)'},
{p:'Un personaje avanza `x += 4` en cada fotograma. ¿A cuántas unidades por segundo va en una pantalla de 144?',r:576,u:'unidades/s',pista:'4 por fotograma.',sol:'576. A 60 iba a 240.',py:'print(4*144)'}],
reto:{t:'Reparte los pasos',p:['Completa `pasos(duraciones, h, maximo)`. Las duraciones y el paso `h` son enteros en milisegundos. Devuelve una lista con los pasos simulados en cada fotograma. En cada fotograma no se pueden dar más de `maximo` pasos. Si se llega al máximo y aún queda tiempo para otro paso completo, el acumulador se vacía a cero.'],
plantilla:String.raw`def pasos(duraciones, h, maximo):
    acum, res = 0, []
    for d in duraciones:
        acum += d
        # Cuenta los pasos, descuéntalos y aplica el tope
        res.append(0)
    return res`,
solucion:String.raw`def pasos(duraciones, h, maximo):
    acum, res = 0, []
    for d in duraciones:
        acum += d
        n = min(acum // h, maximo)
        acum -= n * h
        if acum >= h:
            acum = 0
        res.append(n)
    return res`,
casos:[['pasos([16, 35, 90, 16], 20, 10)','[0, 2, 5, 0]'],['pasos([500, 20], 20, 4)','[4, 1]'],['pasos([10, 10, 10], 20, 5)','[0, 1, 0]'],['pasos([], 20, 5)','[]'],['pasos([80, 19, 1], 20, 4)','[4, 0, 1]']],
comentario:'Al vaciar el acumulador el juego pierde ese tiempo y se ve más lento un instante. Es mejor que quedarse atrapado intentando recuperarlo.'},
practica:['Los motores ya traen los dos ritmos. En Unity son `Update` y `FixedUpdate`; en Godot, `_process` y `_physics_process`. Pon la física en el fijo y la cámara y los efectos en el variable.','Lee la pulsación de salto en el ritmo de dibujo y guárdala para el siguiente paso. Si solo la miras en el paso fijo, puedes perder una pulsación breve.','Usa enteros para contar pasos. «Han pasado 300 pasos» es exacto y se puede repetir. Con ello se graban partidas guardando solo las entradas.'],
errores:[
['Multiplicar por dt algo que no es un ritmo','Un impulso de salto se aplica una vez. No lleva dt.'],
['Usar un reloj que puede retroceder','La hora del sistema cambia. Emplea un reloj monótono.'],
['Meter toda la lógica en el paso fijo','La cámara tiembla y los menús responden a saltos.'],
['Optimizar mirando solo la media','El jugador nota los picos. Busca los fotogramas más lentos y qué ocurre en ellos.']],
test:[
['Un juego va más rápido en una pantalla de 144 que en una de 60. ¿Qué falta?',['Usar el tiempo transcurrido','Dibujar menos fotogramas','Limitar la resolución'],0,'Se avanza una cantidad fija por fotograma.'],
['¿Qué guarda el acumulador?',['El tiempo real que aún no se ha simulado','El tiempo total de la partida','Los fotogramas que se han perdido'],0,'Se consume en pasos del mismo tamaño.'],
['¿Para qué se interpola al dibujar?',['Para que el movimiento se vea fluido entre pasos','Para que la física dé pasos más pequeños','Para adelantar la posición futura'],0,'El dibujo y la simulación van a ritmos distintos.'],
['¿Cómo se evita la espiral de la muerte?',['Limitando los pasos por fotograma','Bajando el paso a la mitad','Quitando el límite de fotogramas'],0,'Se acepta perder algo de tiempo simulado.'],
['¿Cuánto tiempo hay por fotograma a 60 por segundo?',['60 ms','16,7 ms','6 ms'],1,'1000 / 60 = 16,7.']],
fuentes:[['Fiedler · Fix Your Timestep! (inglés)','https://gafferongames.com/post/fix_your_timestep/'],['Nystrom · Game Programming Patterns, bucle de juego (inglés)','https://gameprogrammingpatterns.com/game-loop.html'],['MDN · Anatomía de un videojuego (inglés)','https://developer.mozilla.org/en-US/docs/Games/Anatomy']]
})

ampliar('22.09',{
minutos:65,
clave:'Un motor de física repite tres tareas: mueve los cuerpos, busca cuáles se han metido uno dentro de otro y corrige velocidades y posiciones. La mayor parte del trabajo consiste en no comprobar parejas que están lejos.',
objetivos:['Detectar choques entre círculos y rectángulos.','Calcular la normal y la penetración.','Resolver un choque con un impulso.','Reducir comprobaciones y evitar que los objetos rápidos atraviesen paredes.'],
requiere:['11.06','22.01','22.08'],
abre:['22.10','23.10'],
desarrollo:[
{t:'Cuerpos y formas simples',p:[
'El dibujo de un personaje puede tener veinte mil triángulos. Para chocar basta una cápsula. A esa forma sencilla se le llama **colisionador**, y nadie nota la diferencia mientras el tamaño encaje.',
{tabla:{cab:['Forma','Prueba','Coste'],filas:[['Círculo o esfera','Distancia entre centros menor que la suma de radios','Mínimo'],['Rectángulo sin girar','Se solapan en X y también en Y','Mínimo'],['Polígono convexo','Buscar un eje que los separe','Medio'],['Malla cualquiera','Triángulo a triángulo','Alto']]}},
'Los rectángulos sin girar se llaman **AABB**. Los polígonos convexos usan el **teorema del eje separador**: si existe una dirección en la que las sombras de los dos no se tocan, no chocan. Basta probar las perpendiculares a sus lados.']},
{t:'¿Por dónde y cuánto?',p:[
'Saber que dos objetos se tocan no es suficiente. Para separarlos hacen falta la **normal** del choque, la dirección de empuje, y la **penetración**, cuánto se han metido.',
'En dos círculos la normal une los centros. En dos rectángulos se empuja por el eje donde el solape es menor. Si caes sobre una plataforma, te solapas poco en vertical y mucho en horizontal, así que te empuja hacia arriba.',
{figura:'<svg viewBox="0 0 560 210" role="img" aria-label="Un personaje se solapa con una plataforma 40 en horizontal y 18 en vertical, y se le empuja hacia arriba"><rect x="170" y="120" width="330" height="60" fill="#8fa8a0"/><rect x="100" y="38" width="110" height="100" fill="#b4edcf" stroke="#0e6e62" stroke-width="2"/><rect x="170" y="120" width="40" height="18" fill="#aa491d"/><path d="M155 34L155 13" stroke="#0e6e62" stroke-width="4" fill="none"/><path d="M155 4L160 15L150 15Z" fill="#0e6e62"/><text x="155" y="84" text-anchor="middle" fill="#10312b">personaje</text><text x="355" y="157" text-anchor="middle" fill="#10312b">plataforma</text><path d="M218 120L236 120" stroke="#aa491d" stroke-width="2" fill="none"/><path d="M218 138L236 138" stroke="#aa491d" stroke-width="2" fill="none"/><text x="244" y="112" fill="#aa491d">vertical: 18</text><path d="M170 186L170 200" stroke="#aa491d" stroke-width="2" fill="none"/><path d="M210 186L210 200" stroke="#aa491d" stroke-width="2" fill="none"/><path d="M170 193L210 193" stroke="#aa491d" stroke-width="2" fill="none"/><text x="220" y="198" fill="#aa491d">horizontal: 40</text></svg>',pie:'El solape vertical es el menor, así que la salida más corta es subir 18.'}]},
{t:'El rebote es un impulso',p:[
'Al chocar, las velocidades cambian casi de golpe. Se calcula un **impulso**, un empujón a lo largo de la normal, igual para los dos y en sentidos opuestos. El más ligero cambia más de velocidad.',
'La **restitución** dice cuánto rebota: 0 se queda pegado y 1 devuelve toda la velocidad de acercamiento. Una pared se representa con inversa de la masa igual a cero, y las mismas fórmulas sirven sin casos especiales.',
'Si los cuerpos ya se están separando, no se hace nada. Olvidar esa condición los deja pegados y vibrando.']},
{t:'Mil objetos, medio millón de parejas',p:[
'Con n objetos hay n(n − 1)/2 parejas. Para mil son 499.500 en cada paso. Se trabaja en dos fases. La **fase amplia** descarta deprisa lo que está lejos, con una rejilla o un árbol de cajas. La **fase estrecha** hace la prueba exacta de las pocas parejas que quedan.',
'En una rejilla, cada objeto se apunta en su celda y solo se compara con los de su celda y las vecinas. Es una tabla hash como las del bloque de estructuras de datos.']},
{t:'La bala que atraviesa la pared',p:[
'Una bala a 300 m/s avanza 5 metros en cada paso de 1/60 de segundo. En un paso está delante de la pared y en el siguiente, detrás. Nunca han coincidido. Es el **efecto túnel**.',
'Se corrige con **detección continua**: se calcula en qué instante del paso el trayecto toca el obstáculo. Para balas es habitual no simular un cuerpo y lanzar un rayo.']}
],
formal:[
{n:'Choque de círculos',f:'|B − A|^{2} < (r_{A} + r_{B})^{2}',d:'Sin raíz. La penetración es r_{A} + r_{B} − |B − A|.'},
{n:'Choque de AABB',f:'a.izq < b.der  y  b.izq < a.der  y  a.abajo < b.arriba  y  b.abajo < a.arriba',d:'Si falla una sola condición, no se tocan.'},
{n:'Impulso',f:'j = −(1 + e)·(v_{B} − v_{A})·n / (1/m_{A} + 1/m_{B})',d:'n apunta de A a B. Solo se aplica si (v_{B} − v_{A})·n < 0, es decir, si se acercan.'},
{n:'Velocidades nuevas',f:'v_{A} ← v_{A} − (j/m_{A})·n      v_{B} ← v_{B} + (j/m_{B})·n',d:'La cantidad de movimiento total no cambia.'},
{n:'Instante de contacto con una pared',f:'t = (pared − x − r) / v_{x}',d:'Hay choque en este paso si 0 ≤ t ≤ dt.'}],
ejemplo:{t:'Una bola golpea a otra',p:[
'A está en (0, 0), radio 1, masa 1 y velocidad (5, 0). B está en (1,2, 1,6), radio 1,5, masa 2 y quieta. La restitución es 0,5.',
{pasos:[
['¿Se tocan?','Distancia 2, suma de radios 2,5. Sí, con penetración 0,5.'],
['Normal','(1,2, 1,6) / 2 = (0,6, 0,8).'],
['Velocidad relativa en la normal','(0 − 5) × 0,6 + 0 × 0,8 = −3. Se acercan.'],
['Impulso','1,5 × 3 / (1 + 0,5) = 3.'],
['A','(5, 0) − 3 × (0,6, 0,8) = (3,2, −2,4).'],
['B','1,5 × (0,6, 0,8) = (0,9, 1,2).']]}],
traza:{cab:['Magnitud','Antes','Después'],filas:[['Cantidad de movimiento en X','5','3,2 + 2 × 0,9 = 5'],['Cantidad de movimiento en Y','0','−2,4 + 2 × 1,2 = 0'],['Velocidad relativa en la normal','−3','1,5'],['Energía cinética','12,5','8 + 2,25 = 10,25']]},
fin:['La cantidad de movimiento se conserva y la velocidad de separación es la mitad de la de acercamiento, como pide la restitución. Se pierde energía porque e es menor que 1.']},
codigo:[{t:'Bolas en una caja',p:['Un mundo pequeño con gravedad, paredes, choques y una rejilla que reduce las comparaciones.'],
src:String.raw`import math

R, LADO, H = 1.0, 40.0, 1 / 60
bolas = []
for i in range(40):                       # posiciones y velocidades repetibles
    bolas.append([3 + (i % 12) * 3.0, 3 + (i // 12) * 3.0,
                  ((i * 37) % 11 - 5) * 2.0, ((i * 53) % 13 - 6) * 2.0])

def parejas_cercanas():
    celdas = {}
    for i, b in enumerate(bolas):
        celdas.setdefault((int(b[0] // (2 * R)), int(b[1] // (2 * R))), []).append(i)
    for (cx, cy), grupo in celdas.items():
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1):
                for j in celdas.get((cx + dx, cy + dy), []):
                    for i in grupo:
                        if i < j:
                            yield i, j

def paso(e=0.9):
    pruebas = choques = 0
    for b in bolas:
        b[3] -= 9.8 * H
        for eje in (0, 1):
            b[eje] += b[eje + 2] * H
            if b[eje] < R or b[eje] > LADO - R:
                b[eje] = min(max(b[eje], R), LADO - R)
                b[eje + 2] *= -e
    for i, j in parejas_cercanas():
        pruebas += 1
        a, b = bolas[i], bolas[j]
        dx, dy = b[0] - a[0], b[1] - a[1]
        d = math.hypot(dx, dy)
        if d >= 2 * R or d == 0:
            continue
        nx, ny, hueco = dx / d, dy / d, (2 * R - d) / 2
        a[0] -= nx * hueco; a[1] -= ny * hueco
        b[0] += nx * hueco; b[1] += ny * hueco
        rel = (b[2] - a[2]) * nx + (b[3] - a[3]) * ny
        if rel < 0:                       # solo si se acercan
            choques += 1
            k = -(1 + e) * rel / 2        # masas iguales a 1
            a[2] -= k * nx; a[3] -= k * ny
            b[2] += k * nx; b[3] += k * ny
    return pruebas, choques

print("segundos  pruebas/paso  choques  altura media")
for s in (0.5, 1.0, 1.5, 2.0):
    datos = [paso() for _ in range(30)]
    print(f"{s:>8} {sum(d[0] for d in datos) / 30:>13.1f} {sum(d[1] for d in datos):>8} {sum(b[1] for b in bolas) / 40:>13.2f}")
print("comparando todas las parejas serían", 40 * 39 // 2, "por paso")`,
observa:['La rejilla evita la mayoría de las pruebas y encuentra los mismos choques. Con 6.000 bolas la diferencia sería entre poder jugar y no.','Quita la condición `rel < 0` y observa la altura media. El sistema gana energía de la nada.']}],
ejercicios:[
{p:'¿Cuántas parejas hay que comprobar con 200 objetos si no hay fase amplia?',r:19900,u:'parejas',pista:'n(n − 1)/2.',sol:'200 × 199 / 2 = 19.900.',py:'print(200*199//2)'},
{p:'Un proyectil va a 90 m/s y el paso es de 1/60 s. ¿Cuántos metros avanza en cada paso?',r:1.5,u:'m',tol:0.001,pista:'Velocidad por tiempo.',sol:'90 / 60 = 1,5 m. Puede saltarse una pared de 20 cm.',py:'print(90/60)'},
{p:'Una pelota cae sobre el suelo a 8 m/s con restitución 0,6. ¿A qué velocidad sale hacia arriba?',r:4.8,tol:0.001,u:'m/s',pista:'El suelo no se mueve.',sol:'0,6 × 8 = 4,8 m/s. Alcanzará el 36 % de la altura, porque la altura va con el cuadrado.',py:'print(0.6*8)'}],
reto:{t:'Empuje mínimo entre cajas',p:['Completa `empuje(a, b)`. Cada caja es `(izquierda, abajo, ancho, alto)`. Si no se solapan, devuelve `(0, 0)`. Si se solapan, devuelve el desplazamiento más corto que hay que aplicar a `a` para sacarla de `b`, sobre un solo eje. Compara la distancia para salir por la izquierda, la derecha, abajo y arriba. En caso de empate vale la primera en ese orden. Tocarse en el borde no es solaparse.'],
plantilla:String.raw`def empuje(a, b):
    ax, ay, aw, ah = a
    bx, by, bw, bh = b
    # Comprueba el solape y compara las cuatro salidas
    return 0, 0`,
solucion:String.raw`def empuje(a, b):
    ax, ay, aw, ah = a
    bx, by, bw, bh = b
    if ax + aw <= bx or bx + bw <= ax or ay + ah <= by or by + bh <= ay:
        return 0, 0
    salidas = [(-(ax + aw - bx), 0), (bx + bw - ax, 0), (0, -(ay + ah - by)), (0, by + bh - ay)]
    return min(salidas, key=lambda s: abs(s[0]) + abs(s[1]))`,
casos:[['empuje((0, 9, 2, 2), (-5, 0, 20, 10))','(0, 1)'],['empuje((0, 0, 2, 2), (5, 5, 1, 1))','(0, 0)'],['empuje((0, 0, 2, 2), (2, 0, 2, 2))','(0, 0)'],['empuje((0, 0, 4, 4), (3, 1, 10, 2))','(-1, 0)'],['empuje((9, 2, 4, 2), (0, 0, 10, 10))','(1, 0)'],['empuje((0, 0, 4, 4), (0, 3, 4, 4))','(0, -1)']],
comentario:'El primer caso es un personaje que se ha hundido una unidad en el suelo: la salida es hacia arriba. Si justo antes tenía velocidad hacia abajo, después se pone a cero y queda apoyado.'},
practica:['Usa el motor de física que trae tu herramienta. Box2D en 2D y Jolt o PhysX en 3D resuelven apilamientos y articulaciones que cuestan años de ajustes.','Un personaje de plataformas rara vez es un cuerpo físico normal. Se programa su movimiento a mano y se usa la física solo para saber qué toca. Así el control responde como el jugador espera.','Define capas de colisión. Las balas del jugador no chocan entre sí ni con él. Se ahorran pruebas y fallos.'],
errores:[
['Mover los objetos cambiando la posición directamente','El motor no conoce su velocidad y los choques salen mal. Aplica fuerzas o velocidades.'],
['Aplicar el impulso aunque se separen','Los cuerpos se quedan pegados y tiemblan.'],
['Usar la malla del dibujo como colisionador','Es lenta y el jugador se engancha en detalles que no ve.'],
['Escalas irreales','Una caja de 100 metros cae a cámara lenta. Los motores están ajustados para metros y objetos de tamaño humano.']],
test:[
['Dos rectángulos se solapan en X y no en Y. ¿Chocan?',['Sí','No','Depende de su masa'],1,'Tienen que solaparse en los dos ejes.'],
['¿Qué hace la fase amplia?',['Descarta parejas lejanas','Calcula el punto de choque','Separa los cuerpos'],0,'Deja pocas candidatas para la prueba exacta.'],
['Una bala rápida atraviesa una pared fina. ¿Qué usas?',['Detección continua o un rayo','Círculos en lugar de rectángulos','Un rozamiento mayor'],0,'Se comprueba el trayecto completo.'],
['¿Qué se conserva siempre en el choque de dos cuerpos libres?',['La energía cinética de los dos cuerpos','La cantidad de movimiento','La velocidad de cada uno'],1,'La energía cinética solo se conserva con restitución 1.'],
['Caes sobre una plataforma. ¿Por qué el empuje es hacia arriba?',['El solape vertical es el menor','La velocidad de caída es la mayor','La plataforma no se mueve'],0,'Se elige la salida más corta.']],
fuentes:[['MDN · Detección de colisiones en 2D (inglés)','https://developer.mozilla.org/en-US/docs/Games/Techniques/2D_collision_detection'],['Box2D · Documentación de simulación (inglés)','https://box2d.org/documentation/'],['Nystrom · Game Programming Patterns, partición espacial (inglés)','https://gameprogrammingpatterns.com/spatial-partition.html']]
})

ampliar('22.10',{
minutos:60,
clave:'Un motor reúne ya resueltas las piezas del bloque: escena, dibujo, física, sonido y herramientas. La realidad virtual usa las mismas con dos imágenes, un plazo mucho más estricto y una consecuencia física: si falla, la persona se marea.',
objetivos:['Explicar qué aporta un motor y cómo organiza los objetos.','Localizar si limita la CPU o la GPU.','Relacionar latencia, fotogramas y comodidad en realidad virtual.','Elegir una herramienta según el proyecto.'],
requiere:['22.03','22.06','22.08','22.09'],
abre:['23.10'],
desarrollo:[
{t:'Lo que te ahorra un motor',p:[
'Has programado un bucle, una cámara, un rasterizador y choques. Para un juego real faltan animación, sonido, carga de archivos, mandos, menús, exportación a cinco plataformas y un editor donde trabaje alguien que no programa. Un **motor** trae todo eso.',
{tabla:{cab:['Motor','Lenguaje principal','Encaja con'],filas:[['Godot','GDScript o C#','Aprender, 2D y proyectos pequeños o medianos. Código abierto'],['Unity','C#','Móvil, 2D y 3D, y realidad virtual'],['Unreal','C++ y programación visual','3D de gran realismo y equipos grandes'],['three.js o Babylon.js','JavaScript','3D dentro de una web']]}},
'Las licencias y sus precios cambian. Léelas antes de empezar un proyecto que pienses vender.']},
{t:'Objetos hechos de piezas',p:[
'Un enemigo que vuela y dispara, una torreta que dispara y no se mueve, un pájaro que vuela y no dispara. Con herencia acabas en un laberinto. Los motores prefieren la **composición**: cada objeto es un contenedor al que se añaden **componentes**, como posición, dibujo, colisionador o arma.',
'La versión más estricta es la arquitectura **ECS**. Las entidades son números, los componentes son datos guardados juntos en memoria y los sistemas son funciones que recorren todos los objetos con ciertos componentes. Al estar seguidos, el procesador los lee muy deprisa. Compensa con miles de objetos parecidos.']},
{t:'¿Quién va lento?',p:[
'La CPU prepara un fotograma mientras la GPU pinta el anterior. Trabajan en paralelo y manda la más lenta. Si la GPU tarda 14 ms y la CPU 6, optimizar la lógica no cambiará nada.',
'Una prueba rápida: baja la resolución a la mitad. Si el juego se acelera mucho, limitaba la GPU. Si sigue igual, busca en la CPU. Después usa el analizador del motor.',
{lista:['**Descartar lo que no se ve:** lo que está fuera de la cámara o tapado.','**Nivel de detalle:** modelos sencillos a lo lejos.','**Agrupar dibujos:** cada orden de dibujo tiene un coste fijo para la CPU.','**Reutilizar objetos:** crear y destruir balas sin parar provoca tirones.']}]},
{t:'Realidad virtual: dos ojos y un cuerpo',p:[
'Se dibuja la escena dos veces, desde dos puntos separados unos 6,3 centímetros. El cerebro convierte esa diferencia en profundidad. El visor sigue la cabeza y actualiza la vista.',
'El plazo importa más que en una pantalla. Si giras la cabeza y la imagen llega tarde, el oído interno dice una cosa y los ojos otra. Suele tomarse como objetivo que entre el movimiento y la imagen pasen unos 20 ms o menos. Los visores actuales trabajan normalmente entre 72 y 120 imágenes por segundo. Cuando la aplicación no llega, el sistema gira la última imagen según la nueva posición de la cabeza para disimular.',
'Mover a la persona dentro del mundo mientras su cuerpo está quieto es la causa de mareo más habitual. Ayudan el teletransporte, los giros a saltos, oscurecer los bordes durante el movimiento y evitar aceleraciones largas. Nunca muevas la cámara por tu cuenta.',
{nota:'La tolerancia varía mucho entre personas y quien programa se acostumbra. Prueba con gente que no haya usado un visor, ofrece opciones de comodidad y permite parar en cualquier momento.'}]}
],
formal:[
{n:'Tiempo por fotograma',f:'t = máx(t_{CPU}, t_{GPU})',d:'Aproximación cuando trabajan en paralelo.'},
{n:'Píxeles por segundo en un visor',f:'2 · ancho · alto · frecuencia',d:'Muchos visores dibujan además a más resolución de la del panel para compensar la deformación de las lentes.'},
{n:'Error visual por latencia',f:'error = velocidad de giro · latencia',d:'A 100 grados por segundo y 20 ms, la imagen va 2 grados por detrás.'},
{n:'Profundidad por disparidad',f:'disparidad = f · b / z',d:'b es la separación entre ojos y z, la distancia. A lo lejos la disparidad casi desaparece y la profundidad se percibe por otras pistas.'}],
ejemplo:{t:'Adaptar un juego a un visor',p:[
'Un juego tarda 5 ms de CPU y 9 ms de GPU por imagen en una pantalla. Quieres llevarlo a un visor de 90 imágenes por segundo. Supón que cada ojo cuesta lo mismo que la pantalla.',
{pasos:[
['Plazo','1000 / 90 = 11,1 ms.'],
['GPU con dos ojos','2 × 9 = 18 ms. No cabe.'],
['CPU','Preparar los dos ojos a la vez sube de 5 a 6 ms. Cabe.'],
['Dónde actuar','Hay que recortar la GPU un 38 %: (18 − 11,1) / 18.'],
['Medidas','Quitar sombras dinámicas (−3), bajar detalle en la periferia (−3) y simplificar el agua (−1,5).']]}],
traza:{cab:['Versión','CPU','GPU','Fotograma','¿Llega a 11,1?'],filas:[['Pantalla','5','9','9','Sí'],['Visor directo','6','18','18','No, 55 por segundo'],['Sin sombras dinámicas','6','15','15','No, 67'],['Menos detalle en la periferia','6','12','12','No, 83'],['Agua simple','6','10,5','10,5','Sí, 95']]},
fin:['En las cinco filas manda la GPU. Optimizar la inteligencia de los enemigos no habría movido la cuarta columna.','Conviene dejar margen. A 10,5 ms, cualquier pico hace perder un fotograma.']},
codigo:[{t:'Componentes, sistemas y presupuesto',p:['Un motor en miniatura. Las entidades tienen solo los componentes que necesitan y el sistema de dibujo elige el detalle según la distancia.'],
src:String.raw`import math

posicion, velocidad, modelo = {}, {}, {}     # un diccionario por componente

def crear(i, pos, vel=None, triangulos=0):
    posicion[i] = list(pos)
    if vel: velocidad[i] = vel
    if triangulos: modelo[i] = triangulos

for i in range(300):
    x, z = (i * 37) % 200 - 100, (i * 91) % 220 - 20
    crear(i, (x, z), vel=(1, 0) if i % 3 == 0 else None, triangulos=8000)

def sistema_movimiento(dt):
    for i, (vx, vz) in velocidad.items():    # solo recorre lo que se mueve
        posicion[i][0] += vx * dt
        posicion[i][1] += vz * dt
    return len(velocidad)

def sistema_dibujo(recortar, detalle, fov=90):
    borde = math.tan(math.radians(fov / 2))
    dibujos = total = 0
    for i, tri in modelo.items():
        x, z = posicion[i]
        if recortar and (z <= 0.1 or abs(x) > z * borde):
            continue                         # fuera de la cámara
        d = math.hypot(x, z)
        if detalle:
            tri = tri if d < 30 else tri // 4 if d < 90 else tri // 16
        dibujos += 1
        total += tri
    return dibujos, total

print("entidades movidas:", sistema_movimiento(1 / 90), "de", len(posicion))
print("técnica                    dibujos  triángulos  GPU (2 ojos)")
for nombre, r, d in (("todo", False, False), ("solo lo visible", True, False), ("visible y con detalle", True, True)):
    n, t = sistema_dibujo(r, d)
    ms = 2 * (n * 0.01 + t / 200000)         # coste inventado para el ejemplo
    print(f"{nombre:<26} {n:>7} {t:>11} {ms:>9.1f} ms {'llega a 90' if ms <= 11.1 else 'no llega'}")

for grados_s, ms in ((100, 20), (100, 50), (300, 20)):
    print(f"giro de {grados_s} grados/s con {ms} ms: la imagen va {grados_s * ms / 1000:.0f} grados tarde")`,
observa:['Los costes por dibujo y por triángulo son inventados. En un proyecto se miden con el analizador en el visor real.','Descartar lo invisible no cambia nada en la imagen. El nivel de detalle sí, y hay que vigilar que el cambio de modelo no se note.']}],
ejercicios:[
{p:'Un visor muestra 2.000 × 2.000 píxeles por ojo a 90 imágenes por segundo. ¿Cuántos millones de píxeles por segundo son?',r:720,u:'millones',pista:'Dos ojos.',sol:'2 × 4 millones × 90 = 720 millones. Una pantalla Full HD a 60 son 124.',py:'print(2*2000*2000*90/1e6)'},
{p:'La CPU tarda 12 ms y la GPU 7 en paralelo. ¿Cuántos fotogramas completos por segundo salen, sin decimales?',r:83,pista:'Manda la más lenta.',sol:'1000 / 12 = 83,3. Aquí sí conviene optimizar la CPU.',py:'print(1000//12)'},
{p:'Giras la cabeza a 200 grados por segundo y la imagen tarda 25 ms. ¿Cuántos grados de retraso ves?',r:5,u:'grados',pista:'Velocidad por tiempo en segundos.',sol:'200 × 0,025 = 5 grados.',py:'print(200*0.025)'}],
reto:{t:'¿Qué hay que optimizar?',p:['Completa `diagnostico(cpu, gpu, frecuencia)` con tiempos en ms. Devuelve `"bien"` si el más lento cabe en 1000 / frecuencia, `"cpu"` si solo la CPU se pasa, `"gpu"` si solo se pasa la GPU y `"las dos"` si se pasan ambas.'],
plantilla:String.raw`def diagnostico(cpu, gpu, frecuencia):
    plazo = 1000 / frecuencia
    # Compara cada una con el plazo
    return ""`,
solucion:String.raw`def diagnostico(cpu, gpu, frecuencia):
    plazo = 1000 / frecuencia
    if cpu > plazo and gpu > plazo:
        return "las dos"
    if cpu > plazo:
        return "cpu"
    if gpu > plazo:
        return "gpu"
    return "bien"`,
casos:[['diagnostico(6, 18, 90)','"gpu"'],['diagnostico(6, 10.5, 90)','"bien"'],['diagnostico(12, 7, 90)','"cpu"'],['diagnostico(12, 7, 60)','"bien"'],['diagnostico(20, 20, 60)','"las dos"'],['diagnostico(10, 10, 100)','"bien"']],
comentario:'Si se pasan las dos, empieza por la más lenta. Al arreglar solo una, la otra se convierte en el nuevo límite.'},
practica:['Para el primer proyecto, termina un juego muy pequeño en vez de empezar uno grande: una pantalla, una mecánica, sonido, menú y una versión que otra persona pueda abrir.','Guarda el proyecto en Git desde el primer día y usa Git LFS para modelos y sonidos. Comprueba qué carpetas genera el motor y no las subas.','WebXR permite probar realidad virtual desde una página web, y los navegadores tienen emuladores. Sirve para aprender. La comodidad solo se juzga con un visor puesto.'],
errores:[
['Escribir un motor propio para hacer un juego','Es un gran ejercicio y un mal atajo. Decide cuál de las dos cosas quieres terminar.'],
['Optimizar sin medir','Se dedica una semana a lo que no limitaba. Mira primero si es CPU o GPU.'],
['Mover la cámara de quien lleva el visor','Un temblor o un giro automático marean en segundos.'],
['Dejar la prueba en el visor para el final','Escala, textos y ritmo se perciben de otra forma que en el monitor.']],
test:[
['Bajas la resolución y los fotogramas no cambian. ¿Qué limita?',['La CPU','La GPU','La pantalla táctil'],0,'La GPU tenía menos píxeles que pintar y no ha servido de nada.'],
['¿Qué ventaja tiene la composición sobre la herencia en un juego?',['Combinar capacidades libremente','Heredar de varias clases a la vez','Evitar los objetos con estado'],0,'Volar y disparar son piezas independientes.'],
['¿Por qué se dibuja dos veces en realidad virtual?',['Para dar a cada ojo su punto de vista','Para duplicar los fotogramas','Para compensar la distorsión de la lente'],0,'La diferencia entre las dos imágenes da sensación de profundidad.'],
['¿Qué forma de desplazarse marea menos en general?',['Una montaña rusa','El teletransporte','Giros continuos con el mando'],1,'Evita el conflicto entre lo que se ve y lo que siente el cuerpo.'],
['CPU 5 ms y GPU 9 ms en paralelo. ¿Cuánto dura el fotograma?',['14 ms','9 ms','5 ms'],1,'Manda la más lenta.']],
fuentes:[['Godot · Consejos generales de optimización','https://docs.godotengine.org/es/4.x/tutorials/performance/general_optimization.html'],['Meta · Comodidad al desplazarse en realidad virtual (inglés)','https://developers.meta.com/horizon/resources/locomotion-comfort-usability/'],['MDN · Fundamentos de WebXR (inglés)','https://developer.mozilla.org/en-US/docs/Web/API/WebXR_Device_API/Fundamentals']]
})
