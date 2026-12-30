dato('22',{
test:[
['22.01','Un enemigo mira hacia (1, 0) y ve hasta 60 grados a cada lado. El jugador está en la dirección (0, 1). ¿Lo ve?',['No, está a 90 grados','Sí, está a 45 grados','Sí, porque está cerca','No, porque está detrás'],'El producto escalar es 0, que corresponde a 90 grados. Para verlo tendría que valer al menos cos 60° = 0,5.'],
['22.01','¿Cómo obtienes un punto a tres cuartos del camino de A a B?',['A + 0,75 · (B − A)','0,75 · (A + B)','B + 0,75 · (B − A)','(A + B) / 0,75'],'Se sale de A y se avanza esa fracción de la flecha que lleva a B. Es la interpolación lineal.'],
['22.02','Escalas un modelo el doble solo en X y sus normales dejan de ser perpendiculares. ¿Qué matriz deben usar?',['La traspuesta de la inversa','La misma que los vértices','La identidad','La matriz de vista al cuadrado'],'Con una escala desigual, transformar las normales igual que los puntos las inclina mal.'],
['22.02','Una luna gira alrededor de un planeta que gira alrededor del sol. ¿Qué evita calcular su posición a mano?',['Una jerarquía en la que la luna es hija del planeta','Una cámara que siga a la luna','Una textura animada sobre el planeta','Un búfer de profundidad para cada cuerpo celeste'],'La matriz de la luna se multiplica por la del padre. Al mover el planeta, la luna le acompaña.'],
['22.03','Reduces el campo de visión de 90 a 30 grados sin mover la cámara. ¿Qué se ve?',['Menos escena y más grande','Más escena y más pequeña','Lo mismo con más brillo','Lo mismo con menos profundidad de color'],'Es un zum. Acercar la cámara daría otra perspectiva, porque cambian las distancias.'],
['22.03','Un punto queda detrás de la cámara y al proyectarlo aparece en pantalla del revés. ¿Qué paso falta?',['El recorte contra el plano cercano','El suavizado de los bordes','La lectura de la textura con mipmaps','El cálculo de la luz ambiente'],'Al dividir por una distancia negativa, el punto se refleja. El recorte quita lo que está detrás antes de dividir.'],
['22.04','Dos triángulos comparten una arista y en ella aparecen píxeles pintados dos veces. ¿Qué lo resuelve?',['Una regla que da cada borde a un solo triángulo','Dibujar un triángulo un píxel más pequeño','Pintar los dos con el mismo color','Cambiar el orden de los vértices en cada fotograma'],'Es la regla de relleno superior izquierda. Con ella no quedan huecos ni repeticiones, algo importante con transparencias.'],
['22.04','¿Por qué se descartan las caras traseras de un cubo cerrado?',['Porque nunca se ven y ahorran trabajo','Porque no tienen color asignado','Porque el búfer de profundidad no las admite','Porque sus triángulos tienen menos vértices que los demás'],'En un objeto cerrado y opaco, lo que mira hacia atrás está tapado. El sentido de los vértices dice hacia dónde mira cada cara.'],
['22.05','Una pared de 10 metros muestra un ladrillo gigante. La textura es correcta. ¿Qué ajustas?',['Las coordenadas UV para que se repita','La resolución de la imagen de la textura','El número de luces de la escena','El filtrado, de bilineal a vecino más cercano'],'Con UV de 0 a 1 la imagen se estira por toda la pared. De 0 a 10 se repite diez veces.'],
['22.05','¿Qué cambia un mapa de normales en una pared plana?',['Cómo refleja la luz, no su forma','Su silueta vista de lado','El número de triángulos','La sombra que proyecta sobre el suelo'],'Simula relieve en la iluminación. En el borde se nota que la superficie sigue siendo plana.'],
['22.06','Alejas una bombilla de 2 a 6 metros de una pared. ¿Cuánta luz recibe?',['La novena parte','La tercera parte','La mitad','La dieciseisava parte'],'La intensidad baja con el cuadrado de la distancia, y 3^{2} = 9.'],
['22.06','Un personaje tiene sombras y sus zonas oscuras son completamente negras. ¿Qué falta?',['Luz indirecta','Más brillo especular','Un exponente de Phong mayor','Una textura con más resolución'],'En la realidad la luz rebota en el entorno. La luz ambiente es la aproximación más simple.'],
['22.07','Un shader de fragmento usa un `if` y las dos ramas son caras. ¿Por qué puede costar como hacer las dos?',['Los fragmentos se procesan en grupos que van a la vez','El compilador repite el shader una vez por cada luz','La GPU no sabe evaluar condiciones','El `if` obliga a releer todas las texturas'],'Si un grupo toma caminos distintos, se ejecutan ambos y se descarta lo que no toca a cada uno.'],
['22.07','¿Qué dibuja `length(p) - 0.5` cuando se pinta donde es negativo?',['Un círculo de radio 0,5','Un cuadrado de lado 0,5','Un anillo de grosor 0,5','Una recta a distancia 0,5 del centro'],'Es la distancia con signo a un círculo: negativa dentro, cero en el borde y positiva fuera.'],
['22.08','El paso fijo es de 10 ms y el fotograma ha tardado 34. El acumulador estaba en 3. ¿Cuántos pasos se dan y qué queda?',['3 pasos y quedan 7 ms','3 pasos y quedan 4 ms','4 pasos y no queda nada','1 paso de 37 ms'],'34 + 3 = 37 ms, que son 3 pasos completos y 7 ms pendientes.'],
['22.08','Un juego en red envía solo las teclas pulsadas y cada equipo simula por su cuenta. ¿Qué condición es imprescindible?',['Que la simulación dé lo mismo en todos','Que todos tengan la misma pantalla','Que los fotogramas duren exactamente igual','Que nadie pulse dos teclas a la vez'],'Hace falta determinismo: paso fijo, mismo orden y misma semilla. Una diferencia mínima crece hasta que las partidas divergen.'],
['22.09','En una escena hay 1.000 objetos. ¿Cuántas parejas evita comprobar una rejilla si cada objeto solo se compara con unos 10 vecinos?',['Casi todas: de unas 500.000 a unas 5.000','La mitad: de 1.000 a 500','Ninguna, solo cambia el orden de las comprobaciones','Todas, porque la rejilla ya da los choques'],'1.000 · 999 / 2 = 499.500 parejas. Con 10 vecinos quedan 1.000 · 10 / 2.'],
['22.09','Una pila de cajas tiembla y se hunde poco a poco. ¿Qué causa es habitual?',['Se corrigen los solapes de una pareja y se estropean los de otra','La gravedad se aplica a cada caja por separado','Las cajas tienen demasiada masa para el suelo','El tiempo de paso es demasiado pequeño'],'Los contactos dependen unos de otros. Se repite la resolución varias veces por paso y se duermen los cuerpos quietos.'],
['22.10','Cada fotograma crea y borra 5.000 balas, y hay parones periódicos. ¿Qué técnica usas?',['Reutilizar objetos de una reserva','Dibujar las balas con menos color','Dar a cada bala su propio hilo','Aumentar la memoria de la tarjeta gráfica'],'Los parones vienen de reservar memoria y recoger la basura. Con una reserva, las balas se activan y desactivan.'],
['22.10','En realidad virtual la imagen responde 80 ms después de girar la cabeza. ¿Qué nota el usuario?',['Mareo, porque vista y oído interno no coinciden','Colores apagados en los bordes de la imagen','Que los objetos parecen más grandes','Nada, si la resolución es alta'],'Se busca una latencia de unos 20 ms o menos. Los visores corrigen la imagen con la última posición antes de mostrarla.']
],
problemas:[
{f:'22.01',p:'¿Cuánto vale el producto escalar de (2, −1, 3) y (4, 5, 1)?',r:6,sol:'8 − 5 + 3 = 6.',py:'print(2*4-1*5+3*1)'},
{f:'22.02',p:'El punto (3, 1) se escala por 2 y después se mueve (5, −4). ¿Cuánto suman sus dos coordenadas finales?',r:9,sol:'Queda (6 + 5, 2 − 4) = (11, −2), que suma 9.',py:'print(3*2+5+1*2-4)'},
{f:'22.05',p:'Una textura de 1.024 × 1.024 con 4 bytes por píxel lleva todos sus mipmaps. ¿Cuántos MiB ocupa? Redondea a dos decimales.',r:5.33,tol:0.01,u:'MiB',sol:'El nivel principal ocupa 4 MiB y los demás añaden un tercio: 5,33.',py:'t=0;n=1024\nwhile n>=1:\n    t+=n*n*4;n//=2\nprint(round(t/2**20,2))'},
{f:'22.09',p:'Un cuerpo de 2 kg a 6 m/s choca y queda pegado a otro de 4 kg parado. ¿A qué velocidad se mueven?',r:2,u:'m/s',sol:'La cantidad de movimiento es 12 y la masa conjunta 6.',py:'print(2*6/(2+4))'},
{f:'22.03',p:'Una cámara tiene un campo de visión vertical de 90 grados. ¿Cuántos metros de alto se ven a 7 metros de distancia?',r:14,u:'m',sol:'Se ve 2 · 7 · tan 45° = 14.',py:'from math import tan,radians\nprint(2*7*tan(radians(45)))'},
{f:'22.08',p:'Un objeto parte de 0 m a 4 m/s con aceleración 2 m/s^{2}. Con Euler semiimplícito (primero la velocidad y después la posición) y pasos de 0,5 s, ¿dónde está tras 2 pasos?',r:5.5,tol:0.001,u:'m',sol:'La velocidad pasa a 5 y la posición a 2,5. Después la velocidad es 6 y la posición 5,5.',py:'x=0;v=4\nfor _ in range(2):v+=2*.5;x+=v*.5\nprint(x)'}
],
programas:[
{ficha:'22.09',t:'Choque de un círculo y una caja',p:['Escribe `choca(cx, cy, r, x1, y1, x2, y2)`, que dice si un círculo de centro (cx, cy) y radio r toca una caja alineada con los ejes, con esquinas (x1, y1) y (x2, y2), donde x1 ≤ x2 e y1 ≤ y2.','Tocarse justo en el borde cuenta como choque. No uses raíces.'],plantilla:String.raw`def choca(cx, cy, r, x1, y1, x2, y2):
    return x1 <= cx <= x2 and y1 <= cy <= y2
`,solucion:String.raw`def choca(cx, cy, r, x1, y1, x2, y2):
    px = max(x1, min(cx, x2))
    py = max(y1, min(cy, y2))
    return (cx - px) ** 2 + (cy - py) ** 2 <= r * r
`,casos:[['choca(5, 5, 1, 0, 0, 10, 10)','True'],['choca(12, 5, 2, 0, 0, 10, 10)','True'],['choca(12, 12, 2, 0, 0, 10, 10)','False'],['choca(13, 14, 5, 0, 0, 10, 10)','True'],['choca(-3, 5, 2, 0, 0, 10, 10)','False'],['choca(5, 11, 1, 0, 0, 10, 10)','True']],comentario:'El punto de la caja más cercano al centro se obtiene limitando cada coordenada. En las esquinas no basta con agrandar la caja, como muestra el tercer caso.'},
{ficha:'22.04',t:'Dibujar una línea',p:['Escribe `linea(x0, y0, x1, y1)`, que devuelve la lista de píxeles de una recta entre dos puntos con enteros, incluidos los extremos.','Da tantos pasos como la mayor de las dos diferencias. En el paso i, cada coordenada es la inicial más i veces la diferencia entre el número de pasos, redondeada al entero más cercano, y los empates van hacia arriba: usa `floor(v + 0.5)`.'],plantilla:String.raw`from math import floor

def linea(x0, y0, x1, y1):
    return [(x0, y0), (x1, y1)]
`,solucion:String.raw`from math import floor

def linea(x0, y0, x1, y1):
    n = max(abs(x1 - x0), abs(y1 - y0))
    if n == 0:
        return [(x0, y0)]
    puntos = []
    for i in range(n + 1):
        x = int(floor(x0 + i * (x1 - x0) / n + 0.5))
        y = int(floor(y0 + i * (y1 - y0) / n + 0.5))
        puntos.append((x, y))
    return puntos
`,casos:[['linea(0, 0, 4, 2)','[(0, 0), (1, 1), (2, 1), (3, 2), (4, 2)]'],['linea(0, 0, 0, 3)','[(0, 0), (0, 1), (0, 2), (0, 3)]'],['linea(2, 2, 2, 2)','[(2, 2)]'],['linea(3, 0, 0, 3)','[(3, 0), (2, 1), (1, 2), (0, 3)]'],['len(linea(0, 0, 10, 3))','11']],comentario:'Avanzar por el eje más largo evita huecos. El algoritmo de Bresenham da un resultado parecido solo con sumas de enteros.'}
]})
