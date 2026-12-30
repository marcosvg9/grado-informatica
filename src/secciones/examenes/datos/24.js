dato('24',{
test:[
['24.01','Un qubit tiene amplitudes 0,6 y −0,8. ¿Qué probabilidad hay de medir 1?',['0,64','−0,64','0,8','0,36'],'Es el cuadrado de la amplitud del 1. El signo no se nota al medir así, pero influye si después hay interferencia.'],
['24.01','Un qubit está en superposición y alguien dice que «guarda infinita información». ¿Qué falla?',['Al medir se obtiene un solo bit','Las amplitudes solo pueden ser 0 o 1','La superposición dura solo un cálculo','La información infinita exige dos qubits'],'Las amplitudes son números continuos, pero no se pueden leer. La medida da 0 o 1 y destruye el resto.'],
['24.02','Aplicas H al primer qubit de |00⟩ y después CNOT con él como control. ¿Qué resultados puedes medir?',['00 y 11','00, 01, 10 y 11','01 y 10','Solo 11'],'Es un estado de Bell. Cada uno de los dos resultados sale la mitad de las veces.'],
['24.02','¿Por qué el entrelazamiento no sirve para enviar un mensaje al instante?',['Quien mide no puede elegir qué resultado sale','Los qubits se separan demasiado despacio','La medida solo funciona a corta distancia','El segundo qubit tarda en recibir la señal del primero'],'Los resultados coinciden y son aleatorios. Para descubrir la coincidencia hay que comparar por un canal normal.'],
['24.03','Simular 30 qubits de forma exacta necesita 16 GiB. ¿Cuánto necesitan 40?',['16 TiB','160 GiB','32 GiB','21 GiB'],'Cada qubit duplica las amplitudes. Diez más multiplican por 1.024.'],
['24.03','Una noticia anuncia un ordenador cuántico de 1.000 qubits físicos. ¿Qué dato falta para juzgarlo?',['La tasa de error de sus puertas','El peso de la máquina','El lenguaje con el que se programa','El número de personas del equipo'],'Muchos qubits ruidosos pueden hacer menos que unos pocos buenos. También importa cuántas puertas seguidas aguantan.'],
['24.04','Una empresa apunta en una blockchain la temperatura de sus camiones. ¿Qué no garantiza?',['Que la temperatura medida fuera la real','Que el dato no se cambie después','Que el dato tenga una fecha','Que varias partes vean lo mismo'],'La cadena protege lo que ya está escrito. Un sensor mal colocado escribe un dato falso que queda guardado para siempre.'],
['24.04','¿Qué puede hacer quien controla la mayoría de la potencia en una cadena con prueba de trabajo?',['Rehacer bloques recientes y gastar dos veces','Gastar el dinero de otras personas sin su clave','Crear monedas sin límite saltándose las reglas','Leer las claves privadas de los usuarios'],'Puede sustituir la historia reciente. No puede falsificar firmas ni saltarse reglas que los demás nodos comprueban.'],
['24.05','Un contrato reparte premios recorriendo una lista de ganadores que crece sin límite. ¿Qué acabará ocurriendo?',['Se quedará sin gas y nadie cobrará','Pagará dos veces al primero','El recorrido se repartirá entre varios bloques','La red ampliará el límite para ese contrato'],'Cada bloque tiene un máximo de gas. Se resuelve haciendo que cada ganador retire lo suyo.'],
['24.05','Un contrato sortea un premio usando la hora del bloque como azar. ¿Quién puede hacer trampa?',['Quien propone el bloque','Cualquiera que lea el resultado después','Nadie, porque la hora es pública','Solo quien escribió el contrato'],'Puede elegir entre varias horas válidas la que le conviene. Hace falta una fuente de azar que nadie controle.'],
['24.06','Una neurona LIF tiene pérdida 0,5, umbral 10 y recibe 4 en cada paso. ¿Cuándo dispara?',['Nunca','En el tercer paso','En el quinto paso','En cada paso'],'El nivel sigue v = 0,5 · v + 4: 4, 6, 7, 7,5… y se acerca a 8 sin llegar a 10.'],
['24.06','Una cámara de eventos solo avisa de los píxeles que cambian. ¿Qué escena le da menos ventaja?',['Agua en movimiento que ocupa toda la imagen','Una habitación vacía por la noche','Una carretera con un coche de vez en cuando','Una puerta que se abre dos veces al día'],'Su ventaja viene de la escasez de sucesos. Si cambia todo a la vez, hay tantos avisos como en una cámara normal.'],
['24.07','Un coche debe frenar en 50 ms y la nube tarda 80 en ida y vuelta. ¿Qué se puede dejar en la nube?',['Mejorar el modelo con datos de muchos coches','Decidir la frenada cuando hay buena cobertura','Detectar peatones y avisar al coche','Nada, porque el coche no puede conectarse'],'Lo urgente se ejecuta a bordo. La nube sirve para lo que puede esperar.'],
['24.07','Actualizas el modelo de 5.000 dispositivos en tiendas y la versión nueva falla en algunos. ¿Qué debías tener?',['Despliegue por grupos y vuelta atrás automática','Una copia del modelo en papel','Más potencia en cada dispositivo','El mismo modelo en la nube y sin dispositivos'],'Con equipos lejos y sin nadie que los atienda, un fallo general sale muy caro.'],
['24.08','Tres sedes entrenan con 100, 300 y 600 ejemplos y proponen los pesos 1, 2 y 3. ¿Qué da FedAvg?',['2,5','2','3','1,5'],'0,1 · 1 + 0,3 · 2 + 0,6 · 3 = 2,5.'],
['24.08','¿Por qué enviar solo gradientes no garantiza la privacidad?',['A veces se pueden reconstruir ejemplos a partir de ellos','Porque contienen los nombres de los pacientes en texto','Porque ocupan más que los propios datos','Porque el servidor los publica en cada ronda'],'Sobre todo con lotes pequeños. Se añade ruido con privacidad diferencial y agregación segura.'],
['24.09','Un ordenador consume 60 W encendido y 2 W suspendido. ¿Cuánto ahorra suspenderlo 14 horas cada noche durante 250 días?',['Unos 200 kWh','Unos 20 kWh','Unos 2.000 kWh','Unos 58 kWh'],'58 W · 14 h · 250 = 203.000 Wh.'],
['24.09','Un centro de datos presume de PUE 1,1. ¿Qué no dice esa cifra?',['Si los servidores hacen un trabajo útil','Cuánta energía se va en refrigeración','La relación entre energía total y de los equipos','El gasto extra por cada kWh de los equipos'],'Un centro lleno de servidores ociosos puede tener un PUE excelente.'],
['24.10','Un proveedor promete un 40 % menos de tiempo según «clientes satisfechos». ¿Qué pides?',['Una comparación con un grupo que no lo use','Más testimonios de otros sectores','El logotipo de sus clientes más grandes','Una demostración preparada por el proveedor'],'Quien está contento es quien se quedó. Hace falta comparar con lo que habría pasado sin la herramienta.'],
['24.10','Una prueba piloto sale bien con el equipo más motivado de la empresa. ¿Qué riesgo hay al extenderla?',['Que el efecto se deba al equipo','Que la licencia caduque durante la prueba','Que los demás equipos la usen demasiado','Que la prueba haya durado demasiado poco para ellos'],'Los voluntarios no representan al resto. Conviene incluir equipos corrientes y elegidos al azar.']
],
problemas:[
{f:'24.01',p:'Un qubit tiene probabilidad 0,3 de dar 1. Lo preparas y mides 200 veces. ¿Cuántos unos esperas de media?',r:60,sol:'200 · 0,3 = 60.',py:'print(round(200*.3))'},
{f:'24.03',p:'Cada puerta acierta con probabilidad 0,99. ¿Qué porcentaje de las ejecuciones de un circuito de 100 puertas sale sin ningún error? Redondea a la unidad.',r:37,tol:0.6,u:'%',sol:'0,99^{100} = 0,366.',py:'print(round(100*.99**100))'},
{f:'24.02',p:'Una búsqueda sin orden tiene 1.000.000 de elementos. ¿Cuántas consultas necesita Grover, aproximadamente, con la fórmula (π/4) · √N? Redondea a la unidad.',r:785,tol:1,u:'consultas',sol:'√N = 1.000 y π/4 = 0,785.',py:'from math import pi\nprint(round(pi/4*1000))'},
{f:'24.07',p:'Un modelo tiene 7.000 millones de parámetros. ¿Cuántos GB (mil millones de bytes) ocupan sus pesos con 4 bits cada uno?',r:3.5,tol:0.01,u:'GB',sol:'7.000 millones · 0,5 bytes = 3.500 millones.',py:'print(7e9*.5/1e9)'},
{f:'24.09',p:'Una tarea gasta 5 kWh en los servidores, el centro tiene un PUE de 1,2 y la red emite 150 g de CO₂ por kWh. ¿Cuántos gramos emite?',r:900,u:'g',sol:'5 · 1,2 · 150 = 900.',py:'print(round(5*1.2*150))'},
{f:'24.10',p:'Una herramienta acelera 4 veces una fase que ocupa el 30 % del proceso. ¿Qué porcentaje del tiempo total se ahorra?',r:22.5,tol:0.05,u:'%',sol:'El 30 % pasa a 7,5 %, así que se ahorra un 22,5 %.',py:'print(30-30/4)'}
],
programas:[
{ficha:'24.04',t:'Una cadena de bloques de juguete',p:['Cada bloque es un diccionario con `dato`, `previo` y `sello`. El sello se calcula con la función `sellar(dato, previo)`, que se da hecha.','Escribe `crear(datos)`, que construye la cadena empezando con `previo` igual a 0, y `alterado(cadena)`, que devuelve el índice del primer bloque que no cuadra o −1 si todos cuadran. Un bloque cuadra si su sello es correcto y su `previo` coincide con el sello del anterior.'],plantilla:String.raw`def sellar(dato, previo):
    h = previo + 7
    for c in dato:
        h = (h * 31 + ord(c)) % 1000003
    return h

def crear(datos):
    return []

def alterado(cadena):
    return -1

def cambiar(datos, i, nuevo):
    c = crear(datos)
    c[i]["dato"] = nuevo
    return alterado(c)

def resellar(datos, i, nuevo):
    c = crear(datos)
    c[i]["dato"] = nuevo
    c[i]["sello"] = sellar(nuevo, c[i]["previo"])
    return alterado(c)
`,solucion:String.raw`def sellar(dato, previo):
    h = previo + 7
    for c in dato:
        h = (h * 31 + ord(c)) % 1000003
    return h

def crear(datos):
    cadena = []
    previo = 0
    for d in datos:
        s = sellar(d, previo)
        cadena.append({"dato": d, "previo": previo, "sello": s})
        previo = s
    return cadena

def alterado(cadena):
    previo = 0
    for i, b in enumerate(cadena):
        if b["previo"] != previo or b["sello"] != sellar(b["dato"], b["previo"]):
            return i
        previo = b["sello"]
    return -1

def cambiar(datos, i, nuevo):
    c = crear(datos)
    c[i]["dato"] = nuevo
    return alterado(c)

def resellar(datos, i, nuevo):
    c = crear(datos)
    c[i]["dato"] = nuevo
    c[i]["sello"] = sellar(nuevo, c[i]["previo"])
    return alterado(c)
`,casos:[['cambiar(["a", "b", "c"], 1, "x")','1'],['resellar(["a", "b", "c"], 1, "x")','2'],['alterado(crear(["a", "b", "c"]))','-1'],['resellar(["a", "b", "c"], 2, "x")','-1'],['len(crear(["a", "b"]))','2'],['cambiar(["a", "b"], 0, "z")','0']],comentario:'Si alguien recalcula el sello del bloque cambiado, falla el siguiente. Cambiar el último y recalcularlo no se nota, y por eso hace falta el consenso.'},
{ficha:'24.09',t:'Las horas más limpias',p:['`carbono` es una lista con los gramos por kWh de cada hora. Una tarea dura `horas` horas seguidas y tiene que terminar antes del final de la lista.','Escribe `mejor_inicio(carbono, horas)`, que devuelve la tupla (hora de inicio, suma de gramos) con menor suma. En caso de empate, la que empieza antes. Si la tarea no cabe, devuelve `None`.'],plantilla:String.raw`def mejor_inicio(carbono, horas):
    return (0, sum(carbono[:horas]))
`,solucion:String.raw`def mejor_inicio(carbono, horas):
    if horas > len(carbono):
        return None
    suma = sum(carbono[:horas])
    mejor = (0, suma)
    for i in range(1, len(carbono) - horas + 1):
        suma += carbono[i + horas - 1] - carbono[i - 1]
        if suma < mejor[1]:
            mejor = (i, suma)
    return mejor
`,casos:[['mejor_inicio([300, 200, 100, 120, 400], 2)','(2, 220)'],['mejor_inicio([5, 5, 5], 1)','(0, 5)'],['mejor_inicio([10, 20], 3)','None'],['mejor_inicio([10, 20], 2)','(0, 30)'],['mejor_inicio([9, 1, 9, 1, 1], 2)','(3, 2)']],comentario:'La suma de la ventana se actualiza con lo que entra y lo que sale. Así el coste no depende de la duración de la tarea.'}
]})
