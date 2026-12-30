dato('13',{
test:[
['13.01','L₁ = {a, ab} y L₂ = {b, bb}. ¿Cuántas palabras distintas tiene la concatenación L₁L₂?',['3','4','2','6'],'Salen ab, abb, abb y abbb. La palabra abb se obtiene de dos formas y cuenta una vez.'],
['13.01','¿Cuál es la codificación como lenguaje del problema «¿es primo n?»?',['El conjunto de textos que representan números primos','La lista de divisores de cada número','El programa que comprueba divisores','El conjunto de todos los números'],'Preguntar si un número es primo equivale a preguntar si su texto pertenece a ese conjunto.'],
['13.02','¿Cuántos estados necesita como mínimo un autómata determinista que acepta números binarios múltiplos de 3?',['3','2','4','8'],'Basta recordar el resto entre 3 de lo leído. Al leer un bit b, el resto r pasa a (2r + b) mód 3.'],
['13.02','Tienes un autómata determinista completo para L. ¿Cómo obtienes el del complementario de L?',['Cambiando los estados finales por los no finales','Invirtiendo todas las flechas','Cambiando el estado inicial por uno final','Intercambiando los símbolos 0 y 1'],'La palabra acaba en el mismo estado y solo cambia la respuesta. Invertir flechas da las palabras al revés.'],
['13.03','Un autómata no determinista acepta las palabras cuyo tercer símbolo por el final es 1. ¿Cuántos estados necesita el determinista mínimo?',['8','4','3','16'],'Tiene que recordar los tres últimos bits, y hay 2^{3} combinaciones.'],
['13.03','Cambias finales por no finales en un autómata no determinista. ¿Por qué no da siempre el complementario?',['Una palabra puede tener ramas que aceptan y ramas que no','El autómata deja de tener estado inicial','Las flechas vacías desaparecen','El complementario nunca es regular'],'Una palabra con ramas de los dos tipos se acepta antes y después del cambio. Hay que determinizar primero.'],
['13.04','¿Qué expresión describe las palabras binarias sin dos ceros seguidos?',['(1|01)*(0|ε)','(0|1)*','(01)*','1*0*1*'],'Todo cero va seguido de un 1, salvo quizá el último.'],
['13.04','¿Por qué `^(a+)+$` puede bloquear un servidor con el texto «aaaaaaaaaaaaaaaaaaaaaaaaaaaaab»?',['El motor prueba muchísimas formas de repartir las aes','El texto no cabe en memoria','El símbolo `$` obliga a leer el texto dos veces','La expresión describe un lenguaje que no es regular'],'Con motores de vuelta atrás, el fallo final obliga a probar un número exponencial de repartos. Escribir `^a+$` lo evita.'],
['13.05','La gramática S → S + S | n genera n + n + n. ¿Cuántos árboles de derivación tiene esa palabra?',['2','1','3','6'],'Se puede agrupar primero la izquierda o primero la derecha. La gramática es ambigua.'],
['13.05','¿Qué lenguaje genera S → aSa | bSb | a | b | ε?',['Los palíndromos sobre a y b','Las palabras con tantas aes como bes','Todas las palabras sobre a y b','Las palabras de longitud par'],'Cada regla pone el mismo símbolo en los dos extremos.'],
['13.06','¿Qué debe guardar en la pila un autómata que acepta a^{n}b^{2n}?',['Dos marcas por cada a, y quitar una por cada b','Una marca por cada a, y quitar dos por cada b','Una marca por cada b, y quitar una por cada a','Solo si el número de aes es par'],'Así la pila queda vacía justo cuando hay el doble de bes. También podría quitar una marca cada dos bes.'],
['13.06','¿Por qué HTML bien anidado necesita algo más que un autómata finito?',['Porque hay que recordar todas las etiquetas abiertas','Porque las etiquetas tienen atributos','Porque el texto puede ser muy largo','Porque hay etiquetas sin cierre'],'La profundidad no tiene límite y los estados son finitos. Con una pila se comprueba que cada cierre toca.'],
['13.07','Una máquina de Turing recorre un texto de n símbolos de extremo a extremo una vez por símbolo para comprobar un palíndromo. ¿Qué orden de pasos usa?',['n^{2}','n','n log n','2^{n}'],'Son unas n idas y vueltas de longitud n. Con dos cintas bastaría un número lineal.'],
['13.07','Un lenguaje de programación nuevo dice ser «Turing completo». ¿Qué significa?',['Que puede simular cualquier máquina de Turing, sin límite de memoria','Que todos sus programas terminan','Que es tan rápido como cualquier otro','Que resuelve problemas que otros lenguajes no pueden'],'Habla de qué se puede calcular y no de velocidad. Trae consigo programas que no terminan.'],
['13.08','A y B son lenguajes decidibles. ¿Qué pasa con su intersección?',['Es decidible','Es reconocible, pero quizá no decidible','Es indecidible','Depende de si son finitos'],'Se ejecuta el decisor de A y después el de B. Los dos terminan, y se acepta si ambos aceptan.'],
['13.08','Quieres demostrar que un problema X es indecidible a partir del de la parada, P. ¿Qué hay que construir?',['Una traducción de los casos de P a casos de X','Una traducción de los casos de X a casos de P','Un programa que resuelva X','Un caso de X que tarde mucho'],'Si X se pudiera decidir, la traducción permitiría decidir P. En la otra dirección no se demuestra nada.'],
['13.09','¿Se puede decidir si un programa se detiene en menos de un millón de pasos?',['Sí, ejecutándolo un millón de pasos','No, por el problema de la parada','Solo si no tiene bucles','No, por el teorema de Rice'],'Con un límite fijo, la simulación siempre termina. El problema general no pone ese límite.'],
['13.09','Un antivirus promete detectar todos los programas dañinos sin ningún falso aviso. ¿Qué dice la teoría?',['Que es imposible en general','Que basta con ejecutar cada programa','Que es posible y muy lento','Que es posible con una lista completa'],'Saber si un programa hará algo concreto es una propiedad de su comportamiento, y el teorema de Rice la hace indecidible.'],
['13.10','Reduces en tiempo polinómico un problema X a SAT. ¿Qué has demostrado?',['Que X no es más difícil que SAT','Que X es NP-completo','Que SAT se resuelve en tiempo polinómico','Que X no está en P'],'Un resolutor de SAT serviría para X. Para probar que X es difícil hay que reducir SAT a X.'],
['13.10','Un algoritmo de 2^{n} pasos resuelve n = 40 en 20 minutos. Compras un ordenador 1.000 veces más rápido. ¿Qué tamaño resuelve en ese tiempo?',['Unos 50','Unos 40.000','Unos 80','Unos 400'],'1.000 es casi 2^{10}, así que se ganan 10 elementos. El crecimiento exponencial se come cualquier mejora de la máquina.']
],
problemas:[
{f:'13.01',p:'¿Cuántas palabras de longitud 4 hay sobre un alfabeto de 3 símbolos que no empiecen por el símbolo a?',r:54,sol:'2 opciones para el primero y 3 para los demás: 2 · 27 = 54.',py:'print(2*3**3)'},
{f:'13.02',p:'¿Cuántas palabras binarias de longitud 6 no contienen dos unos seguidos?',r:21,sol:'Cumplen f(n) = f(n − 1) + f(n − 2) con f(1) = 2 y f(2) = 3. La serie es 2, 3, 5, 8, 13, 21.',py:'print(sum("11" not in format(i,"06b") for i in range(64)))'},
{f:'13.03',p:'Un autómata no determinista tiene 6 estados. ¿Cuántos puede tener como máximo el determinista que da la construcción de subconjuntos, contando el conjunto vacío?',r:64,u:'estados',sol:'2^{6} = 64.',py:'print(2**6)'},
{f:'13.07',p:'Una máquina suma 1 en binario: va al final y, hacia atrás, cambia 1 por 0 hasta encontrar un 0, que cambia por 1. ¿Cuántos símbolos cambia con la entrada 100111?',r:4,u:'símbolos',sol:'Cambia los tres unos finales por ceros y el cero anterior por 1. Queda 101000.',py:'a=0b100111\nprint(bin(a^(a+1)).count("1"))'},
{f:'13.10',p:'Una fórmula lógica tiene 12 variables. ¿Cuántas asignaciones prueba la fuerza bruta en el peor caso?',r:4096,u:'asignaciones',sol:'2^{12} = 4.096.',py:'print(2**12)'},
{f:'13.05',p:'Con las reglas S → aSb y S → ab, ¿cuál es la longitud de la palabra que resulta de aplicar cuatro veces la primera y una la segunda?',r:10,u:'símbolos',sol:'Cada aplicación añade 2 símbolos: 5 · 2 = 10. La palabra es aaaaabbbbb.',py:'s="S"\nfor _ in range(4):s=s.replace("S","aSb")\nprint(len(s.replace("S","ab")))'}
],
programas:[
{ficha:'13.03',t:'Simular un autómata no determinista',p:['Un autómata no determinista se da como un diccionario que asocia (estado, símbolo) con una lista de estados. No tiene flechas vacías.','Escribe `acepta(flechas, inicio, finales, palabra)` llevando la cuenta de todos los estados posibles a la vez.'],plantilla:String.raw`def acepta(flechas, inicio, finales, palabra):
    return False

# Acepta si el penúltimo símbolo es 1
A = {("p", "0"): ["p"], ("p", "1"): ["p", "q"], ("q", "0"): ["r"], ("q", "1"): ["r"]}
`,solucion:String.raw`def acepta(flechas, inicio, finales, palabra):
    estados = {inicio}
    for s in palabra:
        nuevos = set()
        for e in estados:
            for d in flechas.get((e, s), []):
                nuevos.add(d)
        estados = nuevos
    for e in estados:
        if e in finales:
            return True
    return False

# Acepta si el penúltimo símbolo es 1
A = {("p", "0"): ["p"], ("p", "1"): ["p", "q"], ("q", "0"): ["r"], ("q", "1"): ["r"]}
`,casos:[['acepta(A, "p", ["r"], "0110")','True'],['acepta(A, "p", ["r"], "0101")','False'],['acepta(A, "p", ["r"], "11")','True'],['acepta(A, "p", ["r"], "1")','False'],['acepta(A, "p", ["p"], "")','True'],['acepta(A, "p", ["r"], "01" * 200 + "10")','True']],comentario:'El conjunto nunca supera el número de estados, así que el coste es lineal en la longitud. Probar rama a rama puede ser exponencial.'},
{ficha:'13.07',t:'Una máquina de Turing',p:['Las reglas asocian (estado, símbolo) con (símbolo nuevo, movimiento, estado nuevo), donde el movimiento es −1 o 1. El blanco es `_`.','Escribe `ejecutar(reglas, cinta, limite)`. Empieza en el estado `"A"` y la posición 0. Termina cuando no hay regla y devuelve la cinta sin blancos en los extremos. Si supera `limite` pasos, devuelve `None`.'],plantilla:String.raw`def ejecutar(reglas, cinta, limite):
    return cinta

# Cambia ceros por unos y unos por ceros
inv = {("A", "0"): ("1", 1, "A"), ("A", "1"): ("0", 1, "A")}
bucle = {("A", "_"): ("_", 1, "A")}
# Escribe un 1 a la izquierda
antes = {("A", "0"): ("0", -1, "A"), ("A", "_"): ("1", 1, "B")}
`,solucion:String.raw`def ejecutar(reglas, cinta, limite):
    celdas = {}
    for i, s in enumerate(cinta):
        celdas[i] = s
    pos, estado, pasos = 0, "A", 0
    while (estado, celdas.get(pos, "_")) in reglas:
        if pasos == limite:
            return None
        s, mov, estado = reglas[(estado, celdas.get(pos, "_"))]
        celdas[pos] = s
        pos += mov
        pasos += 1
    texto = "".join(celdas[i] for i in sorted(celdas))
    return texto.strip("_")

# Cambia ceros por unos y unos por ceros
inv = {("A", "0"): ("1", 1, "A"), ("A", "1"): ("0", 1, "A")}
bucle = {("A", "_"): ("_", 1, "A")}
# Escribe un 1 a la izquierda
antes = {("A", "0"): ("0", -1, "A"), ("A", "_"): ("1", 1, "B")}
`,casos:[['ejecutar(inv, "0110", 100)','"1001"'],['ejecutar(bucle, "", 50)','None'],['ejecutar(antes, "00", 100)','"100"'],['ejecutar({}, "101", 10)','"101"'],['ejecutar(inv, "000", 3)','"111"'],['ejecutar(inv, "000", 2)','None']],comentario:'Un diccionario permite posiciones negativas y una cinta sin límite. El tope de pasos es necesario porque no se puede saber de antemano si la máquina parará.'}
]})
