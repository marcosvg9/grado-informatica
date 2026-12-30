dato('07',{
test:[
['07.01','Un programa escribe un millón de veces un byte con `write` directo y tarda mucho. Otro junta los bytes y escribe bloques de 64 KB. ¿Qué se ahorra?',['Cambios entre modo usuario y modo núcleo','Espacio en el disco','Permisos de escritura','Memoria del proceso'],'Cada llamada al sistema tiene un coste fijo. Con bloques de 64 KB se pasa de un millón de llamadas a 16.'],
['07.01','Un proceso de usuario ejecuta una instrucción privilegiada. ¿Qué ocurre?',['El procesador avisa al núcleo, que suele terminar el proceso','Se ejecuta más despacio','La biblioteca la convierte en una llamada al sistema','El proceso pasa a modo núcleo'],'La comprobación está en el hardware. El programa no puede saltársela ni ganar privilegios así.'],
['07.02','¿Qué muestra `grep ERROR app.log | sort | uniq -c`?',['Cada línea con ERROR distinta y cuántas veces sale','El número total de líneas del archivo','Las líneas sin ERROR ordenadas','El archivo ordenado sin repetidos'],'Se filtra, se ordena para juntar las iguales y `uniq -c` cuenta cada grupo.'],
['07.02','La orden `copiar datos.csv && rm datos.csv` falla en la copia. ¿Qué pasa con el archivo?',['Se conserva, porque `rm` no se ejecuta','Se borra igualmente','Se borra solo la mitad copiada','La terminal pregunta antes de borrarlo'],'`&&` ejecuta la segunda orden solo si la primera termina con código 0. Con `;` se habría borrado.'],
['07.03',['¿Cuántos procesos hay en total tras este código, contando el original?',{codigo:'fork();\nfork();\nfork();'}],['8','4','3','6'],'Cada `fork` lo ejecutan todos los procesos que existen en ese momento, así que se duplican tres veces.'],
['07.03','Un proceso está calculando y el planificador le quita la CPU al acabar su turno. ¿A qué estado pasa?',['Listo','Bloqueado','Terminado','Zombi'],'Podría seguir ahora mismo, solo le falta la CPU. Bloqueado sería si esperase un dato o un aviso.'],
['07.04','Un hilo de un proceso accede a memoria no válida. ¿Qué suele pasar con los demás hilos del mismo proceso?',['Terminan todos, porque cae el proceso','Siguen, porque cada uno tiene su pila','Se detienen hasta que se reinicie el primero','Pasan a un proceso nuevo'],'La protección se aplica al proceso entero. Es una razón para separar en procesos las partes delicadas.'],
['07.04','Un servidor atiende peticiones que tardan 10 ms de CPU y 90 ms de espera a la base de datos. Con 1 núcleo, ¿cuántos hilos lo mantienen ocupado?',['Unos 10','1','2','Unos 90'],'Mientras uno espera 90 ms caben otros nueve de 10 ms.'],
['07.05','Llegan a la vez trabajos de 8, 1 y 3 unidades. ¿Qué espera media da ejecutar primero el más corto?',['5/3','4','17/3','3'],'El de 1 espera 0, el de 3 espera 1 y el de 8 espera 4. La suma es 5.'],
['07.05','Reduces el cuanto de 10 ms a 0,1 ms y cada cambio de contexto cuesta 0,01 ms. ¿Qué parte de la CPU se va en cambios?',['Alrededor del 9 %','Alrededor del 0,1 %','Alrededor del 50 %','Ninguna'],'De cada 0,11 ms, 0,01 son de cambio. Con 10 ms era el 0,1 %.'],
['07.06',['Dos hilos ejecutan esto a la vez con `saldo = 100`. ¿Qué resultado final es posible sin cerrojo?',{codigo:'t = saldo\nt = t + 50\nsaldo = t'}],['150 o 200','Solo 200','Solo 150','100 o 250'],'Si los dos leen 100 antes de que ninguno escriba, se pierde una de las sumas.'],
['07.06','Un hilo espera a que una cola tenga elementos con `while cola vacía: pasar`. ¿Qué usarías en su lugar?',['Una variable de condición que lo despierte','Un bucle con más comprobaciones por segundo','Dos cerrojos anidados','Una prioridad más alta para ese hilo'],'La espera activa gasta CPU para no hacer nada. La variable de condición lo duerme hasta que alguien avisa.'],
['07.07','El hilo 1 toma A y pide B. El hilo 2 toma B y pide A. ¿Qué cambio lo arregla sin quitar cerrojos?',['Que los dos tomen primero A y después B','Que el hilo 2 empiece un poco más tarde','Que los dos usen un cerrojo más','Que el hilo 1 tenga más prioridad'],'Con un orden común no se puede cerrar el ciclo. Retrasar un hilo solo hace el fallo menos frecuente.'],
['07.07','Un hilo intenta tomar un segundo cerrojo, no puede en 100 ms, suelta el primero y vuelve a empezar tras una pausa al azar. ¿Qué condición de Coffman rompe?',['Retener y esperar','Exclusión mutua','Espera circular en el orden','Ninguna, solo lo disimula'],'No se queda esperando con recursos en la mano. La pausa al azar evita que los hilos repitan el choque a la vez.'],
['07.08','Páginas de 4 KB. La dirección virtual 10.000 está en la página 2 y esa página está en el marco 7. ¿Qué dirección física es?',['30.480','28.672','10.007','40.960'],'10.000 = 2 · 4.096 + 1.808. La física es 7 · 4.096 + 1.808 = 30.480.'],
['07.08','Con 3 marcos y LRU, llegan las páginas 1, 2, 3, 1, 4. ¿Cuál sale al entrar la 4?',['2','1','3','Ninguna'],'La 1 se ha vuelto a usar, así que la más antigua en uso es la 2.'],
['07.09','Borras un registro de 20 GB y el disco sigue igual de lleno. ¿Qué explicación encaja?',['Un proceso lo mantiene abierto','El diario guarda una copia completa','El inodo tarda un día en liberarse','El archivo era un enlace simbólico a otro disco'],'El nombre desaparece, pero los bloques se liberan cuando nadie lo usa. Se arregla reiniciando el proceso o haciendo que lo cierre.'],
['07.09','Un disco tiene espacio libre y no deja crear archivos nuevos en una carpeta con millones de archivos diminutos. ¿Qué se ha agotado?',['Los inodos','El tamaño máximo de archivo','El diario','Los permisos de escritura'],'Cada archivo gasta un inodo aunque ocupe muy poco, y en muchos sistemas su número se fija al crear el disco.'],
['07.10','Una carpeta compartida debe permitir crear archivos a todo el grupo e impedir que unos borren los de otros. ¿Qué añades?',['El bit pegajoso','El permiso 777 en cada archivo','El bit setuid','Quitar el permiso x a la carpeta'],'Con él solo puede borrar una entrada el dueño del archivo, el de la carpeta o root. Así funciona `/tmp`.'],
['07.10','La máscara `umask` es 027. ¿Con qué permisos se crea un archivo que el programa pide con 666?',['640','666','639','027'],'La máscara quita bits: al grupo la escritura y a los demás todo. 666 sin 027 queda 640.']
],
problemas:[
{f:'07.10',p:'¿Qué número octal corresponde a los permisos rwxr-x--x?',r:751,sol:'rwx es 7, r-x es 5 y --x es 1.',py:'s="rwxr-x--x"\nprint("".join(str(sum(v for c,v in zip(s[i:i+3],(4,2,1)) if c!="-")) for i in (0,3,6)))'},
{f:'07.05',p:'Turno rotatorio con cuanto 2. Llegan a la vez A (5), B (2) y C (3), en ese orden, sin coste de cambio. ¿En qué instante termina A?',r:10,sol:'A 0 a 2, B 2 a 4, C 4 a 6, A 6 a 8, C 8 a 9 y A 9 a 10.',py:'q=[["A",5],["B",2],["C",3]];t=0\nwhile q:\n    n,r=q.pop(0);d=min(2,r);t+=d\n    if r>d:q.append([n,r-d])\n    elif n=="A":print(t)'},
{f:'07.08',p:'¿Cuántos fallos de página da FIFO con 3 marcos vacíos y la secuencia 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5?',r:9,u:'fallos',sol:'Solo aciertan el 1 y el 2 que siguen al 5, y el 5 final. 12 accesos menos 3 aciertos son 9 fallos.',py:'q=[];f=0\nfor p in [1,2,3,4,1,2,5,1,2,3,4,5]:\n    if p not in q:\n        f+=1;q.append(p)\n        if len(q)>3:q.pop(0)\nprint(f)'},
{f:'07.08',p:'Direcciones virtuales de 32 bits, páginas de 4 KB y entradas de 4 bytes. ¿Cuántos MiB ocupa una tabla de páginas de un solo nivel?',r:4,u:'MiB',sol:'Hay 2^{32} / 2^{12} = 2^{20} páginas. Con 4 bytes cada una son 4 MiB.',py:'print(2**20*4//2**20)'},
{f:'07.09',p:'Un inodo tiene 12 punteros directos y 1 indirecto simple. Los bloques son de 4 KiB y los punteros de 4 bytes. ¿Cuál es el tamaño máximo de archivo en KiB?',r:4144,u:'KiB',sol:'El bloque indirecto guarda 4.096 / 4 = 1.024 punteros. (12 + 1.024) · 4 = 4.144 KiB.',py:'print((12+1024)*4)'},
{f:'07.06',p:'Un semáforo empieza en 3. Se hacen 5 operaciones de esperar y 1 de señalar, todas de hilos distintos. ¿Cuántos hilos quedan bloqueados?',r:1,u:'hilos',sol:'Pasan 3 y se bloquean 2. La señal despierta a uno.',py:'print(5-3-1)'}
],
programas:[
{ficha:'07.05',t:'Turno rotatorio',p:['Escribe `turnos(trabajos, cuanto)`. `trabajos` es una lista de pares (nombre, duración) que llegan a la vez, en ese orden. Devuelve un diccionario con el instante en que termina cada uno.','El trabajo que no termina en su turno vuelve al final de la cola. Cambiar de trabajo no cuesta tiempo.'],plantilla:String.raw`def turnos(trabajos, cuanto):
    return {}
`,solucion:String.raw`from collections import deque

def turnos(trabajos, cuanto):
    cola = deque(trabajos)
    t = 0
    fin = {}
    while cola:
        nombre, resta = cola.popleft()
        usa = min(resta, cuanto)
        t += usa
        if resta > usa:
            cola.append((nombre, resta - usa))
        else:
            fin[nombre] = t
    return fin
`,casos:[['turnos([("A", 5), ("B", 2), ("C", 3)], 2)','{"A": 10, "B": 4, "C": 9}'],['turnos([("A", 4)], 1)','{"A": 4}'],['turnos([("A", 5), ("B", 2)], 100)','{"A": 5, "B": 7}'],['turnos([("A", 1), ("B", 1), ("C", 1)], 3)','{"A": 1, "B": 2, "C": 3}'],['turnos([("X", 3), ("Y", 3)], 1)','{"X": 5, "Y": 6}']],comentario:'Con un cuanto enorme el resultado es el de atender por orden de llegada, como muestra el tercer caso.'},
{ficha:'07.08',t:'Contar fallos con LRU',p:['Escribe `fallos(paginas, marcos)`, que devuelve cuántos fallos de página da la política LRU si la memoria empieza vacía.','Cuando hace falta sitio, sale la página que lleva más tiempo sin usarse.'],plantilla:String.raw`def fallos(paginas, marcos):
    return len(paginas)
`,solucion:String.raw`def fallos(paginas, marcos):
    memoria = []
    n = 0
    for p in paginas:
        if p in memoria:
            memoria.remove(p)
        else:
            n += 1
            if len(memoria) == marcos:
                memoria.pop(0)
        memoria.append(p)
    return n
`,casos:[['fallos([1, 2, 3, 1, 4, 1], 3)','4'],['fallos([1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5], 3)','10'],['fallos([1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5], 4)','8'],['fallos([], 3)','0'],['fallos([7, 7, 7], 1)','1'],['fallos([1, 2, 1, 2], 1)','4']],comentario:'La lista se mantiene ordenada por uso: la más reciente al final. Usar una página la mueve al final.'}
]})
