// Bloque 17 · Ingeniería del software
ampliar('17.01',{
minutos:55,
clave:'Un requisito dice qué necesita alguien y cómo sabremos que lo tiene. Si no se puede comprobar, cada persona entenderá una cosa. Los casos de uso obligan a pensar en lo que pasa cuando las cosas no salen como estaba previsto.',
objetivos:['Distinguir una necesidad, un requisito y una solución propuesta.','Escribir criterios de aceptación que se puedan comprobar.','Desarrollar un caso de uso con su flujo principal y sus alternativas.','Poner cifras a requisitos de calidad como la rapidez o la disponibilidad.'],
requiere:['01.08','03.02'],
abre:['17.03','17.07','17.10'],
desarrollo:[
{t:'Pidieron un botón',p:[
'El club te dice: «Queremos un botón para exportar a Excel». Lo haces en una semana. Al verlo, resulta que lo usan para enviar los dorsales a la empresa de cronometraje, que pide otro formato, y que cada viernes alguien cambia las columnas a mano. Lo que necesitaban era enviar un archivo a esa empresa.',
'El botón era una **solución**, no la necesidad. La **ingeniería de requisitos** consiste en llegar a esa necesidad, escribirla sin ambigüedad y confirmarla antes de gastar el tiempo. Corregir una frase cuesta un minuto. Corregir un programa que ya usan mil personas, mucho más.',
'La pregunta que más ayuda es «¿para qué?», y después, «enséñame cómo lo haces hoy».']},
{t:'Dos clases de requisitos',p:[
{lista:['**Funcionales:** lo que hace el sistema. «El organizador puede cerrar las inscripciones de una carrera».','**De calidad**, también llamados no funcionales: cómo de bien lo hace. Rapidez, disponibilidad, seguridad, accesibilidad, facilidad de cambio.']},
'Los segundos se olvidan más y son los que obligan a rehacer la arquitectura. «Debe ser rápido» no sirve. «El 95 % de las búsquedas responde en menos de 300 ms con 200 personas a la vez» sí, porque se puede medir y decir si se cumple.',
'Hay además **restricciones** que no se negocian: una ley, un plazo, un sistema con el que hay que convivir.']},
{t:'Historias y criterios de aceptación',p:[
'Una historia de usuario resume quién, qué y para qué: «Como organizador, quiero cerrar las inscripciones para poder encargar las camisetas». La última parte es la más útil, porque permite proponer algo mejor.',
'La historia es el inicio de una conversación. Lo que se comprueba son los **criterios de aceptación**, escritos con ejemplos concretos:',
{codigo:String.raw`Dado   que la 10K tiene las inscripciones cerradas
Cuando Ana intenta apuntarse
Entonces ve «Inscripciones cerradas el 2 de mayo»
Y      no se crea ninguna inscripción`},
'Cada criterio puede convertirse en una prueba automática. Si no se te ocurre cómo comprobar una frase, todavía no es un requisito.']},
{t:'Casos de uso',p:[
'Un **caso de uso** describe cómo alguien consigue un objetivo con el sistema. Tiene un actor, una condición de partida, un flujo principal numerado y una lista de extensiones para cada paso que puede torcerse.',
'El valor está en las extensiones. El flujo principal lo cuenta cualquiera. Preguntar en cada paso «¿y si no?» descubre el pago rechazado, la plaza que se ocupa mientras escribes, el menor de edad sin autorización. Suelen ser la mayor parte del trabajo y casi nunca aparecen en la primera conversación.']},
{t:'Decidir qué entra',p:[
'Siempre hay más peticiones que tiempo. Una clasificación sencilla es la **MoSCoW**: imprescindible, importante, deseable y descartado por ahora. Una regla para lo imprescindible: si falta, ¿se cancela el lanzamiento? Si la respuesta es no, pertenece a otro grupo.',
'Escribir lo que **no** se va a hacer evita tantos malentendidos como escribir lo que sí. «Esta versión no gestiona devoluciones» ahorra una reunión tensa el día de la entrega.',
'Los requisitos cambian porque la gente aprende al ver el producto. Por eso conviene enseñar partes pequeñas cuanto antes y anotar cada cambio con su motivo.']}
],
formal:[
{n:'Requisito verificable',f:'existe una prueba P con P(sistema) ∈ {cumple, no cumple}',d:'Si dos personas razonables pueden discrepar del resultado, falta precisión.'},
{n:'Criterio con ejemplo',f:'dado estado S, cuando ocurre A, entonces resultado R',d:'Equivale a comprobar que A aplicada a S da R.'},
{n:'Percentil 95',f:'p_{95} = menor valor que no superan el 95 % de las medidas',d:'Describe la experiencia de los lentos. Una media puede ser buena con una de cada veinte peticiones insoportable.'},
{n:'Disponibilidad',f:'D = tiempo en servicio / tiempo total',d:'El 99,9 % permite 43,2 minutos de parada en un mes de 30 días.'},
{n:'Recorridos de un caso de uso',f:'1 flujo principal + una rama por cada extensión',d:'Es el mínimo de escenarios que hay que probar.'}],
ejemplo:{t:'«Ana se inscribe en una carrera»',p:[
'El flujo principal tiene cinco pasos: elige carrera, rellena datos, paga, el sistema confirma y envía un correo. Pregunta «¿y si no?» en cada uno antes de descubrirlo.'],
traza:{cab:['Paso','¿Y si no?','Decisión tomada con el club'],filas:[['1. Elige carrera','Está completa','Ofrecer lista de espera'],['2. Rellena datos','Es menor de edad','Pedir autorización firmada'],['2. Rellena datos','Ya estaba inscrita','Mostrar su inscripción, no crear otra'],['3. Paga','El banco rechaza la tarjeta','Guardar la plaza 15 minutos'],['3. Paga','Cierra el navegador','La plaza se libera al pasar los 15 minutos'],['4. Confirma','El pago llega y no quedan plazas','No puede ocurrir: se reserva antes de pagar'],['5. Correo','La dirección no existe','La inscripción vale. Aviso en su cuenta']]},
fin:['De cinco pasos han salido siete extensiones y dos reglas nuevas: la reserva de 15 minutos y la autorización de menores. Ninguna estaba en la petición inicial.','El caso 4 muestra otro beneficio. Al pensarlo se decide el orden, reservar y después cobrar, y se elimina un problema que habría obligado a hacer devoluciones.']},
codigo:[{t:'Un requisito de rapidez que se comprueba',p:['El requisito es «el 95 % de las búsquedas tarda menos de 300 ms». Se comparan dos versiones con la misma media.'],
src:String.raw`import math

def percentil(datos, p):
    orden = sorted(datos)
    return orden[math.ceil(p / 100 * len(orden)) - 1]

estable = [180] * 10 + [220] * 10
irregular = [100] * 18 + [1100] * 2

for nombre, t in [("estable", estable), ("irregular", irregular)]:
    media = sum(t) / len(t)
    p95 = percentil(t, 95)
    print(f"{nombre:<10} media {media:.0f} ms  p95 {p95} ms ",
          "cumple" if p95 < 300 else "NO cumple")`,
observa:['Las dos medias son de 200 ms. En la segunda, una de cada diez búsquedas tarda más de un segundo. Un requisito escrito con la media la habría dado por buena.']}],
ejercicios:[
{p:'Un contrato exige una disponibilidad del 99,5 % en meses de 30 días. ¿Cuántas horas de parada se permiten al mes?',r:3.6,tol:.01,u:'horas',pista:'Un mes tiene 720 horas.',sol:'720 × 0,005 = 3,6 horas. Con el 99,9 % serían 43,2 minutos.',py:'print(720*0.005)'},
{p:'Un caso de uso tiene 6 pasos. Los pasos 2 y 4 tienen dos extensiones cada uno y el 5, una. ¿Cuál es el mínimo de escenarios para recorrer el flujo principal y todas las extensiones por separado?',r:6,u:'escenarios',pista:'Uno por el flujo principal y otro por cada extensión.',sol:'1 + 2 + 2 + 1 = 6.',py:'print(1+2+2+1)'},
{p:'Diez tiempos de respuesta ordenados son 90, 95, 100, 110, 120, 130, 150, 180, 240 y 900 ms. ¿Cuál es el percentil 90 con la definición de la ficha?',r:240,u:'ms',pista:'Busca la posición techo(0,9 × 10).',sol:'La posición es la 9 y su valor, 240. El 900 queda fuera del percentil 90, pero aparecería en el 95.',py:'import math\nt=[90,95,100,110,120,130,150,180,240,900]\nprint(t[math.ceil(.9*10)-1])'}],
reto:{t:'Detectar requisitos que no se pueden comprobar',p:['Completa `revisar(requisitos)`. Recibe una lista de textos y devuelve los que contienen alguna palabra vaga y ningún dígito, en el mismo orden.','Las palabras vagas son: rápido, fácil, intuitivo, moderno, robusto y eficiente. Compara en minúsculas y como palabra entera, sin contar los signos `.` y `,` pegados.'],
plantilla:String.raw`VAGAS = {"rápido", "fácil", "intuitivo", "moderno", "robusto", "eficiente"}

def revisar(requisitos):
    return requisitos`,
solucion:String.raw`VAGAS = {"rápido", "fácil", "intuitivo", "moderno", "robusto", "eficiente"}

def revisar(requisitos):
    dudosos = []
    for r in requisitos:
        palabras = {p.strip(".,") for p in r.lower().split()}
        tiene_cifra = any(c in "0123456789" for c in r)
        if palabras & VAGAS and not tiene_cifra:
            dudosos.append(r)
    return dudosos`,
casos:[['revisar(["Debe ser rápido."])','["Debe ser rápido."]'],['revisar(["Será rápido: menos de 300 ms"])','[]'],['revisar(["Exporta la lista en CSV"])','[]'],['revisar(["Fácil, moderno e intuitivo", "Cierra a las 12"])','["Fácil, moderno e intuitivo"]'],['revisar([])','[]'],['revisar(["Usa un algoritmo eficientemente"])','[]']],
comentario:'Una lista de palabras no juzga si un requisito es bueno, pero señala dónde preguntar. Una cifra tampoco lo arregla todo: «rápido, en 2 clics» sigue sin decir cuánto tarda.'},
practica:['Los mejores requisitos salen de mirar cómo trabaja la gente. Pide que te enseñen la hoja de cálculo que usan, con sus colores y sus notas. Ahí están las excepciones que nadie menciona en una reunión.','En productos con usuarios, parte de los requisitos se descubre midiendo: qué buscan sin encontrar, en qué paso abandonan. Lo verás en [[17.10]] y en el bloque de diseño de experiencia de usuario.','No hace falta un documento de cien páginas. Hace falta que lo decidido esté escrito en un sitio que todos consultan, con su fecha, y que se actualice cuando cambia.'],
errores:[
['Copiar la solución que propone el cliente','Es una pista sobre el problema. Pregunta para qué la usaría.'],
['Escribir solo el camino feliz','Los errores, las cancelaciones y los permisos aparecen después, cuando el diseño ya no los admite bien.'],
['Usar adjetivos en los requisitos de calidad','«Seguro» y «escalable» no se comprueban. Pon una situación, una medida y un límite.'],
['Dar por entendido un término','Para el club, «inscrito» puede ser quien ha rellenado el formulario o quien ha pagado. Define las palabras del negocio.']],
test:[
['¿Cuál es un requisito comprobable?',['El sistema será muy intuitivo y dará una buena experiencia al inscribirse','El 90 % de los usuarios nuevos se inscribe sin ayuda en menos de 4 minutos','La interfaz será agradable en móviles y ordenadores'],1,'Se puede preparar una prueba con personas y decir si se cumple.'],
['¿Qué aporta el «para qué» de una historia de usuario?',['Permite proponer otra solución','Fija el lenguaje de programación','Sustituye a los criterios de aceptación'],0,'Conociendo el objetivo se puede encontrar un camino mejor.'],
['¿Qué parte de un caso de uso descubre más trabajo oculto?',['El paso principal','Las extensiones','La precondición'],1,'Recogen qué pasa cuando un paso no sale bien.'],
['«Debe responder en menos de 200 ms» es un requisito…',['funcional','de calidad','de datos'],1,'Describe cómo de bien funciona. Falta añadir con qué carga y en qué porcentaje de casos.'],
['¿Por qué se usa el percentil 95 y no la media?',['Porque es más fácil de calcular que la media','Porque la media puede ocultar muchas peticiones lentas','Porque descarta los valores raros'],1,'Unos pocos casos malos se diluyen en la media.']],
fuentes:[['GOV.UK · Writing user stories (inglés)','https://www.gov.uk/service-manual/agile-delivery/writing-user-stories'],['Government Technology Blog · Creating better acceptance criteria (inglés)','https://technology.blog.gov.uk/2015/03/04/creating-better-acceptance-criteria-for-user-stories/'],['Caso de uso · Wikipedia','https://es.wikipedia.org/wiki/Caso_de_uso']]
})
ampliar('17.02',{
minutos:65,
clave:'Git guarda fotos del proyecto enlazadas entre sí. Una rama es solo una etiqueta que apunta a una de ellas. Con esa imagen, fusionar, deshacer y recuperar trabajo dejan de parecer magia, y la revisión de código se convierte en leer un cambio pequeño con calma.',
objetivos:['Explicar qué guarda un commit y qué es una rama.','Predecir cuándo una fusión es automática y cuándo hay conflicto.','Elegir entre fusionar, reorganizar y revertir según quién tenga ya los commits.','Preparar y revisar una propuesta de cambio pequeña y clara.'],
requiere:['07.02','03.08'],
abre:['17.09','17.10','18.10'],
desarrollo:[
{t:'Fotos enlazadas',p:[
'Sin control de versiones acabas con `web_final2_bueno.zip`. Si algo falla, no sabes qué cambió ni cuándo. **Git** guarda el historial completo de un proyecto en cada copia.',
'Un **commit** es una foto de todos los archivos junto con autor, fecha, mensaje y el identificador de su commit anterior, su **padre**. El identificador es un resumen criptográfico de todo eso. Si cambias una coma de un commit antiguo, cambia su identificador y el de todos los que vienen después.',
'Los commits forman un grafo dirigido sin ciclos. Cada uno apunta hacia atrás.']},
{t:'Tres zonas y una etiqueta que se mueve',p:[
{lista:['El **directorio de trabajo**, donde editas.','El **área de preparación**, donde `git add` coloca lo que entrará en la próxima foto.','El **repositorio**, donde `git commit` la guarda.']},
'La zona intermedia permite dividir una tarde de cambios en dos commits con sentido. `git add -p` te deja elegir trozo a trozo.',
'Una **rama** es un nombre que apunta a un commit. Crear una cuesta escribir 40 caracteres en un archivo, no copiar el proyecto. Al hacer un commit, la rama actual avanza. `HEAD` indica en cuál estás.']},
{t:'Fusionar',p:[
'Para mezclar dos ramas, Git busca el último commit común, la **base**, y compara. Lo que solo cambió un lado se acepta. Si los dos cambiaron la misma zona de forma distinta, hay un **conflicto** y decides tú.',
'Un conflicto no es un error: es una pregunta. Git marca las dos versiones, eliges o combinas, ejecutas las pruebas y confirmas. Que no haya conflictos tampoco garantiza nada. Si una persona renombra una función y otra añade una llamada con el nombre antiguo en otro archivo, la mezcla es limpia y el programa falla.',
'`git merge` crea un commit con dos padres. `git rebase` vuelve a aplicar tus commits a partir de otro punto, para dejar una línea recta. Son copias con identificadores nuevos, así que **no reorganices commits que otras personas ya tienen**.']},
{t:'Deshacer sin perder',p:[
{tabla:{cab:['Situación','Orden'],filas:[['Descartar cambios sin confirmar en un archivo','`git restore archivo`'],['Corregir el último commit, aún sin compartir','`git commit --amend`'],['Anular un commit que ya está publicado','`git revert id`, que crea otro contrario'],['Encontrar un commit que creías perdido','`git reflog`'],['Buscar qué commit introdujo un fallo','`git bisect`']]}},
'Lo que se ha confirmado casi siempre se puede recuperar durante semanas. Lo que no se ha confirmado nunca, no. `git restore` y `git reset --hard` borran cambios sin guardar y no preguntan.']},
{t:'Revisar código',p:[
'En una **propuesta de cambio** o pull request, otra persona lee tu trabajo antes de que se incorpore. Encuentra fallos, reparte conocimiento y mantiene un estilo común.',
'La persona que revisa rinde mucho mejor con cambios pequeños. Si propones 1.500 líneas recibirás un «me parece bien». Con 150, comentarios útiles. Separa siempre un cambio de formato o de nombres de un cambio de comportamiento.',
'Al revisar, mira por este orden: si resuelve lo que dice, si el diseño encaja, qué casos faltan, si las pruebas fallarían de verdad y, al final, los detalles. El formato lo comprueba una herramienta. Comenta el código y no a la persona, explica el motivo y distingue lo que hay que cambiar de lo que es una sugerencia.']}
],
formal:[
{n:'Commit',f:'id = hash(árbol de archivos, padres, autor, fecha, mensaje)',d:'Cualquier cambio en el contenido o en la historia produce otro identificador.'},
{n:'Historia',f:'grafo dirigido acíclico con aristas hijo → padre',d:'El primer commit no tiene padre. Una fusión tiene dos.'},
{n:'Base de fusión',f:'antepasado común más cercano de A y B',d:'Es la referencia para saber quién cambió cada línea.'},
{n:'Avance rápido',f:'A es antepasado de B ⟹ basta mover la etiqueta de A a B',d:'No hace falta ningún commit de fusión.'},
{n:'Fusión de tres vías',f:'si A = B, A;  si A = base, B;  si B = base, A;  si no, conflicto',d:'Se aplica a cada zona del archivo.'}],
ejemplo:{t:'Una corrección urgente a mitad de un trabajo',p:[
'Estás en la rama `filtros` y avisan de un fallo en producción. La rama `main` apunta a C2.',
{figura:faGrafo({nodos:{C1:[60,70],C2:[170,70],C5:[300,70],M:[450,70],C3:[240,170],C4:[360,170]},aristas:[['C2','C1'],['C5','C2'],['M','C5'],['C3','C2'],['C4','C3'],['M','C4']],dirigido:true,radio:22,alto:220,titulo:'Historia de Git con una rama de filtros, una corrección en main y un commit de fusión con dos padres'}),pie:'Cada flecha va de un commit a su padre. M es la fusión y tiene dos.'}],
traza:{cab:['Orden','main','filtros','Comentario'],filas:[['Situación inicial','C2','C4','C3 y C4 salen de C2'],['`git switch -c urgente main`','C2','C4','Nueva etiqueta en C2'],['`git commit` con el arreglo','C2','C4','`urgente` avanza a C5'],['Se revisa y se fusiona en main','C5','C4','Avance rápido: main solo se mueve'],['`git switch filtros` y sigue el trabajo','C5','C4','Tus archivos vuelven a estar como los dejaste'],['Se fusiona `filtros` en main','M','C4','La base es C2 y M tiene dos padres']]},
fin:['En ningún momento se ha copiado el proyecto ni se han mezclado los dos trabajos. Antes de cambiar de rama hay que confirmar o apartar con `git stash` lo que esté a medias.']},
codigo:[{t:'Fusión de tres vías por líneas',p:['Para simplificar, las tres versiones tienen el mismo número de líneas. Git alinea antes las que se han añadido o borrado.'],
src:String.raw`def fusionar(base, a, b):
    salida, conflictos = [], 0
    for x, y, z in zip(base, a, b):
        if y == z or z == x:
            salida.append(y)
        elif y == x:
            salida.append(z)
        else:
            salida += ["<<<<<<< a", y, "=======", z, ">>>>>>> b"]
            conflictos += 1
    return salida, conflictos

base = ["titulo = 'Carreras'", "limite = 20", "orden = 'fecha'"]
ana  = ["titulo = 'Calendario'", "limite = 20", "orden = 'fecha'"]
luis = ["titulo = 'Carreras'", "limite = 50", "orden = 'fecha'"]
eva  = ["titulo = 'Pruebas'", "limite = 20", "orden = 'km'"]

for nombre, otra in [("ana + luis", luis), ("ana + eva", eva)]:
    lineas, n = fusionar(base, ana, otra)
    print(nombre, "conflictos:", n)
    for l in lineas:
        print("   ", l)`,
observa:['Ana y Luis tocaron líneas distintas y se conservan los dos cambios. Ana y Eva cambiaron el título de forma diferente, y ahí hay que preguntar.']},
{t:'Identificadores que dependen del pasado',p:['Un resumen casero, sin valor criptográfico, basta para ver el efecto en cadena.'],
src:String.raw`def resumen(texto):
    v = 5381
    for c in texto:
        v = (v * 33 + ord(c)) % 16 ** 7
    return f"{v:07x}"

def historia(mensajes):
    padre, ids = "", []
    for m in mensajes:
        padre = resumen(padre + "|" + m)
        ids.append(padre)
    return ids

print(historia(["inicio", "lista", "filtro"]))
print(historia(["inicio", "listas", "filtro"]))`,
observa:['Cambia el segundo mensaje y también cambia el tercer identificador. Por eso reescribir un commit publicado deja a los demás con una historia distinta.']}],
ejercicios:[
{p:'En la figura del ejemplo, ¿cuántos commits son antepasados de M, sin contarlo a él?',r:5,u:'commits',pista:'Sigue todas las flechas hacia atrás.',sol:'C5, C4, C3, C2 y C1. Desde un commit se llega a toda su historia.',py:'p={"M":["C5","C4"],"C5":["C2"],"C4":["C3"],"C3":["C2"],"C2":["C1"],"C1":[]}\nv=set();q=["M"]\nwhile q:\n    for x in p[q.pop()]:\n        if x not in v: v.add(x);q.append(x)\nprint(len(v))'},
{p:'Un fallo se introdujo en alguno de los últimos 200 commits. ¿Cuántas pruebas hacen falta como máximo con `git bisect`?',r:8,u:'pruebas',pista:'Cada prueba descarta la mitad.',sol:'2^{7} = 128 no llega y 2^{8} = 256 sí. Son 8 pruebas. Funciona bien si cada commit se puede ejecutar por separado.',py:'import math\nprint(math.ceil(math.log2(200)))'},
{p:'La base tiene la línea `n = 10`. En tu rama es `n = 10` y en la otra, `n = 15`. ¿Qué número queda tras la fusión?',r:15,pista:'¿Quién ha cambiado algo respecto a la base?',sol:'Solo cambió la otra rama, así que se acepta su versión, 15, sin conflicto.',py:'print(15)'}],
reto:{t:'Encontrar la base de fusión',p:['Completa `base(padres, a, b)`. `padres` asocia cada commit con la lista de sus padres. Devuelve el antepasado común de `a` y `b` más cercano a `a`, contando también a los propios `a` y `b`. Si no hay ninguno, devuelve `None`.','Recorre la historia de `a` por niveles con una cola.'],
plantilla:String.raw`from collections import deque

def antepasados(padres, c):
    # Conjunto con c y todos los commits alcanzables
    return {c}

def base(padres, a, b):
    return None`,
solucion:String.raw`from collections import deque

def antepasados(padres, c):
    vistos, pila = {c}, [c]
    while pila:
        for p in padres[pila.pop()]:
            if p not in vistos:
                vistos.add(p)
                pila.append(p)
    return vistos

def base(padres, a, b):
    de_b = antepasados(padres, b)
    cola, vistos = deque([a]), {a}
    while cola:
        c = cola.popleft()
        if c in de_b:
            return c
        for p in padres[c]:
            if p not in vistos:
                vistos.add(p)
                cola.append(p)
    return None`,
casos:[['base({1: [], 2: [1], 3: [2], 4: [2]}, 3, 4)','2'],['base({1: [], 2: [1], 3: [2]}, 1, 3)','1'],['base({1: [], 2: [1], 3: [2]}, 3, 2)','2'],['base({1: [], 2: []}, 1, 2)','None'],['base({1: [], 2: [1], 3: [1], 4: [2, 3], 5: [3]}, 4, 5)','3'],['base({1: []}, 1, 1)','1']],
comentario:'Es un recorrido en anchura como el de [[12.06]]. Si la base coincide con `a`, la fusión es un avance rápido. En historias con fusiones cruzadas puede haber varias bases y Git usa una estrategia más elaborada.'},
practica:['Escribe el mensaje del commit para quien lo lea dentro de un año: una primera línea corta que diga qué hace y, debajo, el motivo. El qué ya se ve en las diferencias. El porqué, no.','Muchos equipos trabajan con ramas que viven uno o dos días. Cuanto más dura una rama, más se separa del resto y peor es la fusión. Si algo no está terminado, se integra desactivado tras un interruptor.','Protege la rama principal en GitHub o GitLab: que exija una revisión y las pruebas en verde. Añade un archivo `.gitignore` desde el primer día para no subir dependencias, archivos generados ni secretos.'],
errores:[
['Forzar el envío a una rama compartida','`git push --force` puede borrar el trabajo de otra persona. En tu propia rama usa `--force-with-lease`, que comprueba antes si alguien ha añadido algo.'],
['Hacer un commit gigante al final del día','No se puede revisar ni revertir por partes. Confirma cada paso que tenga sentido.'],
['Resolver conflictos eligiendo siempre lo tuyo','Eliminas el cambio de otra persona sin leerlo. Entiende las dos versiones y ejecuta las pruebas.'],
['Creer que borrar un secreto lo elimina','Sigue en el historial. Cámbialo en el servicio que lo emitió.']],
test:[
['¿Qué es una rama en Git?',['Una copia completa de los archivos del proyecto','Un nombre que apunta a un commit','Una lista con las diferencias entre dos versiones'],1,'Por eso crear y borrar ramas es inmediato.'],
['¿Cuándo hay un conflicto?',['Cuando los dos lados cambian la misma zona de forma distinta','Cuando los dos lados cambian el mismo archivo','Cuando las ramas tienen distinto número de commits'],0,'Si tocan zonas separadas del mismo archivo, la mezcla es automática.'],
['Hay que anular un commit que todo el equipo ya tiene. ¿Qué usas?',['`git revert`','`git reset --hard`','`git rebase`'],0,'Añade un cambio contrario sin reescribir la historia común.'],
['¿Qué riesgo tiene un `rebase` de commits compartidos?',['Crea commits nuevos y los demás conservan los antiguos','Borra en el servidor las ramas que salían de esos commits','Une los cambios de todos en un solo commit'],0,'Aparecen duplicados y fusiones confusas.'],
['¿Qué hace más útil una revisión?',['Que el cambio sea pequeño y tenga un solo propósito','Que participe en ella todo el equipo','Que reúna todos los cambios de la semana'],0,'La atención baja mucho cuando hay cientos de líneas.']],
fuentes:[['Pro Git · Procedimientos básicos para ramificar y fusionar','https://git-scm.com/book/es/v2/Ramificaciones-en-Git-Procedimientos-B%C3%A1sicos-para-Ramificar-y-Fusionar'],['Pro Git · Reorganizar el trabajo realizado','https://git-scm.com/book/es/v2/Ramificaciones-en-Git-Reorganizar-el-Trabajo-Realizado'],['Google · What to look for in a code review (inglés)','https://google.github.io/eng-practices/review/reviewer/looking-for.html']]
})
ampliar('17.03',{
minutos:60,
clave:'Modelar el dominio es llevar al código las palabras y las reglas de quien conoce el problema. Un buen modelo no deja crear objetos sin sentido: si una regla importa, está en un solo sitio y nadie puede saltársela.',
objetivos:['Construir un vocabulario común y usarlo en el código.','Distinguir entidades de objetos valor.','Proteger las reglas de un grupo de objetos con un agregado.','Reconocer cuándo una misma palabra necesita dos modelos.'],
requiere:['17.01','15.01','10.03'],
abre:['17.04','17.06'],
desarrollo:[
{t:'Las palabras del problema',p:[
'En el club hablan de «dorsal», «inscripción» y «lista de espera». En el código hay `UserEventRelation`, `status = 3` y `processData()`. Cada conversación exige una traducción, y en cada traducción se pierde algo. Cuando dicen «al anular se libera la plaza», nadie encuentra dónde está eso.',
'El **modelado de dominio** parte de un **lenguaje común**: las mismas palabras al hablar, en las pruebas y en el código. Si una clase se llama `Inscripcion` y tiene un método `anular()`, quien conoce el negocio puede seguir la conversación.',
'La idea se popularizó con el libro Domain-Driven Design de Eric Evans, publicado en 2003.']},
{t:'Entidades y objetos valor',p:[
{lista:['Una **entidad** tiene identidad. Ana sigue siendo Ana aunque cambie de correo y de club. Se compara por su identificador.','Un **objeto valor** se define por su contenido. Dos importes de 25 euros son intercambiables. Se compara por sus datos y no se modifica: si cambia, es otro.']},
'Los objetos valor quitan muchos errores. Un precio guardado como número suelto permite sumar euros con dólares o restar minutos a un importe. Un tipo `Dinero` con cantidad y moneda lo impide, y tiene un sitio natural para el redondeo.',
'La misma cosa puede ser valor en un sistema y entidad en otro. Un billete es un valor para ti y una entidad para quien controla los números de serie.']},
{t:'Reglas dentro del modelo',p:[
'Un modelo **anémico** es una bolsa de datos con campos públicos, y las reglas están repartidas por las pantallas. En una se comprueba el aforo y en otra, no.',
'En un modelo con reglas, el objeto no permite llegar a un estado prohibido. `carrera.plazas -= 1` desaparece y en su lugar está `carrera.inscribir(corredor)`, que comprueba y cambia a la vez. Una regla que siempre debe cumplirse es un **invariante**.',
'La comprobación también va en la construcción. Si no se puede crear un `Dorsal` con el número −4, el resto del programa no necesita comprobarlo.']},
{t:'Agregados: una puerta para cada grupo',p:[
'«No hay más inscritos que plazas» afecta a la carrera y a todas sus inscripciones. Si alguien puede añadir una inscripción por su cuenta, la regla se rompe. Un **agregado** es un grupo de objetos que se modifican juntos a través de uno, la **raíz**. Aquí, la raíz es `Carrera`.',
'El agregado marca también el tamaño de la transacción: se carga, se cambia y se guarda entero. Por eso conviene que sea pequeño. Si el club, sus carreras y todos los corredores fueran un solo agregado, dos personas trabajando en carreras distintas chocarían.',
'Entre agregados se guardan identificadores, no referencias directas. Y lo que ocurre en uno puede avisarse a otros con un **suceso**, como «inscripción anulada».']},
{t:'Una palabra, dos significados',p:[
'Para la tienda del club, un «producto» tiene fotos, descripción y precio. Para el almacén tiene peso, estantería y existencias. Una sola clase con treinta campos no satisface a ninguno, y cada cambio de uno molesta al otro.',
'La solución es admitir que son dos modelos, cada uno válido en su **contexto delimitado**, y traducir en la frontera. Comparten el código del producto y poco más.',
'No todo merece este esfuerzo. Una pantalla que guarda y lista categorías no tiene reglas que proteger. Reserva el modelado cuidadoso para la parte que distingue a tu negocio.']}
],
formal:[
{n:'Igualdad de entidades',f:'a = b ⟺ id(a) = id(b)',d:'Los demás datos pueden cambiar con el tiempo.'},
{n:'Igualdad de valores',f:'a = b ⟺ todos sus campos son iguales',d:'Al ser inmutables, se pueden compartir sin peligro.'},
{n:'Invariante',f:'I(s) ∧ s →^{op} s′ ⟹ I(s′)',d:'Si se cumple antes de cada operación, se cumple después. Se demuestra como una inducción.'},
{n:'Agregado',f:'(raíz, internos), y todo cambio pasa por la raíz',d:'Nadie de fuera guarda referencias para modificar los internos.'},
{n:'Traducción entre contextos',f:'t : Modelo_{A} → Modelo_{B}',d:'Está en un único lugar, en la frontera. Si A cambia, solo cambia t.'}],
ejemplo:{t:'Clasificar lo que hay en una carrera',p:[
'Decide para cada concepto si es entidad, valor o regla, y dónde va.'],
traza:{cab:['Concepto','Qué es','Motivo'],filas:[['Corredor','Entidad, raíz de su agregado','Conserva su identidad aunque cambien sus datos'],['Precio de inscripción','Valor','25 € son 25 €. Lleva cantidad y moneda'],['Carrera','Entidad y raíz','Protege aforo y plazos'],['Inscripción','Entidad dentro de Carrera','Tiene estado propio: pendiente, pagada, anulada'],['Tiempo de llegada','Valor','Se compara por su duración'],['«Aforo máximo 300»','Invariante de Carrera','Debe cumplirse tras cada cambio'],['«Se cierra 5 días antes»','Regla de Carrera','Necesita la fecha de hoy, que se recibe como dato']]},
fin:['La última fila esconde un detalle práctico. Si `inscribir` pregunta la hora al sistema, no podrás probar qué ocurre el día del cierre. Recibir la fecha como argumento lo resuelve.','`Inscripcion` guarda el identificador del corredor y no el objeto completo. Cargar una carrera no obliga a cargar trescientos perfiles.']},
codigo:[{t:'Un agregado y un valor',p:['`Dinero` impide mezclar monedas. `Carrera` es la única puerta para inscribir y anular.'],
src:String.raw`class ReglaRota(Exception):
    pass

class Dinero:
    def __init__(self, centimos, moneda="EUR"):
        self.centimos, self.moneda = centimos, moneda
    def __add__(self, otro):
        if self.moneda != otro.moneda:
            raise ReglaRota("monedas distintas")
        return Dinero(self.centimos + otro.centimos, self.moneda)
    def __eq__(self, otro):
        return (self.centimos, self.moneda) == (otro.centimos, otro.moneda)
    def __repr__(self):
        return f"{self.centimos / 100:.2f} {self.moneda}"

class Carrera:
    def __init__(self, aforo, precio):
        self._aforo, self._precio = aforo, precio
        self._inscritos = {}
    def inscribir(self, corredor_id):
        if corredor_id in self._inscritos:
            raise ReglaRota("ya inscrito")
        if len(self._inscritos) >= self._aforo:
            raise ReglaRota("completa")
        self._inscritos[corredor_id] = self._precio
    def anular(self, corredor_id):
        if self._inscritos.pop(corredor_id, None) is None:
            raise ReglaRota("no estaba inscrito")
    def recaudado(self):
        total = Dinero(0)
        for p in self._inscritos.values():
            total = total + p
        return total

c = Carrera(2, Dinero(2550))
for accion, quien in [("inscribir", 1), ("inscribir", 1), ("inscribir", 2),
                      ("inscribir", 3), ("anular", 1), ("inscribir", 3)]:
    try:
        getattr(c, accion)(quien)
        print(accion, quien, "-> bien,", c.recaudado())
    except ReglaRota as e:
        print(accion, quien, "->", e)`,
observa:['El dinero se guarda en céntimos enteros, porque los decimales binarios no representan bien 25,50 y cantidades parecidas. Añade `Dinero(100) + Dinero(100, "USD")` y comprueba que se rechaza.']}],
ejercicios:[
{p:'Una carrera tiene aforo 3. Se ejecutan por orden: inscribir 1, 2, 2, 3, 4, anular 2, inscribir 4, inscribir 5. ¿Cuántas de las ocho operaciones se rechazan?',r:3,u:'operaciones',pista:'Lleva la cuenta de quién está dentro.',sol:'Se rechazan el segundo 2, por repetido, el primer 4, por estar completa, y el 5, por el mismo motivo.',py:'d=set();r=0\nfor o,x in [("i",1),("i",2),("i",2),("i",3),("i",4),("a",2),("i",4),("i",5)]:\n    if o=="a": d.discard(x)\n    elif x in d or len(d)>=3: r+=1\n    else: d.add(x)\nprint(r)'},
{p:'Hay cinco objetos: `Dinero(500,EUR)`, `Dinero(500,EUR)`, `Dinero(500,USD)`, el corredor 7 con nombre Ana y el corredor 7 con nombre Ana María. ¿Cuántos conceptos distintos hay?',r:3,u:'conceptos',pista:'Los valores se comparan por contenido y las entidades, por identificador.',sol:'5 euros, 5 dólares y el corredor 7. El cambio de nombre no crea otra persona.',py:'print(len({("d",500,"EUR"),("d",500,"USD"),("c",7)}))'},
{p:'Un agregado Carrera carga sus 300 inscripciones, de 200 bytes cada una, para comprobar el aforo. Si guarda en su lugar un contador de 8 bytes, ¿cuántos bytes se ahorran en cada operación?',r:59992,u:'bytes',pista:'Resta el contador al total de las inscripciones.',sol:'300 × 200 − 8 = 59.992. El modelo puede seguir siendo el mismo por fuera. A cambio, hay que actualizar el contador en la misma transacción que la inscripción.',py:'print(300*200-8)'}],
reto:{t:'Un intervalo de fechas que no se puede romper',p:['Completa la clase `Plazo`, un objeto valor con dos días en forma de números, `desde` y `hasta`, los dos incluidos. Al crearlo con `desde > hasta` debe lanzar `ValueError`.','Añade `contiene(dia)`, `solapa(otro)` y la igualdad por contenido.'],
plantilla:String.raw`class Plazo:
    def __init__(self, desde, hasta):
        self.desde, self.hasta = desde, hasta

    def contiene(self, dia):
        return False

    def solapa(self, otro):
        return False

def creado(desde, hasta):
    try:
        Plazo(desde, hasta)
        return True
    except ValueError:
        return False`,
solucion:String.raw`class Plazo:
    def __init__(self, desde, hasta):
        if desde > hasta:
            raise ValueError("el plazo termina antes de empezar")
        self.desde, self.hasta = desde, hasta

    def contiene(self, dia):
        return self.desde <= dia <= self.hasta

    def solapa(self, otro):
        return self.desde <= otro.hasta and otro.desde <= self.hasta

    def __eq__(self, otro):
        return (self.desde, self.hasta) == (otro.desde, otro.hasta)

def creado(desde, hasta):
    try:
        Plazo(desde, hasta)
        return True
    except ValueError:
        return False`,
casos:[['creado(5, 3)','False'],['creado(3, 3)','True'],['Plazo(1, 10).contiene(10)','True'],['Plazo(1, 5).solapa(Plazo(5, 9))','True'],['Plazo(1, 4).solapa(Plazo(5, 9))','False'],['Plazo(1, 9).solapa(Plazo(3, 4))','True'],['Plazo(1, 2) == Plazo(1, 2)','True']],
comentario:'Una vez creado, todo `Plazo` es correcto y nadie más tiene que comprobar el orden de las fechas. La condición de solape se entiende mejor al revés: no se solapan si uno termina antes de que empiece el otro.'},
practica:['Una técnica de grupo muy usada es el event storming: se escriben en notas los sucesos del negocio, «inscripción pagada», «carrera suspendida», y se ordenan en el tiempo con quienes conocen el proceso. En una tarde salen los conceptos, las reglas y las zonas donde nadie se pone de acuerdo.','Escribe un glosario corto con las palabras que hayan causado confusión y su definición acordada. Medio folio basta. Cuando el código use otra palabra, cámbiala.','La forma de las tablas no tiene por qué coincidir con la de los objetos. Un valor `Dinero` puede ser dos columnas. Deja que una capa de datos traduzca entre los dos.'],
errores:[
['Modelar pensando en las tablas','Acabas con una clase por tabla y ninguna regla. Empieza por los comportamientos y decide después cómo guardarlos.'],
['Usar textos y números para todo','`inscribir(12, 7)` no distingue la carrera del corredor. Un tipo propio evita intercambiarlos.'],
['Hacer un agregado enorme','Cada cambio bloquea demasiado. Pregunta qué reglas tienen que cumplirse en el mismo instante e incluye solo eso.'],
['Compartir una clase entre contextos por ahorrar','Dos equipos quedan atados a un modelo que no le va bien a ninguno.']],
test:[
['¿Cómo se comparan dos objetos valor?',['Por su contenido','Por su identificador','Por su dirección de memoria'],0,'No tienen identidad propia. Si coinciden los datos, son lo mismo.'],
['¿Qué es un invariante?',['Un atributo que no cambia desde que se crea','Una regla que se cumple antes y después de cada operación','Una comprobación que se hace solo al guardar'],1,'Por ejemplo, que los inscritos no superen el aforo.'],
['¿Para qué sirve la raíz de un agregado?',['Para que todo cambio pase por quien comprueba las reglas','Para que las demás clases hereden de ella sus atributos','Para guardar cada objeto por separado'],0,'Sin esa puerta única, cada parte del programa podría romper la regla.'],
['«Producto» significa cosas distintas para ventas y almacén. ¿Qué haces?',['Una clase con los campos de los dos','Un modelo en cada contexto y una traducción','Una clase base de la que hereden'],1,'Cada modelo queda pequeño y cambia por sus propios motivos.'],
['¿Qué caracteriza a un modelo anémico?',['Tiene datos, pero las reglas están fuera','Tiene reglas, pero le faltan datos','Tiene demasiadas clases pequeñas'],0,'Las reglas quedan repartidas y es fácil saltarse alguna.']],
fuentes:[['Martin Fowler · Bounded Context (inglés)','https://martinfowler.com/bliki/BoundedContext.html'],['Martin Fowler · Value Object (inglés)','https://martinfowler.com/bliki/ValueObject.html'],['Diseño guiado por el dominio · Wikipedia','https://es.wikipedia.org/wiki/Dise%C3%B1o_guiado_por_el_dominio']]
})
ampliar('17.04',{
minutos:60,
clave:'Los cinco principios SOLID persiguen lo mismo: que un cambio en los requisitos toque pocos sitios y no rompa lo demás. No son leyes. Se aplican cuando el código ya muestra que algo cambia a menudo o se prueba mal.',
objetivos:['Reconocer los motivos de cambio que mezcla una clase.','Añadir un comportamiento sin modificar código que ya funciona.','Detectar una herencia que incumple lo que promete la clase base.','Invertir una dependencia para poder probar las reglas sin infraestructura.'],
requiere:['17.03','10.04','10.05'],
abre:['17.05','17.06','17.07'],
desarrollo:[
{t:'S: un motivo para cambiar',p:[
'La clase `Informe` calcula los premios, da formato a la página y la envía por correo. Si cambia el reparto de premios, la tocas. Si cambia el diseño, también. Si cambia el proveedor de correo, otra vez. Tres personas con intereses distintos modifican el mismo archivo, y un arreglo de diseño puede romper un cálculo.',
'El principio de **responsabilidad única** pide que cada módulo responda ante un solo tipo de cambio. No significa «una clase, un método». La pregunta útil es quién pedirá modificarlo y por qué.']},
{t:'O: ampliar sin abrir lo que funciona',p:[
'El precio depende del tipo de corredor, y hay un `if` con cuatro ramas. Llega una quinta y hay que editar una función probada. Y el mismo `if` está copiado en otros dos lugares.',
'El principio **abierto-cerrado** propone un punto de ampliación: una tabla de tarifas o una lista de reglas a la que se añade una más. Lo que ya funcionaba no se toca.',
'Tiene un precio, que es una indirección más. Con dos casos que no cambian desde hace años, el `if` es mejor. Espera a la segunda o tercera variación antes de generalizar, porque entonces sabrás en qué dirección cambia.']},
{t:'L: cumplir lo prometido',p:[
'El principio de **sustitución de Liskov** dice que donde funciona la clase base debe funcionar cualquier derivada. La base hace promesas y la derivada las hereda, no solo los métodos.',
'Un `Archivo` tiene `leer` y `escribir`. Creas `ArchivoSoloLectura`, que hereda y lanza un error al escribir. Toda función que recibía un `Archivo` y escribía en él puede fallar ahora. La herencia compila, pero la relación «es un» es falsa.',
'Una derivada puede aceptar más de lo que aceptaba la base y prometer más, nunca al revés. Si te encuentras escribiendo `if isinstance(x, Tal)` para tratar un caso especial, la jerarquía te está avisando.']},
{t:'I: interfaces a medida de quien las usa',p:[
'Una función que solo necesita leer inscripciones recibe un objeto con veinte métodos, entre ellos `borrar_todo`. Para probarla tienes que imitar los veinte.',
'La **segregación de interfaces** pide que cada cliente dependa solo de lo que usa. En Python no hay que declararlo: basta con que la función utilice un método y que el objeto lo tenga. En TypeScript o Java se define un tipo pequeño, `LectorDeInscripciones`, y la clase grande lo cumple.']},
{t:'D: que manden las reglas',p:[
'Si `inscribir()` crea por dentro la conexión a PostgreSQL, las reglas del negocio dependen de un detalle técnico. No puedes probarlas sin base de datos.',
'La **inversión de dependencias** da la vuelta a la flecha. Las reglas definen lo que necesitan, «algo que guarde inscripciones», y la base de datos se adapta a eso. Lo más habitual es recibirlo como argumento, lo que se llama **inyección de dependencias**:',
{codigo:String.raw`def inscribir(carrera, corredor, almacen, avisar):
    carrera.inscribir(corredor)
    almacen.guardar(carrera)
    avisar(corredor, "Inscripción confirmada")`},
'En producción, `almacen` habla con PostgreSQL. En una prueba es una clase de cinco líneas con un diccionario. No hace falta ninguna biblioteca.']}
],
formal:[
{n:'Responsabilidad única',f:'motivos de cambio(módulo) = 1',d:'Un motivo es una persona o un área que puede pedir modificaciones.'},
{n:'Sustitución',f:'S <: T ⟹ toda propiedad demostrable de T se cumple en S',d:'Incluye resultados, errores e invariantes, no solo la firma de los métodos.'},
{n:'Contrato de una derivada',f:'pre_{base} ⟹ pre_{derivada}   y   post_{derivada} ⟹ post_{base}',d:'Exige lo mismo o menos y garantiza lo mismo o más.'},
{n:'Inversión de dependencias',f:'reglas → interfaz ← detalle',d:'Las dos flechas apuntan a la interfaz, que pertenece al lado de las reglas.'},
{n:'Coste de un cambio',f:'coste ≈ archivos tocados + pruebas que se rompen',d:'Es una medida informal para comparar dos diseños ante el mismo cambio.'}],
ejemplo:{t:'Llega una tarifa nueva',p:[
'El cálculo original es un `if` con tipos «general», «socio» y «menor». Compara qué hay que tocar en dos diseños cuando piden una tarifa para familias, y después, un descuento de última hora que se combina con cualquiera.'],
traza:{cab:['Cambio','Diseño con if','Diseño con reglas'],filas:[['Tarifa «familia»','Editar la función y sus 2 copias','Añadir una entrada a la tabla'],['Pruebas afectadas','Todas las del cálculo','Solo la nueva'],['Descuento combinable','Duplicar las 4 ramas','Añadir una regla a la lista'],['Probar solo el descuento','No se puede aislar','Se llama a su función'],['Leer el cálculo completo','Todo en un sitio','Hay que mirar tabla y reglas']]},
fin:['La última fila es el coste. El diseño con reglas reparte la información. Compensa porque las tarifas cambian cada temporada. Si fueran las mismas desde hace diez años, el `if` sería la opción más clara.']},
codigo:[{t:'Abierto a tarifas, cerrado a sorpresas',p:['Cada regla recibe el precio y los datos y devuelve otro precio. Las reglas del negocio no saben quién guarda ni quién avisa.'],
src:String.raw`def socio(precio, d):
    return precio * 80 // 100 if d.get("socio") else precio

def ultima_hora(precio, d):
    return precio + 500 if d["dias"] < 3 else precio

def precio(base, datos, reglas):
    for regla in reglas:
        base = regla(base, datos)
    return base

class AlmacenEnMemoria:
    def __init__(self):
        self.filas = []
    def guardar(self, fila):
        self.filas.append(fila)

def inscribir(datos, reglas, almacen, avisar):
    total = precio(2000, datos, reglas)
    almacen.guardar((datos["nombre"], total))
    avisar(f"{datos['nombre']}: {total / 100:.2f} euros")

almacen, mensajes = AlmacenEnMemoria(), []
reglas = [socio, ultima_hora]
inscribir({"nombre": "Ana", "socio": True, "dias": 10}, reglas, almacen, mensajes.append)
inscribir({"nombre": "Luis", "dias": 1}, reglas, almacen, mensajes.append)
inscribir({"nombre": "Eva", "socio": True, "dias": 1}, reglas, almacen, mensajes.append)
print("\n".join(mensajes))
print(almacen.filas)`,
observa:['Invierte el orden de las reglas y mira el precio de Eva: el descuento se aplicaría también al recargo. El orden es una decisión del negocio y ahora está escrito en una línea.']}],
ejercicios:[
{p:'Con las reglas del programa en el orden `[ultima_hora, socio]`, ¿cuántos euros paga Eva, que es socia y se apunta con 1 día de antelación?',r:20,u:'euros',pista:'Primero se suman 5 euros a los 20 de base.',sol:'20 + 5 = 25, y el 80 % son 20. En el orden original paga 16 + 5 = 21.',py:'print((2000+500)*80//100/100)'},
{p:'Una función admite `n` entre 1 y 100 y promete devolver un valor mayor o igual que 0. ¿Cuál de estas derivadas incumple la sustitución? A: admite de 1 a 200 y devuelve ≥ 0. B: admite de 1 a 100 y devuelve ≥ 10. C: admite de 1 a 50 y devuelve ≥ 0. Escribe la letra.',r:'C',pista:'La derivada puede exigir menos y prometer más.',sol:'C rechaza el 80, que la base aceptaba. A acepta más y B promete más, así que las dos valen.',py:'print("C")'},
{p:'Un módulo de reglas depende directamente de la base de datos, del correo y del reloj. Inviertes las tres dependencias. ¿Cuántas flechas salen ahora desde las reglas hacia módulos de infraestructura?',r:0,u:'flechas',pista:'¿A qué lado pertenecen las interfaces?',sol:'Ninguna. Las reglas dependen de tres interfaces suyas y los tres detalles dependen de ellas.',py:'print(0)'}],
reto:{t:'Comprobar la sustitución con pruebas',p:['Una pila promete que `sacar()` devuelve lo último que se metió y que `len` baja en uno. Completa `cumple(crear)`. Recibe una función que crea una pila vacía y devuelve `True` si respeta ese contrato al meter y sacar los valores 1, 2 y 3. Si algo lanza una excepción, devuelve `False`.'],
plantilla:String.raw`class Pila:
    def __init__(self): self.d = []
    def meter(self, x): self.d.append(x)
    def sacar(self): return self.d.pop()
    def __len__(self): return len(self.d)

class Cola(Pila):
    def sacar(self): return self.d.pop(0)

class Mirona(Pila):
    def sacar(self): return self.d[-1]

class Cerrada(Pila):
    def meter(self, x): raise RuntimeError("no admite más")

class Contadora(Pila):
    veces = 0
    def meter(self, x):
        self.veces += 1
        Pila.meter(self, x)

def cumple(crear):
    return True`,
solucion:String.raw`class Pila:
    def __init__(self): self.d = []
    def meter(self, x): self.d.append(x)
    def sacar(self): return self.d.pop()
    def __len__(self): return len(self.d)

class Cola(Pila):
    def sacar(self): return self.d.pop(0)

class Mirona(Pila):
    def sacar(self): return self.d[-1]

class Cerrada(Pila):
    def meter(self, x): raise RuntimeError("no admite más")

class Contadora(Pila):
    veces = 0
    def meter(self, x):
        self.veces += 1
        Pila.meter(self, x)

def cumple(crear):
    try:
        p = crear()
        for x in [1, 2, 3]:
            p.meter(x)
        for x in [3, 2, 1]:
            antes = len(p)
            if p.sacar() != x or len(p) != antes - 1:
                return False
        return len(p) == 0
    except Exception:
        return False`,
casos:[['cumple(Pila)','True'],['cumple(Cola)','False'],['cumple(Mirona)','False'],['cumple(Cerrada)','False'],['cumple(Contadora)','True']],
comentario:'`Cola` hereda de `Pila` para reutilizar código, pero cambia lo que promete. `Contadora` añade algo sin romper nada. Ejecutar las mismas pruebas sobre todas las derivadas es la forma práctica de vigilar este principio.'},
practica:['El principio que más se nota en el día a día es el último. Si las reglas reciben sus dependencias, las pruebas son rápidas y cambiar de proveedor afecta a un solo archivo. En muchas aplicaciones basta con pasar argumentos, sin contenedores de inyección.','Usa los principios como preguntas al revisar código: ¿quién pedirá cambiar esto?, ¿qué tendré que tocar?, ¿cómo lo pruebo sin red? Citar siglas en un comentario ayuda poco.','El nombre SOLID lo propuso Michael Feathers a partir de los principios que había reunido Robert C. Martin. Nacieron en la programación con objetos, pero valen igual para funciones y módulos.'],
errores:[
['Crear una interfaz por cada clase','Si solo hay una implementación y no la sustituyes ni en las pruebas, es un archivo más que mantener.'],
['Partir hasta que cada clase tiene un método','El comportamiento queda repartido en treinta archivos. La unidad es el motivo de cambio, no el tamaño.'],
['Heredar para reutilizar tres líneas','Heredas también las promesas. Si no puedes cumplirlas, usa composición.'],
['Generalizar por si acaso','Un punto de ampliación en el sitio equivocado estorba más que un `if`. Espera a ver cómo cambia de verdad.']],
test:[
['¿Cuándo tiene una clase demasiadas responsabilidades?',['Cuando la modifican por motivos sin relación entre sí','Cuando pasa de 200 líneas o de diez métodos','Cuando la usan muchas partes del programa'],0,'El tamaño puede ser una señal, pero lo que cuenta es quién pide los cambios.'],
['Una derivada lanza un error donde la base no lo hacía. ¿Qué principio falla?',['Abierto-cerrado','Sustitución de Liskov','Segregación de interfaces'],1,'El código que usaba la base puede dejar de funcionar.'],
['En la inversión de dependencias, ¿a quién pertenece la interfaz?',['A las reglas del negocio','Al adaptador de la base de datos','A la biblioteca externa'],0,'Las reglas dicen qué necesitan y el detalle se adapta.'],
['Una función solo lee, pero recibe un objeto con veinte operaciones. ¿Qué propone la I?',['Darle un tipo pequeño con lo que usa','Dividir la función en veinte, una por operación','Hacer que herede de ese objeto'],0,'Se reduce lo que hay que conocer y lo que hay que imitar en una prueba.'],
['Tienes un `if` con dos casos estables desde hace años. ¿Qué haces?',['Convertirlo en varias clases','Dejarlo como está','Aplicar el patrón estrategia'],1,'La indirección no aporta nada si no hay variación.']],
fuentes:[['Martin Fowler · DIP in the Wild (inglés)','https://martinfowler.com/articles/dipInTheWild.html'],['SOLID · Wikipedia','https://es.wikipedia.org/wiki/SOLID'],['Principio de sustitución de Liskov · Wikipedia','https://es.wikipedia.org/wiki/Principio_de_sustituci%C3%B3n_de_Liskov']]
})
ampliar('17.05',{
minutos:60,
clave:'Un patrón es una solución con nombre a un problema de diseño que se repite. Sirve para pensar y para entenderse en una frase. Se elige por el problema que tienes delante, y muchas veces en Python se reduce a pasar una función.',
objetivos:['Relacionar cinco patrones con el problema que resuelve cada uno.','Implementar estrategia, observador, adaptador y decorador con el código justo.','Prever los efectos secundarios de un observador.','Descartar un patrón cuando una solución más simple basta.'],
requiere:['17.04','10.07'],
abre:['17.06','17.09'],
desarrollo:[
{t:'Para qué sirve ponerles nombre',p:[
'Dices «ahí hay un adaptador» y quien te escucha sabe que una clase traduce entre dos interfaces y que no contiene reglas. Sin la palabra harían falta varias frases.',
'El libro Design Patterns, de Gamma, Helm, Johnson y Vlissides, reunió 23 en 1994, separados en tres grupos: de **creación** de objetos, de **estructura** y de **comportamiento**. Varios resolvían carencias de los lenguajes de entonces. Donde las funciones se pueden pasar como valores, algunos casi desaparecen.',
'Lo importante de cada patrón es el problema. Si lo eliges por el nombre, acabarás añadiendo clases que nadie necesitaba.']},
{t:'Estrategia: elegir un algoritmo',p:[
'El listado puede ordenarse por fecha, por distancia o por cercanía, y cada criterio es una fórmula. En lugar de un `if` dentro del listado, se le entrega el criterio.',
'En Java es una interfaz con varias clases. En Python es pasar una función: `sorted(carreras, key=por_distancia)`. Ya usabas el patrón sin llamarlo así. Tiene sentido convertirla en clase si guarda configuración propia.']},
{t:'Observador: avisar sin conocer',p:[
'Al confirmar una inscripción hay que enviar un correo, sumar en las estadísticas y avisar a la tienda. Si `confirmar()` llama a los tres, depende de los tres. Con un **observador**, publica «inscripción confirmada» y quien esté interesado se ha suscrito antes.',
'Es la base de los eventos del navegador y de las colas de mensajes. Trae preguntas que hay que contestar: ¿qué pasa si un suscriptor falla?, ¿importa el orden?, ¿quién se da de baja? Un suscriptor olvidado impide liberar la memoria. Y al leer `confirmar()` ya no se ve qué ocurre después.']},
{t:'Adaptador, decorador y fachada',p:[
{tabla:{cab:['Patrón','Problema','Qué hace'],filas:[['Adaptador','La biblioteca de pagos no tiene la forma que espera tu código','Cambia la interfaz, conserva el comportamiento'],['Decorador','Quieres añadir caché o registro sin tocar la función','Conserva la interfaz, añade comportamiento'],['Fachada','Usar un subsistema exige seis llamadas en orden','Ofrece una interfaz más simple']]}},
'Los tres envuelven algo y se confunden a menudo. Fíjate en qué cambia: la forma, lo que hace o la complejidad.',
'Python tiene sintaxis para el decorador, `@cache`. El orden importa: contar por fuera de la caché mide las peticiones, y contar por dentro, los cálculos reales.']},
{t:'Orden y estado',p:[
'El patrón **orden** o comando guarda una acción como un objeto: qué hacer y con qué datos. Al no ejecutarse en el momento, se puede poner en una cola, repetir, registrar o deshacer. Un editor que permite deshacer mantiene una pila de órdenes, y cada una sabe hacerse y deshacerse. Las operaciones pendientes de una aplicación sin conexión, que viste en [[16.10]], son lo mismo.',
'El patrón **estado** resuelve otro `if` que crece: el que pregunta en cada método en qué situación está el objeto. Una inscripción pendiente se puede pagar, y una anulada, no. Con una tabla de transiciones, como en [[16.07]], las reglas quedan juntas y se ven los huecos.']},
{t:'Fábrica, instancia única y cuándo parar',p:[
'Una **fábrica** concentra la decisión de qué objeto crear: según la configuración, un almacén en memoria o uno en PostgreSQL. El resto del programa recibe el objeto y no pregunta.',
'La **instancia única** o singleton garantiza un solo objeto accesible desde cualquier sitio. Equivale a una variable global: esconde dependencias y hace que una prueba afecte a la siguiente. Casi siempre es mejor crear un objeto al arrancar y pasarlo.',
'Antes de aplicar un patrón, escribe la versión sencilla. Si la versión con patrón no elimina una duplicación ni un `if` que crece, quédate con la primera.']}
],
formal:[
{n:'Estrategia',f:'contexto(datos, f) con f elegida fuera',d:'Es una función de orden superior. El contexto no sabe cuál ha recibido.'},
{n:'Observador',f:'publicar(e): para cada s en suscriptores(e), s(e)',d:'El emisor depende de la lista, no de cada suscriptor.'},
{n:'Adaptador',f:'a : InterfazAjena → InterfazPropia',d:'Traduce nombres, unidades y errores. No añade reglas.'},
{n:'Decorador',f:'d : (A → B) → (A → B)',d:'Entra y sale una función con la misma firma, así que se pueden encadenar.'},
{n:'Orden de decoradores',f:'d_{1}(d_{2}(f)) ≠ d_{2}(d_{1}(f)) en general',d:'En Python, el más cercano a la función se aplica primero.'}],
ejemplo:{t:'Elegir a partir del problema',p:[
'Lee cada situación y decide antes de descubrir la fila. Una de ellas no necesita ningún patrón.'],
traza:{cab:['Situación','Elección','Motivo'],filas:[['El servicio del tiempo devuelve Fahrenheit y tu código usa Celsius','Adaptador','Hay que traducir unidades en un solo sitio'],['El cálculo de premios cambia según la categoría','Estrategia','El algoritmo varía y el resto no'],['Hay que reintentar tres llamadas de red distintas','Decorador','Mismo añadido, misma firma'],['Tres pantallas deben actualizarse al cambiar un dorsal','Observador','Quien cambia el dorsal no debe conocerlas'],['Generar el PDF exige abrir, maquetar, numerar y cerrar','Fachada','Una función `crear_pdf(datos)` basta'],['Una función da formato a una fecha en dos páginas','Ninguno','Es una función normal']]},
fin:['En la tercera fila, reintentar es correcto solo si la llamada se puede repetir sin duplicar efectos. El patrón resuelve cómo añadirlo, no si se debe. Esa decisión se estudia en [[18.02]].']},
codigo:[{t:'Observador con un suscriptor que falla',p:['El correo no funciona. La inscripción no debería cancelarse por eso, y los demás suscriptores tienen que recibir el aviso.'],
src:String.raw`class Avisos:
    def __init__(self):
        self.suscritos = {}
    def suscribir(self, tipo, funcion):
        self.suscritos.setdefault(tipo, []).append(funcion)
    def publicar(self, tipo, dato):
        fallos = []
        for f in list(self.suscritos.get(tipo, [])):
            try:
                f(dato)
            except Exception as e:
                fallos.append(str(e))
        return fallos

total = {"inscritos": 0}

def contar(d):
    total["inscritos"] += 1

def correo(d):
    raise RuntimeError("servidor de correo caído")

avisos = Avisos()
avisos.suscribir("inscrito", correo)
avisos.suscribir("inscrito", contar)
print("fallos:", avisos.publicar("inscrito", "Ana"))
print("inscritos:", total["inscritos"])
print("sin suscriptores:", avisos.publicar("anulado", "Ana"))`,
observa:['Capturar el fallo evita que un suscriptor arrastre a los demás, pero alguien tiene que mirar la lista devuelta. Si se ignora, los correos se perderán en silencio.']},
{t:'El orden de los decoradores',p:['Uno cuenta llamadas y otro recuerda resultados. Se combinan de las dos maneras.'],
src:String.raw`def contar(f):
    def g(x):
        g.llamadas += 1
        return f(x)
    g.llamadas = 0
    return g

def recordar(f):
    memoria = {}
    def g(x):
        if x not in memoria:
            memoria[x] = f(x)
        return memoria[x]
    return g

def tarifa(km):
    return 5 + km // 2

fuera = contar(recordar(tarifa))
interior = contar(tarifa)
dentro = recordar(interior)
for km in [10, 21, 10, 10, 21]:
    fuera(km)
    dentro(km)
print("contador por fuera:", fuera.llamadas)
print("contador por dentro:", interior.llamadas)`,
observa:['Por fuera se cuentan las 5 peticiones. Por dentro, los 2 cálculos que de verdad se hicieron.']}],
ejercicios:[
{p:'Un sistema publica 3 tipos de suceso. El primero tiene 4 suscriptores, el segundo 2 y el tercero ninguno. Se publican 10, 5 y 8 sucesos respectivamente. ¿Cuántas funciones se ejecutan?',r:50,u:'ejecuciones',pista:'Multiplica en cada tipo.',sol:'10 × 4 + 5 × 2 + 8 × 0 = 50.',py:'print(10*4+5*2+8*0)'},
{p:'Se decora con `recordar(contar(f))` y se llama con los valores 3, 3, 5, 3, 8, 5. ¿Cuánto marca el contador?',r:3,u:'llamadas',pista:'La memoria está por fuera y solo deja pasar los valores nuevos.',sol:'Pasan 3, 5 y 8, una vez cada uno.',py:'print(len({3,3,5,3,8,5}))'},
{p:'¿Qué patrón conserva la interfaz y añade comportamiento? Escribe su nombre.',r:'DECORADOR',pista:'El adaptador cambia la interfaz y la fachada la simplifica.',sol:'El decorador. Como la firma no cambia, se pueden apilar varios.',py:'print("DECORADOR")'}],
reto:{t:'Un adaptador para dos cronómetros',p:['El sistema espera una función `leer()` que devuelva una lista de tuplas `(dorsal, segundos)` ordenada por tiempo. Los proveedores entregan otra cosa:',{lista:['A: textos como `"31;00:42:05"`, con horas, minutos y segundos.','B: diccionarios `{"bib": 31, "ms": 2525000}`.']},'Completa `adaptar_a(lineas)` y `adaptar_b(registros)`. En B, descarta la parte de milisegundos que no complete un segundo.'],
plantilla:String.raw`def adaptar_a(lineas):
    return []

def adaptar_b(registros):
    return []`,
solucion:String.raw`def ordenar(pares):
    return sorted(pares, key=lambda p: p[1])

def adaptar_a(lineas):
    pares = []
    for linea in lineas:
        dorsal, hora = linea.split(";")
        h, m, s = [int(x) for x in hora.split(":")]
        pares.append((int(dorsal), h * 3600 + m * 60 + s))
    return ordenar(pares)

def adaptar_b(registros):
    return ordenar([(r["bib"], r["ms"] // 1000) for r in registros])`,
casos:[['adaptar_a(["31;00:42:05"])','[(31, 2525)]'],['adaptar_a(["31;00:42:05", "7;00:38:12"])','[(7, 2292), (31, 2525)]'],['adaptar_a([])','[]'],['adaptar_b([{"bib": 31, "ms": 2525999}])','[(31, 2525)]'],['adaptar_b([{"bib": 1, "ms": 9000}, {"bib": 2, "ms": 8000}])','[(2, 8), (1, 9)]'],['adaptar_a(["5;01:00:00"]) == adaptar_b([{"bib": 5, "ms": 3600000}])','True']],
comentario:'Un tercer proveedor supone otra función y ningún cambio en la clasificación. Aquí se deciden también las diferencias de fondo, como qué hacer con los milisegundos.'},
practica:['Aprende primero a reconocerlos en las herramientas que ya usas. `sorted(key=…)` es una estrategia, `addEventListener` un observador, `@cache` un decorador y casi todo cliente de una API, una fachada o un adaptador.','Envolver las bibliotecas externas con un adaptador propio sale rentable cuando es probable cambiar de proveedor o cuando su forma no encaja con tu dominio. Hacerlo con todas es trabajo sin retorno.','Al nombrar clases, usa la palabra del problema antes que la del patrón. `TarifaPorDistancia` dice más que `EstrategiaPrecioConcreta1`.'],
errores:[
['Buscar dónde colocar un patrón recién aprendido','Empieza por una molestia concreta del código. Si no la hay, no hace falta.'],
['Confundir adaptador con decorador','El primero cambia la interfaz. El segundo la mantiene y añade algo.'],
['Usar la instancia única como variable global','Las pruebas se contaminan entre sí y las dependencias quedan ocultas. Pasa el objeto como argumento.'],
['Olvidar las bajas en un observador','Los objetos que ya no se usan siguen recibiendo avisos y ocupando memoria.']],
test:[
['Una API devuelve datos con otros nombres y unidades. ¿Qué aplicas?',['Observador','Adaptador','Estrategia'],1,'Se traduce en un único lugar y el resto del código no se entera.'],
['¿Qué patrón hay detrás de `sorted(xs, key=f)`?',['Estrategia','Fachada','Instancia única'],0,'El criterio de ordenación se elige desde fuera.'],
['¿Qué desventaja tiene un observador?',['Al leer el emisor no se ve qué ocurrirá','Hay que conocer la clase del suscriptor','Solo admite un suscriptor por suceso'],0,'Se gana independencia y se pierde visibilidad del flujo.'],
['¿Por qué se pueden encadenar decoradores?',['Porque devuelven algo con la misma firma','Porque modifican la función original','Porque el orden no importa nunca'],0,'Quien llama no distingue la función original de la decorada.'],
['Dos páginas usan el mismo formato de fecha. ¿Qué necesitas?',['Una fábrica abstracta','Una función','Un observador'],1,'Una función compartida elimina la duplicación sin más piezas.']],
fuentes:[['Refactoring Guru · Sumérgete en los patrones de diseño, muestra gratuita (PDF)','https://refactoring.guru/files/design-patterns-es-demo.pdf'],['freeCodeCamp · 4 patrones de diseño que deberías saber para desarrollo web','https://www.freecodecamp.org/espanol/news/4-patrones-de-diseno-que-deberias-saber-para-desarrollo-web-observador-singleton-estrategia-y-decorador/'],['Patrón de diseño · Wikipedia','https://es.wikipedia.org/wiki/Patr%C3%B3n_de_dise%C3%B1o']]
})
ampliar('17.06',{
minutos:60,
clave:'Un programa es modular cuando puedes cambiar una parte leyendo solo esa parte. Se consigue juntando lo que cambia a la vez, separando lo que no, y vigilando quién depende de quién. La forma de desplegarlo es otra decisión, y puede esperar.',
objetivos:['Valorar la cohesión y el acoplamiento de un conjunto de módulos.','Detectar ciclos en las dependencias y romperlos.','Dibujar un núcleo de reglas que no dependa de la infraestructura.','Comparar un monolito modular con microservicios.'],
requiere:['17.04','17.05','03.08'],
abre:['17.08','18.01'],
desarrollo:[
{t:'Cuando todo toca con todo',p:[
'Cambias el formato de los dorsales y deja de funcionar el envío de correos. Nadie entiende la relación, pero existe: el correo leía directamente una tabla de inscripciones y partía el dorsal por un guion.',
'En ese programa cualquier cambio exige conocerlo entero. Al principio da igual, porque cabe en la cabeza de una persona. Con cuatro personas y dos años, cada modificación da miedo.',
'La **arquitectura** es el conjunto de decisiones difíciles de cambiar: en qué partes se divide el sistema, qué ofrece cada una y qué puede depender de qué.']},
{t:'Cohesión y acoplamiento',p:[
'La **cohesión** mide cuánto tienen que ver entre sí las cosas de un módulo. Un módulo `inscripciones` con sus reglas, sus datos y sus pantallas es cohesivo. Uno llamado `utilidades`, no.',
'El **acoplamiento** mide cuánto necesita un módulo saber de otro. Llamar a `plazas_libres(carrera)` acopla poco. Leer sus tablas, compartir variables o confiar en el orden interno de sus llamadas acopla mucho.',
'Una pista práctica está en el historial de Git. Si dos carpetas aparecen juntas en la mayoría de los commits, están acopladas, diga lo que diga el diagrama. Quizá deban ser un solo módulo.']},
{t:'Dividir por capas o por funcionalidad',p:[
'Mucha gente organiza por tipo técnico: carpetas `controladores`, `modelos`, `vistas`. Para añadir una lista de espera tocas las tres. Si divides por funcionalidad, `inscripciones`, `resultados`, `tienda`, el cambio queda dentro de una.',
'Cada módulo tiene una **interfaz pública** pequeña y el resto es interno. Cuanto más se esconda, más se puede cambiar. Una regla sencilla para empezar: ningún módulo lee las tablas de otro. Si necesita un dato, lo pide.',
'Las dos divisiones se combinan. Por fuera, funcionalidades. Dentro de cada una, si es grande, capas.']},
{t:'Hacia dónde apuntan las flechas',p:[
'Dibuja los módulos y una flecha de cada uno a aquellos de los que depende. El dibujo no debería tener **ciclos**. Si `inscripciones` depende de `pagos` y `pagos` de `inscripciones`, no puedes entender, probar ni reutilizar uno sin el otro.',
{lista:['Mueve lo que los dos comparten a un tercer módulo.','Invierte una flecha: `pagos` publica «pago confirmado» y no conoce a quien escucha.','Reconoce que eran una sola cosa y júntalos.']},
'La **arquitectura hexagonal**, o de puertos y adaptadores, lleva la idea a los bordes. En el centro están las reglas. Definen puertos, lo que necesitan del exterior, y la web, la base de datos y el correo son adaptadores que se conectan. Todas las flechas apuntan hacia dentro.']},
{t:'¿Un programa o muchos?',p:[
'Un **monolito** se despliega entero. Con **microservicios**, cada parte se despliega por separado y se comunica por la red. Se confunde a menudo monolito con desorden. Un monolito puede ser perfectamente modular.',
{tabla:{cab:['','Monolito modular','Microservicios'],filas:[['Llamada entre partes','Función, nanosegundos','Red, milisegundos y puede fallar'],['Transacción que abarca dos partes','Sencilla','Hay que diseñarla'],['Desplegar una parte sola','No','Sí'],['Entender un fallo','Una traza','Seguir la petición por varios sistemas'],['Encaja con','Un equipo o unos pocos','Muchos equipos que necesitan independencia']]}},
'Empezar por un monolito bien dividido suele ser lo prudente. Las fronteras se descubren trabajando, y mover una frontera entre carpetas es un cambio pequeño. Entre servicios, un proyecto.']}
],
formal:[
{n:'Grafo de dependencias',f:'G = (módulos, {(a, b) : a usa b})',d:'Un orden de compilación o de lectura existe si y solo si G no tiene ciclos.'},
{n:'Inestabilidad',f:'I = salientes / (entrantes + salientes)',d:'0 es un módulo del que otros dependen y que no depende de nadie. 1, lo contrario. Conviene depender de módulos más estables.'},
{n:'Radio de un cambio',f:'afectados(m) = { x : hay camino de x a m en G }',d:'Son los módulos que podrían romperse si cambia lo que m ofrece.'},
{n:'Canales de comunicación',f:'n(n − 1) / 2',d:'Parejas posibles entre n módulos. Una estructura sin reglas tiende a ocuparlas todas.'},
{n:'Disponibilidad encadenada',f:'D = D_{1} · D_{2} · … · D_{k}',d:'Si una petición necesita k servicios y todos son imprescindibles. Tres al 99,9 % dan un 99,7 %.'}],
ejemplo:{t:'Romper un ciclo',p:[
'Hay cuatro módulos: `carreras`, `inscripciones`, `pagos` y `avisos`. Al confirmarse un pago, `pagos` llama a `inscripciones` para activarla. E `inscripciones` llama a `pagos` para iniciar el cobro.',
{figura:faGrafo({nodos:{Inscr:[150,60],Pagos:[400,60],Carr:[150,180],Avisos:[400,180]},aristas:[['Inscr','Carr'],['Inscr','Avisos'],['Inscr','Pagos'],['Pagos','Avisos']],dirigido:true,radio:34,alto:230,titulo:'Dependencias tras romper el ciclo: inscripciones usa carreras, pagos y avisos, y pagos solo usa avisos'}),pie:'El resultado final. Inscripciones conoce a pagos, pero pagos no conoce a inscripciones.'}],
traza:{cab:['Paso','Qué se hace','Flecha que cambia'],filas:[['1','Se dibujan las dependencias reales, sacadas de las importaciones','inscripciones ⇄ pagos'],['2','Se pregunta quién necesita a quién por su función','Pagos sirve para cobrar cualquier cosa'],['3','`pagos` recibe una referencia opaca, como «insc-870», y no pregunta qué es','Desaparece el dato compartido'],['4','`pagos` publica «pago confirmado: insc-870»','Desaparece pagos → inscripciones'],['5','`inscripciones` se suscribe y activa la suya','Queda solo inscripciones → pagos'],['6','Una comprobación automática prohíbe volver atrás','El ciclo no puede reaparecer sin que alguien lo vea']]},
fin:['Ahora `pagos` sirve también para la tienda sin cambiar nada. A cambio, para saber qué pasa tras un pago hay que buscar quién está suscrito.','El paso 6 es el que más se olvida. Una regla que solo está en un documento se incumple en unas semanas.']},
codigo:[{t:'Buscar ciclos y medir el alcance',p:['Se ordenan los módulos quitando los que no dependen de nadie. Lo que no se puede quitar forma parte de un ciclo o depende de él.'],
src:String.raw`def ordenar(usa):
    faltan = {m: set(d) for m, d in usa.items()}
    orden = []
    while True:
        libres = sorted(m for m, d in faltan.items() if not d)
        if not libres:
            return orden, sorted(faltan)
        for m in libres:
            orden.append(m)
            del faltan[m]
        for d in faltan.values():
            d.difference_update(libres)

def afectados(usa, cambia):
    lista = {cambia}
    crece = True
    while crece:
        nuevos = {m for m, d in usa.items() if lista & set(d)} - lista
        lista |= nuevos
        crece = bool(nuevos)
    return sorted(lista - {cambia})

antes = {"carreras": [], "avisos": [], "inscripciones": ["carreras", "avisos", "pagos"],
         "pagos": ["avisos", "inscripciones"], "web": ["inscripciones"]}
despues = dict(antes, pagos=["avisos"])
for nombre, g in [("antes", antes), ("después", despues)]:
    orden, atascados = ordenar(g)
    print(nombre, "orden:", orden, "atascados:", atascados)
    print("   si cambia inscripciones:", afectados(g, "inscripciones"))`,
observa:['`web` aparece atascado aunque no forma parte del ciclo: depende de él. Tras romperlo, cambiar inscripciones ya no puede afectar a pagos.']}],
ejercicios:[
{p:'Un módulo usa a 3 y es usado por 9. ¿Cuál es su inestabilidad?',r:.25,tol:.001,pista:'Salientes entre el total.',sol:'3 / 12 = 0,25. Es bastante estable: cambiar su interfaz afecta a nueve módulos.',py:'print(3/(3+9))'},
{p:'Una petición pasa por 5 servicios imprescindibles, cada uno disponible el 99,9 % del tiempo y con fallos independientes. ¿Qué disponibilidad tiene el conjunto, en porcentaje con dos decimales?',r:99.5,tol:.01,u:'%',pista:'Eleva 0,999 a la quinta.',sol:'0,999^{5} = 0,99501, un 99,50 %. En un mes de 30 días son unas 3,6 horas de parada en lugar de 43 minutos.',py:'print(0.999**5*100)'},
{p:'Un sistema tiene 8 módulos y ninguna regla. ¿Cuántas parejas pueden acabar comunicándose?',r:28,u:'parejas',pista:'n(n − 1) / 2.',sol:'8 × 7 / 2 = 28. Con 20 módulos serían 190.',py:'print(8*7//2)'}],
reto:{t:'Vigilar las reglas de dependencia',p:['Completa `infracciones(importa, permitido)`. Los dos son diccionarios de módulo a lista de módulos. Devuelve la lista ordenada de tuplas `(origen, destino)` que se importan sin estar permitidas.','Un módulo puede importarse a sí mismo. Si un módulo no aparece en `permitido`, no puede importar ningún otro.'],
plantilla:String.raw`def infracciones(importa, permitido):
    return []`,
solucion:String.raw`def infracciones(importa, permitido):
    malas = set()
    for origen, destinos in importa.items():
        for destino in destinos:
            if destino != origen and destino not in permitido.get(origen, []):
                malas.add((origen, destino))
    return sorted(malas)`,
casos:[['infracciones({"web": ["reglas"]}, {"web": ["reglas"]})','[]'],['infracciones({"reglas": ["bd"]}, {"bd": ["reglas"]})','[("reglas", "bd")]'],['infracciones({"a": ["a"]}, {})','[]'],['infracciones({"b": ["c", "a"], "a": ["c"]}, {"b": ["a"]})','[("a", "c"), ("b", "c")]'],['infracciones({"a": ["b", "b"]}, {})','[("a", "b")]'],['infracciones({}, {"a": ["b"]})','[]']],
comentario:'Ejecutada en cada cambio, esta función convierte un diagrama en una regla que se cumple. Existen herramientas que lo hacen leyendo las importaciones, como import-linter en Python o dependency-cruiser en JavaScript.'},
practica:['Anota las decisiones importantes en un registro breve: qué se decidió, por qué, qué se descartó y qué consecuencias acepta el equipo. Se llama ADR y se guarda junto al código. Dentro de dos años alguien preguntará por qué, y quizá seas tú.','Para dividir un programa antiguo, no lo reescribas. Elige una funcionalidad, ponle una interfaz delante, mueve las llamadas a esa interfaz y después cambia lo de dentro. Se repite con la siguiente.','Los motivos sólidos para separar un servicio son que necesite otra capacidad, otro ritmo de despliegue, otro equipo u otro nivel de seguridad. «Quedará más ordenado» se consigue antes con carpetas.'],
errores:[
['Crear un módulo común para todo','Acaba siendo del que todos dependen y que nadie se atreve a tocar. Comparte solo lo que de verdad es igual y estable.'],
['Dividir en servicios que comparten base de datos','Tienes los costes de la red y siguen acoplados por las tablas.'],
['Pensar que las capas garantizan orden','Si un cambio pequeño atraviesa siempre las cuatro, la división no sigue los motivos de cambio.'],
['Eliminar duplicación entre módulos a cualquier precio','Dos funciones iguales por casualidad pueden evolucionar por separado. Unirlas crea una dependencia.']],
test:[
['¿Qué combinación se busca?',['Alta cohesión y bajo acoplamiento','Baja cohesión y alto acoplamiento','Alta cohesión y alto acoplamiento'],0,'Lo relacionado, junto. Entre módulos, el mínimo conocimiento.'],
['Dos módulos dependen el uno del otro. ¿Qué solución es razonable?',['Que uno publique un suceso y no conozca al otro','Que cada uno importe al otro más tarde','Que compartan una variable global'],0,'Invierte una de las flechas y desaparece el ciclo.'],
['En la arquitectura hexagonal, ¿de qué dependen las reglas?',['De los adaptadores del exterior','De puertos definidos por ellas mismas','Del marco web que recibe la petición'],1,'Los detalles se adaptan a esos puertos.'],
['¿Qué coste añade pasar una llamada interna a la red?',['Latencia y nuevos modos de fallo','Solo el tiempo de leer el JSON','Solo más memoria por llamada'],0,'La otra parte puede tardar, no responder o responder dos veces.'],
['Un equipo de tres personas empieza un producto. ¿Qué arquitectura es prudente?',['Un microservicio por cada entidad del dominio','Un monolito con módulos claros','Un servicio por cada persona del equipo'],1,'Permite descubrir las fronteras antes de fijarlas en la red.']],
fuentes:[['Martin Fowler · Monolith First (inglés)','https://martinfowler.com/bliki/MonolithFirst.html'],['Architectural Decision Records (inglés)','https://adr.github.io/'],['Acoplamiento · Wikipedia','https://es.wikipedia.org/wiki/Acoplamiento_(inform%C3%A1tica)'],['Cohesión · Wikipedia','https://es.wikipedia.org/wiki/Cohesi%C3%B3n_(inform%C3%A1tica)']]
})
ampliar('17.07',{
minutos:60,
clave:'Una prueba unitaria ejecuta una pieza pequeña con datos conocidos y comprueba el resultado. Su valor es que falle cuando algo se rompe y solo entonces. Los errores se esconden en los límites, así que es ahí donde hay que mirar.',
objetivos:['Escribir pruebas con preparación, acción y comprobación.','Elegir casos por clases de equivalencia y valores límite.','Controlar el tiempo, el azar y la red con dobles de prueba.','Interpretar la cobertura y saber qué no dice.'],
requiere:['09.10','17.04'],
abre:['17.08','17.09','18.10'],
desarrollo:[
{t:'Lo que compruebas a mano cada vez',p:[
'Escribes una función de precios, la ejecutas con 30, ves 25 euros y sigues. Dentro de dos meses alguien cambia el descuento y nadie vuelve a probar con 17 ni con 65. El fallo llega a los usuarios.',
'Una **prueba unitaria** guarda esa comprobación para siempre y la repite en milisegundos. Mil pruebas rápidas se pueden ejecutar cada vez que guardas el archivo, y el error aparece un minuto después de cometerlo, cuando aún recuerdas qué tocaste.']},
{t:'Tres partes y un buen nombre',p:[
{codigo:String.raw`def test_el_menor_de_18_paga_la_mitad():
    tarifa = Tarifa(base=2000)          # preparar
    total = tarifa.para(edad=17)        # actuar
    assert total == 1000                # comprobar`},
'El nombre dice la regla. Cuando falle, sabrás qué se ha roto sin abrir el archivo. Cada prueba comprueba una idea, no depende de otras y da lo mismo en cualquier orden.',
'Comprueba **comportamiento**, no cómo está hecho por dentro. Si una prueba se rompe al renombrar una variable interna, estorba en lugar de proteger.']},
{t:'Qué casos elegir',p:[
'No puedes probar todas las edades ni hace falta. Divide las entradas en **clases** que el programa trata igual: menores de 18, de 18 a 64 y desde 65. Con un valor de cada una cubres las tres reglas.',
'Después añade los **límites**, donde viven los errores de `<` por `<=`: 17, 18, 64 y 65. Y los raros: 0, negativo, vacío, nulo, un texto larguísimo.',
'Una técnica complementaria son las **pruebas de propiedades**. En vez de ejemplos, escribes algo que siempre debe cumplirse, como «ordenar no cambia el número de elementos», y una biblioteca genera cientos de casos. Hypothesis lo hace en Python.']},
{t:'Dobles de prueba',p:[
'Una función que pregunta la hora, tira un dado o llama a un banco no se puede probar tal cual. Se le entrega un sustituto:',
{lista:['Un **sustituto fijo** o stub devuelve siempre lo mismo: «hoy es 3 de mayo».','Un **falso** o fake funciona de verdad de forma simplificada: un almacén con un diccionario.','Un **simulacro** o mock recuerda cómo lo llamaron, y la prueba lo comprueba.']},
'Es sencillo si las dependencias llegan como argumentos, como viste en [[17.04]]. Usa pocos simulacros. Una prueba que comprueba cinco llamadas en orden repite la implementación y no detecta que el resultado sea malo.']},
{t:'Comprobar también los errores',p:[
'Que algo falle bien es parte del comportamiento. Si la edad es negativa, la función tiene que rechazarla, y hace falta una prueba que lo exija. En `pytest` se escribe `with pytest.raises(ValueError):` y dentro, la llamada. Si no se lanza la excepción, la prueba falla.',
'Comprueba el tipo de error y, si importa, que nada haya cambiado: después de un pago rechazado, el saldo debe seguir igual. Con los decimales, compara con un margen, porque `0.1 + 0.2` no es exactamente `0.3`.']},
{t:'Escribirla antes, y la cobertura',p:[
'En el **desarrollo guiado por pruebas** escribes una prueba que falla, el código mínimo para que pase y después lo ordenas. Ver el rojo primero demuestra que la prueba detecta algo. No es obligatorio trabajar siempre así, pero sí es útil al corregir un fallo: primero la prueba que lo reproduce.',
'La **cobertura** mide qué líneas se han ejecutado durante las pruebas. Un 40 % te dice que hay mucho sin probar. Un 100 % no dice que esté bien: puedes ejecutar todas las líneas sin comprobar nada. Úsala para encontrar huecos y no como objetivo.']}
],
formal:[
{n:'Prueba',f:'preparar(S) ; r = f(x) ; comprobar(r = esperado)',d:'El esperado se calcula aparte, no copiando la fórmula del programa.'},
{n:'Clases de equivalencia',f:'x ~ y ⟺ el programa los trata con la misma regla',d:'Basta un representante por clase, más los límites.'},
{n:'Límites de un intervalo [a, b]',f:'{ a − 1, a, b, b + 1 }',d:'Para valores enteros. Detectan los errores de uno.'},
{n:'Cobertura de ramas',f:'ramas ejecutadas / ramas totales',d:'Es más exigente que la de líneas: un `if` sin `else` tiene dos ramas.'},
{n:'Prueba de mutación',f:'mutantes detectados / mutantes creados',d:'Se introducen errores a propósito y se mira cuántos descubren las pruebas. Mide su calidad mejor que la cobertura.'}],
ejemplo:{t:'Elegir los casos de una tarifa',p:[
'La regla: menores de 18 pagan la mitad, desde 65 pagan el 75 % y el resto, todo. La base es de 20 euros. Las edades válidas van de 6 a 110.'],
traza:{cab:['Edad','Por qué se prueba','Resultado'],filas:[['5','Justo por debajo del mínimo','Error'],['6','Primera válida','10'],['17','Último menor','10'],['18','Primer adulto','20'],['40','Representante de la clase','20'],['64','Último adulto','20'],['65','Primera con descuento','15'],['110','Última válida','15'],['111','Justo por encima','Error']]},
fin:['Nueve casos cubren las cinco clases, contando las dos de error, y sus cuatro fronteras. Añadir 25, 33 y 51 no aportaría nada: repiten la clase del 40.','Si en el código alguien escribe `edad <= 18`, solo falla el caso del 18. Sin ese límite, el error pasaría.']},
codigo:[{t:'Medir la calidad de unas pruebas',p:['Se crean versiones con errores típicos y se mira qué conjunto de casos los descubre.'],
src:String.raw`def tarifa(edad):
    if edad < 18:
        return 1000
    if edad >= 65:
        return 1500
    return 2000

mutantes = {
    "edad <= 18": lambda e: 1000 if e <= 18 else 1500 if e >= 65 else 2000,
    "edad > 65": lambda e: 1000 if e < 18 else 1500 if e > 65 else 2000,
    "sin descuento mayor": lambda e: 1000 if e < 18 else 2000,
    "siempre 2000": lambda e: 2000,
}
centrales = [10, 40, 80]
limites = [17, 18, 64, 65]

for nombre, casos in [("centrales", centrales), ("límites", limites)]:
    vivos = [m for m, f in mutantes.items()
             if all(f(e) == tarifa(e) for e in casos)]
    print(nombre, "detecta", len(mutantes) - len(vivos), "de", len(mutantes),
          "| se escapan:", vivos)`,
observa:['Los dos conjuntos ejecutan todas las líneas: cobertura del 100 %. Los centrales dejan pasar los dos errores de frontera, que son los más frecuentes.']}],
ejercicios:[
{p:'Un campo acepta enteros de 1 a 99. ¿Cuántos casos hacen falta para probar los cuatro valores límite y un representante central?',r:5,u:'casos',pista:'Los límites son 0, 1, 99 y 100.',sol:'0, 1, 99, 100 y, por ejemplo, 50. Total, 5.',py:'print(len({0,1,99,100,50}))'},
{p:'Una función tiene dos `if` seguidos e independientes, sin `else`. ¿Cuántos caminos distintos se pueden recorrer?',r:4,u:'caminos',pista:'Cada condición puede cumplirse o no.',sol:'2 × 2 = 4. Con dos casos, uno que cumpla las dos y otro ninguna, se cubren todas las ramas, pero no todos los caminos.',py:'print(2*2)'},
{p:'Una herramienta crea 60 mutantes y las pruebas detectan 51. ¿Qué porcentaje se escapa?',r:15,u:'%',pista:'Cuenta los que sobreviven.',sol:'9 / 60 = 15 %. Cada superviviente señala una comprobación que falta o un cambio que no altera nada.',py:'print((60-51)/60*100)'}],
reto:{t:'Escribe las pruebas',p:['Esta vez el programa es la prueba. `validar(f)` recibe una función que debería decir si un año es bisiesto. Devuelve `True` solo si acierta en todos los casos que tú elijas.','Un año es bisiesto si es múltiplo de 4, salvo los múltiplos de 100 que no lo son de 400. Tus casos deben rechazar las versiones erróneas.'],
plantilla:String.raw`def correcta(a): return a % 4 == 0 and (a % 100 != 0 or a % 400 == 0)
def solo_cuatro(a): return a % 4 == 0
def sin_400(a): return a % 4 == 0 and a % 100 != 0
def nunca(a): return False
def siempre(a): return True

def validar(f):
    casos = [(2024, True)]
    return all(f(a) == esperado for a, esperado in casos)`,
solucion:String.raw`def correcta(a): return a % 4 == 0 and (a % 100 != 0 or a % 400 == 0)
def solo_cuatro(a): return a % 4 == 0
def sin_400(a): return a % 4 == 0 and a % 100 != 0
def nunca(a): return False
def siempre(a): return True

def validar(f):
    casos = [(2024, True), (2023, False), (1900, False), (2000, True)]
    return all(f(a) == esperado for a, esperado in casos)`,
casos:[['validar(correcta)','True'],['validar(solo_cuatro)','False'],['validar(sin_400)','False'],['validar(nunca)','False'],['validar(siempre)','False']],
comentario:'Hay cuatro clases y basta un caso de cada una. El 1900 descubre a `solo_cuatro` y el 2000, a `sin_400`. Escribir 2024, 2028 y 2032 no habría encontrado ninguno de los dos.'},
practica:['En Python, `pytest` ejecuta las funciones que empiezan por `test_` y muestra los valores cuando falla un `assert`. Con `@pytest.mark.parametrize` una sola prueba recorre una tabla de casos.','Cada error que llega de producción merece una prueba que falle antes del arreglo. Con el tiempo, ese conjunto contiene los fallos que tu sistema tiende a cometer.','Una prueba que falla a veces sí y a veces no hace mucho daño, porque el equipo aprende a ignorar el rojo. Suele depender del reloj, del orden, del azar o de la red. Arréglala el mismo día o retírala hasta entenderla.'],
errores:[
['Calcular el esperado con la misma fórmula','Si la fórmula está mal, la prueba también. Escribe el número obtenido a mano.'],
['Probar solo el caso normal','Los fallos están en los bordes, los vacíos y los errores.'],
['Simular todo','Solo compruebas que el código hace las llamadas que hace. Usa objetos reales cuando sean rápidos.'],
['Perseguir el 100 % de cobertura','Lleva a pruebas que ejecutan sin comprobar. Prioriza lo que haría daño si fallara.']],
test:[
['Una regla cambia a los 18. ¿Qué dos valores son imprescindibles?',['10 y 40','17 y 18','18 y 65'],1,'Son los que distinguen `<` de `<=`.'],
['¿Qué demuestra una cobertura del 100 %?',['Que el programa no tiene errores','Que todas las líneas se han ejecutado','Que todos los casos están comprobados'],1,'No dice si alguien ha comprobado el resultado.'],
['Una función usa la fecha de hoy. ¿Cómo la pruebas?',['Pasándole la fecha como argumento','Ejecutando la prueba solo ese día','Cambiando el reloj del ordenador'],0,'Al recibirla, la prueba elige el día que necesita.'],
['¿Qué es un falso (fake)?',['Una versión simplificada que funciona','Un objeto que solo anota llamadas','Una prueba que pasa aunque el código esté mal'],0,'Por ejemplo, un almacén en memoria en lugar de una base de datos.'],
['Vas a corregir un fallo. ¿Qué haces primero?',['Una prueba que lo reproduzca y falle','Corregirlo y después escribir la prueba','Subir la cobertura del archivo donde aparece'],0,'Así confirmas que has entendido el fallo y que el arreglo funciona.']],
fuentes:[['pytest · Fixtures (inglés)','https://docs.pytest.org/en/stable/how-to/fixtures.html'],['Martin Fowler · Mocks Aren\'t Stubs (inglés)','https://martinfowler.com/articles/mocksArentStubs.html'],['Mike Bland · Unit Testing Culture, dos fallos célebres que una prueba habría visto (inglés)','https://martinfowler.com/articles/testing-culture.html']]
})
ampliar('17.08',{
minutos:60,
clave:'Las piezas pueden funcionar por separado y fallar juntas: una fecha con otro formato, una consulta que nadie ejecutó, un campo renombrado. Las pruebas de integración ponen a trabajar piezas reales en los puntos donde se tocan.',
objetivos:['Decidir qué se prueba en cada nivel y en qué cantidad.','Probar contra una base de datos real sin que unas pruebas afecten a otras.','Detectar cambios incompatibles entre servicios con pruebas de contrato.','Calcular el efecto de las pruebas inestables.'],
requiere:['17.07','15.07'],
abre:['18.10','17.10'],
desarrollo:[
{t:'Todo verde y no funciona',p:[
'La función que calcula el plazo pasa sus pruebas. La que guarda en la base de datos, también, con un almacén falso. En producción, la inscripción falla: la columna es de tipo `date` y el programa envía «03/05/2027», que la base interpreta como 5 de marzo.',
'Ninguna prueba unitaria podía verlo, porque el error no está en ninguna de las dos piezas. Está en lo que cada una supone de la otra. Una **prueba de integración** comprueba esa unión con las piezas de verdad.']},
{t:'Cuántas de cada tipo',p:[
{tabla:{cab:['Nivel','Prueba','Duración típica','Cantidad'],filas:[['Unitaria','Una regla','Milisegundos','Muchas'],['Integración','La unión con una base de datos, una cola o una API','Décimas de segundo a segundos','Bastantes'],['Extremo a extremo','Un recorrido completo desde la pantalla','Segundos a minutos','Pocas']]}},
'A este reparto se le llama **pirámide de pruebas**. Cuanto más arriba, más confianza da cada prueba y más cuesta: tarda, se rompe por motivos ajenos y señala peor el origen del fallo.',
'La proporción depende del programa. En uno con muchas reglas pesan las unitarias. En uno que sobre todo guarda y lee datos, casi todo el riesgo está en las uniones y conviene tener más de integración.']},
{t:'Una base de datos de verdad, limpia',p:[
'Probar con SQLite un programa que usará PostgreSQL deja escapar diferencias de tipos, bloqueos y funciones. Usa el mismo gestor y la misma versión. Con contenedores se arranca uno vacío para la ocasión, y bibliotecas como Testcontainers lo automatizan.',
'Cada prueba necesita partir de un estado conocido. Hay dos formas habituales:',
{lista:['**Transacción que se deshace.** Se abre al empezar y se hace `ROLLBACK` al terminar. Muy rápida. No sirve si el código que pruebas confirma sus propias transacciones.','**Vaciar las tablas** antes de cada prueba. Más lenta y sin esa limitación.']},
'Cada prueba crea los datos que necesita. Un archivo compartido con cincuenta registros «de prueba» acaba siendo intocable, porque nadie sabe quién depende de qué.']},
{t:'Contratos entre servicios',p:[
'Tu servicio consume otro que lleva otro equipo. Levantar los dos para cada prueba es lento y frágil. Con una **prueba de contrato**, el consumidor escribe lo que usa: «pido `/carreras/12` y necesito `id` numérico y `nombre` de texto». El proveedor ejecuta esa comprobación en su propia cadena de pruebas.',
'Si un día quiere renombrar `nombre`, sus pruebas fallan antes de publicar y le dicen a quién afecta. Y sabe que puede borrar los campos que nadie ha pedido.',
'Para un servicio externo que no controlas, simula sus respuestas en las pruebas diarias y ejecuta unas pocas comprobaciones reales contra su entorno de pruebas cada noche.']},
{t:'Pruebas de extremo a extremo e inestabilidad',p:[
'Unas pocas pruebas manejan un navegador real: entrar, inscribirse, pagar con una tarjeta de prueba. Reserva este nivel para lo que haría perder dinero o confianza si fallara.',
'Tienen muchos motivos para fallar sin que haya un error: una animación, un servicio lento. El arreglo habitual, `sleep(3)`, las hace más lentas y no las arregla. Espera a una **condición**: que aparezca el texto, que el mensaje esté en la cola.',
'La inestabilidad se acumula. Si 200 pruebas fallan cada una sin motivo una vez de cada mil, casi una de cada cinco ejecuciones sale roja. Entonces la gente vuelve a pulsar el botón sin mirar, y el día que hay un fallo real también.']}
],
formal:[
{n:'Probabilidad de verde sin errores',f:'P = (1 − p)^{n}',d:'n pruebas independientes con probabilidad p de fallo falso. Con p = 0,001 y n = 200, P = 0,82.'},
{n:'Aislamiento',f:'estado antes de cada prueba = S_{0}',d:'El resultado no depende de qué otras se hayan ejecutado ni en qué orden.'},
{n:'Contrato compatible',f:'campos que usa el consumidor ⊆ campos que ofrece el proveedor, con el mismo tipo',d:'Al proveedor se le permite añadir campos.'},
{n:'Combinaciones',f:'integrar a, b y c completas: |a| · |b| · |c| casos;  por separado: |a| + |b| + |c|',d:'Las reglas se prueban abajo. Arriba, solo que las piezas encajan.'},
{n:'Tiempo de la batería',f:'T ≈ Σ n_{i} · t_{i} / trabajadores',d:'Repartir las pruebas en paralelo exige que estén aisladas.'}],
ejemplo:{t:'¿En qué nivel pruebo esto?',p:[
'Son comprobaciones de la inscripción a una carrera. Elige el nivel más bajo que pueda detectar el problema.'],
traza:{cab:['Comprobación','Nivel','Motivo'],filas:[['Un menor paga la mitad','Unitaria','Es una regla sin dependencias'],['No se admiten dos dorsales iguales','Integración','Lo impide una restricción de la base'],['Dos personas a la vez por la última plaza','Integración, con dos conexiones','Depende de los bloqueos reales'],['La API devuelve 409 si está completa','Integración','Une transporte y reglas'],['El servicio de pagos sigue enviando `estado`','Contrato','Lo mantiene otro equipo'],['Una persona se inscribe y paga','Extremo a extremo','Recorrido que sostiene el negocio']]},
fin:['No hay una prueba de extremo a extremo para cada tarifa. Si las diez tarifas están comprobadas abajo, arriba basta con una.','La tercera fila es la que más se olvida. Una prueba con una sola conexión no puede descubrir un problema de concurrencia.']},
codigo:[{t:'Cuántas veces mentirá la batería',p:['El cálculo muestra la probabilidad de que salga verde cuando no hay ningún error, según lo inestable que sea cada prueba.'],
src:String.raw`print("pruebas  fallo 1/1000  fallo 1/100")
for n in [10, 50, 200, 1000]:
    a, b = 0.999 ** n, 0.99 ** n
    print(f"{n:>7} {a:>12.1%} {b:>12.1%}")

def reintentando(p, veces):
    return p ** veces

print("Un fallo real que ocurre el 30 % de las veces")
for v in [1, 2, 3]:
    print(f"  con {v} intentos se ve el {reintentando(0.3, v):.1%}")`,
observa:['Con 1.000 pruebas que fallan solo una vez de cada cien, nunca verás una ejecución limpia.','La segunda parte enseña el riesgo de reintentar en automático: un fallo de concurrencia real queda oculto casi siempre.']},
{t:'Una comprobación de contrato',p:['El consumidor declara lo que usa y se compara con una respuesta del proveedor.'],
src:String.raw`contrato = {"id": int, "nombre": str, "distancia": float}

def incumple(contrato, respuesta):
    problemas = []
    for campo, tipo in contrato.items():
        if campo not in respuesta:
            problemas.append("falta " + campo)
        elif type(respuesta[campo]) is not tipo:
            problemas.append(campo + " ha cambiado de tipo")
    return problemas

v1 = {"id": 12, "nombre": "10K Jaca", "distancia": 10.0}
v2 = {"id": 12, "nombre": "10K Jaca", "distancia": 10.0, "ciudad": "Jaca"}
v3 = {"id": "12", "titulo": "10K Jaca", "distancia": 10.0}
for nombre, r in [("v1", v1), ("v2", v2), ("v3", v3)]:
    print(nombre, incumple(contrato, r) or "compatible")`,
observa:['La versión 2 añade un campo y sigue siendo compatible. La 3 rompe dos cosas que nadie habría visto en las pruebas unitarias del proveedor.']}],
ejercicios:[
{p:'Una batería tiene 100 pruebas y cada una falla sin motivo el 1 % de las veces, de forma independiente. ¿Qué porcentaje de ejecuciones sale verde? Redondea a un decimal.',r:36.6,tol:.1,u:'%',pista:'0,99 elevado a 100.',sol:'0,99^{100} = 0,366. Casi dos de cada tres ejecuciones salen rojas sin que haya ningún error.',py:'print(0.99**100*100)'},
{p:'Hay 2.000 pruebas unitarias de 5 ms, 150 de integración de 400 ms y 10 de extremo a extremo de 20 s. ¿Cuántos segundos tardan seguidas?',r:270,u:'s',pista:'Calcula cada grupo en segundos y suma.',sol:'10 + 60 + 200 = 270 s. Las diez de arriba ocupan casi tres cuartas partes del tiempo.',py:'print(2000*.005+150*.4+10*20)'},
{p:'Una operación combina 6 tarifas, 4 formas de pago y 3 idiomas. ¿Cuántos casos te ahorras si pruebas cada dimensión por separado en lugar de todas las combinaciones?',r:59,u:'casos',pista:'Producto menos suma.',sol:'6 × 4 × 3 = 72 y 6 + 4 + 3 = 13. La diferencia es 59. Añade un par de recorridos completos para comprobar que encajan.',py:'print(6*4*3-(6+4+3))'}],
reto:{t:'Un ejecutor que aísla',p:['Completa `ejecutar(pruebas, inicial)`. Cada prueba es una tupla `(nombre, función)`. La función recibe un diccionario que puede modificar y lanza `AssertionError` si no se cumple algo.','Entrega a cada prueba una **copia** del estado inicial, para que no se afecten. Devuelve un diccionario de nombre a `"bien"`, `"fallo"` si lanza `AssertionError` o `"error"` si lanza otra excepción.'],
plantilla:String.raw`import copy

def suma(db):
    db["n"] += 1
    assert db["n"] == 1

def lista(db):
    db["xs"].append(1)
    assert db["xs"] == [1]

def rompe(db):
    db["no existe"]

def ejecutar(pruebas, inicial):
    return {}`,
solucion:String.raw`import copy

def suma(db):
    db["n"] += 1
    assert db["n"] == 1

def lista(db):
    db["xs"].append(1)
    assert db["xs"] == [1]

def rompe(db):
    db["no existe"]

def ejecutar(pruebas, inicial):
    resultado = {}
    for nombre, prueba in pruebas:
        try:
            prueba(copy.deepcopy(inicial))
            resultado[nombre] = "bien"
        except AssertionError:
            resultado[nombre] = "fallo"
        except Exception:
            resultado[nombre] = "error"
    return resultado`,
casos:[['ejecutar([("a", suma), ("b", suma)], {"n": 0})','{"a": "bien", "b": "bien"}'],['ejecutar([("a", lista), ("b", lista)], {"xs": []})','{"a": "bien", "b": "bien"}'],['ejecutar([("a", suma)], {"n": 5})','{"a": "fallo"}'],['ejecutar([("a", rompe), ("b", suma)], {"n": 0})','{"a": "error", "b": "bien"}'],['ejecutar([], {})','{}']],
comentario:'La copia tiene que ser profunda. Con `dict(inicial)`, las dos pruebas compartirían la misma lista y la segunda fallaría. En una base de datos, el papel de la copia lo hace la transacción que se deshace.'},
practica:['Organiza la cadena por velocidad: primero formato y tipos, después las unitarias, luego integración y al final el navegador. Quien ha olvidado una coma lo sabe en segundos.','No uses datos reales de clientes en las pruebas. Además del riesgo legal, un correo de prueba puede acabar en la bandeja de una persona de verdad. Genera datos inventados.','Cuando una prueba de extremo a extremo descubra un fallo, escribe otra más abajo que lo detecte. La siguiente vez lo sabrás en un segundo y con el lugar exacto.'],
errores:[
['Probar la integración con una base distinta','Las diferencias entre gestores son justo lo que querías descubrir.'],
['Compartir datos entre pruebas','El orden pasa a importar y un fallo arrastra a otras. Cada una crea los suyos.'],
['Esperar un tiempo fijo','Es corto en un servidor cargado y largo en todos los demás casos. Espera a una condición con un límite.'],
['Reintentar hasta que salga verde','Oculta fallos reales que dependen del momento. Mide cuáles son inestables y arréglalas.']],
test:[
['¿Qué detecta una prueba de integración que no ve una unitaria?',['Suposiciones distintas entre dos piezas','Errores de cálculo dentro de una función','Líneas de código que no se ejecutan nunca'],0,'Los tipos, los formatos y las consultas reales aparecen al unirlas.'],
['¿Por qué se tienen pocas pruebas de extremo a extremo?',['Porque solo prueban una función cada vez','Porque son lentas, frágiles y localizan mal el fallo','Porque usan dobles en lugar del sistema'],1,'Se reservan para los recorridos más importantes.'],
['El código que pruebas hace sus propios `COMMIT`. ¿Cómo limpias?',['Con un `ROLLBACK` al terminar cada una','Vaciando las tablas antes de cada prueba','Cerrando la conexión sin confirmar'],1,'Lo que ya se ha confirmado no se deshace.'],
['En una prueba de contrato, el proveedor añade un campo. ¿Qué pasa?',['Sigue siendo compatible','Falla hasta que el consumidor lo use','Hay que publicar otra versión de la API'],0,'Solo se comprueba lo que el consumidor ha dicho que usa.'],
['Una prueba falla a veces. ¿Qué es lo peor que puedes hacer?',['Investigar el orden y el reloj','Acostumbrarte a ignorarla','Apartarla con una nota y un responsable'],1,'Se deja de prestar atención también a los fallos de verdad.']],
fuentes:[['Testcontainers · Primeros pasos con Python (inglés)','https://testcontainers.com/guides/getting-started-with-testcontainers-for-python/'],['pytest · Fixtures (inglés)','https://docs.pytest.org/en/stable/how-to/fixtures.html'],['Prueba de integración · Wikipedia','https://es.wikipedia.org/wiki/Prueba_de_integraci%C3%B3n']]
})
ampliar('17.09',{
minutos:60,
clave:'Refactorizar es cambiar cómo está escrito un programa sin cambiar lo que hace. Se avanza con pasos tan pequeños que, si algo falla, sabes cuál ha sido. Primero ordenas y después añades, nunca las dos cosas en el mismo paso.',
objetivos:['Reconocer señales de código difícil de cambiar.','Aplicar refactorizaciones básicas en pasos comprobables.','Fijar el comportamiento de un código sin pruebas antes de tocarlo.','Sustituir una pieza grande de forma gradual.'],
requiere:['17.02','17.07'],
abre:['17.10'],
desarrollo:[
{t:'Dos trabajos que no se mezclan',p:[
'Te piden una tarifa para familias. La función de precios tiene 90 líneas, y no sabes dónde encajarla. Puedes meter otro `if` donde quepa o reorganizar primero la función y añadir después la tarifa en una línea.',
'**Refactorizar** es la primera mitad: modificar la estructura conservando el comportamiento observable. Añadir la tarifa es la segunda, y cambia el comportamiento. Si haces las dos a la vez y falla una prueba, no sabes si has roto algo o si el resultado nuevo es el correcto. Haz un commit entre una y otra.',
'Reescribir desde cero no es refactorizar. Tampoco lo es arreglar un error.']},
{t:'Señales de que hace falta',p:[
{lista:['**Función larga** en la que necesitas comentarios para separar partes.','**Duplicación** de una regla: el mismo cálculo en tres sitios.','**Cambios en cadena**: añadir un campo obliga a tocar siete archivos.','**Lista larga de argumentos**, sobre todo si varios viajan siempre juntos.','**Nombres que mienten**: `obtener_usuario` también lo crea.','**Condiciones anidadas** en cuatro niveles.']},
'Son indicios, no faltas. Un código feo que nadie toca desde hace años y funciona no necesita atención. Donde compensa es en lo que se modifica a menudo.']},
{t:'Un repertorio de pasos pequeños',p:[
{tabla:{cab:['Paso','Cuándo'],filas:[['Renombrar','El nombre no dice lo que hace'],['Extraer función','Un trozo tiene un propósito propio'],['Extraer variable','Una condición cuesta de leer'],['Cláusula de guarda','Hay un `else` enorme para el caso normal'],['Agrupar argumentos','`x`, `y` y `z` van siempre juntos'],['Integrar función','El nombre no aporta más que el cuerpo'],['Mover función','Usa más datos de otro módulo que del suyo']]}},
'Los editores hacen los más mecánicos sin error. Después de cada uno se ejecutan las pruebas. Si algo falla, se deshace el último paso, que son dos líneas, en lugar de buscar en dos horas de trabajo.']},
{t:'Quitar duplicación con cuidado',p:[
'Dos trozos iguales pueden ser la misma regla o una coincidencia. Pregúntate: si cambia uno, ¿tiene que cambiar el otro? El IVA de la web y el de la factura son la misma regla y deben estar en un solo sitio. La longitud máxima de un nombre y la de una ciudad pueden valer 60 por casualidad.',
'Una guía útil es esperar a la tercera repetición. Con dos casos aún no se ve qué es común y qué varía, y una función compartida prematura acaba con cinco argumentos para tratar excepciones. Deshacer una mala unión cuesta más que mantener dos copias pequeñas.']},
{t:'¿Y si no hay pruebas?',p:[
'Es lo normal en código heredado. Antes de tocarlo, escribe **pruebas de caracterización**: ejecuta el programa con muchas entradas y guarda lo que devuelve, sea correcto o no. Fijan el comportamiento actual, incluidas las rarezas.',
'Si encuentras un error por el camino, apúntalo y no lo arregles todavía. Puede que otra parte cuente con él. Se corrige después, en su propio cambio y con su propia prueba.',
'A veces la función no se deja probar porque lee un archivo o la hora. Haz el cambio más pequeño posible para pasarle ese dato desde fuera y empieza por ahí.']},
{t:'Cambios que no caben en una tarde',p:[
'Sustituir una biblioteca de pagos usada en 80 sitios puede durar semanas. Una rama que vive semanas acaba en una fusión terrible. En su lugar:',
{pasos:[['Pon una capa delante','Una función propia que llama a la biblioteca antigua.'],['Mueve las llamadas','De los 80 sitios a esa función, unos cuantos cada día.'],['Añade la nueva detrás','Con un interruptor que decide cuál se usa.'],['Compara','Durante un tiempo, ejecuta las dos y anota las diferencias, si repetir la operación no tiene efectos.'],['Retira la antigua','Y también el interruptor.']]},
'En cada momento el programa funciona y se puede publicar. Si hay que parar a mitad, no se pierde nada.']}
],
formal:[
{n:'Refactorización',f:'∀ x: f_{nueva}(x) = f_{antigua}(x)',d:'Igual resultado, errores y efectos observables para toda entrada admitida.'},
{n:'Prueba de caracterización',f:'esperado(x) := f_{antigua}(x)',d:'El programa actual hace de referencia. No afirma que sea correcto.'},
{n:'Complejidad ciclomática',f:'M = decisiones + 1',d:'Número de caminos independientes de una función. Por encima de 10 suele costar entenderla y probarla.'},
{n:'Paso reversible',f:'coste de deshacer = tamaño del último paso',d:'Es la razón de avanzar de poco en poco.'},
{n:'Rentabilidad',f:'compensa si coste < ahorro por cambio · cambios previstos',d:'Un módulo que cambia cada semana lo recupera pronto. Uno que no cambia, nunca.'}],
ejemplo:{t:'Ordenar una función de precios',p:[
'Esta es la función original. Cuesta ver qué regla se aplica a quién.',{codigo:String.raw`def p(e, s, d):
    if e >= 6:
        if e < 18:
            r = 2000 * 0.5
        else:
            if s:
                r = 2000 * 0.8
            else:
                r = 2000
        if d < 3:
            r = r + 500
        return r
    else:
        return None`}],
traza:{cab:['Paso','Cambio','Pruebas'],filas:[['0','Guardar los resultados de 36 combinaciones de entrada','Se crean'],['1','Renombrar: `precio(edad, socio, dias)`','Verde'],['2','Cláusula de guarda: `if edad < 6: return None`','Verde'],['3','Constantes con nombre: `BASE` y `RECARGO`','Verde'],['4','Extraer `descuento(edad, socio)`','Verde'],['5','Simplificar el retorno en una expresión','Verde'],['6','Commit. Después, en otro commit, la tarifa familiar','Prueba nueva']]},
fin:['El resultado cabe de un vistazo:',{codigo:String.raw`def precio(edad, socio, dias):
    if edad < 6:
        return None
    recargo = RECARGO if dias < 3 else 0
    return BASE * descuento(edad, socio) + recargo`},'Devolver `None` para los menores de 6 quizá no sea lo mejor. Cambiarlo sería otro comportamiento, así que queda anotado para después.']},
codigo:[{t:'La red de seguridad',p:['La función antigua sirve de referencia. Se comparan las dos versiones con todas las combinaciones de valores límite.'],
src:String.raw`def p(e, s, d):
    if e >= 6:
        if e < 18:
            r = 2000 * 0.5
        else:
            if s:
                r = 2000 * 0.8
            else:
                r = 2000
        if d < 3:
            r = r + 500
        return r
    else:
        return None

BASE, RECARGO = 2000, 500

def descuento(edad, socio):
    if edad < 18:
        return 0.5
    return 0.8 if socio else 1

def precio(edad, socio, dias):
    if edad < 6:
        return None
    recargo = RECARGO if dias < 3 else 0
    return BASE * descuento(edad, socio) + recargo

def con_error(edad, socio, dias):
    if edad < 6:
        return None
    recargo = RECARGO if dias <= 3 else 0
    return BASE * descuento(edad, socio) + recargo

casos = [(e, s, d) for e in [5, 6, 17, 18, 40, 70]
         for s in [True, False] for d in [2, 3, 10]]
for nueva in [precio, con_error]:
    distintos = [c for c in casos if p(*c) != nueva(*c)]
    print(nueva.__name__, len(casos), "casos,", len(distintos), "diferencias", distintos[:2])`,
observa:['La tercera función tiene un error de un solo carácter y la comparación lo encuentra porque los casos incluyen el límite de 3 días. Quita el 3 de la lista y el error pasará inadvertido.']}],
ejercicios:[
{p:'Una función tiene 4 `if`, 1 `while` y ninguna otra decisión. ¿Cuál es su complejidad ciclomática?',r:6,pista:'Decisiones más uno.',sol:'5 decisiones + 1 = 6.',py:'print(4+1+1)'},
{p:'Reordenar un módulo cuesta 12 horas y ahorra 45 minutos en cada cambio posterior. ¿A partir de cuántos cambios se recupera el tiempo?',r:16,u:'cambios',pista:'Pasa las horas a minutos.',sol:'720 / 45 = 16. Si el módulo cambia una vez a la semana, son cuatro meses. Si cambia una vez al año, no compensa.',py:'print(12*60//45)'},
{p:'Quieres caracterizar una función con 3 parámetros. Eliges 5 valores para el primero, 2 para el segundo y 4 para el tercero. ¿Cuántas combinaciones pruebas?',r:40,u:'combinaciones',pista:'Multiplica.',sol:'5 × 2 × 4 = 40. Una máquina las ejecuta en un instante y no hace falta calcular ningún resultado a mano.',py:'print(5*2*4)'}],
reto:{t:'Refactoriza sin romper',p:['`envio(peso, urgente, pais)` funciona, pero tiene condiciones anidadas y cálculos repetidos. Escribe `envio_nuevo` con el mismo comportamiento para cualquier entrada, incluido el `None`.','Las pruebas comparan las dos versiones. Intenta que tu función no tenga más de un nivel de `if` anidado.'],
plantilla:String.raw`def envio(peso, urgente, pais):
    if peso > 0:
        if pais == "ES":
            if urgente:
                return (4 + peso * 1) * 2
            else:
                return 4 + peso * 1
        else:
            if urgente:
                return (9 + peso * 3) * 2
            else:
                return 9 + peso * 3
    else:
        return None

def envio_nuevo(peso, urgente, pais):
    return 0

def iguales(pesos, paises):
    return all(envio(p, u, c) == envio_nuevo(p, u, c)
               for p in pesos for u in [True, False] for c in paises)`,
solucion:String.raw`def envio(peso, urgente, pais):
    if peso > 0:
        if pais == "ES":
            if urgente:
                return (4 + peso * 1) * 2
            else:
                return 4 + peso * 1
        else:
            if urgente:
                return (9 + peso * 3) * 2
            else:
                return 9 + peso * 3
    else:
        return None

def envio_nuevo(peso, urgente, pais):
    if peso <= 0:
        return None
    fijo, por_kilo = (4, 1) if pais == "ES" else (9, 3)
    total = fijo + peso * por_kilo
    return total * 2 if urgente else total

def iguales(pesos, paises):
    return all(envio(p, u, c) == envio_nuevo(p, u, c)
               for p in pesos for u in [True, False] for c in paises)`,
casos:[['iguales([1, 5], ["ES"])','True'],['iguales([1, 5], ["FR", "PT"])','True'],['iguales([0, -3], ["ES", "FR"])','True'],['envio_nuevo(2, True, "ES")','12'],['envio_nuevo(2, False, "FR")','15'],['iguales([1], ["", "es"])','True']],
comentario:'La tarifa ha pasado de ser cuatro fórmulas a ser dos datos. Añadir una zona ahora es añadir una pareja de números. El último caso recuerda que `"es"` en minúsculas se trata como extranjero: quizá sea un error, pero no es el momento de cambiarlo.'},
practica:['Aprovecha el paso. Al tocar un archivo, déjalo un poco mejor que antes: un nombre, una función extraída. Las grandes campañas de limpieza se posponen siempre y las mejoras pequeñas se hacen.','Para convencer a quien decide, habla del cambio que viene: «añadir la tarifa ahora son cuatro días con riesgo; ordenando antes son dos y medio, y la siguiente costará media jornada».','Cruza dos datos para saber por dónde empezar: qué archivos cambian más, con `git log`, y cuáles son más complejos. Donde coinciden los dos está la mejor inversión.'],
errores:[
['Refactorizar y añadir a la vez','Cuando algo falla, hay dos explicaciones posibles. Sepáralo en dos commits.'],
['Empezar sin red de seguridad','Sin pruebas solo tienes una esperanza. Caracteriza primero.'],
['Arreglar los errores que encuentras por el camino','Cambias el comportamiento sin que nadie lo haya pedido ni revisado. Anótalos.'],
['Reescribirlo todo','El código antiguo contiene años de casos raros resueltos. La reescritura tiene que volver a descubrirlos.']],
test:[
['¿Qué debe conservar una refactorización?',['El comportamiento observable','El nombre de las funciones internas','Los nombres de las variables'],0,'Lo que se ve desde fuera no cambia. Todo lo demás puede cambiar.'],
['Vas a ordenar un código sin pruebas. ¿Qué haces primero?',['Guardar sus resultados actuales como referencia','Corregir los errores mientras lo ordenas','Dividirlo en funciones pequeñas'],0,'Las pruebas de caracterización avisan si algo cambia sin querer.'],
['¿Qué arregla una cláusula de guarda?',['El anidamiento del caso normal','La repetición de código en varios archivos','La lentitud de los bucles'],0,'Los casos especiales salen al principio y el cuerpo queda sin sangrar.'],
['¿Dónde compensa más refactorizar?',['En el código más antiguo, aunque nadie lo toque','En el código complejo que cambia a menudo','En el código que tiene menos comentarios'],1,'El ahorro se repite en cada cambio.'],
['Hay que sustituir una biblioteca usada en 80 sitios. ¿Qué camino es más seguro?',['Una rama aparte durante dos meses y una única fusión al final','Una capa intermedia y mover las llamadas poco a poco','Cambiar los 80 sitios en un solo commit'],1,'El programa sigue publicable durante todo el proceso.']],
fuentes:[['Martin Fowler · Definition of Refactoring (inglés)','https://martinfowler.com/bliki/DefinitionOfRefactoring.html'],['Martin Fowler · Branch by Abstraction (inglés)','https://martinfowler.com/bliki/BranchByAbstraction.html'],['Refactorización · Wikipedia','https://es.wikipedia.org/wiki/Refactorizaci%C3%B3n']]
})
ampliar('17.10',{
minutos:60,
clave:'Planificar de forma ágil es entregar algo útil pronto, mirar qué pasa y ajustar el siguiente paso. Lo que ya has terminado predice mejor que cualquier deseo. Y la documentación que se mantiene es la corta, la que responde a una pregunta que alguien hace de verdad.',
objetivos:['Dividir un proyecto en entregas que sirven por sí mismas.','Limitar el trabajo en curso y calcular su efecto en los plazos.','Dar una previsión con un intervalo a partir de datos propios.','Elegir qué documentar y dónde.'],
requiere:['17.01','17.02'],
abre:['18.10'],
desarrollo:[
{t:'El plan que se rompe en marzo',p:[
'En enero se escribe un plan de nueve meses con fecha de entrega el 30 de septiembre. En marzo cambia una norma y aparecen dos imprevistos. En julio todo está «al 90 %». En septiembre se descubre que la parte principal no es lo que la gente necesitaba.',
'El problema no fue estimar mal, sino tardar nueve meses en aprender. El **desarrollo ágil** acorta ese ciclo. El manifiesto de 2001 prefiere personas e interacciones a procesos, software que funciona a documentación exhaustiva, colaboración a negociación de contratos y responder al cambio a seguir un plan. Dice también que lo segundo tiene valor, algo que se suele olvidar.']},
{t:'Cortar en vertical',p:[
'Dividir por capas, primero la base de datos, luego el servidor y al final la pantalla, no entrega nada hasta el último día. Corta en **vertical**: una porción fina que atraviesa todo y alguien puede usar.',
'«Inscripciones» se puede dividir así: 1) formulario que guarda y el club cobra a mano; 2) pago con tarjeta; 3) lista de espera; 4) descuentos. Después de la primera, el club ya deja la hoja de cálculo. Quizá descubra que los descuentos no importaban.',
'Una tarea está **terminada** cuando está revisada, probada y publicada, no cuando el código está escrito. Acordad esa definición antes de contar nada.']},
{t:'Scrum y Kanban',p:[
'**Scrum** trabaja en ciclos de duración fija, de un mes como máximo, llamados sprints. Hay tres responsabilidades: quien prioriza el producto, quien cuida el proceso y quienes desarrollan. Al final de cada ciclo se enseña lo terminado y se mejora la forma de trabajar.',
'**Kanban** no tiene ciclos. Muestra el trabajo en columnas, pone un **límite** a cada una y mide cuánto tarda cada tarea en cruzar. Encaja con equipos que reciben peticiones continuas, como el mantenimiento.',
'El límite parece ir contra la productividad y hace lo contrario. Si hay 12 tareas abiertas y el equipo termina 3 por semana, cada una tardará unas 4 semanas. Con 6 abiertas, 2. Se termina lo mismo por semana, pero cada petición espera la mitad y los problemas se ven antes.']},
{t:'Estimar sin adivinar',p:[
'Una estimación es una previsión con incertidumbre, no una promesa. «Entre 5 y 9 semanas» informa más que «7 semanas». Quien necesita una fecha puede elegir el riesgo que acepta.',
'Lo más fiable es tu propio historial. Anota cuántas tareas termináis cada semana y simula el futuro sorteando semanas pasadas. Sale una distribución: «en el 85 % de las simulaciones acabamos antes de 8 semanas». Es el método de Monte Carlo de [[04.10]].',
'Los **puntos** comparan el tamaño relativo de las tareas dentro de un equipo. No sirven para comparar equipos ni personas, y si se usan así, crecen solos.']},
{t:'Documentar lo que alguien buscará',p:[
{lista:['**README:** qué es, cómo arrancarlo en cinco minutos y a quién preguntar.','**Decisiones (ADR):** contexto, decisión, alternativas y consecuencias. Una página cada una y no se reescriben: si cambia, se añade otra.','**Guía de operación:** qué hacer cuando salta una alarma.','**Referencia:** generada del código o de la especificación, para que no se quede anticuada.']},
'Guárdala junto al código y revísala en el mismo cambio. Un documento falso hace perder más tiempo que ninguno. Un comentario explica el porqué. El qué lo dice el código si tiene buenos nombres.']}
],
formal:[
{n:'Ley de Little',f:'tiempo de ciclo = trabajo en curso / terminadas por unidad de tiempo',d:'Es una relación entre medias en un sistema estable. Permite acortar la espera sin trabajar más deprisa.'},
{n:'Rendimiento',f:'terminadas / semana',d:'Solo cuentan las que cumplen la definición de terminado.'},
{n:'Previsión por percentil',f:'S_{85} = semanas que bastan en el 85 % de las simulaciones',d:'El percentil se elige según lo que cueste llegar tarde.'},
{n:'Coste del retraso',f:'prioridad ≈ valor perdido por semana / duración',d:'Hacer antes lo corto y valioso reduce la pérdida total.'},
{n:'Aprovechamiento',f:'eficiencia = tiempo de trabajo / tiempo de ciclo',d:'Suele ser baja: las tareas pasan más tiempo esperando que avanzando.'}],
ejemplo:{t:'Trabajo en curso en un equipo de cuatro',p:[
'El equipo termina 4 tareas por semana. Se queja de que todo tarda. Mira qué ocurre al cambiar el límite.'],
traza:{cab:['Tareas abiertas','Tiempo de ciclo','Qué se observa'],filas:[['20','5 semanas','Cada persona tiene cinco a medias y cambia de una a otra'],['12','3 semanas','Las revisiones siguen acumulándose'],['8','2 semanas','Quien termina ayuda a revisar en lugar de abrir otra'],['4','1 semana','Si una se bloquea, alguien queda parado y se nota']]},
fin:['El cálculo supone que se siguen terminando 4 por semana. En la práctica puede subir un poco, porque hay menos cambios de contexto, o bajar si el límite es tan estricto que deja a gente sin nada que hacer.','El objetivo no es el número más bajo. Es bajar hasta que aparezca el siguiente problema, resolverlo y volver a mirar.']},
codigo:[{t:'Una previsión con tus propios datos',p:['Se sortean semanas del historial hasta completar 30 tareas y se repite 2.000 veces. El generador es propio para que el resultado sea siempre el mismo.'],
src:String.raw`historial = [3, 5, 2, 6, 4, 0, 5, 4, 3, 7]
semilla = 2027

def sorteo(n):
    global semilla
    semilla = (semilla * 1103515245 + 12345) % 2147483648
    return (semilla >> 16) % n

def simular(pendientes):
    semanas = 0
    while pendientes > 0:
        pendientes -= historial[sorteo(len(historial))]
        semanas += 1
    return semanas

resultados = sorted(simular(30) for _ in range(2000))
media = sum(historial) / len(historial)
print(f"Media: {media:.1f} por semana, {30 / media:.1f} semanas")
for p in [50, 85, 95]:
    print(f"{p} %: {resultados[len(resultados) * p // 100]} semanas o menos")`,
observa:['La cuenta con la media da 7,7 semanas, y en una parte grande de las simulaciones no se llega a tiempo con esa fecha. Si prometes la media, fallarás a menudo.','La simulación supone que el futuro se parece a tu historial y que no aparecen tareas nuevas. Prueba con 36 tareas para dejar un margen.']}],
ejercicios:[
{p:'Un equipo tiene 15 tareas abiertas y termina 6 por semana. ¿Cuál es su tiempo de ciclo medio?',r:2.5,u:'semanas',pista:'Ley de Little.',sol:'15 / 6 = 2,5 semanas.',py:'print(15/6)'},
{p:'Quieres un tiempo de ciclo de 5 días y se terminan 2 tareas por día. ¿Cuál es el máximo de tareas abiertas?',r:10,u:'tareas',pista:'Despeja el trabajo en curso.',sol:'5 × 2 = 10.',py:'print(5*2)'},
{p:'Una tarea ha estado abierta 20 días laborables y se ha trabajado en ella 3. ¿Cuál es su aprovechamiento, en porcentaje?',r:15,u:'%',pista:'Tiempo de trabajo entre tiempo total.',sol:'3 / 20 = 15 %. Trabajar un 10 % más rápido ahorraría unas horas. Reducir las esperas, días.',py:'print(3/20*100)'}],
reto:{t:'Un tablero con límites',p:['Completa `mover(tablero, limites, tarea, destino)`. `tablero` es un diccionario de columna a lista de tareas, y `limites`, de columna a máximo; una columna sin límite no aparece.','Si la tarea existe, el destino existe y cabe, muévela al final del destino y devuelve `True`. Si no, devuelve `False` sin cambiar nada. Mover una tarea a la columna donde ya está devuelve `False`.'],
plantilla:String.raw`def mover(tablero, limites, tarea, destino):
    # Busca la columna de origen y comprueba antes de modificar
    return False`,
solucion:String.raw`def mover(tablero, limites, tarea, destino):
    origen = None
    for columna, tareas in tablero.items():
        if tarea in tareas:
            origen = columna
    if origen is None or destino not in tablero or destino == origen:
        return False
    if destino in limites and len(tablero[destino]) >= limites[destino]:
        return False
    tablero[origen].remove(tarea)
    tablero[destino].append(tarea)
    return True`,
casos:[['(lambda t: (mover(t, {"curso": 2}, "a", "curso"), t))({"lista": ["a"], "curso": []})','(True, {"lista": [], "curso": ["a"]})'],['(lambda t: (mover(t, {"curso": 1}, "a", "curso"), t))({"lista": ["a"], "curso": ["b"]})','(False, {"lista": ["a"], "curso": ["b"]})'],['(lambda t: (mover(t, {}, "a", "curso"), t))({"lista": ["a"], "curso": ["b", "c"]})','(True, {"lista": [], "curso": ["b", "c", "a"]})'],['mover({"lista": ["a"]}, {}, "z", "lista")','False'],['mover({"lista": ["a"]}, {}, "a", "hecho")','False'],['mover({"lista": ["a"]}, {"lista": 5}, "a", "lista")','False']],
comentario:'El límite obliga a terminar algo antes de empezar otra cosa. Cuando `mover` devuelve `False`, la conversación pasa de «¿qué empiezo?» a «¿qué ayudo a terminar?».'},
practica:['Reserva sitio para lo imprevisto. Si cada semana aparecen incidencias que ocupan un quinto del tiempo, un plan que lo llena todo está mal desde el principio.','Las reuniones se justifican por las decisiones que producen. Una retrospectiva útil termina con una sola mejora concreta, con responsable, que se revisa en la siguiente.','Si trabajas a solas, también sirve: una lista ordenada, como mucho dos cosas abiertas y una entrega cada semana que puedas enseñar a alguien.'],
errores:[
['Usar la velocidad para comparar equipos','Los puntos son una medida interna. En cuanto se comparan, se hinchan y dejan de servir para prever.'],
['Llamar ágil a no planificar','Se planifica más a menudo y con menos detalle para lo lejano.'],
['Empezar todo para que avance','Con más tareas abiertas, cada una tarda más. Limita las abiertas.'],
['Escribir documentación que nadie mantiene','Elige pocos documentos, ponlos junto al código y borra lo que ya no sea cierto.']],
test:[
['¿Qué división entrega valor antes?',['Primero toda la base de datos','Una porción fina que alguien ya puede usar','Todas las pantallas con datos inventados'],1,'Se obtiene uso real y opinión desde la primera entrega.'],
['Se terminan 5 tareas por semana y hay 20 abiertas. ¿Cuánto tarda de media cada una?',['4 semanas','5 semanas','1 semana'],0,'Por la ley de Little, 20 / 5.'],
['¿Por qué es arriesgado prometer la fecha que sale con la media?',['Porque se incumple en muchos de los casos','Porque la media siempre da una fecha demasiado lejana','Porque hacen falta años de datos'],0,'La variación importa. Un percentil 85 deja margen.'],
['¿Qué contiene un ADR?',['El contexto, la decisión y sus consecuencias','El diseño detallado de cada clase y sus métodos','Las tareas pendientes y quién las hace'],0,'Sirve para saber por qué se eligió algo cuando ya nadie lo recuerda.'],
['¿Qué diferencia a Kanban de Scrum?',['Limita el trabajo en curso y no exige ciclos fijos','Organiza el trabajo en sprints','No mide el tiempo de las tareas'],0,'Scrum organiza el trabajo en sprints de duración fija.']],
fuentes:[['La Guía de Scrum 2020 en español (PDF)','https://www.Scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-Spanish-European.pdf'],['Manifiesto ágil · Wikipedia','https://es.wikipedia.org/wiki/Manifiesto_%C3%A1gil'],['Plantillas de registros de decisiones (inglés)','https://adr.github.io/adr-templates/']]
})
