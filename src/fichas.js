// Idea, práctica, pregunta, opciones, índice correcto y explicación.
const fichas={
'01.01':[
'¿Qué cambia al pasar de una calculadora a un ordenador programable? La posibilidad de cambiar la secuencia de operaciones que realiza la máquina. En el siglo XIX, el diseño de la máquina analítica de Babbage ya separaba el cálculo del almacenamiento.',
'En un ordenador de programa almacenado, la memoria contiene instrucciones y datos. Imagina una máquina que lee dos precios y calcula su suma. Para obtener la media podemos añadir una instrucción que divida el resultado entre dos sin cambiar el circuito.',
'Si sustituyes 20 y 40 por 30 y 50 y mantienes la suma, ¿qué ha cambiado?', ['Los datos','El programa','El procesador'],0,'Han cambiado las entradas. La instrucción sigue siendo sumar. Para calcular la media también habría que modificar el programa.'],
'01.02':[
'El hardware incluye las piezas físicas. El software reúne los programas que indican qué hacer con ellas. El sistema operativo coordina el acceso a recursos como la memoria, la pantalla y el almacenamiento.',
'Al editar una foto, la aplicación carga datos del SSD en la RAM. La CPU o la GPU procesa los cambios. Al guardar, la aplicación pide al sistema operativo que escriba el resultado en almacenamiento persistente.',
'Si se corta la corriente, ¿qué pierde normalmente su contenido?', ['El SSD','La RAM','Una tarjeta de memoria flash'],1,'La RAM es volátil. Guardar una copia en el SSD permite recuperarla tras apagar el equipo.'],
'01.03':[
'Un bit admite dos estados, 0 y 1. Un byte agrupa ocho bits. Cada posición vale el doble que la situada a su derecha. Para leer un entero binario sin signo, suma los pesos de las posiciones activas.',
'En el laboratorio, forma 42 activando 32, 8 y 2. Después activa los ocho bits. Hay 2⁸ = 256 combinaciones y una de ellas representa el cero.',
'¿Cuál es el mayor entero sin signo de un byte?', ['128','256','255'],2,'Los pesos suman 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255.'],
'01.04':[
'Unicode asigna números a caracteres y otros elementos del texto. UTF-8 indica cómo representar esos números mediante secuencias de uno a cuatro bytes. El número de letras visibles y el tamaño de un archivo pueden diferir.',
'La palabra año contiene tres letras. En UTF-8, a y o ocupan un byte cada una. La ñ precompuesta ocupa dos. En conjunto son cuatro bytes, sin contar un posible salto de línea.',
'¿Cuántos bytes ocupa «años» en UTF-8 con la misma ñ y sin comillas?', ['4','5','6'],1,'La s añade un byte a los cuatro de año.'],
'09.01':[
'El intérprete de Python ejecuta instrucciones. En una sesión interactiva puedes probarlas de una en una. Un archivo .py sirve para guardar una secuencia y repetirla con otras entradas.',
'Guarda este ejemplo como saludo.py y ejecútalo con python3 saludo.py desde su carpeta. Las comillas delimitan texto. Fuera de ellas, Python evalúa la expresión antes de mostrarla.',
'¿Qué muestra print("2 + 3")?', ['5','2 + 3','23'],1,'Las comillas convierten el contenido en texto literal.', 'print("Hola")\nprint(2 + 3)'],
'09.02':[
'Una variable es un nombre asociado a un valor. Al ejecutar una asignación, Python evalúa la expresión de la derecha y vincula el resultado al nombre de la izquierda. El tipo del valor determina qué operaciones admite.',
'La distancia de dos vueltas de 12 km se puede calcular multiplicando enteros. Prueba a sustituir 12 por "12". En Python, multiplicar una cadena por dos repite el texto.',
'¿Qué produce "12" * 2?', ['24','1212 como texto','Un error'],1,'El operador * repite la cadena. Para calcular una distancia numérica usa int("12") antes de multiplicar.', 'km = 12\nvueltas = 2\nprint(km * vueltas)'],
'09.03':[
'Los operadores combinan valores. La multiplicación y la división tienen prioridad sobre la suma. Los paréntesis permiten decidir qué cálculo se hace primero.',
'Para calcular una media, suma primero todas las observaciones y divide después por su número. Compara los dos resultados del ejemplo.',
'¿Cuánto vale 10 + 20 / 2 en Python?', ['20.0','15.0','30'],0,'Python divide 20 entre 2 antes de sumar 10.', 'print((10 + 20) / 2)\nprint(10 + 20 / 2)'],
'09.04':[
'Una condición produce un valor verdadero o falso. Python ejecuta el bloque indentado de if cuando la condición se cumple. Si falla, puede evaluar otra condición con elif o pasar a else.',
'Para evitar una división por cero, comprueba el tiempo antes de calcular la velocidad media. Prueba con un tiempo igual a cero y con otro negativo.',
'¿Qué ocurre si horas vale 0?', ['Se imprime 0','Se divide entre cero','Se pide un tiempo positivo'],2,'La condición horas > 0 es falsa y solo se ejecuta el bloque else.', 'horas = 2\nif horas > 0:\n    print(60 / horas)\nelse:\n    print("Indica un tiempo positivo")'],
'09.05':[
'Un bucle for recorre una secuencia. En cada vuelta, el nombre que sigue a for toma el valor del siguiente elemento. Una variable acumuladora permite conservar el resultado parcial.',
'Sigue el valor de total después de cada tramo. Empieza en cero y pasa por 4, 10 y 13. Si inicializas total dentro del bucle, cada vuelta borra lo acumulado.',
'¿Qué imprime el ejemplo si la lista está vacía?', ['0','3','Nada'],0,'El bucle no ejecuta ninguna vuelta. El print está fuera y muestra el valor inicial.', 'total = 0\nfor km in [4, 6, 3]:\n    total += km\nprint(total)'],
'09.06':[
'Una función agrupa instrucciones y recibe entradas mediante parámetros. Los nombres definidos dentro suelen tener alcance local. return termina la llamada y entrega un resultado que puedes usar en otro cálculo.',
'La función del ejemplo recibe distancia y tiempo. Llama dos veces a la función con distintos recorridos y compara los resultados. Como ampliación, comprueba que las horas sean positivas antes de dividir.',
'¿Qué devuelve velocidad(45, 1.5)?', ['67.5','30.0','45'],1,'La distancia se divide por el tiempo. return entrega 30.0 al código que llamó a la función.', 'def velocidad(km, horas):\n    return km / horas\n\nprint(velocidad(60, 2))']
}

Object.assign(fichas,{
'01.05':[
'Una imagen de mapa de bits divide el espacio en píxeles. En RGB de 24 bits, cada píxel reserva un byte para cada canal de color. En audio digital se divide el tiempo en muestras. La frecuencia de muestreo indica cuántas se toman por segundo y por canal.',
'Calcula el tamaño sin compresión ni cabeceras de una foto de 100 × 50 píxeles RGB. Son 5.000 píxeles por 3 bytes, es decir, 15.000 bytes. En audio mono a 8.000 muestras por segundo y 16 bits por muestra, un segundo ocupa 16.000 bytes.',
'¿Cuánto ocupa ese segundo de audio si pasa a estéreo con dos canales?', ['8.000 bytes','16.000 bytes','32.000 bytes'],2,'Cada canal aporta 8.000 muestras de 2 bytes. Con dos canales duplicamos los 16.000 bytes originales.'],
'01.06':[
'El formato define cómo interpretar los bytes. La extensión del nombre sirve de pista para elegir una aplicación. Un archivo CSV suele organizar texto en filas y columnas, mientras que un PNG representa una imagen con una estructura binaria.',
'Escribe en texto plano una primera línea con dia,km y una segunda con lunes,12. Guarda el resultado como ruta.csv y ábrelo en una hoja de cálculo con la coma como separador. Observa qué ocurre al elegir el punto y coma.',
'Si cambias el nombre de ruta.csv a ruta.png, ¿qué pasa con los datos?', ['Siguen teniendo formato CSV','Se genera una imagen','Se comprimen'],0,'Renombrar solo modifica el nombre. Convertir exige leer el formato inicial y escribir el de destino.'],
'01.07':[
'Abstraer consiste en seleccionar los detalles que importan para una tarea. Una aplicación de rutas puede representar cada cruce con un identificador y cada calle con su duración estimada. Así puede comparar trayectos sin dibujar edificios.',
'Diseña dos modelos del mismo trayecto. Para minimizar el tiempo, anota los minutos de cada tramo. Para buscar una ruta ciclista suave, añade pendiente y superficie. Comprueba qué decisiones cambian al introducir esos datos.',
'¿Qué dato necesita un modelo que minimiza únicamente la distancia?', ['El color de las fachadas','La longitud de los tramos','El nombre del barrio'],1,'La longitud permite sumar las distancias de cada opción y elegir la menor.'],
'01.08':[
'Descomponer un problema significa dividirlo en tareas con entradas y salidas claras. Para calcular la velocidad media de una ruta podemos separar la lectura de los tramos, la validación de tiempos, el cálculo y la presentación.',
'Prueba el cálculo por separado con dos tramos de 10 km. Si duran 30 y 60 minutos, la media es 20 km divididos por 1,5 horas, unos 13,33 km/h. La media simple de las dos velocidades daría 15 km/h y distorsionaría el resultado.',
'¿Qué prueba aísla mejor un fallo del cálculo?', ['Cambiar el formato del archivo','Rediseñar la pantalla','Pasar distancias y tiempos conocidos directamente a la función'],2,'Las entradas conocidas eliminan la lectura y la presentación como posibles causas del fallo.'],
'01.09':[
'El pseudocódigo describe un algoritmo con instrucciones legibles antes de elegir un lenguaje. Conviene precisar las entradas, el resultado y los casos límite. Una prueba de escritorio sigue a mano el valor de cada variable.',
'Busca el mayor de 8, 3 y 12. Si la lista está vacía, informa de ello y termina. En otro caso, guarda el primer valor como mayor. Recorre el resto y sustituye mayor solo cuando el nuevo valor lo supere. El registro queda en 8, 8 y 12.',
'¿Qué problema tiene iniciar mayor en cero con la lista −5, −2?', ['Devuelve 0 aunque no aparece en la lista','Devuelve −5','Recorre la lista dos veces'],0,'Ambos números son menores que cero. Iniciar con el primer elemento permite obtener −2.'],
'01.10':[
'El diseño de una aplicación afecta a quién puede utilizarla y a qué datos quedan expuestos. Una ruta GPS pública puede revelar el domicilio de una persona. Un gráfico que distingue series solo por color puede resultar difícil de interpretar.',
'Diseña una ficha pública de entrenamiento cuyo objetivo sea comparar tiempos. Conserva duración y distancia, omite la ubicación exacta y acompaña el gráfico con una tabla. Recorre los controles con el teclado y comprueba que ves el foco.',
'¿Cómo comunicarías un error además de colorear un campo?', ['Con otro tono de rojo','Con un mensaje asociado al campo que explique cómo corregirlo','Con un borde más fino'],1,'El texto explica la causa y la solución. Asociarlo al campo permite que las tecnologías de asistencia lo identifiquen.'],
'09.07':[
'Una lista conserva el orden y admite repeticiones. Sus índices empiezan en cero. Un diccionario asocia claves únicas a valores. Al asignar otra vez la misma clave, sustituyes el valor anterior.',
'Añade otro tramo con append y observa cómo cambia la suma. Después cambia el nombre de la ruta sin tocar la lista de distancias.',
'¿Qué devuelve [4, 6, 3][1]?', ['4','6','3'],1,'El primer elemento está en el índice 0. El índice 1 señala el segundo.', 'ruta = {"nombre": "Sierra", "km": [4, 6, 3]}\nruta["km"].append(7)\nprint(ruta["nombre"], sum(ruta["km"]))'],
'09.08':[
'Una función recursiva se llama a sí misma con un problema más pequeño. El caso base da una respuesta directa. Cada llamada queda a la espera de la siguiente y consume espacio en la pila.',
'Para enteros no negativos, suma(3) se desarrolla como 3 + 2 + 1 + 0. Prueba con 0 y 5. Piensa qué validación añadirías para impedir que una entrada negativa se aleje del caso base.',
'¿Qué devuelve suma(4)?', ['4','6','10'],2,'4 + suma(3) vale 4 + 6. El caso base aporta cero.', 'def suma(n):\n    if n == 0:\n        return 0\n    return n + suma(n - 1)\n\nprint(suma(3))'],
'09.09':[
'En Python, with open("ruta.txt", encoding="utf-8") as archivo abre un archivo para leer y lo cierra al salir del bloque. El modo "w" escribe reemplazando el contenido y "a" añade al final. Para practicar en el navegador usaremos texto en memoria.',
'El ejemplo simula el contenido de un archivo con una distancia por línea. splitlines separa las filas y la conversión a entero permite sumarlas. Añade una línea en blanco y comprueba cómo actúa el filtro.',
'¿Qué modo permite añadir una línea conservando las anteriores?', ['"a"','"w"','"r"'],0,'El modo a añade al final. El modo w trunca el archivo y r solo permite leer.', 'texto = "4\\n6\\n3"\ntotal = 0\nfor linea in texto.splitlines():\n    if linea.strip():\n        total += int(linea)\nprint(total)'],
'09.10':[
'Una excepción interrumpe el flujo normal. Para depurar, identifica el tipo de error, localiza la línea y reproduce el problema con la entrada más pequeña posible. Captura solo los errores que puedas gestionar.',
'Cambia la segunda entrada por "0" y después por "2". Observa cómo se distinguen una conversión fallida, una división por cero y una operación válida.',
'¿Qué excepción produce int("dos")?', ['ZeroDivisionError','ValueError','IndexError'],1,'La cadena tiene un formato que int no puede convertir. La división todavía no se ha ejecutado.', 'for dato in ["3", "dos", "0"]:\n    try:\n        print(60 / int(dato))\n    except ValueError:\n        print("Escribe un entero")\n    except ZeroDivisionError:\n        print("El divisor debe ser distinto de cero")']
})

Object.assign(fichas,{
'12.01':[
'El coste temporal cuenta operaciones en función del tamaño de la entrada. El coste espacial mide memoria. Al hablar de espacio auxiliar se excluye la entrada y se especifica si se cuenta la salida.',
'Para sumar n distancias puedes recorrer la lista con un acumulador o guardar todas las sumas parciales en otra lista. Ambos métodos leen n datos. El segundo reserva n posiciones aunque solo necesites el total.',
'Si duplicas la longitud de la lista, ¿cuántas sumas realiza el acumulador iniciado a cero?', ['Las mismas','El doble','El cuadrado'],1,'Se hace una suma por distancia. El número de acumuladores sigue siendo uno.'],
'12.02':[
'Big O expresa una cota superior del crecimiento a partir de cierto tamaño, ignorando factores constantes. Para 3n + 4 operaciones, cuando n es al menos 1, se cumple 3n + 4 ≤ 7n. Por eso el coste está en O(n).',
'Compara recorrer una lista una vez con recorrerla entera por cada elemento. Con 10 elementos son 10 frente a 100 visitas. Con 20 son 20 frente a 400.',
'¿Cuál es la cota más ajustada de estas tres para 2n² + 3n?', ['O(n)','O(n³)','O(n²)'],2,'Para n ≥ 1, la expresión está entre 2n² y 5n². La cota cúbica es válida pero menos precisa.'],
'12.03':[
'La búsqueda binaria compara el objetivo con el elemento central de una secuencia ordenada. Si el objetivo es mayor, descarta el centro y la parte izquierda. En un array cada paso reduce aproximadamente a la mitad el intervalo pendiente.',
'Busca 13 en la lista del ejemplo. Anota los índices izquierdo y derecho después de cada comparación. Después busca 12 y observa cuándo el intervalo queda vacío.',
'¿Qué condición permite descartar una mitad por el valor central?', ['La lista está ordenada según la comparación usada','Tiene longitud par','No contiene repetidos'],0,'El orden garantiza que los elementos descartados tampoco pueden ser el objetivo.', 'datos = [2, 5, 7, 9, 11, 13, 18]\nobjetivo = 13\ni, j = 0, len(datos) - 1\nwhile i <= j:\n    m = (i + j) // 2\n    print(i, j, datos[m])\n    if datos[m] == objetivo:\n        print("Encontrado", m)\n        break\n    if datos[m] < objetivo:\n        i = m + 1\n    else:\n        j = m - 1\nelse:\n    print("Ausente")'],
'12.04':[
'Burbuja compara vecinos y los intercambia si están invertidos. Selección recorre la parte pendiente, busca el mínimo y lo coloca en la primera posición libre. Ambos pueden requerir un número cuadrático de comparaciones.',
'Ordena los ocho valores del simulador con ambos métodos. Anota por separado comparaciones e intercambios. En selección se hacen 7 + 6 + 5 + 4 + 3 + 2 + 1 comparaciones aunque los datos ya estén ordenados.',
'¿Cuántas comparaciones hace selección con ocho elementos?', ['7','28','64'],1,'Cada pasada reduce en uno la parte pendiente. La suma de los siete primeros enteros positivos es 28.'],
'12.05':[
'La ordenación por mezcla divide la entrada en mitades, las ordena y fusiona los resultados tomando cada vez el menor de los dos primeros valores disponibles. En arrays suele requerir memoria auxiliar lineal y tiempo O(n log n).',
'Fusiona [2, 8] con [3, 5]. Salen 2, 3, 5 y por último 8. En ordenación rápida se elige un pivote y se separan los elementos según su relación con él. Si el pivote deja siempre un lado vacío y el otro con n − 1 elementos, el coste puede ser cuadrático.',
'¿Qué valor sale segundo al fusionar [1, 9] y [4, 6]?', ['9','6','4'],2,'Después del 1, las cabeceras disponibles son 9 y 4. Se elige 4.'],
'12.06':[
'BFS explora por niveles con una cola. DFS profundiza por una rama antes de retroceder y puede usar una pila. En ambos casos conviene registrar los vértices visitados para evitar ciclos.',
'Dibuja A conectado con B y C, y B con D. Empezando en A y eligiendo B antes que C, BFS visita A, B, C, D. Un DFS recursivo visita A, B, D, C.',
'¿Qué recorrido da la distancia mínima en número de aristas desde A en un grafo sin pesos?', ['BFS','DFS siempre','Cualquiera aunque ignore los visitados'],0,'BFS descubre primero los vértices a una arista, después a dos y así sucesivamente.'],
'12.07':[
'Dijkstra prioriza la menor distancia acumulada desde el origen y requiere pesos no negativos. A* añade una estimación del coste restante. Una heurística consistente que vale cero en la meta permite cerrar vértices sin volver a abrirlos.',
'De A a C hay una vía de coste 9. Pasar por B cuesta 3 hasta B y 4 más hasta C. Al explorar B, actualiza el coste provisional de C de 9 a 7. La ruta con menos tramos puede ser más cara.',
'¿Qué ocurre si la estimación de A* vale cero en todos los vértices?', ['Ignora los pesos','Prioriza como Dijkstra','Visita primero la meta'],1,'La prioridad se reduce al coste acumulado. Los empates pueden resolverse en distinto orden.'],
'12.08':[
'Un algoritmo voraz toma en cada paso la decisión local que parece mejor. Para garantizar un óptimo global hace falta justificar por qué esa elección conserva alguna solución óptima.',
'Forma 6 con monedas de 1, 3 y 4. Elegir siempre la mayor que cabe produce 4 + 1 + 1. Compara ese resultado con 3 + 3.',
'¿Qué demuestra el ejemplo?', ['El método siempre es óptimo','No se puede formar 6','La elección local puede necesitar más monedas'],2,'Dos monedas bastan, pero el primer paso voraz obliga a utilizar tres. Un contraejemplo invalida la garantía general.'],
'12.09':[
'La programación dinámica reutiliza respuestas de subproblemas que se repiten. Para el cambio de monedas, guarda el mínimo necesario para cada cantidad desde cero. Para cada moneda válida, considera una moneda más la mejor solución del importe restante.',
'Con monedas 1, 3 y 4, completa la tabla hasta 6. Para 6 hay tres candidatos. Compara 1 + coste[5], 1 + coste[3] y 1 + coste[2].',
'¿Cuál es el coste base para formar cero?', ['0','1','El número de monedas disponibles'],0,'La solución vacía usa cero monedas. Esa base permite calcular el resto en orden creciente.', 'coste = [0]\nfor n in range(1, 7):\n    candidatos = []\n    for moneda in [1, 3, 4]:\n        if moneda <= n:\n            candidatos.append(1 + coste[n - moneda])\n    coste.append(min(candidatos))\nprint(coste)'],
'12.10':[
'La vuelta atrás explora decisiones parciales. Si una rama ya incumple una condición que ninguna decisión futura puede corregir, se abandona. Al retornar se deshace la última elección y se prueba otra.',
'Busca subconjuntos de [2, 3, 5] que sumen 5. Con 2 y 3 ya has llegado. Con 2 y 5 te has pasado y puedes descartar la rama porque todos los valores pendientes son positivos. Otra solución es elegir solo 5.',
'¿Qué cambio impediría podar siempre que se supere la suma objetivo?', ['Ordenar los números','Admitir valores negativos pendientes','Usar una pila'],1,'Un valor negativo puede reducir la suma parcial y recuperar una rama que parecía inviable.']
})
