// Bloque 24 · Tecnologías emergentes
ampliar('24.01',{
minutos:60,
clave:'Un qubit se describe con dos números, uno para cada resultado posible. Al medirlo obtienes 0 o 1, con una probabilidad que sale de sus cuadrados. Lo que lo distingue de una moneda es que esos números pueden ser negativos y anularse.',
objetivos:['Leer un estado y calcular sus probabilidades.','Explicar qué cambia al medir.','Aplicar una puerta sobre un qubit.','Desmontar la idea de que un qubit prueba todas las respuestas.'],
requiere:['02.03','04.02'],
abre:['24.02'],
desarrollo:[
{t:'Dos números en lugar de uno',p:[
'Un bit vale 0 o 1. Un **qubit** se describe con dos **amplitudes**, a para el 0 y b para el 1. Se escribe a|0⟩ + b|1⟩. Los símbolos raros solo son etiquetas: |0⟩ es «el estado que siempre da 0».',
'Cuando mides, sale 0 con probabilidad a^{2} y 1 con probabilidad b^{2}. Como tiene que salir algo, los dos cuadrados suman 1. En general las amplitudes son números complejos y se usa el cuadrado de su tamaño. Con números reales, incluidos los negativos, ya se entiende casi todo.',
'Un estado con las dos amplitudes distintas de cero está en **superposición**.']},
{t:'¿No es una moneda tapada?',p:[
'Una moneda bajo un vaso es cara o cruz aunque no la veas. Con un qubit la comparación falla, y se puede comprobar.',
'La puerta de **Hadamard**, H, convierte |0⟩ en una superposición a partes iguales. Si mides, sale mitad y mitad. Lanzar una moneda haría lo mismo. Ahora aplica H otra vez sin medir en medio. Lanzar dos veces una moneda sigue siendo mitad y mitad. Con el qubit obtienes 0 siempre.',
'¿Por qué? H reparte amplitud positiva y negativa hacia el 1. En la segunda aplicación, los dos caminos que llevan a 1 tienen signos opuestos y se cancelan. Los que llevan a 0 se suman. Es la **interferencia**, la misma que forma zonas de silencio entre dos altavoces.',
'Las probabilidades nunca son negativas y no pueden anularse. Las amplitudes sí. Ahí está la diferencia.']},
{t:'Medir cambia el estado',p:[
'Si mides y sale 1, el qubit queda en |1⟩. Volver a medir da 1. La información sobre a y b se ha perdido. De una sola medida no se pueden sacar las amplitudes. Hay que preparar el mismo estado muchas veces y contar.',
'Tampoco se puede copiar un estado desconocido. Lo prohíbe el **teorema de no clonación**. En eso se apoya el reparto cuántico de claves: quien espía tiene que medir, y al medir deja huella.']},
{t:'Lo que no hace',p:[
'Con 10 qubits hay 1.024 amplitudes. De ahí sale la frase «prueba 1.024 respuestas a la vez». Está incompleta. Al medir obtienes un único resultado de 10 bits, al azar. Un algoritmo cuántico tiene que conseguir que las respuestas malas se cancelen antes de medir, y eso solo se sabe hacer para algunos problemas.',
{nota:'El simulador de esta ficha te deja aplicar puertas a un qubit y ver sus probabilidades. Prueba H, después Z y después H. Z no cambia ninguna probabilidad por sí sola y sin embargo el resultado final pasa a ser 1.'}]}
],
formal:[
{n:'Estado y normalización',f:'|ψ⟩ = a|0⟩ + b|1⟩,   |a|^{2} + |b|^{2} = 1',d:'|a|^{2} es la probabilidad de medir 0.'},
{n:'Hadamard',f:'H = 1/√2 · [1 1; 1 −1]',d:'Aplicada dos veces, deja el estado como estaba.'},
{n:'Puertas X y Z',f:'X = [0 1; 1 0]      Z = [1 0; 0 −1]',d:'X intercambia las amplitudes. Z cambia el signo de la del 1.'},
{n:'Esfera de Bloch',f:'|ψ⟩ = cos(θ/2)|0⟩ + e^{iφ}·sen(θ/2)|1⟩',d:'Un punto de una esfera. θ decide las probabilidades y φ la fase.'},
{n:'Error al estimar',f:'σ = √(p(1 − p) / n)',d:'Con n medidas. Para reducir el error a la mitad hacen falta cuatro veces más.'}],
ejemplo:{t:'Una puerta sobre un estado',p:[
'El qubit está en 0,6|0⟩ + 0,8|1⟩. Las probabilidades son 0,36 y 0,64. Aplicamos H.',
{pasos:[
['Nueva amplitud del 0','(0,6 + 0,8) / √2 = 0,990.'],
['Nueva amplitud del 1','(0,6 − 0,8) / √2 = −0,141.'],
['Probabilidades','0,98 y 0,02. Suman 1.']]}],
traza:{cab:['Estado inicial','Prob. de 1','Tras H','Prob. de 1 tras H'],filas:[['(1, 0)','0','(0,707, 0,707)','0,5'],['(0,707, 0,707)','0,5','(1, 0)','0'],['(0,707, −0,707)','0,5','(0, 1)','1'],['(0,6, 0,8)','0,64','(0,990, −0,141)','0,02']]},
fin:['La segunda y la tercera fila tienen idénticas probabilidades antes de H y resultados opuestos después. El signo no se ve al medir y decide lo que ocurre a continuación.']},
codigo:[{t:'Una moneda y un qubit',p:['Se aplica dos veces la misma operación a una moneda, a un qubit y a un qubit que se mide por el camino.'],
src:String.raw`import math

semilla = 77
def azar():
    global semilla
    semilla = (semilla * 16807) % 2147483647
    return semilla / 2147483647

R = 1 / math.sqrt(2)
def H(q): return (R * (q[0] + q[1]), R * (q[0] - q[1]))
def Z(q): return (q[0], -q[1])

def medir(q):
    uno = azar() < q[1] ** 2
    return (1, (0, 1)) if uno else (0, (1, 0))     # resultado y estado que queda

def repetir(experimento, veces=2000):
    return sum(experimento() for _ in range(veces)) / veces

def moneda():
    cara = 0
    for _ in range(2):
        cara = int(azar() < 0.5)
    return cara

def dos_h(): return medir(H(H((1, 0))))[0]
def h_z_h(): return medir(H(Z(H((1, 0)))))[0]
def h_medir_h():
    _, q = medir(H((1, 0)))                         # alguien mira a mitad
    return medir(H(q))[0]

print("fracción de unos en 2000 repeticiones")
for nombre, f in (("moneda dos veces", moneda), ("H, H", dos_h), ("H, Z, H", h_z_h), ("H, medir, H", h_medir_h)):
    print(f"  {nombre:<18} {repetir(f):.3f}")

print("estimar p = 0.64 con distintas repeticiones")
q = (0.6, 0.8)
for n in (10, 100, 1000, 10000):
    p = repetir(lambda: medir(q)[0], n)
    print(f"  {n:>6} medidas: {p:.3f}  error típico {math.sqrt(0.64 * 0.36 / n):.3f}")`,
observa:['Medir a mitad destruye la interferencia y el qubit se comporta como la moneda.','Z no altera ninguna probabilidad en el momento en que se aplica. Aun así cambia el resultado final de 0 a 1.']}],
ejercicios:[
{p:'Un qubit tiene amplitudes 0,8 y −0,6. ¿Con qué probabilidad mides 1?',r:0.36,tol:0.001,pista:'El cuadrado de −0,6.',sol:'0,36. El signo desaparece al elevar al cuadrado.',py:'print(round((-0.6)**2,4))'},
{p:'¿Cuántas amplitudes describen un sistema de 12 qubits?',r:4096,pista:'2^{12}.',sol:'4.096.',py:'print(2**12)'},
{p:'La amplitud del 0 es 0,28 y la del 1 es positiva. ¿Cuánto vale la del 1?',r:0.96,tol:0.001,pista:'Los cuadrados suman 1.',sol:'√(1 − 0,0784) = √0,9216 = 0,96.',py:'import math\nprint(round(math.sqrt(1-0.28**2),4))'}],
reto:{t:'Aplicar una secuencia de puertas',p:['Completa `prob_uno(puertas)`. El qubit empieza en |0⟩. `puertas` es una cadena con las letras H, X y Z, que se aplican de izquierda a derecha. Devuelve la probabilidad de medir 1, redondeada a 3 decimales.'],
plantilla:String.raw`import math

def prob_uno(puertas):
    a, b = 1.0, 0.0
    for p in puertas:
        # Actualiza a y b según la puerta
        pass
    return round(b * b, 3)`,
solucion:String.raw`import math

def prob_uno(puertas):
    a, b = 1.0, 0.0
    r = 1 / math.sqrt(2)
    for p in puertas:
        if p == "H":
            a, b = r * (a + b), r * (a - b)
        elif p == "X":
            a, b = b, a
        elif p == "Z":
            b = -b
    return round(b * b, 3)`,
casos:[['prob_uno("")','0'],['prob_uno("X")','1'],['prob_uno("H")','0.5'],['prob_uno("HH")','0'],['prob_uno("HZH")','1'],['prob_uno("XZX")','0'],['prob_uno("HXH")','0']],
comentario:'HZH hace lo mismo que X. En «HXH», X intercambia dos amplitudes iguales y no cambia nada.'},
practica:['Hay ordenadores cuánticos reales accesibles por Internet con cuota gratuita. Un primer experimento útil es aplicar H dos veces y ver que no siempre sale 0: esa diferencia es el ruido del aparato.','Un qubit físico puede ser un circuito superconductor, un ion atrapado, un átomo o un fotón. Las matemáticas de esta ficha son las mismas para todos.','Cuando leas una noticia, busca qué se ha medido, contra qué ordenador clásico se compara y si el problema sirve para algo.'],
errores:[
['«El qubit es 0 y 1 a la vez»','Es una abreviatura. Está en un estado descrito por dos amplitudes, y una medida da un solo valor.'],
['Sumar probabilidades de caminos','Se suman las amplitudes y después se eleva al cuadrado.'],
['Olvidar el signo porque no afecta a la medida','Afecta a lo que ocurra después.'],
['Pensar que el ordenador cuántico sustituirá al tuyo','Es útil para tareas concretas y necesita un ordenador clásico al lado.']],
test:[
['¿Qué da la probabilidad de medir 1?',['La amplitud del 1, sin elevar','El cuadrado del tamaño de la amplitud del 1','La amplitud del 1 entre la suma de las dos'],1,'Y los dos cuadrados suman 1.'],
['Aplicas H dos veces a |0⟩ sin medir en medio. ¿Qué sale?',['0 siempre','Mitad y mitad','1 siempre'],0,'Los caminos hacia el 1 se cancelan.'],
['Mides y sale 1. ¿Qué da otra medida inmediata?',['1','Mitad y mitad','0'],0,'El estado ha quedado en |1⟩.'],
['¿Qué puede ocurrir con amplitudes y no con probabilidades?',['Que se cancelen','Que sumen 1','Que sean menores que 1'],0,'Pueden tener signos opuestos.'],
['¿Cuántos bits obtienes al medir 10 qubits?',['10','1.024','2'],0,'Un único resultado de 10 bits.']],
fuentes:[['IBM Quantum Learning · Fundamentos de información cuántica (inglés)','https://quantum.cloud.ibm.com/learning/courses/basics-of-quantum-information'],['IBM Quantum Learning · Bits, puertas y circuitos (inglés)','https://quantum.cloud.ibm.com/learning/en/courses/utility-scale-quantum-computing/bits-gates-and-circuits'],['Wikipedia · Cúbit','https://es.wikipedia.org/wiki/C%C3%BAbit']]
})

ampliar('24.02',{
minutos:65,
clave:'Un circuito cuántico es una lista de puertas aplicadas en orden. Con dos ingredientes, una puerta que crea superposición y otra que enlaza qubits, ya aparecen efectos que ninguna pareja de monedas puede imitar.',
objetivos:['Escribir el estado de dos o más qubits.','Seguir un circuito a mano.','Construir un par entrelazado y decir qué permite.','Explicar la idea de Grover con cuatro opciones.'],
requiere:['02.03','05.05','24.01'],
abre:['24.03'],
desarrollo:[
{t:'Dos qubits, cuatro amplitudes',p:[
'Con dos qubits hay cuatro resultados: 00, 01, 10 y 11. El estado lleva una amplitud para cada uno, y los cuatro cuadrados suman 1. Con tres son ocho.',
'Si los qubits son independientes, cada amplitud es un producto. Con el primero en (0,6, 0,8) y el segundo en (1, 0), la de 10 vale 0,8 × 1.',
{nota:'Aquí el primer qubit es el de la izquierda. Qiskit, la herramienta de IBM, los numera al revés: el qubit 0 es el de la derecha. Es la confusión más habitual al comparar resultados.'}]},
{t:'Las puertas son reversibles',p:[
'Una puerta AND recibe dos bits y devuelve uno. Con el resultado 0 no puedes saber qué entró. Las puertas cuánticas no pierden información: tienen tantas salidas como entradas y se pueden deshacer.',
'La puerta más importante de dos qubits es **CNOT**. Si el primero, el **control**, es 1, invierte el segundo, el **objetivo**. Si es 0, no hace nada. En la lista de amplitudes intercambia la de 10 y la de 11.',
{tabla:{cab:['Entrada','Salida de CNOT'],filas:[['00','00'],['01','01'],['10','11'],['11','10']]}}]},
{t:'Entrelazar',p:[
'Aplica H al primer qubit y después CNOT. Partiendo de 00 obtienes (|00⟩ + |11⟩)/√2, el **estado de Bell**. Al medir sale 00 o 11, mitad y mitad. Nunca 01 ni 10.',
'¿Dos guantes en dos cajas? También coinciden siempre. La diferencia aparece cuando cada persona elige entre varias maneras de medir. Las coincidencias superan entonces el máximo que permitiría cualquier acuerdo previo. Se ha comprobado en laboratorio muchas veces.',
'No sirve para enviar mensajes más rápido que la luz. Cada persona ve ceros y unos al azar. El patrón solo aparece al juntar las dos listas, y para eso hay que comunicarse por un medio normal.']},
{t:'Usar la interferencia: Grover',p:[
'Tienes cuatro cajas y una contiene el premio. Un **oráculo** sabe reconocerla. A ciegas necesitas de media más de dos intentos. El algoritmo de **Grover** la encuentra con una sola consulta:',
{pasos:[['Reparte','H en los dos qubits: las cuatro amplitudes valen 0,5.'],['Marca','El oráculo cambia el signo de la correcta: −0,5.'],['Refleja','Cada amplitud se sustituye por el doble de la media menos ella.']]},
'La media es (0,5 + 0,5 + 0,5 − 0,5)/4 = 0,25. Las que no son pasan a 0,5 − 0,5 = 0. La marcada pasa a 0,5 + 0,5 = 1. Ha ganado toda la probabilidad.',
'Con N opciones hacen falta unas 0,79·√N vueltas. Es una mejora cuadrática. Para un millón, unas 785 en lugar de medio millón. Es útil y no es magia: una clave de 128 bits sigue pidiendo del orden de 2^{64} vueltas seguidas.']}
],
formal:[
{n:'Estado de n qubits',f:'|ψ⟩ = Σ a_{x}|x⟩,  con x de 0 a 2^{n} − 1',d:'La suma de |a_{x}|^{2} vale 1.'},
{n:'Puerta en un qubit',f:'(a_{…0…}, a_{…1…}) → U · (a_{…0…}, a_{…1…})',d:'Se aplica la matriz a cada pareja de amplitudes que solo se diferencia en ese qubit.'},
{n:'Bell',f:'CNOT · (H ⊗ I) |00⟩ = (|00⟩ + |11⟩)/√2',d:'No se puede escribir como producto de dos qubits separados.'},
{n:'Vuelta de Grover',f:'a_{m} ← −a_{m};   a_{x} ← 2·media − a_{x}',d:'Primero el oráculo y después la reflexión.'},
{n:'Número de vueltas',f:'k ≈ (π/4)·√N',d:'Si te pasas, la probabilidad vuelve a bajar.'}],
ejemplo:{t:'El circuito de Bell, paso a paso',p:[
'Partimos de |00⟩. Las amplitudes van en el orden 00, 01, 10, 11.',
{pasos:[
['Inicio','(1, 0, 0, 0).'],
['H en el primero','La pareja 00 y 10 pasa de (1, 0) a (0,707, 0,707). La pareja 01 y 11 sigue a cero.'],
['CNOT','Intercambia las amplitudes de 10 y 11.'],
['Medir','00 con 0,5 y 11 con 0,5.']]}],
traza:{cab:['Paso','00','01','10','11'],filas:[['Inicio','1','0','0','0'],['H','0,707','0','0,707','0'],['CNOT','0,707','0','0','0,707'],['Probabilidad','0,5','0','0','0,5']]},
fin:['Aplica las mismas puertas en orden inverso, CNOT y después H, y vuelves a |00⟩. Es una buena prueba para tu simulador.']},
codigo:[{t:'Un simulador de circuitos',p:['En unas veinte líneas se ejecutan circuitos de cualquier número pequeño de qubits. Se prueban Bell, un trío entrelazado y Grover.'],
src:String.raw`import math

R = 1 / math.sqrt(2)
PUERTAS = {"H": ((R, R), (R, -R)), "X": ((0, 1), (1, 0)), "Z": ((1, 0), (0, -1))}

def aplicar(estado, n, puerta, q):
    """El qubit 0 es el de la izquierda."""
    peso, U, nuevo = 2 ** (n - 1 - q), PUERTAS[puerta], list(estado)
    for i in range(len(estado)):
        if i // peso % 2 == 0:
            a, b = estado[i], estado[i + peso]
            nuevo[i] = U[0][0] * a + U[0][1] * b
            nuevo[i + peso] = U[1][0] * a + U[1][1] * b
    return nuevo

def cnot(estado, n, control, objetivo):
    pc, po = 2 ** (n - 1 - control), 2 ** (n - 1 - objetivo)
    nuevo = list(estado)
    for i in range(len(estado)):
        if i // pc % 2 == 1:
            nuevo[i] = estado[i + po if i // po % 2 == 0 else i - po]
    return nuevo

def ejecutar(n, circuito):
    estado = [1.0] + [0.0] * (2 ** n - 1)
    for paso in circuito:
        if paso[0] == "CNOT":
            estado = cnot(estado, n, paso[1], paso[2])
        else:
            estado = aplicar(estado, n, *paso)
    return estado

def mostrar(titulo, estado, n):
    print(titulo)
    for i, a in enumerate(estado):
        if abs(a) > 1e-9:
            print(f"   {i:0{n}b}  amplitud {a:+.3f}  probabilidad {a * a:.3f}")

mostrar("Bell", ejecutar(2, [("H", 0), ("CNOT", 0, 1)]), 2)
mostrar("Bell y vuelta atrás", ejecutar(2, [("H", 0), ("CNOT", 0, 1), ("CNOT", 0, 1), ("H", 0)]), 2)
mostrar("Tres entrelazados", ejecutar(3, [("H", 0), ("CNOT", 0, 1), ("CNOT", 1, 2)]), 3)

print("Grover con 16 opciones, buscando la 11")
estado = ejecutar(4, [("H", q) for q in range(4)])
for vuelta in range(7):
    print(f"   {vuelta} vueltas: {estado[11] ** 2:.3f} " + "#" * int(40 * estado[11] ** 2))
    estado[11] *= -1
    media = sum(estado) / 16
    estado = [2 * media - a for a in estado]`,
observa:['Con 16 opciones lo mejor son 3 vueltas. A la sexta la probabilidad casi ha desaparecido.','Quita la segunda H del «Bell y vuelta atrás» y mira qué queda.']}],
ejercicios:[
{p:'Dos qubits independientes tienen amplitudes (0,6, 0,8) y (0,8, 0,6). ¿Cuánto vale la probabilidad de medir 11?',r:0.2304,tol:0.0005,pista:'(0,8 × 0,6)^{2}.',sol:'0,48^{2} = 0,2304.',py:'print(round((0.8*0.6)**2,4))'},
{p:'Grover con 4 opciones, tras una vuelta. ¿Qué probabilidad tiene la correcta?',r:1,pista:'La amplitud pasa a 1.',sol:'1. Es un caso exacto. Con otros tamaños queda algo por debajo.',py:'a=[0.5]*4;a[2]*=-1;m=sum(a)/4\nprint((2*m-a[2])**2)'},
{p:'¿Cuántas vueltas de Grover convienen para 1.024 opciones? Redondea.',r:25,u:'vueltas',pista:'(π/4) · 32.',sol:'25,1, así que 25.',py:'import math\nprint(round(math.pi/4*32))'}],
reto:{t:'Una puerta CNOT',p:['Completa `cnot(estado, n, control, objetivo)`. `estado` es una lista de 2^{n} amplitudes y el qubit 0 es el de la izquierda. Devuelve una lista nueva en la que, si el control es 1, el objetivo queda invertido. No modifiques la original.'],
plantilla:String.raw`def cnot(estado, n, control, objetivo):
    pc = 2 ** (n - 1 - control)     # peso del bit de control
    po = 2 ** (n - 1 - objetivo)
    nuevo = list(estado)
    return nuevo`,
solucion:String.raw`def cnot(estado, n, control, objetivo):
    pc = 2 ** (n - 1 - control)
    po = 2 ** (n - 1 - objetivo)
    nuevo = list(estado)
    for i in range(len(estado)):
        if i // pc % 2 == 1:
            origen = i + po if i // po % 2 == 0 else i - po
            nuevo[i] = estado[origen]
    return nuevo`,
casos:[['cnot([1, 2, 3, 4], 2, 0, 1)','[1, 2, 4, 3]'],['cnot([1, 2, 3, 4], 2, 1, 0)','[1, 4, 3, 2]'],['cnot([0, 0, 1, 0], 2, 0, 1)','[0, 0, 0, 1]'],['cnot([0, 1, 2, 3, 4, 5, 6, 7], 3, 0, 2)','[0, 1, 2, 3, 5, 4, 7, 6]'],['cnot(cnot([1, 2, 3, 4], 2, 0, 1), 2, 0, 1)','[1, 2, 3, 4]']],
comentario:'Los números 1, 2, 3 y 4 no son un estado válido, porque no están normalizados. Sirven para ver a dónde va cada amplitud.'},
practica:['En Qiskit el mismo circuito son tres líneas: crear, `h(0)` y `cx(0, 1)`. Compara siempre con un simulador antes de usar una máquina real.','En un procesador, las puertas de dos qubits fallan bastante más que las de uno, y solo se pueden aplicar entre qubits conectados. El compilador añade intercambios que alargan el circuito.','La búsqueda de Grover necesita que el oráculo sea un circuito. No busca en una base de datos ya guardada en un disco: habría que cargarla antes, y eso cuesta tanto como recorrerla.'],
errores:[
['Tratar dos qubits entrelazados por separado','Ninguno tiene un estado propio. Hay que describirlos juntos.'],
['Dar más vueltas a Grover «por si acaso»','La probabilidad baja al pasarse.'],
['Mezclar el orden de los qubits','El mismo circuito parece dar 01 en un programa y 10 en otro.'],
['Creer que el entrelazamiento transmite información','Cada lado ve resultados al azar.']],
test:[
['¿Cuántas amplitudes tiene un estado de 3 qubits?',['3','6','8'],2,'Una por resultado posible.'],
['CNOT con control 1 y objetivo 0 da…',['el objetivo pasa a 1','el objetivo sigue en 0','el control pasa a 0'],0,'El control en 1 invierte el objetivo.'],
['En un estado de Bell, un qubit da 0. ¿Qué dará el otro?',['0','1','0 o 1, al azar'],0,'Solo existen 00 y 11.'],
['¿Qué mejora ofrece Grover?',['De N a √N','De N a 1','De N a log N'],0,'Es cuadrática.'],
['¿Por qué no existe un AND cuántico con una sola salida?',['Perdería información y no sería reversible','Necesitaría medir los dos qubits','Daría amplitudes mayores que 1'],0,'Las puertas cuánticas se pueden deshacer.']],
fuentes:[['IBM Quantum Learning · Bits, puertas y circuitos (inglés)','https://quantum.cloud.ibm.com/learning/en/courses/utility-scale-quantum-computing/bits-gates-and-circuits'],['IBM Quantum Learning · Fundamentos de información cuántica (inglés)','https://quantum.cloud.ibm.com/learning/courses/basics-of-quantum-information'],['Wikipedia · Algoritmo de Grover','https://es.wikipedia.org/wiki/Algoritmo_de_Grover']]
})

ampliar('24.03',{
revisada:'2026-12-30',
minutos:60,
clave:'Simular un ordenador cuántico en uno normal es posible hasta que la memoria se acaba, y se acaba deprisa: cada qubit la duplica. Al otro lado, la máquina real tiene qubits de sobra y se equivoca. Entre los dos límites se decide qué se puede calcular hoy.',
objetivos:['Calcular la memoria que exige una simulación exacta.','Estimar si un circuito sobrevive al ruido.','Distinguir qubits físicos y lógicos.','Valorar un anuncio de ventaja cuántica.'],
requiere:['04.10','06.08','24.02'],
abre:['24.10'],
desarrollo:[
{t:'El muro de la memoria',p:[
'Una simulación exacta guarda todas las amplitudes. Cada una es un número complejo de 16 bytes. Con 30 qubits son 2^{30} × 16 bytes, 16 GiB: cabe en un buen portátil. Cada qubit más lo duplica.',
{tabla:{cab:['Qubits','Memoria','Dónde'],filas:[['20','16 MiB','Cualquier móvil'],['30','16 GiB','Un portátil potente'],['40','16 TiB','Un centro de cálculo'],['50','16 PiB','Más que la memoria de casi cualquier superordenador']]}},
'No todos los circuitos son igual de difíciles. Si hay poco entrelazamiento, otras técnicas guardan mucho menos. Si solo se usan ciertas puertas (H, CNOT y Z entre ellas), se simulan miles de qubits en un portátil. «Tiene 100 qubits, es imposible de simular» no basta como argumento.']},
{t:'El ruido se acumula',p:[
'Un qubit real pierde su estado en microsegundos o segundos, según la tecnología, y cada puerta falla un poco. Con un 99,9 % de acierto por puerta, un circuito de 100 sale limpio el 90 % de las veces. Uno de 1.000, el 37 %. Uno de 7.500, menos del 0,1 %.',
'Por eso el número de qubits dice poco si no va con la calidad. Pregunta siempre cuántas puertas seguidas aguanta.',
'Existen trucos para limpiar los resultados repitiendo el circuito con distintos niveles de ruido y extrapolando. Se llama **mitigación** y cuesta cada vez más repeticiones.']},
{t:'Corregir errores con muchos qubits malos',p:[
'Un ordenador normal protege un bit con copias. Un qubit no se puede copiar, pero su información se puede repartir entre varios. Midiendo relaciones entre ellos se descubre qué ha fallado sin mirar el dato. Eso es la **corrección de errores cuántica**.',
'Un **qubit lógico** está formado por muchos **físicos**. Si los físicos son mejores que un cierto umbral, añadir más reduce el error muy deprisa. Si son peores, añadir más lo empeora.',
'¿Cómo va? **Datos de IBM del 11 de noviembre de 2026.** Su procesador actual, Nighthawk r2, tiene 120 qubits programables y está pensado para circuitos de más de 7.500 operaciones. El siguiente, Nighthawk r3, se diseña para 520 qubits y 10.000 operaciones, y en 2027 quieren enlazar dos. Starling, la primera máquina con corrección completa, tiene como objetivo 2029, con 200 qubits lógicos y circuitos de 100 millones de operaciones. Lo primero es un producto y lo demás son planes del propio fabricante: comprueba si se cumplen.']},
{t:'¿Para qué servirá?',p:[
{lista:['**Química y materiales:** simular moléculas es un problema cuántico. Es la aplicación más natural.','**Factorizar números grandes:** el algoritmo de Shor rompería RSA. Ya existen normas de cifrado resistente y conviene ir cambiando, porque lo que se intercepta hoy se podría leer mañana.','**Optimización y aprendizaje automático:** hay investigación y pocas pruebas de ventaja práctica.']},
{nota:'Cuando se anuncia una ventaja, suele aparecer meses después un método clásico mejor. No es trampa. Así avanzan los dos campos.'}]}
],
formal:[
{n:'Memoria de una simulación exacta',f:'bytes = 16 · 2^{n}',d:'Con números de precisión sencilla son 8 por amplitud y se gana un solo qubit.'},
{n:'Probabilidad de salir sin fallos',f:'P ≈ f^{g}',d:'f es la fidelidad por puerta y g el número de puertas. Es una aproximación que ignora la conexión entre errores.'},
{n:'Puertas asumibles',f:'g ≈ ln(P) / ln(f)',d:'Con f = 0,999 y P = 0,5 son 693.'},
{n:'Repeticiones necesarias',f:'n ≈ p(1 − p) / error^{2}',d:'Para 0,5 ± 0,01 hacen falta 2.500.'},
{n:'Error lógico',f:'p_{L} ∝ (p / p_{umbral})^{(d+1)/2}',d:'d mide el tamaño del código. Solo mejora si p < p_{umbral}.'}],
ejemplo:{t:'¿Se puede hacer este circuito?',p:[
'Un circuito usa 40 qubits y 2.000 puertas. Tienes un servidor con 1 TiB de memoria y acceso a una máquina con fidelidad 0,999 por puerta.',
{pasos:[
['Simulación exacta','2^{40} × 16 bytes = 16 TiB. No cabe.'],
['Máximo en tu servidor','1 TiB / 16 bytes = 2^{36}. Son 36 qubits.'],
['Máquina real','0,999^{2.000} = 0,135. Una de cada siete ejecuciones sale limpia.'],
['Conclusión','En la máquina hay señal, enterrada en ruido. Con muchas repeticiones y mitigación quizá se vea.']]}],
traza:{cab:['Fidelidad por puerta','100 puertas','1.000 puertas','7.500 puertas'],filas:[['0,99','0,366','0,00004','0'],['0,999','0,905','0,368','0,0006'],['0,9999','0,990','0,905','0,472'],['0,999999','0,9999','0,999','0,993']]},
fin:['Mejorar la fidelidad de 0,999 a 0,9999 permite circuitos diez veces más largos. Duplicar los qubits sin mejorar la calidad no ayuda aquí.']},
codigo:[{t:'Ruido, repeticiones y límites',p:['Se simula un estado entrelazado con fallos aleatorios en cada puerta y se compara con la fórmula. Después se calcula el muro de memoria.'],
src:String.raw`import math

semilla = 99
def azar():
    global semilla
    semilla = (semilla * 16807) % 2147483647
    return semilla / 2147483647

def cadena(n, error):
    """H y n-1 CNOT. Cada puerta puede invertir un bit de los que toca."""
    bit = int(azar() < 0.5)
    bits = [bit]
    for _ in range(n - 1):
        if azar() < error:
            bits[-1] ^= 1                 # falla el control antes de copiar
        bits.append(bits[-1])
        if azar() < error:
            bits[-1] ^= 1                 # falla el objetivo
    return bits

print("estado entrelazado de n qubits: ¿salen todos iguales?")
print(" n   error  simulado  fórmula")
for n, error in ((3, 0.01), (10, 0.01), (30, 0.01), (30, 0.001)):
    veces = 1500
    bien = sum(len(set(cadena(n, error))) == 1 for _ in range(veces)) / veces
    # los bits coinciden si no hay ningún fallo visible
    teoria = (1 - error) ** (2 * (n - 1))
    print(f"{n:>2} {error:>7} {bien:>9.3f} {teoria:>8.3f}")

print("\nmemoria para una simulación exacta")
for n in (20, 30, 40, 50, 60):
    b, unidades = 16 * 2 ** n, ["B", "KiB", "MiB", "GiB", "TiB", "PiB", "EiB"]
    i = 0
    while b >= 1024:
        b //= 1024
        i += 1
    print(f"  {n} qubits: {b} {unidades[i]}")

print("\npuertas con un 50 % de ejecuciones limpias")
for f in (0.99, 0.999, 0.9999):
    print(f"  fidelidad {f}: {int(math.log(0.5) / math.log(f))}")`,
observa:['La fórmula y la simulación quedan cerca, con la diferencia propia de 1.500 repeticiones.','De 50 a 60 qubits la memoria se multiplica por mil. No es una cuestión de esperar al próximo ordenador.']}],
ejercicios:[
{p:'¿Cuántos GiB necesita la simulación exacta de 33 qubits con 16 bytes por amplitud?',r:128,u:'GiB',pista:'30 qubits son 16.',sol:'16 × 2^{3} = 128.',py:'print(16*2**33//2**30)'},
{p:'Con fidelidad 0,995 por puerta y 200 puertas, ¿qué probabilidad hay de salir sin fallos? Da tres decimales.',r:0.367,tol:0.002,pista:'0,995^{200}.',sol:'0,367.',py:'print(round(0.995**200,3))'},
{p:'Un qubit lógico usa 100 físicos. ¿Cuántos qubits lógicos salen de una máquina de 1.250 físicos?',r:12,u:'qubits lógicos',pista:'Parte entera.',sol:'12. Aún faltaría contar los que se usan para operar entre ellos.',py:'print(1250//100)'}],
reto:{t:'Simular Grover',p:['Completa `grover(n, marcado, vueltas)`. Empieza con 2^{n} amplitudes iguales. En cada vuelta cambia el signo de la marcada y después sustituye cada amplitud por 2·media − amplitud. Devuelve la probabilidad de la marcada redondeada a 3 decimales.'],
plantilla:String.raw`import math

def grover(n, marcado, vueltas):
    N = 2 ** n
    estado = [1 / math.sqrt(N)] * N
    # Repite: marcar y reflejar
    return round(estado[marcado] ** 2, 3)`,
solucion:String.raw`import math

def grover(n, marcado, vueltas):
    N = 2 ** n
    estado = [1 / math.sqrt(N)] * N
    for _ in range(vueltas):
        estado[marcado] = -estado[marcado]
        media = sum(estado) / N
        estado = [2 * media - a for a in estado]
    return round(estado[marcado] ** 2, 3)`,
casos:[['grover(2, 3, 1)','1'],['grover(2, 0, 0)','0.25'],['grover(3, 5, 1)','0.781'],['grover(3, 5, 2)','0.945'],['grover(3, 5, 3)','0.33'],['grover(4, 9, 3)','0.961']],
comentario:'Todas las amplitudes no marcadas son siempre iguales entre sí. Con esa observación bastan dos números en vez de 2^{n}, y se puede simular Grover con cientos de qubits. La estructura del problema importa.'},
practica:['Antes de pagar por una máquina real, reduce el circuito a 20 qubits, simúlalo sin ruido, después con ruido y solo entonces ejecútalo.','Guarda con el resultado el nombre del procesador y la fecha de su calibración. Los errores cambian de un día a otro.','Si tu organización guarda datos que deben seguir siendo secretos dentro de diez años, haz ya un inventario de dónde usas RSA y curvas elípticas.'],
errores:[
['Comparar máquinas solo por el número de qubits','Sin la fidelidad y la conexión entre ellos no significa mucho.'],
['Sumar la probabilidad de fallo de cada puerta','Con muchas puertas pasa de 1. Se multiplican los aciertos.'],
['Confundir mitigar con corregir','Mitigar limpia promedios a posteriori. Corregir mantiene vivo el qubit durante el cálculo.'],
['Tomar una hoja de ruta por un resultado','Es un plan. Mira qué partes se han demostrado.']],
test:[
['Añadir un qubit a una simulación exacta…',['duplica la memoria','añade 16 bytes','suma un 10 %'],0,'Hay el doble de amplitudes.'],
['Fidelidad 0,999 y 1.000 puertas. ¿Cuántas ejecuciones salen limpias?',['El 37 %','El 99,9 %','El 0,1 %'],0,'0,999^{1.000} ≈ 0,368.'],
['¿Qué es un qubit lógico?',['Información repartida entre varios físicos para corregir errores','Un qubit físico fabricado para que no falle nunca','Un qubit simulado en un ordenador normal'],0,'Protege el dato aunque alguno falle.'],
['¿Cuándo ayuda añadir más qubits físicos a un código?',['Cuando su error está bajo el umbral','Siempre, porque corrigen más','Cuando el código es muy pequeño'],0,'Por encima, empeora.'],
['¿Qué uso encaja mejor con un ordenador cuántico?',['Simular moléculas','Ordenar una lista','Entrenar cualquier red'],0,'El propio problema es cuántico.']],
fuentes:[['IBM · Novedades de la Quantum Developer Conference 2026 (inglés)','https://www.ibm.com/quantum/blog/qdc-2026'],['IBM · Camino hacia la computación cuántica tolerante a fallos (inglés)','https://www.ibm.com/quantum/blog/large-scale-ftqc'],['Preskill · Quantum Computing in the NISQ era and beyond (inglés)','https://arxiv.org/abs/1801.00862']]
})

ampliar('24.04',{
revisada:'2026-12-30',
minutos:60,
clave:'Una cadena de bloques permite que varias partes que no se fían entre sí mantengan una misma lista de anotaciones sin nombrar un encargado. Si existe un encargado aceptado por todos, una base de datos normal es más sencilla, rápida y barata.',
objetivos:['Explicar cómo se enlazan los bloques y qué detecta el enlace.','Comparar prueba de trabajo y prueba de participación.','Comprobar un dato con un árbol de Merkle.','Decidir cuándo no hace falta.'],
requiere:['11.03','15.07','19.06'],
abre:['24.05','24.10'],
desarrollo:[
{t:'Un cuaderno sin dueño',p:[
'Cinco cooperativas comparten un registro de entregas. Si lo guarda una, las otras deben fiarse de que no lo retoque. Si lo guardan todas, hay que ponerse de acuerdo sobre qué copia vale.',
'Son dos problemas distintos. El primero es detectar cambios y se resuelve con resúmenes criptográficos. El segundo es acordar el orden de lo nuevo, y es el difícil: se llama **consenso**.']},
{t:'Bloques enlazados',p:[
'Una **función resumen** convierte cualquier texto en un número de tamaño fijo, y un cambio mínimo da otro totalmente distinto. Cada bloque guarda sus anotaciones y el resumen del anterior.',
'Si alguien altera una anotación antigua, cambia el resumen de su bloque. El siguiente ya no coincide. Para ocultarlo tendría que rehacer todos los posteriores.',
{figura:faNiveles({niveles:[['Bloque 3: anotaciones + resumen del 2'],['Bloque 2: anotaciones + resumen del 1'],['Bloque 1: anotaciones + 0']],titulo:'Cada bloque guarda el resumen del anterior'}),pie:'Tocar el bloque 1 rompe el enlace del 2, y al arreglarlo se rompe el del 3.'},
'Fíjate en que rehacerlos es cuestión de segundos si no hay nada que lo encarezca. El enlace solo sirve si otros tienen copia del último resumen, o si añadir bloques cuesta algo.']},
{t:'¿Quién añade el siguiente?',p:[
{tabla:{cab:['Método','Quién decide','Qué cuesta atacar'],filas:[['Prueba de trabajo','Quien resuelve antes un acertijo','Más potencia de cálculo que el resto'],['Prueba de participación','Validadores que depositan dinero','Una parte enorme del depósito, que se puede perder'],['Permisos entre conocidos','Miembros identificados que votan','Que más de un tercio se ponga de acuerdo para mentir']]}},
'En la **prueba de trabajo** se busca un número que haga que el resumen empiece por muchos ceros. Encontrarlo exige millones de intentos y comprobarlo, uno. Bitcoin funciona así, con un gasto eléctrico comparable al de un país.',
'Ethereum cambió a la **prueba de participación** en septiembre de 2022. **Dato de junio de 2026:** la Universidad de Cambridge estima que ahora gasta unos 7,9 GWh al año, con un margen de 1,3 a 11,5. Justo antes del cambio demandaba 2,4 GW, que mantenidos un año serían unos 21.000 GWh. La caída supera el 99,9 %. Una estimación anterior, que aún cita ethereum.org, daba 2,6 GWh: el orden de magnitud coincide y la cifra exacta depende del método.']},
{t:'¿Lo necesitas?',p:[
'Hazte estas preguntas por orden:',
{pasos:[['¿Varias partes escriben?','Si solo escribe una, basta una base de datos.'],['¿Desconfían entre sí?','Si no, basta una base de datos compartida.'],['¿No hay un tercero que todas acepten?','Si lo hay, que la administre él.'],['¿Las reglas se comprueban dentro del sistema?','Si dependen de un dato exterior, la cadena no puede saber si es verdad.']]},
'La última se olvida mucho. Una cadena garantiza que nadie ha cambiado la frase «este aceite es ecológico». No garantiza que lo sea. Tampoco permite borrar, y la normativa de protección de datos da derecho a pedirlo. No pongas datos personales.']}
],
formal:[
{n:'Enlace',f:'h_{i} = resumen(h_{i−1} + datos_{i} + número_{i})',d:'La seguridad depende de que no se puedan encontrar dos entradas con el mismo resumen.'},
{n:'Trabajo esperado',f:'intentos ≈ 2^{k}',d:'Para que el resumen empiece por k bits a cero. Cada bit más duplica el esfuerzo.'},
{n:'Árbol de Merkle',f:'pasos de la prueba = ⌈log_{2} n⌉',d:'Para demostrar que una anotación está entre n. Con un millón bastan 20 resúmenes.'},
{n:'Acuerdo con mentirosos',f:'n ≥ 3f + 1',d:'Para tolerar f participantes deshonestos en una red con permisos. Con f = 1 hacen falta 4.'}],
ejemplo:{t:'Alterar una entrega',p:[
'Usamos un resumen de juguete: sumar los datos y el resumen anterior multiplicado por 7, módulo 1.000. El primero parte de 0. Las entregas son 120, 85 y 200.',
{pasos:[
['Bloque 1','0 × 7 + 120 = 120.'],
['Bloque 2','120 × 7 + 85 = 925.'],
['Bloque 3','925 × 7 + 200 = 6.675, módulo 1.000: 675.'],
['Alguien cambia 120 por 125','El bloque 1 daría 125 y el bloque 2 tiene anotado 120 como anterior. No cuadra.'],
['Lo rehace todo','125, 960 y 920. El último ya no es 675. Quien guardara ese número lo descubre.']]}],
traza:{cab:['Bloque','Original','Alterado y rehecho'],filas:[['1','120','125'],['2','925','960'],['3','675','920']]},
fin:['Basta que las otras cooperativas guarden el último resumen, 675, para detectar cualquier cambio anterior. Un resumen real tiene 256 bits. El de juguete se falsifica probando.']},
codigo:[{t:'Cadena, minería y prueba de Merkle',p:['El resumen es casero y no es seguro. Sirve para ver el mecanismo. En un programa real se usa SHA-256 de una biblioteca.'],
src:String.raw`M = 2 ** 31 - 1

def resumen(texto):
    """De juguete: 31 bits y sin ninguna seguridad."""
    h = 17
    for vuelta in range(3):
        for c in texto:
            h = (h * 39373 + ord(c) * 104729 + vuelta) % M
    return h

def minar(anterior, datos, bits):
    limite, n = M // 2 ** bits, 0
    while resumen(f"{anterior}|{datos}|{n}") >= limite:
        n += 1
    return n, resumen(f"{anterior}|{datos}|{n}")

def construir(entregas, bits):
    cadena, anterior, intentos = [], 0, 0
    for datos in entregas:
        n, h = minar(anterior, datos, bits)
        cadena.append({"anterior": anterior, "datos": datos, "n": n, "h": h})
        anterior, intentos = h, intentos + n + 1
    return cadena, intentos

def revisar(cadena):
    anterior = 0
    for i, b in enumerate(cadena):
        if b["anterior"] != anterior or resumen(f"{anterior}|{b['datos']}|{b['n']}") != b["h"]:
            return f"falla el bloque {i + 1}"
        anterior = b["h"]
    return "correcta"

entregas = ["Olivar 120 kg", "La Vega 85 kg", "Olivar 200 kg", "El Pinar 60 kg"]
for bits in (0, 4, 8):
    cadena, intentos = construir(entregas, bits)
    print(f"dificultad {bits} bits: {intentos} intentos para 4 bloques, comprobarla son 4")

print("cadena original:", revisar(cadena))
cadena[0]["datos"] = "Olivar 920 kg"
print("tras cambiar una entrega:", revisar(cadena))

def merkle(hojas):
    niveles = [[resumen(h) for h in hojas]]
    while len(niveles[-1]) > 1:
        n = niveles[-1] + niveles[-1][-1:] * (len(niveles[-1]) % 2)
        niveles.append([resumen(f"{n[i]}{n[i + 1]}") for i in range(0, len(n), 2)])
    return niveles

def prueba(niveles, i):
    camino = []
    for nivel in niveles[:-1]:
        j = i ^ 1
        camino.append((nivel[j] if j < len(nivel) else nivel[i], i % 2))
        i //= 2
    return camino

def comprobar(hoja, camino, raiz):
    h = resumen(hoja)
    for hermano, derecha in camino:
        h = resumen(f"{hermano}{h}" if derecha else f"{h}{hermano}")
    return h == raiz

apuntes = [f"entrega {i}" for i in range(100)]
niveles = merkle(apuntes)
camino = prueba(niveles, 37)
print("prueba de la entrega 37:", len(camino), "resúmenes en vez de 100 anotaciones")
print("válida:", comprobar("entrega 37", camino, niveles[-1][0]), "| falsificada:", comprobar("entrega 38", camino, niveles[-1][0]))`,
observa:['Cada cuatro bits de dificultad multiplican los intentos por 16, aproximadamente. Comprobar cuesta siempre lo mismo.','Un teléfono puede verificar un apunte guardando solo la raíz.']}],
ejercicios:[
{p:'¿Cuántos resúmenes hacen falta para probar que una anotación está entre 4.096?',r:12,pista:'log_{2} 4.096.',sol:'2^{12} = 4.096. Son 12.',py:'n,k=4096,0\nwhile n>1: n//=2;k+=1\nprint(k)'},
{p:'¿Cuántos participantes necesita una red con permisos para tolerar 3 deshonestos?',r:10,pista:'3f + 1.',sol:'3 × 3 + 1 = 10.',py:'print(3*3+1)'},
{p:'Si la dificultad sube de 20 a 25 bits, ¿por cuánto se multiplican los intentos esperados?',r:32,pista:'2^{5}.',sol:'32.',py:'print(2**(25-20))'}],
reto:{t:'Encuentra el bloque alterado',p:['Completa `primer_fallo(datos, resumenes)`. El resumen de juguete del bloque i es `(anterior * 7 + datos[i]) % 1000`, con anterior 0 en el primero y, después, el resumen **anotado** del bloque previo. Devuelve la posición del primer bloque que no cuadra o `None` si todos cuadran.'],
plantilla:String.raw`def primer_fallo(datos, resumenes):
    anterior = 0
    for i, d in enumerate(datos):
        # Recalcula y compara con lo anotado
        pass
    return None`,
solucion:String.raw`def primer_fallo(datos, resumenes):
    anterior = 0
    for i, d in enumerate(datos):
        if (anterior * 7 + d) % 1000 != resumenes[i]:
            return i
        anterior = resumenes[i]
    return None`,
casos:[['primer_fallo([120, 85, 200], [120, 925, 675])','None'],['primer_fallo([125, 85, 200], [120, 925, 675])','0'],['primer_fallo([125, 85, 200], [125, 925, 675])','1'],['primer_fallo([125, 85, 200], [125, 960, 675])','2'],['primer_fallo([125, 85, 200], [125, 960, 920])','None'],['primer_fallo([], [])','None']],
comentario:'Los casos segundo a quinto son un atacante que va arreglando la cadena. El último intento cuadra por dentro. Solo se descubre comparando con el 675 que guardaban los demás.'},
practica:['Mucho de lo que se pide a una cadena de bloques lo da un registro en el que solo se añade, con cada entrada firmada y el resumen publicado cada día. Git usa la misma idea de enlaces.','Si aun así encaja, compara una red pública con una de permisos. En la pública pagas por escribir y todo es visible. En la otra tienes que gestionar quién entra.','Las claves son la propiedad. Quien pierde la clave privada pierde el acceso para siempre y no hay a quién reclamar.'],
errores:[
['«Es inmutable»','Es muy costoso de cambiar mientras la mayoría sea honesta y haya copias.'],
['Pensar que garantiza que el dato es verdad','Solo que no se ha cambiado desde que se escribió.'],
['Guardar datos personales','No se pueden borrar.'],
['Elegir la tecnología antes que el problema','Responde primero a las cuatro preguntas.']],
test:[
['¿Qué detecta el enlace entre bloques?',['Cambios en bloques anteriores','Datos falsos desde el origen','Bloques que tardan en llegar'],0,'Cambia el resumen y el siguiente no coincide.'],
['¿Qué resuelve el consenso?',['Qué bloque se añade a continuación','Qué datos de la cadena son verdaderos','Quién puede leer cada bloque'],0,'Acuerda un único orden entre copias.'],
['Solo escribe tu empresa. ¿Qué usas?',['Una base de datos','Una cadena pública','Una cadena privada'],0,'No hay desconfianza entre quienes escriben.'],
['¿Qué efecto tuvo la prueba de participación en Ethereum?',['Una caída enorme del consumo eléctrico','Muchas más transacciones por segundo','El fin de las comisiones por operación'],0,'Más de un 99,9 %, según la estimación de Cambridge de junio de 2026.'],
['Un árbol de Merkle permite…',['probar con pocos resúmenes que un dato está incluido','recuperar los datos a partir de la raíz','añadir datos sin cambiar la raíz'],0,'La prueba crece con el logaritmo.']],
fuentes:[['NIST · Blockchain Technology Overview, NISTIR 8202 (inglés)','https://csrc.nist.gov/pubs/ir/8202/final'],['Universidad de Cambridge · Ethereum after the Merge, junio de 2026 (inglés, PDF)','https://www.jbs.cam.ac.uk/wp-content/uploads/2026/07/ccaf-2026-ethereum-after-the-merge-report.pdf'],['Ethereum · Introducción','https://ethereum.org/es/developers/docs/intro-to-ethereum/']]
})

ampliar('24.05',{
minutos:60,
clave:'Un contrato inteligente es un programa que guarda dinero y ejecuta sus reglas sin que nadie pueda pararlo. Esa es su virtud y su peligro: un error de programación también se ejecuta sin que nadie pueda pararlo.',
objetivos:['Describir un contrato como una máquina de estados.','Reproducir y evitar un ataque de reentrada.','Reconocer lo que un contrato no puede saber.','Revisar permisos, cantidades y límites antes de publicar.'],
requiere:['10.02','19.08','24.04'],
abre:['24.10'],
desarrollo:[
{t:'Una máquina expendedora',p:[
'Metes la moneda, pulsas y cae la lata. No hay que fiarse del dueño: la máquina aplica la regla. Un **contrato inteligente** es eso en una cadena de bloques. Tiene un saldo, unos datos y unas funciones. Cualquiera puede llamarlas y todos los nodos ejecutan el mismo código y llegan al mismo resultado.',
'El nombre confunde. No es inteligente y puede no ser un contrato en sentido legal. Es un programa con dinero dentro.',
{lista:['Todo es público, incluidas las variables que el lenguaje llama privadas.','Cada operación se paga. A esa tarifa se le llama **gas**, y evita bucles infinitos.','Una vez publicado, el código no se corrige. Se publica otro y hay que mover a los usuarios.','Si algo falla a mitad, se deshace toda la operación.']}]},
{t:'Estados y permisos',p:[
'Piensa primero en estados. Un depósito entre comprador y vendedor pasa por «creado», «pagado» y «liberado» o «devuelto». Para cada función escribe tres cosas: en qué estado se puede llamar, quién puede y a qué estado lleva.',
{codigo:'contract Deposito {\n    enum Estado { Creado, Pagado, Liberado, Devuelto }\n    address public comprador;\n    address payable public vendedor;\n    Estado public estado;\n\n    function confirmar() external {\n        require(msg.sender == comprador, "solo el comprador");\n        require(estado == Estado.Pagado, "estado incorrecto");\n        estado = Estado.Liberado;                  // primero el estado\n        (bool ok, ) = vendedor.call{value: address(this).balance}("");\n        require(ok, "fallo en el envio");          // despues el envio\n    }\n}'},
'Las cantidades se guardan siempre como enteros en la unidad mínima. Los decimales de coma flotante no existen en Solidity, por buenas razones.']},
{t:'El ataque de reentrada',p:[
'Un contrato quiere devolverte 10 monedas. Te las envía y después anota que tu saldo es 0. Si quien recibe es otro contrato, su código se ejecuta al recibir. Puede volver a llamar a «retirar» antes de que se anote nada. Tu saldo sigue siendo 10, y se envían otras 10. Y otra vez.',
'En 2016 este fallo permitió sacar una fortuna de un fondo llamado The DAO, y la comunidad de Ethereum acabó dividida sobre si deshacerlo.',
'La defensa es el orden: **comprobar, anotar, interactuar**. Se verifica el permiso, se actualizan los datos y solo entonces se llama fuera. Si te vuelven a llamar, el saldo ya es 0. La documentación de Solidity recuerda que el riesgo existe con cualquier llamada a otro contrato, también cuando no se envía dinero.']},
{t:'Lo que no puede saber',p:[
'El contrato no puede consultar una web ni saber si ha llovido. Todos los nodos deben obtener lo mismo, y una página cambia. Los datos entran a través de un **oráculo**, alguien que los escribe. Quien controla el oráculo controla el contrato.',
'Tampoco puede generar un azar secreto. Todo lo que usa es visible, y quien propone el bloque puede elegir lo que le conviene.',
{nota:'Una operación pendiente se ve antes de confirmarse. Si revela que vas a comprar mucho, otra persona puede colarse delante. Por eso se fija un precio máximo aceptable.'}]}
],
formal:[
{n:'Transición',f:'(estado, quién, función) → estado nuevo, o deshacer todo',d:'Lo que no está permitido de forma expresa se rechaza.'},
{n:'Orden seguro',f:'comprobaciones → cambios de estado → llamadas externas',d:'En inglés, checks-effects-interactions.'},
{n:'Invariante',f:'saldo del contrato ≥ Σ saldo anotado de cada usuario',d:'Una condición que debe cumplirse después de cada operación. Se comprueba en las pruebas con secuencias al azar.'},
{n:'Coste',f:'tarifa = gas usado · precio del gas',d:'Escribir en el almacenamiento permanente es de lo más caro. Un bucle sobre una lista que crece puede acabar superando el límite del bloque.'}],
ejemplo:{t:'Vaciar un fondo de 40 monedas',p:[
'El fondo guarda 10 de la atacante y 30 de otras personas. La función envía primero y anota después.',
{pasos:[
['Primera llamada','Saldo anotado 10. Envía 10. Quedan 30 en el fondo. Aún no ha anotado nada.'],
['Reentrada','Al recibir, el código de la atacante vuelve a llamar. Sigue anotado 10. Envía 10.'],
['Se repite','Hasta que el fondo llega a 0.'],
['Al volver','Cada llamada pendiente anota saldo 0. Demasiado tarde.']]}],
traza:{cab:['Llamada','Saldo anotado','Fondo antes','Envío','Fondo después'],filas:[['1','10','40','10','30'],['2','10','30','10','20'],['3','10','20','10','10'],['4','10','10','10','0'],['5','10','0','Rechazado','0']]},
fin:['La atacante depositó 10 y se lleva 40. Con el orden corregido, la segunda llamada encuentra saldo 0 y se rechaza.']},
codigo:[{t:'El ataque y la defensa',p:['Dos versiones del mismo fondo. La única diferencia es el orden de dos líneas. El programa comprueba además el invariante.'],
src:String.raw`class Rechazado(Exception):
    pass

class Fondo:
    def __init__(self, seguro):
        self.seguro, self.saldos, self.caja = seguro, {}, 0
    def ingresar(self, quien, cantidad):
        self.saldos[quien] = self.saldos.get(quien, 0) + cantidad
        self.caja += cantidad
    def retirar(self, quien):
        cantidad = self.saldos.get(quien, 0)
        if cantidad == 0 or self.caja < cantidad:     # comprobar
            raise Rechazado()
        if self.seguro:
            self.saldos[quien] = 0                    # anotar antes
        self.caja -= cantidad
        quien.recibir(self, cantidad)                 # interactuar
        if not self.seguro:
            self.saldos[quien] = 0                    # demasiado tarde
    def invariante(self):
        return self.caja >= sum(self.saldos.values())

class Persona:
    def __init__(self, nombre):
        self.nombre, self.cartera = nombre, 0
    def recibir(self, fondo, cantidad):
        self.cartera += cantidad

class Atacante(Persona):
    def recibir(self, fondo, cantidad):
        self.cartera += cantidad
        try:
            fondo.retirar(self)                       # vuelve a entrar
        except Rechazado:
            pass

for seguro in (False, True):
    fondo, mala, ana = Fondo(seguro), Atacante("mala"), Persona("Ana")
    fondo.ingresar(ana, 30)
    fondo.ingresar(mala, 10)
    fondo.retirar(mala)
    print("orden seguro" if seguro else "orden peligroso")
    print("   la atacante ingresó 10 y tiene", mala.cartera)
    print("   caja", fondo.caja, "| invariante:", "se cumple" if fondo.invariante() else "ROTO")
    try:
        fondo.retirar(ana)
        print("   Ana recupera", ana.cartera)
    except Rechazado:
        print("   Ana no puede recuperar sus 30")`,
observa:['Una prueba que solo use personas normales pasa en las dos versiones. Hay que probar con quien se porta mal.','El invariante detecta el fallo sin conocer el ataque. Es la prueba más valiosa de las tres.']}],
ejercicios:[
{p:'Un fondo vulnerable tiene 105 monedas y la atacante ha depositado 20. ¿Cuántas puede sacar si cada retirada exige que haya 20 en caja?',r:100,u:'monedas',pista:'Cinco retiradas.',sol:'5 × 20 = 100. Quedan 5, menos de 20.',py:'print(105//20*20)'},
{p:'Una operación gasta 60.000 unidades de gas a 20 gwei. ¿Cuánto ether cuesta? (1 ether = 1.000.000.000 gwei)',r:0.0012,tol:0.00001,u:'ether',pista:'1.200.000 gwei.',sol:'1.200.000 / 1.000.000.000 = 0,0012.',py:'print(60000*20/1e9)'},
{p:'Repartes 100 unidades indivisibles entre 3 personas a partes iguales con división entera. ¿Cuántas sobran?',r:1,pista:'100 mód 3.',sol:'33 para cada una y sobra 1. Decide en el código a quién va, o quedará atrapada.',py:'print(100%3)'}],
reto:{t:'El depósito como máquina de estados',p:['Completa `deposito(eventos)`. Empieza en `"creado"`. Cada evento es `(quién, acción)`. El comprador puede `"pagar"` en «creado», que lleva a «pagado», y `"confirmar"` en «pagado», que lleva a «liberado». El vendedor puede `"devolver"` en «pagado», que lleva a «devuelto». Cualquier otro evento se ignora. Devuelve el estado final.'],
plantilla:String.raw`def deposito(eventos):
    estado = "creado"
    # Una tabla de transiciones evita una pila de condiciones
    return estado`,
solucion:String.raw`def deposito(eventos):
    tabla = {
        ("creado", "comprador", "pagar"): "pagado",
        ("pagado", "comprador", "confirmar"): "liberado",
        ("pagado", "vendedor", "devolver"): "devuelto",
    }
    estado = "creado"
    for quien, accion in eventos:
        estado = tabla.get((estado, quien, accion), estado)
    return estado`,
casos:[['deposito([("comprador", "pagar"), ("comprador", "confirmar")])','"liberado"'],['deposito([("comprador", "pagar"), ("vendedor", "confirmar")])','"pagado"'],['deposito([("comprador", "pagar"), ("vendedor", "devolver"), ("comprador", "confirmar")])','"devuelto"'],['deposito([("comprador", "confirmar")])','"creado"'],['deposito([])','"creado"'],['deposito([("vendedor", "pagar"), ("comprador", "pagar")])','"pagado"']],
comentario:'Falta un caso: ¿y si nadie hace nada después de pagar? El dinero se queda bloqueado para siempre. Un depósito real añade un plazo y, a menudo, una persona que arbitra.'},
practica:['Usa bibliotecas revisadas, como las de OpenZeppelin, para permisos y fichas. Escribir tu propia versión es donde aparecen los fallos conocidos.','Prueba en una red de ensayo, pasa analizadores automáticos y encarga una auditoría antes de guardar dinero ajeno. La auditoría reduce el riesgo y no lo elimina.','Limita el daño: un tope de dinero al principio, una pausa de emergencia y claves de administración repartidas entre varias personas. Explica a los usuarios que esas claves existen.'],
errores:[
['Enviar antes de anotar','Permite la reentrada.'],
['Guardar un secreto en una variable privada','Cualquiera puede leer los datos de la cadena.'],
['Recorrer una lista que crece','Llegará un día en que no quepa en un bloque y la función dejará de servir.'],
['Fiarse de un único oráculo','Si se equivoca o lo manipulan, el contrato obedece igual.']],
test:[
['¿Qué orden evita la reentrada?',['Comprobar, anotar, interactuar','Interactuar, anotar, comprobar','Anotar solo al final'],0,'Al volver a entrar, el saldo ya está a cero.'],
['¿Para qué sirve el gas?',['Para pagar y limitar la ejecución','Para demostrar que es correcto','Para guardar datos fuera'],0,'Un bucle infinito se queda sin gas y se deshace.'],
['¿Cómo conoce un contrato el resultado de un partido?',['Lo consulta en una API','Se lo escribe un oráculo','Lo calculan los validadores'],1,'No puede acceder al exterior.'],
['Encuentras un fallo en un contrato publicado. ¿Qué haces?',['Corregirlo en su dirección','Publicar otro y migrar','Borrar el bloque'],1,'El código no se puede modificar en su sitio.'],
['¿Qué es un invariante?',['Una condición que debe cumplirse siempre','Una variable que no cambia tras publicar','Una función reservada al dueño'],0,'Comprobarlo descubre fallos que no habías imaginado.']],
fuentes:[['Solidity · Consideraciones de seguridad (inglés)','https://docs.soliditylang.org/en/latest/security-considerations.html'],['Ethereum · Introducción','https://ethereum.org/es/developers/docs/intro-to-ethereum/'],['NIST · Blockchain Technology Overview, NISTIR 8202 (inglés)','https://csrc.nist.gov/pubs/ir/8202/final']]
})

ampliar('24.06',{
revisada:'2026-12-30',
minutos:55,
clave:'Una red neuronal normal hace todas sus cuentas en cada paso, haya novedades o no. Una red de impulsos solo trabaja cuando llega algo. Si el mundo está casi siempre quieto, el ahorro puede ser enorme. Si no lo está, desaparece.',
objetivos:['Simular una neurona que acumula, pierde y dispara.','Explicar cómo se codifica un dato en impulsos.','Relacionar actividad y consumo.','Situar la tecnología en su momento actual.'],
requiere:['06.01','06.10','21.05'],
abre:['24.09','24.10'],
desarrollo:[
{t:'Pagar solo por lo que cambia',p:[
'Una cámara de seguridad apunta a un pasillo vacío. Cada segundo entrega 30 imágenes casi idénticas, y un programa analiza los dos millones de píxeles de todas. Tu retina no hace eso. Avisa cuando algo cambia.',
'La **computación neuromórfica** toma esa idea. Las unidades se envían **impulsos**, avisos breves sin más contenido que el momento en que llegan. Quien no recibe nada no calcula nada.',
'El otro cambio es de lugar. En un ordenador corriente los datos viajan sin parar entre la memoria y el procesador, y ese viaje suele gastar más energía que la cuenta. Un chip neuromórfico reparte la memoria junto a cada grupo de neuronas.']},
{t:'Un cubo con un agujero',p:[
'El modelo más usado es la neurona **LIF**, que integra, pierde y dispara. Imagina un cubo:',
{pasos:[['Integra','Cada impulso que llega echa agua. Cuánta depende del peso de esa conexión.'],['Pierde','Por un agujero se escapa una fracción en cada instante.'],['Dispara','Si el nivel alcanza el umbral, sale un impulso y se vacía la cantidad del umbral.']]},
'Por el agujero, la neurona tiene memoria corta. Tres entradas seguidas la disparan y las mismas tres repartidas en un rato no. Detecta coincidencias en el tiempo sin que nadie lo programe.']},
{t:'Traducir a impulsos y aprender',p:[
{tabla:{cab:['Codificación','Cómo','Ventaja y precio'],filas:[['Por frecuencia','Más valor, más impulsos por segundo','Robusta. Necesita muchos impulsos'],['Por tiempo','Más valor, impulso más temprano','Un solo impulso. Sensible al ruido'],['Por cambios','Impulso cuando la señal sube o baja','Ideal para cámaras y audio']]}},
'Entrenar es más difícil que en una red común. El disparo es un escalón: 0 o 1. Su derivada es cero en casi todas partes, y sin derivada no hay retropropagación. Lo habitual es sustituirla durante el entrenamiento por una curva suave, el **gradiente sustituto**. La biblioteca `snnTorch` lo trae hecho.']},
{t:'¿En qué punto está?',p:[
'**Situación en diciembre de 2026.** El chip más reciente que Intel muestra en su web de investigación es Loihi 2, de 2021. Su sistema más grande sigue siendo Hala Point, presentado en abril de 2024: 1.152 de esos procesadores, hasta 1.150 millones de neuronas y un consumo máximo de 2.600 vatios. Son cifras del fabricante sobre un equipo de laboratorio que no se vende en tiendas.',
'Lo más cercano al uso diario son los sensores de eventos, cámaras que solo comunican los píxeles que cambian, y chips pequeños para detectar una palabra o una vibración gastando muy poco.',
{nota:'Compara siempre a igualdad de acierto y contando el sistema completo. Una red que gasta diez veces menos y falla el doble resuelve otro problema.'}]}
],
formal:[
{n:'Neurona LIF por pasos',f:'V ← β·V + I;   si V ≥ umbral: dispara y V ← V − umbral',d:'β entre 0 y 1 es lo que se conserva en cada paso.'},
{n:'Nivel de equilibrio',f:'V_{∞} = I / (1 − β)',d:'Con entrada constante. Si no llega al umbral, no dispara nunca.'},
{n:'Entrada mínima',f:'I_{mín} = umbral · (1 − β)',d:'Con β = 0,9 y umbral 1, hace falta más de 0,1.'},
{n:'Operaciones',f:'red común: conexiones · pasos      impulsos: conexiones · pasos · actividad',d:'La actividad es la fracción de neuronas que disparan. Cada operación con impulsos es una suma, sin multiplicación.'}],
ejemplo:{t:'Ocho pasos de una neurona',p:[
'β = 0,9, umbral 1 y entrada constante 0,3. El nivel empieza en 0.',
{pasos:[
['Paso 1','0 × 0,9 + 0,3 = 0,3.'],
['Paso 2','0,27 + 0,3 = 0,57.'],
['Paso 3','0,513 + 0,3 = 0,813.'],
['Paso 4','0,732 + 0,3 = 1,032. Dispara y queda 0,032.']]}],
traza:{cab:['Paso','Nivel antes de comparar','¿Dispara?','Nivel después'],filas:[['4','1,032','Sí','0,032'],['5','0,329','No','0,329'],['6','0,596','No','0,596'],['7','0,836','No','0,836'],['8','1,053','Sí','0,053']]},
fin:['Dispara cada cuatro pasos. Con entrada 0,08 el nivel tendería a 0,8 y no dispararía nunca, por mucho que esperases.']},
codigo:[{t:'Vigilar un pasillo',p:['Una neurona recibe los cambios de una señal casi siempre quieta. Se compara el número de operaciones con el de una red que analiza todo.'],
src:String.raw`def lif(entradas, beta=0.9, umbral=1.0):
    v, disparos, niveles = 0.0, [], []
    for i, x in enumerate(entradas):
        v = beta * v + x
        if v >= umbral:
            disparos.append(i)
            v -= umbral
        niveles.append(v)
    return disparos, niveles

print("entrada  disparos en 100 pasos")
for x in (0.08, 0.12, 0.2, 0.3, 0.6):
    print(f"  {x:.2f}   {len(lif([x] * 100)[0]):>3} " + "|" * len(lif([x] * 100)[0]))

print("\nlos mismos tres impulsos de 0.4")
juntos = [0.4, 0.4, 0.4] + [0] * 17
separados = [0.4 if i in (0, 8, 16) else 0 for i in range(20)]
print("  seguidos:", lif(juntos)[0], "  separados:", lif(separados)[0])

def pasillo(paso, zona):
    """Brillo de cada zona: alguien cruza entre los pasos 400 y 430."""
    return 0.9 if 400 <= paso <= 430 and (paso - 400) // 3 == zona else 0.2

ZONAS, PASOS, SALIDAS = 10, 1000, 50
eventos, anterior = 0, [0.2] * ZONAS
actividad = []
for t in range(PASOS):
    n = 0
    for z in range(ZONAS):
        b = pasillo(t, z)
        if abs(b - anterior[z]) > 0.1:
            n += 1
        anterior[z] = b
    eventos += n
    actividad.append(0.4 * n)
avisos, _ = lif(actividad, beta=0.8)

todo, solo = ZONAS * SALIDAS * PASOS, eventos * SALIDAS
print(f"\nred común: {todo} operaciones, con impulsos: {solo} ({100 * solo / todo:.2f} %)")
print("la neurona de aviso dispara en los pasos", avisos)
for parte in (0.01, 0.1, 0.5):
    print(f"  si cambia el {parte:.0%} de las zonas en cada paso: {int(todo * parte)}")`,
observa:['El ahorro no viene de que la neurona sea mejor. Viene de que casi nunca pasa nada.','La salida de la neurona frente a la entrada no es una recta: por debajo de 0,1 no hay respuesta.']}],
ejercicios:[
{p:'Con β = 0,8 y umbral 1, ¿qué entrada constante hay que superar para que dispare alguna vez?',r:0.2,tol:0.001,pista:'umbral · (1 − β).',sol:'0,2.',py:'print(round(1*(1-0.8),4))'},
{p:'¿A qué nivel tiende una neurona con β = 0,95 y entrada 0,04 si el umbral es 1?',r:0.8,tol:0.001,pista:'I / (1 − β).',sol:'0,04 / 0,05 = 0,8. No dispara.',py:'print(round(0.04/0.05,4))'},
{p:'Una red tiene 200.000 conexiones y se ejecuta 1.000 pasos con un 3 % de actividad. ¿Cuántos millones de operaciones hace con impulsos?',r:6,u:'millones',pista:'200 millones por 0,03.',sol:'6 millones frente a 200.',py:'print(200000*1000*0.03/1e6)'}],
reto:{t:'Una neurona que descansa',p:['Completa `disparos(entradas, beta, umbral, descanso)`. En cada paso, si la neurona está descansando, ignora la entrada, resta uno al descanso pendiente y su nivel sigue en 0. Si no, V = beta · V + entrada, y si V ≥ umbral anota el índice, pone V a 0 y descansa los siguientes `descanso` pasos. Devuelve los índices.'],
plantilla:String.raw`def disparos(entradas, beta, umbral, descanso):
    v, pendiente, res = 0, 0, []
    for i, x in enumerate(entradas):
        # Descansa o integra
        pass
    return res`,
solucion:String.raw`def disparos(entradas, beta, umbral, descanso):
    v, pendiente, res = 0, 0, []
    for i, x in enumerate(entradas):
        if pendiente > 0:
            pendiente -= 1
            continue
        v = beta * v + x
        if v >= umbral:
            res.append(i)
            v, pendiente = 0, descanso
    return res`,
casos:[['disparos([1, 1, 1, 1], 0.5, 1, 0)','[0, 1, 2, 3]'],['disparos([1, 1, 1, 1], 0.5, 1, 1)','[0, 2]'],['disparos([0.3] * 9, 0.9, 1, 0)','[3, 7]'],['disparos([0.4] * 20, 0.5, 1, 0)','[]'],['disparos([], 0.9, 1, 2)','[]'],['disparos([0.75, 0.75, 9, 9], 0.5, 1, 2)','[1]']],
comentario:'Las neuronas biológicas también tienen un periodo sin respuesta tras disparar. En un chip limita la actividad máxima y, con ella, el consumo.'},
practica:['Puedes experimentar sin hardware especial. `snnTorch` simula estas redes en un ordenador normal. En simulación no verás el ahorro: la GPU calcula también los ceros.','Piensa en ella cuando tengas sensores siempre encendidos, batería pequeña y sucesos raros. Para analizar documentos o imágenes sueltas, una red común pequeña y bien comprimida suele ganar.','Antes de cambiar de tecnología, prueba lo sencillo: un detector de movimiento barato que despierte a la red grande consigue parte del mismo ahorro.'],
errores:[
['Creer que imita el cerebro','Toma dos o tres ideas. Una neurona real es muchísimo más compleja.'],
['Comparar neuronas artificiales con biológicas por su número','Un recuento parecido al de un animal no da sus capacidades.'],
['Suponer que siempre gasta menos','Con mucha actividad desaparece la ventaja.'],
['Olvidar el coste de convertir los datos','Si el sensor entrega imágenes completas, hay que gastar energía en calcular los cambios.']],
test:[
['¿Cuándo dispara una neurona LIF?',['Cuando su nivel alcanza el umbral','En cada paso, con distinta fuerza','Cuando deja de recibir entradas'],0,'Después descarga y vuelve a acumular.'],
['¿Qué hace la pérdida β?',['Olvida poco a poco las entradas antiguas','Reduce el umbral después de cada disparo','Resta un valor fijo a los pesos'],0,'Así importa la cercanía en el tiempo.'],
['¿Por qué no se entrena directamente con retropropagación?',['El disparo es un escalón y su derivada es casi siempre cero','Los pesos solo pueden valer 0 o 1 y no admiten cambios','La red no tiene una salida que comparar'],0,'Se usa una curva suave como sustituta.'],
['¿Dónde encaja mejor?',['Un sensor siempre encendido con pocos sucesos','Un modelo de lenguaje con textos largos','Un vídeo con cambios en toda la imagen'],0,'El ahorro depende de que casi todo esté quieto.'],
['¿Qué viaje intenta reducir el hardware neuromórfico?',['El de los datos entre memoria y procesador','El de los datos hasta la nube','El de los impulsos entre neuronas vecinas'],0,'Ese movimiento gasta mucha energía.']],
fuentes:[['snnTorch · La neurona LIF (inglés)','https://snntorch.readthedocs.io/en/latest/tutorials/tutorial_2.html'],['Intel · Hala Point, abril de 2024 (inglés)','https://intel.com/content/www/us/en/newsroom/news/intel-builds-worlds-largest-neuromorphic-system.html'],['Eficiencia en Loihi 2, artículo (inglés)','https://arxiv.org/pdf/2111.03746']]
})

ampliar('24.07',{
minutos:55,
clave:'Calcular cerca de donde nacen los datos ahorra tiempo de viaje, ancho de banda y dependencia de la red. A cambio tienes cientos de equipos pequeños repartidos que alguien debe actualizar, vigilar y proteger.',
objetivos:['Calcular el retraso mínimo que impone la distancia.','Decidir dónde ejecutar cada parte de un sistema.','Reducir datos sin perder lo importante.','Prever qué pasa cuando se corta la conexión.'],
requiere:['08.02','21.07','23.09'],
abre:['24.08','24.09'],
desarrollo:[
{t:'La luz también tarda',p:[
'En la fibra óptica la señal viaja a unos 200.000 kilómetros por segundo. Hasta un centro de datos a 1.000 kilómetros, ida y vuelta, son 10 milisegundos. Es el mínimo físico. En la práctica se suman equipos intermedios, rodeos y la wifi del local, y son normales 30 o 50.',
'Para cargar una página no importa. Un brazo que debe pararse si aparece una mano no puede esperar a que conteste un servidor a otro país de distancia, y menos a que se caiga la línea.',
'La **computación en el borde** pone parte del cálculo cerca: en el propio aparato, en una caja del local o en la antena de la operadora. No sustituye a la nube. Reparte el trabajo.']},
{t:'Un escalón para cada cosa',p:[
{tabla:{cab:['Lugar','Ida y vuelta típica','Bueno para','Limitado por'],filas:[['El dispositivo','Menos de 1 ms','Seguridad, filtrado','Batería y memoria'],['Un equipo en el local','1 a 10 ms','Vídeo, coordinar aparatos','Mantenimiento'],['La operadora o la región','5 a 20 ms','Juegos, realidad aumentada','Coste y cobertura'],['La nube','20 a 100 ms','Entrenar, archivar, comparar sedes','Distancia y conexión']]}},
'Los nombres varían. Un documento del NIST llama **niebla** al conjunto de capas intermedias y reconoce que no hay acuerdo sobre la frontera con el borde. Lo que importa es saber en qué capa va cada función.']},
{t:'Enviar conclusiones',p:[
'Veinte cámaras a 4 megabits por segundo suman 80. En un día son 864 gigabytes, casi todos de pasillos vacíos. Si un equipo local detecta personas y envía solo un aviso con diez segundos de vídeo, el volumen baja casi mil veces. Además las imágenes de la gente no salen del edificio.',
'Los modelos hay que encogerlos. La **cuantización** guarda los pesos con 8 bits en vez de 32 y ocupa la cuarta parte. La **poda** elimina conexiones poco útiles. La **destilación** entrena una red pequeña para imitar a una grande. Mide el acierto después, con datos del sitio real.']},
{t:'Cien ordenadores en cien armarios',p:[
'En la nube los servidores están juntos, iguales y vigilados. En el borde hay un equipo debajo de un mostrador, con polvo, un cable que alguien desenchufa y acceso físico para cualquiera.',
{lista:['**Sin conexión:** el sistema sigue haciendo lo esencial y guarda lo pendiente.','**Actualizar por tandas:** primero el 1 %, después el 10 %. Con vuelta atrás automática.','**Cifrar el disco** y poder anular las credenciales de un equipo robado.','**Vigilar lo que no habla:** el silencio de un equipo también es una alarma.']}]}
],
formal:[
{n:'Retraso mínimo',f:'t = 2 · distancia / 200.000 km/s',d:'10 ms por cada 1.000 km, ida y vuelta. Ningún servidor más rápido lo reduce.'},
{n:'Tiempo de respuesta',f:'T = ida y vuelta + tamaño / ancho de banda + cálculo',d:'El borde baja los dos primeros términos y suele subir el tercero.'},
{n:'Datos al día',f:'GB = Mb/s · 86.400 / 8.000',d:'Un megabit por segundo sostenido son 10,8 GB diarios.'},
{n:'Al menos una respuesta fiable',f:'disponible = D_{local} · D_{red} · D_{nube}',d:'Si hace falta todo a la vez. Si el local puede actuar solo, basta con D_{local}.'}],
ejemplo:{t:'¿Dónde se analiza la imagen?',p:[
'Un robot de almacén debe frenar en menos de 50 ms desde que la cámara ve a una persona. La imagen comprimida pesa 100 KB.',
{pasos:[
['En el robot','Sin viaje. Su chip tarda 45 ms. Total 45.'],
['En un equipo del almacén','Viaje 4 ms, envío de 0,8 megabits a 100 Mb/s 8 ms, cálculo 12 ms. Total 24.'],
['En la nube','Viaje 40 ms, envío a 20 Mb/s 40 ms, cálculo 6 ms. Total 86.']]}],
traza:{cab:['Lugar','Viaje','Envío','Cálculo','Total','¿Cumple 50?','¿Sin red?'],filas:[['Robot','0','0','45','45','Sí, justo','Funciona'],['Local','4','8','12','24','Sí','No'],['Nube','40','40','6','86','No','No']]},
fin:['El equipo local es el más rápido, pero depende de la wifi del almacén. Para una función de seguridad, el robot debe poder frenar solo. Una solución razonable usa el local para ir fluido y un sensor sencillo a bordo como último recurso.','La nube recibe los avisos para comparar almacenes y mejorar el modelo.']},
codigo:[{t:'Reparto, filtrado y cortes',p:['Se calcula el volumen con y sin filtrado, y se simula un local que pierde la conexión durante unas horas.'],
src:String.raw`from collections import deque

def tiempo(viaje, megabits, ancho, calculo):
    return viaje + (1000 * megabits / ancho if ancho else 0) + calculo

sitios = {"robot": (0, 0, None, 45), "local": (4, 0.8, 100, 12), "nube": (40, 0.8, 20, 6)}
print("frenar en menos de 50 ms")
for nombre, datos in sitios.items():
    t = tiempo(*datos)
    print(f"  {nombre:<6} {t:5.0f} ms {'cumple' if t < 50 else 'NO cumple'}")

camaras, mbps = 20, 4
todo = camaras * mbps * 86400 / 8000
avisos_dia = 200
filtrado = avisos_dia * 10 * mbps / 8000
print(f"\nvídeo completo {todo:.0f} GB al día, solo avisos {filtrado:.1f} GB ({todo / filtrado:.0f} veces menos)")

def dia(capacidad, autonomo):
    """Un aviso cada 7 minutos. Sin red entre las 10 y las 16 horas."""
    cola, enviados, perdidos, atendidos, peor = deque(), 0, 0, 0, 0
    for m in range(1440):
        red = not (600 <= m < 960)
        if m % 7 == 0:
            if autonomo or red:
                atendidos += 1                 # la puerta se cierra, la luz se enciende...
            if len(cola) == capacidad:
                cola.popleft()                 # se pierde el más antiguo
                perdidos += 1
            cola.append(m)
        if red:
            for _ in range(min(3, len(cola))): # vacía poco a poco
                peor = max(peor, m - cola.popleft())
                enviados += 1
    return atendidos, enviados, perdidos, peor

print("\nseis horas sin conexión")
print("diseño                    atendidos  enviados  perdidos  retraso máximo")
for nombre, c, a in (("todo en la nube", 1, False), ("local, cola de 20", 20, True), ("local, cola de 100", 100, True)):
    at, en, pe, r = dia(c, a)
    print(f"{nombre:<25} {at:>9} {en:>9} {pe:>9} {r:>11} min")`,
observa:['El diseño autónomo atiende todos los avisos en el momento, aunque el informe llegue horas después.','La cola se vacía a tres por minuto. Si al volver la red cien locales enviaran todo de golpe, tumbarían el servidor.']}],
ejercicios:[
{p:'Un centro de datos está a 2.500 km por fibra. ¿Cuál es el retraso mínimo de ida y vuelta?',r:25,u:'ms',pista:'5.000 km a 200.000 km/s.',sol:'0,025 s = 25 ms.',py:'print(2*2500/200000*1000)'},
{p:'Un sensor genera 0,5 Mb/s de forma continua. ¿Cuántos GB son al día?',r:5.4,tol:0.01,u:'GB',pista:'0,5 · 86.400 / 8.000.',sol:'5,4 GB.',py:'print(0.5*86400/8000)'},
{p:'Un modelo tiene 6 millones de pesos. ¿Cuántos MB ocupa con 8 bits por peso? (1 MB = 1.000.000 bytes)',r:6,u:'MB',pista:'Un byte por peso.',sol:'6 MB. Con 32 bits ocupaba 24.',py:'print(6e6*1/1e6)'}],
reto:{t:'Elegir dónde ejecutar',p:['Completa `colocar(plazo, sin_red, sitios)`. Cada sitio es `(nombre, milisegundos, coste, necesita_red)`. Descarta los que superen el plazo y, si `sin_red` es `True`, los que necesiten red. Devuelve el nombre del más barato de los que quedan. En un empate de coste, el más rápido. Si no queda ninguno, `None`.'],
plantilla:String.raw`def colocar(plazo, sin_red, sitios):
    # Filtra y después elige
    return None`,
solucion:String.raw`def colocar(plazo, sin_red, sitios):
    validos = [s for s in sitios if s[1] <= plazo and not (sin_red and s[3])]
    if not validos:
        return None
    return min(validos, key=lambda s: (s[2], s[1]))[0]`,
casos:[['colocar(50, False, [("robot", 45, 9, False), ("local", 24, 4, True), ("nube", 86, 1, True)])','"local"'],['colocar(50, True, [("robot", 45, 9, False), ("local", 24, 4, True), ("nube", 86, 1, True)])','"robot"'],['colocar(500, False, [("robot", 45, 9, False), ("local", 24, 4, True), ("nube", 86, 1, True)])','"nube"'],['colocar(10, False, [("robot", 45, 9, False)])','None'],['colocar(50, False, [("a", 30, 2, True), ("b", 20, 2, True)])','"b"'],['colocar(50, False, [])','None']],
comentario:'Primero lo obligatorio y después lo económico. Mezclar plazo y coste en una sola nota ponderada podría elegir un sitio barato que no frena a tiempo.'},
practica:['Empieza en la nube si el plazo lo permite. Es más fácil de operar. Mueve al borde solo la parte que tenga una razón medida: retraso, volumen, privacidad o cortes.','Prueba desenchufando el router en plena demostración. Descubrirás qué depende de la red sin que lo supieras.','Mira el retraso del percentil 99, no la media. Una red con 20 ms de media puede tener picos de 300, y el plazo hay que cumplirlo siempre.'],
errores:[
['Usar el borde porque suena moderno','Añade equipos que mantener. Sin una razón concreta, complica.'],
['Suponer que un servidor más potente arregla la distancia','El viaje no depende de la potencia.'],
['Descartar datos sin guardar una muestra','Si el filtro falla, no te enterarás. Sube una pequeña parte al azar para revisarla.'],
['Dejar los equipos sin actualizar','Son ordenadores conectados y accesibles físicamente.']],
test:[
['¿Qué parte del retraso no mejora con un servidor más rápido?',['El viaje','El cálculo','La espera en su cola'],0,'La impone la distancia.'],
['Una función de seguridad debe funcionar sin red. ¿Dónde va?',['En el dispositivo','En un centro de datos cercano','En la nube, con dos copias'],0,'No puede depender de una conexión.'],
['¿Dónde conviene entrenar un modelo con datos de todas las sedes?',['En la nube','En cada cámara','En el router'],0,'No hay prisa y hace falta mucha capacidad.'],
['¿Qué hace la cuantización?',['Guarda los pesos con menos bits','Elimina las capas menos útiles','Entrena un modelo más pequeño'],0,'Reduce tamaño y acelera, con una posible pérdida de acierto.'],
['¿Qué ventaja de privacidad tiene analizar en el local?',['Las imágenes no tienen que salir','No hace falta informar a las personas','Las imágenes dejan de ser datos'],0,'Se envía la conclusión. Siguen haciendo falta base legal e información.']],
fuentes:[['NIST · Modelo conceptual de computación en la niebla, SP 500-325 (inglés, PDF)','https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.500-325.pdf'],['NIST · Computación en la niebla para dispositivos conectados (inglés)','https://csrc.nist.gov/news/2018/fog-computing-for-internet-of-things-devices'],['Wikipedia · Edge computing (inglés)','https://en.wikipedia.org/wiki/Edge_computing']]
})

ampliar('24.08',{
minutos:60,
clave:'En lugar de llevar los datos al modelo, se lleva el modelo a los datos. Cada participante entrena con lo suyo y envía solo lo aprendido. Los datos no salen, aunque lo aprendido puede delatar algo si no se protege.',
objetivos:['Describir una ronda de aprendizaje federado.','Calcular una media ponderada de modelos.','Explicar el problema de los datos desiguales.','Distinguir lo que protege de lo que no.'],
requiere:['19.02','21.01','21.02'],
abre:['24.10'],
desarrollo:[
{t:'Tres hospitales que no pueden juntar historias',p:[
'Tres hospitales quieren un modelo que detecte una enfermedad poco común. Cada uno tiene pocos casos. Juntos tendrían bastantes, pero enviar historias clínicas a un servidor común es delicado, a veces ilegal, y ninguno quiere ser el que las pierda.',
'El **aprendizaje federado** invierte el viaje. En cada ronda:',
{pasos:[['El servidor reparte','Envía el modelo actual a algunos participantes.'],['Cada uno entrena','Unos pocos pasos con sus propios datos.'],['Devuelven','Los pesos nuevos, o la diferencia con los anteriores.'],['El servidor combina','Hace una media, dando más peso a quien tiene más ejemplos.']]},
'Se repite hasta que el modelo deja de mejorar. El método básico se llama **FedAvg** y se publicó en 2016. También se usa con móviles, por ejemplo para que un teclado aprenda palabras sin leer mensajes en un servidor.']},
{t:'Enviar poco cuesta más de lo que parece',p:[
'Un modelo de 10 millones de pesos ocupa 40 MB. Con 100 móviles y 200 rondas son 800 GB de bajada y otros tantos de subida. La red, y no el cálculo, suele ser el freno.',
'FedAvg deja que cada participante dé varios pasos antes de comunicarse. En los experimentos del artículo original, eso redujo las rondas entre unas pocas veces y casi cien, según el caso. Si se abusa, cada uno tira hacia su lado y la media empeora.']},
{t:'Nadie tiene datos iguales',p:[
'Un hospital infantil y uno de mayores ven pacientes distintos. En el teclado de alguien que escribe en gallego no hay las mismas palabras. Esos **datos no homogéneos** son la dificultad central.',
{lista:['La media puede no ser buena para nadie.','Un grupo pequeño queda tapado por uno grande.','Evaluar solo con el promedio lo esconde. Mira el resultado de cada participante.']},
'Una salida es la **personalización**: se parte del modelo común y cada sede ajusta la última parte con sus datos.']},
{t:'¿Es privado?',p:[
'Es mejor que enviar los datos y no es suficiente por sí solo. A partir de los pesos que envía un participante se ha llegado a reconstruir parte de sus ejemplos. Se añaden dos protecciones distintas:',
{tabla:{cab:['Técnica','Qué hace','Protege de'],filas:[['Agregación segura','Cada uno suma un número secreto que se anula con el de otro. El servidor solo ve el total','Un servidor curioso'],['Privacidad diferencial','Se recorta la aportación de cada uno y se añade ruido','Deducir si alguien estaba en los datos, mirando el modelo final']]}},
'Queda otro riesgo. Un participante puede enviar pesos manipulados para estropear el modelo. Si la agregación segura oculta cada envío, es más difícil descubrirlo.',
{nota:'Siguen siendo datos personales tratados en cada hospital. Hacen falta la misma base legal y las mismas garantías. La técnica reduce el riesgo y no sustituye al análisis.'}]}
],
formal:[
{n:'Media federada',f:'w ← Σ (n_{k} / n) · w_{k}',d:'n_{k} es el número de ejemplos del participante k y n, la suma de los que participan en la ronda.'},
{n:'Entrenamiento local',f:'w_{k} ← w_{k} − η · gradiente(datos_{k})',d:'Se repite varias veces antes de enviar.'},
{n:'Tráfico',f:'bytes = 2 · rondas · participantes · pesos · bytes por peso',d:'El 2 cuenta bajada y subida.'},
{n:'Máscaras que se anulan',f:'(x_{1} + m) + (x_{2} − m) = x_{1} + x_{2}',d:'m lo acuerdan los participantes 1 y 2. El servidor no lo conoce.'}],
ejemplo:{t:'Una ronda con tres hospitales',p:[
'El modelo tiene un solo peso. Tras entrenar, el hospital A (100 pacientes) devuelve 2, B (300) devuelve 3 y C (600) devuelve 4.',
{pasos:[
['Total de pacientes','1.000.'],
['Pesos en la media','0,1, 0,3 y 0,6.'],
['Modelo nuevo','0,2 + 0,9 + 2,4 = 3,5.'],
['Media sin ponderar','3. Trataría igual a quien tiene seis veces menos datos.']]}],
traza:{cab:['Hospital','Pacientes','Su modelo','Aporta','Distancia al común'],filas:[['A','100','2','0,2','1,5'],['B','300','3','0,9','0,5'],['C','600','4','2,4','0,5'],['Común','1.000','','3,5','']]},
fin:['El hospital A es el peor servido. Si sus pacientes son distintos de verdad, el modelo común puede fallar más con ellos que el suyo propio. Compáralo antes de sustituirlo.']},
codigo:[{t:'Federar una recta',p:['Tres sedes miden la misma relación en zonas distintas. Se compara entrenar por separado, federar y juntar los datos. Al final, una suma con máscaras.'],
src:String.raw`semilla = 5
def azar():
    global semilla
    semilla = (semilla * 16807) % 2147483647
    return semilla / 2147483647

def datos(n, desde, hasta):
    """Relación real: y = 2x + 1, con ruido."""
    res = []
    for _ in range(n):
        x = desde + (hasta - desde) * azar()
        res.append((x, 2 * x + 1 + 0.8 * (azar() - 0.5)))
    return res

sedes = {"A": datos(8, 0.0, 0.3), "B": datos(20, 0.3, 0.7), "C": datos(40, 0.6, 1.0)}
prueba = [(i / 20, 2 * i / 20 + 1) for i in range(21)]

def entrenar(modelo, ds, pasos, eta=0.4):
    w, b = modelo
    for _ in range(pasos):
        gw = sum(2 * (w * x + b - y) * x for x, y in ds) / len(ds)
        gb = sum(2 * (w * x + b - y) for x, y in ds) / len(ds)
        w, b = w - eta * gw, b - eta * gb
    return w, b

def error(m, ds):
    return sum((m[0] * x + m[1] - y) ** 2 for x, y in ds) / len(ds)

def federar(rondas, pasos):
    m = (0.0, 0.0)
    total = sum(len(d) for d in sedes.values())
    for _ in range(rondas):
        locales = [(len(d), entrenar(m, d, pasos)) for d in sedes.values()]
        m = tuple(sum(n * lm[i] for n, lm in locales) / total for i in (0, 1))
    return m

print("modelo                      w      b    error en todo el rango")
def ver(nombre, m):
    print(f"{nombre:<24} {m[0]:5.2f}  {m[1]:5.2f}  {error(m, prueba):.4f}")
for s, d in sedes.items():
    ver("solo sede " + s, entrenar((0.0, 0.0), d, 100))
ver("federado, 20 rondas x 5", federar(20, 5))
ver("federado, 5 rondas x 20", federar(5, 20))
ver("datos juntos", entrenar((0.0, 0.0), sum(sedes.values(), []), 100))

print("\nsuma con máscaras")
secretos = {"A": 12, "B": 30, "C": 7}
m_ab, m_ac, m_bc = 481, 903, 266             # acordadas por parejas
envios = {"A": 12 + m_ab + m_ac, "B": 30 - m_ab + m_bc, "C": 7 - m_ac - m_bc}
print("el servidor recibe", list(envios.values()), "y suma", sum(envios.values()))
print("suma real", sum(secretos.values()))`,
observa:['Con los mismos pasos en total, comunicarse más a menudo se acerca más al resultado de juntar los datos.','Si la sede C se desconecta después de repartir las máscaras, la suma no cuadra. Los protocolos reales prevén cómo recuperarlas.']}],
ejercicios:[
{p:'Dos participantes devuelven 10 y 20 con 300 y 100 ejemplos. ¿Qué peso resulta?',r:12.5,tol:0.001,pista:'0,75 y 0,25.',sol:'7,5 + 5 = 12,5.',py:'print((300*10+100*20)/400)'},
{p:'Un modelo de 5 millones de pesos de 4 bytes se entrena en 100 rondas con 50 móviles. ¿Cuántos GB se transmiten entre bajada y subida? (1 GB = 10^{9} bytes)',r:200,u:'GB',pista:'20 MB · 2 · 100 · 50.',sol:'20 MB × 10.000 = 200 GB.',py:'print(2*100*50*5e6*4/1e9)'},
{p:'El servidor recibe 515, −430 y −20 en una suma con máscaras que se anulan. ¿Cuál es la suma real?',r:65,pista:'Suma los tres.',sol:'515 − 430 − 20 = 65.',py:'print(515-430-20)'}],
reto:{t:'La media federada',p:['Completa `fedavg(envios)`. Cada envío es `(ejemplos, [pesos])` y todas las listas tienen la misma longitud. Devuelve la lista de pesos combinados, ponderando por ejemplos y redondeando a 3 decimales. Si el total de ejemplos es 0, devuelve `None`.'],
plantilla:String.raw`def fedavg(envios):
    total = sum(n for n, _ in envios)
    # Una media ponderada por cada posición
    return []`,
solucion:String.raw`def fedavg(envios):
    total = sum(n for n, _ in envios)
    if total == 0:
        return None
    largo = len(envios[0][1])
    return [round(sum(n * pesos[i] for n, pesos in envios) / total, 3) for i in range(largo)]`,
casos:[['fedavg([(100, [2]), (300, [3]), (600, [4])])','[3.5]'],['fedavg([(1, [0, 10]), (1, [10, 0])])','[5, 5]'],['fedavg([(5, [1, 2, 3])])','[1, 2, 3]'],['fedavg([(0, [100]), (4, [1])])','[1]'],['fedavg([])','None'],['fedavg([(0, [1])])','None']],
comentario:'Quien declara más ejemplos pesa más. Un participante malicioso puede mentir en ese número. Los sistemas reales limitan cuánto puede aportar cada uno.'},
practica:['Flower es una buena puerta de entrada: funciona con PyTorch y TensorFlow, y permite simular cientos de participantes en un portátil.','Antes de federar, compara con dos alternativas: un modelo por sede y un modelo entrenado con datos públicos. Si alguna basta, te ahorras el sistema distribuido.','Acordad por escrito quién es dueño del modelo, quién puede retirarse y qué ocurre con lo aprendido de quien se va. Suele costar más que la parte técnica.'],
errores:[
['«Los datos no salen, luego es anónimo»','Los pesos pueden filtrar información. Añade agregación segura o ruido.'],
['Hacer la media sin ponderar','Da el mismo peso a 10 ejemplos que a 10.000.'],
['Mirar solo el acierto global','Puede haber una sede con un resultado pésimo.'],
['Dar por conectados a todos los participantes','Los móviles se apagan. Cada ronda debe terminar con los que contesten.']],
test:[
['¿Qué viaja en el aprendizaje federado?',['Los pesos o sus cambios','Los datos cifrados de cada sede','Una muestra anónima'],0,'Los datos se quedan donde están.'],
['¿Cómo pondera FedAvg?',['Por número de ejemplos','Por el acierto de cada sede','A todas las sedes por igual'],0,'Quien ha visto más datos influye más.'],
['Una sede tiene datos muy distintos al resto. ¿Qué haces?',['Medir su resultado aparte y valorar personalizar','Darle más peso en la media de cada ronda','Dejarla fuera de todas las rondas'],0,'La media puede no servirle.'],
['¿Qué consigue la agregación segura?',['Que el servidor solo vea la suma','Que se detecten los datos falsos','Que cada sede vea lo de las demás'],0,'Las máscaras se anulan al sumar.'],
['¿Cuál suele ser el cuello de botella con móviles?',['La comunicación','La memoria del servidor','El cálculo de la media'],0,'Por eso se dan varios pasos locales por ronda.']],
fuentes:[['McMahan y otros · Artículo original de FedAvg (inglés)','https://arxiv.org/pdf/1602.05629'],['Flower · ¿Qué es el aprendizaje federado? (inglés)','https://flower.ai/docs/tutorial/Flower-0-What-is-FL.html'],['Bonawitz y otros · Agregación segura para aprendizaje federado (inglés)','https://arxiv.org/abs/1611.04482']]
})

ampliar('24.09',{
revisada:'2026-12-30',
minutos:55,
clave:'Cada operación gasta energía y cada equipo gastó mucha al fabricarse. Un programa eficiente hace menos trabajo, aprovecha las máquinas encendidas y, si puede esperar, elige la hora con electricidad más limpia.',
objetivos:['Convertir vatios en energía y en emisiones.','Calcular la huella por unidad útil de un servicio.','Encontrar dónde se va la energía.','Valorar cifras públicas sobre consumo digital.'],
requiere:['06.08','12.01','24.07'],
abre:['24.10'],
desarrollo:[
{t:'Vatios, vatios hora y gramos',p:[
'Un **vatio** mide a qué ritmo se gasta. Un **kilovatio hora** mide cuánto se ha gastado: un aparato de 1.000 vatios durante una hora. Confundirlos es como confundir velocidad y distancia.',
'Las emisiones dependen además de cómo se genera esa electricidad. Un kilovatio hora puede suponer menos de 50 gramos de CO_{2} en una red con mucha renovable o nuclear y más de 600 en una de carbón. En la misma red cambia de una hora a otra.']},
{t:'¿Cuánto gasta la informática?',p:[
'Los **centros de datos** consumieron unos 485 TWh en 2025, alrededor del 1,5 % de la electricidad mundial. La previsión para 2030 es de unos 950, cerca del 3 %. **Son datos del informe de 2026 de la Agencia Internacional de la Energía.** El del año anterior calculaba 415 TWh para 2024.',
'La media mundial engaña. En Irlanda los centros de datos usaron el 23 % de la electricidad medida en 2025, según su instituto de estadística (dato de julio de 2026). El problema suele ser local: una red concreta que no da abasto.',
{nota:'Fíjate en qué incluye cada cifra. Otra estimación para 2025, del Energy Institute, sube a 790 TWh. Cuenta la minería de criptomonedas, que explica casi dos tercios de la diferencia, y usa otro método. Las dos se citan a menudo sin aclararlo.'}]},
{t:'Encendido y sin hacer nada',p:[
'Un servidor parado puede gastar entre un tercio y la mitad que a plena carga. Diez servidores al 10 % consumen mucho más que uno al 100 %, y hacen lo mismo.',
{tabla:{cab:['Medida','Por qué ahorra','Cuidado con'],filas:[['Apagar lo que sobra','Elimina el gasto en reposo','Dejar margen para picos'],['Mejor algoritmo o índice','Menos trabajo','Medir antes y después'],['Guardar resultados','No repetir cálculos','Datos caducados'],['Enviar menos datos','Red y dispositivos trabajan menos','Calidad suficiente'],['Mover tareas de hora','Electricidad más limpia','Los plazos'],['Alargar la vida de los equipos','Reparte la fabricación','Seguridad y consumo de los viejos']]}},
'La última pesa mucho en los aparatos personales. En un teléfono, la mayor parte de la huella se produce al fabricarlo. Que tu aplicación siga funcionando en uno de hace seis años evita más emisiones que optimizar su consumo.']},
{t:'Medir por unidad útil',p:[
'Decir «hemos gastado 2.000 kWh» no permite comparar. Divide entre lo que ofrece el servicio: por pedido, por usuario, por hora de vídeo. La especificación **SCI** de la Green Software Foundation, convertida en norma ISO, hace justo eso. Suma el uso y la parte de fabricación que te corresponde y lo divide entre la unidad.',
'Y vigila el **efecto rebote**. Si algo cuesta la mitad y se usa el triple, el total sube. La huella por unidad y la total se miran juntas.']}
],
formal:[
{n:'Energía',f:'E (kWh) = potencia (W) · horas / 1.000',d:'Un servidor de 300 W todo el año gasta 2.628 kWh.'},
{n:'Emisiones de uso',f:'O = E · I',d:'I es la intensidad de la red, en gramos de CO_{2} equivalente por kWh.'},
{n:'Huella por unidad',f:'SCI = (O + M) / R',d:'M es la parte de fabricación asignada y R la unidad: petición, usuario, minuto.'},
{n:'Consumo de un servidor',f:'P(u) ≈ P_{reposo} + (P_{máx} − P_{reposo}) · u',d:'u es la ocupación, de 0 a 1. Aproximación lineal.'},
{n:'Eficiencia del edificio',f:'PUE = energía total / energía de los equipos',d:'1 sería perfecto. Con 1,5 se gasta medio kWh en refrigeración y pérdidas por cada kWh útil.'}],
ejemplo:{t:'La huella de una petición',p:[
'Un servidor usa 300 W de media todo el año. La red emite 150 g por kWh. Fabricarlo emitió 1.200 kg y dura cuatro años. Atiende 50 millones de peticiones al año.',
{pasos:[
['Energía','300 × 8.760 / 1.000 = 2.628 kWh.'],
['Uso','2.628 × 150 = 394 kg.'],
['Fabricación de un año','1.200 / 4 = 300 kg.'],
['Por petición','694 kg / 50 millones = 0,0139 g.']]}],
traza:{cab:['Cambio','Uso','Fabricación','Total','Por petición'],filas:[['Actual','394 kg','300 kg','694 kg','0,0139 g'],['Red de 50 g/kWh','131','300','431','0,0086 g'],['Usarlo 6 años','394','200','594','0,0119 g'],['Doble de peticiones, 380 W','499','300','799','0,0080 g']]},
fin:['En la última fila el total sube y la huella por petición baja. ¿Es una mejora? Lo es si sustituye a otro servidor. No lo es si las peticiones nuevas no hacían falta.']},
codigo:[{t:'Agrupar y elegir la hora',p:['Se calcula el gasto de repartir la misma carga entre distintos servidores. Después se busca la mejor hora para una tarea nocturna.'],
src:String.raw`REPOSO, MAXIMO, PETICIONES = 120, 350, 1000      # vatios y peticiones/s por servidor

def potencia(servidores, carga):
    ocupacion = carga / (servidores * PETICIONES)
    return servidores * (REPOSO + (MAXIMO - REPOSO) * ocupacion)

print("2400 peticiones por segundo")
for n in (10, 6, 4, 3):
    w = potencia(n, 2400)
    print(f"  {n:>2} servidores al {2400 / (n * PETICIONES):4.0%}: {w:5.0f} W, {w / 2400:.2f} J por petición")

# Carga por horas: poca de noche y mucha por la tarde
carga = [600, 400, 300, 300, 400, 700, 1500, 2600, 3400, 3800, 4000, 4200,
         4300, 4100, 3900, 3900, 4200, 4800, 5400, 5600, 5000, 3600, 2000, 1000]
def servidores(c, margen=0.7):
    return max(2, -(-c // int(PETICIONES * margen)))
fijo = sum(potencia(8, c) for c in carga) / 1000
ajustado = sum(potencia(servidores(c), c) for c in carga) / 1000
print(f"\nun día con 8 fijos: {fijo:.1f} kWh, ajustando cada hora: {ajustado:.1f} kWh ({1 - ajustado / fijo:.1%} menos)")

# Gramos por kWh cada hora de un día con mucho sol (inventados)
red = [180, 175, 170, 168, 172, 185, 200, 190, 150, 110, 80, 62,
       55, 52, 58, 75, 105, 150, 210, 240, 235, 220, 205, 190]
def ventana(red, horas):
    sumas = [sum(red[i:i + horas]) for i in range(len(red) - horas + 1)]
    i = sumas.index(min(sumas))
    return i, sumas[i], max(sumas)

for horas, kwh in ((3, 40), (6, 40)):
    i, mejor, peor = ventana(red, horas)
    print(f"tarea de {horas} h y {kwh} kWh: a las {i}:00 emite {mejor / horas * kwh / 1000:.1f} kg; en la peor hora, {peor / horas * kwh / 1000:.1f}")`,
observa:['Tres servidores gastan poco más de la mitad que diez para el mismo trabajo. El margen del 70 % se deja para absorber picos.','Mover la tarea no reduce la energía. Reduce las emisiones, si de verdad puede esperar.']}],
ejercicios:[
{p:'Un equipo de 80 W funciona 10 horas al día durante 220 días. ¿Cuántos kWh gasta?',r:176,u:'kWh',pista:'2.200 horas.',sol:'80 × 2.200 / 1.000 = 176.',py:'print(80*10*220/1000)'},
{p:'Un servicio emite 60 kg por uso y 40 kg por fabricación al mes, con 20.000 usuarios. ¿Cuántos gramos por usuario?',r:5,u:'g',pista:'100.000 g entre 20.000.',sol:'5 g.',py:'print((60+40)*1000/20000)'},
{p:'Un centro con PUE 1,2 consume 600 kWh en total. ¿Cuántos llegan a los equipos?',r:500,u:'kWh',pista:'Divide.',sol:'600 / 1,2 = 500.',py:'print(round(600/1.2))'}],
reto:{t:'La mejor hora',p:['Completa `mejor_inicio(red, horas, limite)`. `red` tiene la intensidad de cada hora. La tarea dura `horas` seguidas y debe terminar como muy tarde al acabar la hora número `limite` contando desde 1 (si `limite` es 6, solo usa las posiciones 0 a 5). Devuelve la posición de inicio con menor suma. En un empate, la primera. Si no cabe, `None`.'],
plantilla:String.raw`def mejor_inicio(red, horas, limite):
    mejor, suma_mejor = None, None
    # Recorre los inicios posibles
    return mejor`,
solucion:String.raw`def mejor_inicio(red, horas, limite):
    mejor, suma_mejor = None, None
    fin = min(limite, len(red))
    for i in range(fin - horas + 1):
        s = sum(red[i:i + horas])
        if suma_mejor is None or s < suma_mejor:
            mejor, suma_mejor = i, s
    return mejor`,
casos:[['mejor_inicio([5, 4, 1, 1, 9], 2, 5)','2'],['mejor_inicio([5, 4, 1, 1, 9], 2, 3)','1'],['mejor_inicio([3, 3, 3], 1, 3)','0'],['mejor_inicio([3, 3, 3], 4, 3)','None'],['mejor_inicio([9, 1, 9], 3, 10)','0'],['mejor_inicio([2, 1], 1, 0)','None']],
comentario:'Se puede hacer con una suma que se desplaza en vez de sumar cada ventana entera. Con 24 horas da igual. Con datos por minuto de un año, no.'},
practica:['Mide antes de optimizar. Los proveedores de nube publican informes de huella y herramientas como CodeCarbon estiman el consumo de un programa. Son estimaciones: sirven para comparar versiones del mismo sistema.','Busca primero lo que se puede apagar: entornos de prueba encendidos los fines de semana, copias que nadie lee, tareas que se repiten sin que haya datos nuevos.','En una página web, reduce imágenes y programas de terceros. Ahorra energía en miles de dispositivos y además carga antes.'],
errores:[
['Mezclar potencia y energía','«Gasta 300 W al año» no significa nada.'],
['Contar solo la electricidad','En móviles y portátiles la fabricación pesa más.'],
['Presentar compensaciones como si redujeran la huella','La especificación SCI no permite restarlas.'],
['Optimizar una función que se ejecuta una vez al día','Mira primero dónde se va el consumo.']],
test:[
['¿Qué mide un kWh?',['Potencia','Energía','Emisiones'],1,'Un kilovatio mantenido durante una hora.'],
['Diez servidores al 10 % frente a uno al 100 %. ¿Qué gasta más?',['Los diez','El que está al 100 %','Lo mismo'],0,'El gasto en reposo se multiplica por diez.'],
['Mueves una tarea a la hora con más sol. ¿Qué baja?',['Las emisiones','La energía de la tarea','La fabricación'],0,'Gasta lo mismo con electricidad más limpia.'],
['¿Qué indica un PUE de 1,5?',['Medio kWh extra por cada kWh de los equipos','Que los equipos reciben el 50 % de la energía','Que los equipos están al 50 %'],0,'Se va sobre todo en refrigeración.'],
['La huella por petición baja un 20 % y las peticiones se duplican. ¿Y el total?',['Sube','Baja','Baja un 10 %'],0,'0,8 × 2 = 1,6.']],
fuentes:[['Agencia Internacional de la Energía · Key Questions on Energy and AI, 2026 (inglés)','https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary'],['Oficina de Estadística de Irlanda · Consumo de los centros de datos en 2025 (inglés)','https://www.cso.ie/en/releasesandpublications/ep/p-dcmec/datacentresmeteredelectricityconsumption2025/'],['Our World in Data · Consumo de los centros de datos, julio de 2026 (inglés)','https://ourworldindata.org/how-much-energy-do-data-centers-and-artificial-intelligence-use'],['Green Software Foundation · Especificación SCI (inglés)','https://sci.greensoftware.foundation/']]
})

ampliar('24.10',{
revisada:'2026-12-30',
minutos:60,
clave:'Ante una tecnología nueva la pregunta útil es para qué problema, comparada con qué y a qué coste. Con unas pocas cuentas y una prueba pequeña se descarta la mayoría de las promesas y se reconoce la que merece la pena.',
objetivos:['Descomponer una afirmación y buscar su prueba.','Calcular la mejora real de un proceso completo.','Estimar cuándo se recupera una inversión y de qué depende.','Diseñar una prueba piloto que pueda salir mal.'],
requiere:['01.10','04.06','04.08'],
abre:[],
desarrollo:[
{t:'«Diez veces más rápido»',p:[
'Llega una presentación: una herramienta promete hacer un trabajo diez veces más rápido. Antes de creerla o descartarla, completa la frase. ¿Más rápido que qué? ¿En qué tarea? ¿Con qué datos? ¿Quién lo ha medido?',
{tabla:{cab:['Prueba','Cuánto pesa'],filas:[['Vídeo de demostración','Muy poco. Se elige el caso que sale bien'],['Cifra del fabricante','Algo, si explica cómo se midió'],['Estudio independiente publicado','Bastante'],['Varios equipos que lo repiten','Mucho'],['Tu prueba con tus datos','Decide']]}},
'Fíjate también en contra qué se compara. Ganar a un sistema viejo mal configurado no demuestra nada. El rival justo es la mejor alternativa sencilla que podrías usar hoy.']},
{t:'La parte y el todo',p:[
'Un informe tarda diez días. Redactar ocupa dos. El resto es conseguir datos, revisar y esperar una firma. Una herramienta que redacta diez veces más rápido deja el informe en 8,2 días. La mejora total es del 18 %, no de diez veces.',
'Es la **ley de Amdahl**, que nació para ordenadores en paralelo. Vale para cualquier proceso. Busca dónde se va el tiempo antes de buscar la tecnología. En este caso ayudaría más acortar la espera de la firma, y no cuesta nada.']},
{t:'Madurez y moda',p:[
'La NASA usa una escala de nueve niveles de madurez, los **TRL**. El 1 es un principio observado. En torno al 4 funciona en laboratorio. En el 6 o el 7 se demuestra un prototipo en un entorno parecido o igual al real. El 9 es un sistema que ya ha cumplido su misión. Preguntar «¿en qué nivel está y quién lo dice?» ordena una reunión entera.',
'El **ciclo de sobreexpectación** de Gartner dibuja un pico de entusiasmo, un valle de decepción y una subida. Es una imagen cómoda y se le critica la falta de base. Un análisis de The Economist de 2024, citado en Wikipedia, encontró que solo alrededor de una de cada cinco tecnologías recorre el camino completo. Que algo esté en el valle no significa que vaya a salir de él.']},
{t:'Una prueba que pueda fallar',p:[
{pasos:[['Escribe el problema sin nombrar la tecnología','«Los clientes esperan tres días la respuesta.»'],['Mide cómo está hoy','Sin ese dato no habrá comparación.'],['Fija antes el éxito y el abandono','«Seguimos si baja a un día sin más errores. Si no, paramos el 30 de abril.»'],['Prueba en pequeño','Con casos reales, incluidos los difíciles.'],['Decide y escríbelo','También cuando la respuesta es no.']]},
'Añade las preguntas que no salen en la presentación: a quién perjudica si falla, quién queda fuera, qué datos entrega tu organización, qué ocurre si el proveedor sube el precio o cierra, y cómo se vuelve atrás.',
{nota:'Ser crítico no es decir que no a todo. También hay un coste en llegar tarde. Una prueba barata y bien diseñada protege de los dos errores.'}]}
],
formal:[
{n:'Mejora total (Amdahl)',f:'M = 1 / ((1 − p) + p/s)',d:'p es la fracción del tiempo afectada y s, cuánto se acelera. Con p = 0,2 y s infinito, el máximo es 1,25.'},
{n:'Recuperación',f:'meses = inversión / (ahorro mensual − coste mensual)',d:'Solo si el ahorro supera al coste. Si no, nunca.'},
{n:'Coste total',f:'inversión + (licencias + mantenimiento + revisión) · tiempo + salida',d:'La salida es lo que cuesta dejarlo: exportar datos, formar de nuevo, rescindir.'},
{n:'Valor esperado',f:'Σ probabilidad · resultado',d:'Mira también el peor caso. Una media positiva puede esconder una pérdida que no te puedes permitir.'}],
ejemplo:{t:'La herramienta de los informes',p:[
'Un equipo hace 10 informes al mes. Redactar ocupa 2 de los 10 días. La herramienta redacta diez veces más rápido. Un día de trabajo cuesta 150 €. La licencia, 900 € al mes. Revisar lo que produce, 60 € por informe. Implantarla, 12.000 €.',
{pasos:[
['Días ahorrados','1,8 por informe, 18 al mes.'],
['Ahorro','18 × 150 = 2.700 €.'],
['Costes mensuales','900 + 600 = 1.500 €.'],
['Beneficio','1.200 € al mes.'],
['Recuperación','12.000 / 1.200 = 10 meses.']]}],
traza:{cab:['Supuesto','Ahorro','Costes','Beneficio','Se recupera en'],filas:[['Diez veces más rápida','2.700 €','1.500 €','1.200 €','10 meses'],['Solo el doble de rápida','1.500 €','1.500 €','0 €','Nunca'],['La usa la mitad del equipo','1.350 €','1.200 €','150 €','80 meses']]},
fin:['La decisión no depende de si la tecnología es impresionante. Depende de dos números que nadie ha medido todavía: cuánto acelera con vuestros informes y cuánta gente la usa. Eso es lo que debe averiguar la prueba.']},
codigo:[{t:'¿Qué supuesto decide?',p:['En lugar de una cifra se da un intervalo a cada supuesto. Se simulan miles de futuros y se mira cuál pesa más.'],
src:String.raw`semilla = 31
def entre(a, b):
    global semilla
    semilla = (semilla * 16807) % 2147483647
    return a + (b - a) * semilla / 2147483647

def beneficio(rapidez, uso, revision, meses=24):
    dias = 2 * (1 - 1 / rapidez)
    al_mes = 10 * uso * (dias * 150 - revision) - 900
    return al_mes * meses - 12000

print(f"según la presentación: {beneficio(10, 1.0, 60):.0f} euros en dos años")

rangos = {"rapidez": (1.5, 10), "uso": (0.4, 1.0), "revision": (30, 150)}
def futuro(**fijos):
    v = {k: fijos.get(k, entre(*r)) for k, r in rangos.items()}
    return beneficio(**v)

muestra = sorted(futuro() for _ in range(3000))
print(f"con incertidumbre: mediana {muestra[1500]:.0f}, malo {muestra[300]:.0f}, bueno {muestra[2700]:.0f}")
print(f"probabilidad de ganar dinero: {sum(b > 0 for b in muestra) / 3000:.0%}")

print("\ncada supuesto en su extremo malo y bueno, los demás en el centro")
centro = {k: (a + b) / 2 for k, (a, b) in rangos.items()}
efectos = []
for k, (a, b) in rangos.items():
    x, y = beneficio(**dict(centro, **{k: a})), beneficio(**dict(centro, **{k: b}))
    efectos.append((abs(x - y), k, min(x, y), max(x, y)))
for ancho, k, peor, mejor in sorted(efectos, reverse=True):
    print(f"  {k:<9} de {peor:>7.0f} a {mejor:>7.0f}  " + "#" * int(ancho / 1500))

def amdahl(p, s): return 1 / ((1 - p) + p / s)
print("\nmejora total si se acelera una parte del trabajo")
for p in (0.2, 0.5, 0.9):
    print(f"  parte {p:.0%}: x2 da {amdahl(p, 2):.2f}, x10 da {amdahl(p, 10):.2f}, x1000 da {amdahl(p, 1000):.2f}")`,
observa:['La cifra de la presentación está en el extremo optimista de todos los futuros posibles.','El supuesto con la barra más larga es el primero que debe medir la prueba piloto.']}],
ejercicios:[
{p:'Una parte ocupa el 40 % del tiempo y se acelera 4 veces. ¿Cuál es la mejora total? Da dos decimales.',r:1.43,tol:0.01,pista:'1 / (0,6 + 0,1).',sol:'1 / 0,7 = 1,43.',py:'print(round(1/(0.6+0.4/4),2))'},
{p:'Inversión de 9.000 €, ahorro mensual de 1.100 € y coste mensual de 350 €. ¿En cuántos meses se recupera?',r:12,u:'meses',pista:'750 € netos.',sol:'9.000 / 750 = 12.',py:'print(9000/(1100-350))'},
{p:'Un proyecto gana 50.000 € con probabilidad 0,3 y pierde 10.000 € con 0,7. ¿Cuál es el valor esperado?',r:8000,u:'€',pista:'15.000 − 7.000.',sol:'8.000 €. Aun así, siete de cada diez veces se pierde.',py:'print(round(0.3*50000-0.7*10000))'}],
reto:{t:'El mes en que se recupera',p:['Completa `recuperacion(inversion, ahorro, coste, horizonte)`. Los importes son enteros y `ahorro` y `coste` son mensuales. Devuelve el primer mes completo en que lo acumulado iguala o supera la inversión. Si no ocurre dentro del horizonte, en meses, devuelve `None`. Con inversión 0 devuelve 0.'],
plantilla:String.raw`def recuperacion(inversion, ahorro, coste, horizonte):
    neto = ahorro - coste
    # Cuidado con un neto que no es positivo
    return None`,
solucion:String.raw`def recuperacion(inversion, ahorro, coste, horizonte):
    neto = ahorro - coste
    if inversion <= 0:
        return 0
    if neto <= 0:
        return None
    meses = -(-inversion // neto)
    return meses if meses <= horizonte else None`,
casos:[['recuperacion(12000, 2700, 1500, 24)','10'],['recuperacion(12000, 1500, 1500, 24)','None'],['recuperacion(12000, 1350, 1200, 24)','None'],['recuperacion(1000, 300, 0, 24)','4'],['recuperacion(0, 10, 20, 24)','0'],['recuperacion(2400, 100, 0, 24)','24']],
comentario:'Elegir el horizonte es una decisión, no una cuenta. En una tecnología que cambia cada año, dar por buenos cinco años de ahorros es arriesgado.'},
practica:['Escribe una ficha de una página por cada tecnología que evalúes: problema, alternativa sencilla, pruebas, coste, riesgos, decisión y fecha. Dentro de un año sabrás si acertaste y por qué.','Pide hablar con un cliente que la dejó. Aprenderás más que con tres que siguen.','Aplica las mismas preguntas a este bloque. Las cifras de computación cuántica, energía o chips tienen fecha. Antes de repetirlas, abre la fuente y mira si han cambiado.'],
errores:[
['Empezar por la tecnología y buscarle un problema','Siempre aparece uno, aunque nadie lo tuviera.'],
['Fijar el criterio de éxito después de la prueba','Cualquier resultado parecerá bueno.'],
['Contar solo los casos de éxito','Los fracasos no se anuncian. Es un sesgo de supervivencia.'],
['Seguir porque ya se ha gastado mucho','Lo gastado no vuelve. Decide por lo que falta.']],
test:[
['Una herramienta acelera 10 veces una tarea que ocupa el 20 % del proceso. El proceso mejora…',['unas 10 veces','unas 1,2 veces','unas 2 veces'],1,'1 / (0,8 + 0,02) = 1,22.'],
['¿Con qué se debe comparar?',['Con la mejor alternativa sencilla','Con seguir sin ninguna solución','Con la tecnología más avanzada'],0,'Es la opción que perderías.'],
['¿Cuándo se fija el criterio de abandono?',['Antes de empezar','Al ver los primeros datos','Cuando se acaba el dinero'],0,'Después cuesta ser imparcial.'],
['Una tecnología tiene TRL 4. ¿Qué indica?',['Funciona en laboratorio','Funciona ya con clientes reales','Es una idea sin probar'],0,'Le falta demostrarse en un entorno real.'],
['La media sale positiva. ¿Qué más miras?',['El peor caso y si lo puedes soportar','El mejor caso, para saber hasta dónde llega','Cuánto tardó la simulación'],0,'Una media esconde resultados muy distintos.']],
fuentes:[['NASA · Niveles de madurez tecnológica (inglés, PDF)','https://www.nasa.gov/wp-content/uploads/2017/12/458490main_trl_definitions.pdf'],['Wikipedia · Ciclo de sobreexpectación y sus críticas (inglés)','https://en.wikipedia.org/wiki/Gartner_hype_cycle'],['NIST · Blockchain Technology Overview, con preguntas para decidir (inglés)','https://csrc.nist.gov/pubs/ir/8202/final']]
})
