// Bloque 15 · Bases de datos
ampliar('15.01',{
minutos:60,
clave:'Antes de crear tablas hay que decidir de qué cosas se guardan datos, cómo se relacionan y cuántas de una se asocian con cuántas de otra. Ese dibujo se discute con quien conoce el negocio y después se convierte en tablas con reglas casi mecánicas.',
objetivos:['Separar entidades, atributos y relaciones a partir de una descripción en lenguaje corriente.','Leer y escribir las cardinalidades mínimas y máximas de una relación.','Convertir relaciones 1:1, 1:N y N:M en tablas con claves ajenas.','Reconocer entidades débiles y atributos que pertenecen a una relación.'],
requiere:['01.07','03.04'],
abre:['15.02','15.03','17.03'],
desarrollo:[
{t:'De una hoja de cálculo a un problema',p:[
'Un club organiza carreras y apunta las inscripciones en una hoja. Cada fila lleva el nombre del corredor, su teléfono, la carrera, la fecha, la ciudad y el dorsal. Con veinte filas funciona. Con dos mil, el teléfono de Ana aparece en catorce filas y en tres de ellas es distinto.',
'El fallo está en mezclar hechos diferentes en una misma fila: quién es Ana, cuándo se corre una carrera y qué dorsal lleva Ana en ella. El **modelo entidad-relación** sirve para separar esos hechos antes de elegir un gestor de bases de datos. Lo propuso Peter Chen en 1976 y se sigue usando con notaciones distintas.']},
{t:'Entidades, atributos y relaciones',p:[
'Una **entidad** es algo que existe por sí mismo y que se distingue de otros ejemplares del mismo tipo: un corredor, una carrera, un club. Un **atributo** es un dato de esa entidad, como el nombre o la fecha. Una **relación** conecta entidades: un corredor se inscribe en una carrera.',
'Para encontrarlos, subraya la descripción del problema. Los sustantivos con datos propios suelen ser entidades y los verbos, relaciones. Después aplica dos preguntas. ¿Guardaré más de un dato sobre esto? Si solo necesitas el nombre de la ciudad, es un atributo. Si guardas además provincia, altitud y contacto, es una entidad. ¿Puede existir sin lo otro? Una carrera existe aunque nadie se haya apuntado.',
'Cada entidad necesita un **identificador**: un atributo, o varios, que no se repita. El nombre de una persona no vale. Un número de licencia, sí.']},
{t:'Cardinalidad: cuántos con cuántos',p:[
'La cardinalidad se obtiene con dos preguntas, una en cada sentido. ¿En cuántas carreras puede inscribirse un corredor? En muchas. ¿Cuántos corredores admite una carrera? Muchos. La relación es de **muchos a muchos** (N:M).',
{tabla:{cab:['Tipo','Ejemplo','Pregunta en los dos sentidos'],filas:[['1:1','Corredor y ficha médica','Un corredor tiene una ficha y cada ficha es de un corredor'],['1:N','Club y corredor','Un club tiene muchos corredores y cada corredor, un club como máximo'],['N:M','Corredor y carrera','Un corredor hace muchas carreras y una carrera tiene muchos corredores']]}},
'El mínimo importa tanto como el máximo. Si un corredor puede ir por libre, su participación con el club es opcional y se anota 0..1. Si debe pertenecer a uno, es 1..1. Esa diferencia acabará decidiendo si una columna admite valores vacíos.']},
{t:'Dónde va cada dato',p:[
'El dorsal no pertenece al corredor, porque cambia en cada carrera. Tampoco a la carrera, que tiene cientos. Pertenece a la **relación** entre los dos. Lo mismo ocurre con la fecha de inscripción o el tiempo final.',
'Una **entidad débil** no se identifica sola. Los avituallamientos se numeran 1, 2 y 3 dentro de cada carrera, así que el 2 no dice nada sin saber de qué carrera. Su identificador incluye el de la entidad de la que depende.']},
{t:'Del dibujo a las tablas',p:[
{lista:['Cada entidad se convierte en una tabla y su identificador en la clave primaria.','Una relación 1:N añade una columna en el lado de muchos: `corredor.club_id`.','Una relación N:M necesita una tabla propia con las claves de las dos entidades y los atributos de la relación.','Una relación 1:1 se resuelve con una clave ajena que además es única.','Una entidad débil lleva en su clave la de la entidad fuerte.']},
'El modelo de este apartado termina en cinco tablas: `club`, `corredor`, `carrera`, `inscripcion` y `avituallamiento`. Las restricciones que las protegen son el tema de [[15.02]].',
{figura:faGrafo({nodos:{Club:[70,70],Corredor:[230,70],Inscribe:[390,70],Carrera:[500,150],Avitu:[330,190]},aristas:[['Club','Corredor','1:N'],['Corredor','Inscribe','1:N'],['Inscribe','Carrera','N:1'],['Carrera','Avitu','1:N']],radio:36,alto:240,titulo:'Club con corredor uno a muchos, corredor con carrera a través de inscripción y carrera con avituallamientos'}),pie:'La inscripción es la tabla que resuelve la relación N:M. Avitu es la entidad débil avituallamiento.'}]}
],
formal:[
{n:'Tipo de entidad',f:'E(a_{1}, a_{2}, …, a_{k}) con identificador K ⊆ {a_{1}, …, a_{k}}',d:'Dos ejemplares distintos no pueden coincidir en todos los atributos de K.'},
{n:'Relación',f:'R ⊆ E_{1} × E_{2}',d:'Un conjunto de parejas. Es la misma idea de relación que en matemática discreta.'},
{n:'Cardinalidad',f:'(mín, máx) con mín ∈ {0, 1} y máx ∈ {1, N}',d:'En cuántas parejas de R participa cada ejemplar. El mínimo 0 indica participación opcional.'},
{n:'Relación con atributos',f:'R ⊆ E_{1} × E_{2} × D_{1} × … × D_{m}',d:'Cada pareja lleva sus propios datos, como el dorsal.'},
{n:'Tablas resultantes',f:'tablas = entidades + relaciones N:M',d:'Las relaciones 1:N y 1:1 añaden columnas a tablas que ya existen.'}],
ejemplo:{t:'Modelar una biblioteca de barrio',p:[
'La descripción dice: «La biblioteca tiene varios ejemplares de cada libro. Cada libro puede tener varios autores. Los socios se llevan ejemplares y queremos conservar el historial de préstamos con fecha de salida y de devolución».',
'Descubre cada decisión e intenta anticiparla.'],
traza:{cab:['Paso','Decisión','Motivo'],filas:[
['1','Libro y Ejemplar son dos entidades','El título es del libro. El estado de conservación es de una copia concreta'],
['2','Libro 1:N Ejemplar','Cada copia es de un solo libro. Genera `ejemplar.libro_id`'],
['3','Libro N:M Autor','Hay libros con varios autores y autores con varios libros. Genera la tabla `autoria`'],
['4','Socio N:M Ejemplar','El mismo ejemplar pasa por muchos socios a lo largo del tiempo. Genera `prestamo`'],
['5','Las fechas van en `prestamo`','Describen cada préstamo, no al socio ni al ejemplar'],
['6','La clave de `prestamo` incluye la salida','Un socio puede llevarse dos veces la misma copia']]},
fin:['Quedan seis tablas: cuatro entidades y dos relaciones N:M. El paso 6 es el que más se olvida. Si la clave fuera solo socio y ejemplar, el segundo préstamo de la misma copia sería rechazado.','Un préstamo sin devolver se reconoce por su fecha de devolución vacía. No hace falta una columna adicional «prestado», que podría contradecir a las fechas.']},
codigo:[{t:'Deducir la cardinalidad de los datos',p:['El programa recibe parejas y dice qué tipo de relación muestran. Sirve para revisar una hoja heredada, con una advertencia que verás debajo.'],
src:String.raw`def maximo_por(parejas, lado):
    grupos = {}
    for p in parejas:
        grupos.setdefault(p[lado], set()).add(p[1 - lado])
    return max(len(g) for g in grupos.values())

def cardinalidad(parejas):
    derecha = "N" if maximo_por(parejas, 0) > 1 else "1"
    izquierda = "N" if maximo_por(parejas, 1) > 1 else "1"
    tipo = izquierda + ":" + derecha
    return "N:M" if tipo == "N:N" else tipo

club_corredor = [("Norte", "Ana"), ("Norte", "Luis"), ("Sur", "Eva")]
corredor_carrera = [("Ana", "10K"), ("Ana", "Trail"), ("Luis", "10K")]
corredor_ficha = [("Ana", 1), ("Luis", 2)]

print("club-corredor:   ", cardinalidad(club_corredor))
print("corredor-carrera:", cardinalidad(corredor_carrera))
print("corredor-ficha:  ", cardinalidad(corredor_ficha))`,
observa:['Los datos solo muestran lo que ha pasado hasta hoy. Si borras la pareja de Luis en `corredor_carrera`, el programa dirá 1:N, aunque la norma del club siga siendo N:M. La cardinalidad es una regla del negocio y hay que preguntarla.']}],
ejercicios:[
{p:'Un hospital tiene las entidades Paciente, Médico, Planta y Cama. Cada cama está en una planta. Cada médico atiende a muchos pacientes y cada paciente puede tener varios médicos. Cada cama la ocupa como mucho un paciente a la vez, y solo interesa la ocupación actual. ¿Cuántas tablas salen?',r:5,u:'tablas',pista:'Cuenta las entidades y añade solo las relaciones de muchos a muchos.',sol:['Cuatro entidades más la relación N:M entre médico y paciente: 5 tablas.','La planta de la cama es una clave ajena en `cama`. La ocupación actual es 1:1 y se resuelve con una clave ajena única.'],py:'print(4+1)'},
{p:'Una relación N:M une 300 corredores con 12 carreras. Cada corredor se ha inscrito, de media, en 2,5 carreras. ¿Cuántas filas tiene la tabla de inscripciones?',r:750,u:'filas',pista:'Hay una fila por cada pareja que existe, no por cada pareja posible.',sol:'300 × 2,5 = 750. El máximo posible sería 300 × 12 = 3.600, que solo se alcanza si todos corren todo.',py:'print(int(300*2.5))'},
{p:'En una relación entre Proyecto y Empleado, un empleado trabaja como mucho en un proyecto y un proyecto tiene muchos empleados. ¿En qué tabla va la clave ajena? Escribe el nombre de la entidad.',r:'EMPLEADO',pista:'Una celda guarda un solo valor. ¿Qué lado necesita recordar una sola cosa?',sol:'En `empleado`, el lado de muchos. Cada fila de empleado apunta a un proyecto. En `proyecto` habría que guardar una lista de empleados en una celda.',py:'print("EMPLEADO")'}],
reto:{t:'Generar las tablas a partir de las relaciones',p:['Completa `tablas(entidades, relaciones)`. `relaciones` es una lista de tuplas `(a, b, tipo)`, con tipo `"1:N"` o `"N:M"`. Devuelve un diccionario que asocia a cada tabla la lista ordenada de sus claves ajenas.','En 1:N, la entidad `b` recibe `a_id`. En N:M se crea la tabla `a_b` con las dos claves.'],
plantilla:String.raw`def tablas(entidades, relaciones):
    # Empieza con una tabla sin claves ajenas por entidad
    return {}`,
solucion:String.raw`def tablas(entidades, relaciones):
    t = {e: [] for e in entidades}
    for a, b, tipo in relaciones:
        if tipo == "1:N":
            t[b].append(a + "_id")
        else:
            t[a + "_" + b] = [a + "_id", b + "_id"]
    return {nombre: sorted(claves) for nombre, claves in t.items()}`,
casos:[['tablas(["club"], [])','{"club": []}'],['tablas(["club", "corredor"], [("club", "corredor", "1:N")])','{"club": [], "corredor": ["club_id"]}'],['tablas(["autor", "libro"], [("autor", "libro", "N:M")])','{"autor": [], "libro": [], "autor_libro": ["autor_id", "libro_id"]}'],['tablas(["a", "b", "c"], [("c", "b", "1:N"), ("a", "b", "1:N")])["b"]','["a_id", "c_id"]'],['len(tablas(["x", "y", "z"], [("x", "y", "N:M"), ("y", "z", "N:M")]))','5']],
comentario:'La regla cabe en pocas líneas porque la parte difícil ya está hecha: decidir las entidades y las cardinalidades. Muchas herramientas de modelado generan el SQL de esta manera.'},
practica:['El diagrama es sobre todo una herramienta de conversación. Preguntas como «¿puede un pedido tener dos direcciones de entrega?» cuestan un minuto delante de un dibujo y semanas cuando la tabla ya tiene un millón de filas.','En equipos de desarrollo se suele usar la notación de pata de gallo, que dibuja el lado de muchos con tres trazos. Herramientas como pgAdmin o DBeaver la generan a partir de una base existente, lo que ayuda a entender un sistema que no has diseñado tú.','El modelo no tiene que cubrir todo lo imaginable. Guarda lo que alguna pantalla, informe o norma necesita, y anota las dudas que queden pendientes de confirmar.'],
errores:[
['Convertir en entidad cada sustantivo','Si solo guardas el nombre de una ciudad, basta una columna. Conviértela en tabla cuando tenga datos propios o cuando necesites una lista cerrada de valores.'],
['Guardar una lista en una celda','Una columna `carreras` con «10K, Trail» impide buscar, contar y proteger los datos con claves ajenas. Es una relación N:M sin su tabla.'],
['Poner en la entidad un dato de la relación','El precio de compra no es del producto, porque el producto cambia de precio. Es de la línea de pedido, que debe conservar lo que se cobró.'],
['Deducir las reglas de los datos actuales','Que hasta hoy nadie tenga dos teléfonos no significa que esté prohibido. Confirma la cardinalidad con quien conoce el caso.']],
test:[
['¿Cómo se representa en tablas una relación N:M?',['Con una tabla intermedia que lleva las dos claves','Con una columna en cualquiera de las dos tablas','Con una lista separada por comas'],0,'Cada pareja ocupa una fila de la tabla intermedia, donde también van los atributos de la relación.'],
['¿Dónde se guarda la nota de un alumno en una asignatura?',['En el alumno, porque la nota es suya','En la asignatura, con las demás notas','En la matrícula que une a los dos'],2,'La nota depende de la pareja. Un alumno tiene muchas notas y una asignatura también.'],
['En una relación 1:N entre autor y artículo, ¿qué tabla lleva la clave ajena?',['autor','artículo','Una tabla nueva obligatoria'],1,'Cada artículo tiene un solo autor, así que le cabe en una columna.'],
['¿Qué caracteriza a una entidad débil?',['Que solo se relaciona con una entidad como mucho','Que su identificador necesita el de otra entidad','Que puede tener atributos sin valor'],1,'El número de habitación 12 solo identifica algo si se sabe de qué hotel es.'],
['Una participación 0..1 en el lado del club indica que…',['un corredor puede no tener club','un club puede no tener nombre','todo corredor tiene exactamente un club'],0,'El mínimo 0 hace opcional la relación. Con 1..1 sería obligatoria.']],
fuentes:[['Adrienne Watt · Database Design, capítulo 8, The Entity Relationship Data Model (inglés)','https://opentextbc.ca/dbdesign01/chapter/chapter-8-entity-relationship-model/'],['Rensselaer Polytechnic Institute · Entity-Relationship Models (inglés)','https://www.cs.rpi.edu/~sibel/csci4380/fall2022/course_notes/er.html'],['Modelo entidad-relación · Wikipedia','https://es.wikipedia.org/wiki/Modelo_entidad-relaci%C3%B3n']]
})
ampliar('15.02',{
minutos:55,
clave:'Una restricción es una regla que la base de datos comprueba en cada escritura, venga de donde venga. Las claves dicen quién es cada fila y a quién apunta. Lo que declares en la tabla no dependerá de que todos los programas se acuerden de validarlo.',
objetivos:['Elegir una clave primaria entre las claves candidatas de una tabla.','Declarar claves ajenas y decidir qué pasa al borrar la fila referida.','Usar `NOT NULL`, `UNIQUE` y `CHECK` para impedir datos absurdos.','Predecir cómo tratan los valores nulos cada una de estas reglas.'],
requiere:['15.01'],
abre:['15.03','15.05','15.07'],
desarrollo:[
{t:'La validación del programa no es suficiente',p:[
'La web del club comprueba que la edad sea positiva. Meses después alguien carga corredores desde un archivo con otro programa, que no hace esa comprobación, y aparece uno con −3 años. El dato erróneo ya está dentro y ahora lo leen todos los informes.',
'Las **restricciones** se declaran junto a la tabla y el gestor las aplica a cualquier escritura: la web, el archivo, una corrección a mano. Si una instrucción incumple una regla, falla entera y no deja nada a medias.']},
{t:'Claves candidatas y clave primaria',p:[
'Una **superclave** es un conjunto de columnas que no se repite. Si le quitas lo que sobra hasta que cada columna sea necesaria, tienes una **clave candidata**. En `corredor` pueden serlo la licencia y el correo.',
'La **clave primaria** es la candidata que eliges para identificar la fila. Conviene que no cambie nunca, y por eso el correo es mala opción. Cuando ninguna es estable se crea una **clave sustituta**, un número generado sin significado. Usar una sustituta no quita la obligación de declarar `UNIQUE` en la clave natural: sin eso, la misma persona puede entrar dos veces con dos números distintos.',
{codigo:String.raw`CREATE TABLE corredor (
  id        bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  licencia  text NOT NULL UNIQUE,
  nombre    text NOT NULL,
  nacido    date NOT NULL CHECK (nacido > DATE '1900-01-01')
);`}]},
{t:'Claves ajenas: que nadie apunte al vacío',p:[
'Una **clave ajena** obliga a que el valor exista en la tabla referida. Con `inscripcion.corredor_id REFERENCES corredor(id)` no puedes inscribir a un corredor inexistente ni, por defecto, borrar uno que tenga inscripciones.',
{tabla:{cab:['Al borrar la fila referida','Qué hace','Cuándo encaja'],filas:[['`NO ACTION` o `RESTRICT`','Impide el borrado','Facturas de un cliente'],['`CASCADE`','Borra también las que apuntan','Líneas de un pedido'],['`SET NULL`','Deja la referencia vacía','El club de un corredor cuando el club desaparece']]}},
'La elección es una regla del negocio. `CASCADE` resulta cómodo y puede eliminar en silencio miles de filas que alguien necesitaba.']},
{t:'NOT NULL, UNIQUE y CHECK',p:[
'`NOT NULL` exige un valor. `UNIQUE` prohíbe repetidos y puede abarcar varias columnas: con `UNIQUE (carrera_id, dorsal)` el dorsal 7 puede existir en cada carrera, pero una sola vez en cada una. `CHECK` admite una condición sobre la fila, como `precio >= 0` o `fin > inicio`.',
'Si dudas entre permitir nulos o no, empieza por prohibirlos. Quitar un `NOT NULL` es inmediato. Añadirlo cuando ya hay huecos obliga a decidir qué valor poner en cada uno.']},
{t:'El nulo tiene reglas propias',p:[
'`NULL` significa «no se conoce» o «no se aplica». Al compararlo, el resultado no es verdadero ni falso, sino **desconocido**. De ahí salen tres consecuencias que sorprenden.',
{lista:['Un `CHECK` solo rechaza cuando la condición es falsa. `CHECK (edad >= 18)` acepta una edad nula. Si quieres impedirlo, añade `NOT NULL`.','En PostgreSQL, `UNIQUE` admite varias filas con nulo, porque dos desconocidos no se consideran iguales. Desde la versión 15 se puede cambiar con `UNIQUE NULLS NOT DISTINCT`.','Una clave ajena con valor nulo no se comprueba. Es la forma de expresar una relación opcional.']},
'La clave primaria nunca admite nulos: es única y obligatoria a la vez.']}
],
formal:[
{n:'Superclave',f:'t_{1}[K] = t_{2}[K] ⟹ t_{1} = t_{2}',d:'Dos filas que coinciden en K son la misma fila.'},
{n:'Clave candidata',f:'K es superclave y ningún subconjunto propio de K lo es',d:'No le sobra ninguna columna.'},
{n:'Integridad de entidad',f:'t[clave primaria] ≠ NULL para toda fila t',d:'Toda fila se puede identificar.'},
{n:'Integridad referencial',f:'∀ t ∈ R: t[FK] = NULL ∨ ∃ s ∈ S con s[PK] = t[FK]',d:'Cada referencia está vacía o apunta a una fila que existe.'},
{n:'Aceptación de un CHECK',f:'se acepta la fila si la condición es VERDADERA o DESCONOCIDA',d:'En un `WHERE` ocurre lo contrario: solo pasan las filas con condición verdadera.'}],
ejemplo:{t:'Seis inserciones contra la tabla de inscripciones',p:[
'La tabla `inscripcion` tiene clave primaria `(carrera_id, corredor_id)`, `UNIQUE (carrera_id, dorsal)`, claves ajenas a las dos entidades y `CHECK (dorsal > 0)`. El dorsal admite nulos hasta que se asigna. Existen los corredores 1, 2 y 3 y la carrera 10.',
'Las filas se insertan en orden, como (carrera, corredor, dorsal). Decide antes de descubrir cada una.'],
traza:{cab:['Fila','Resultado','Regla que decide'],filas:[
['(10, 1, 7)','Entra','Cumple todo'],
['(10, 2, 7)','Rechazada','El dorsal 7 ya existe en la carrera 10'],
['(10, 2, NULL)','Entra','El `CHECK` da desconocido y el nulo no choca con otros'],
['(10, 3, NULL)','Entra','Dos nulos no se consideran repetidos'],
['(10, 1, 8)','Rechazada','La pareja (10, 1) ya es clave primaria'],
['(10, 9, 5)','Rechazada','No existe el corredor 9']]},
fin:['Quedan tres filas. Ninguna de las reglas está escrita en el programa que inserta, así que se cumplirán también en la próxima aplicación que use la tabla.']},
codigo:[{t:'Una tabla que comprueba sus reglas',p:['El programa imita al gestor: antes de guardar, revisa todas las restricciones y devuelve la primera que falla.'],
src:String.raw`corredores = {1, 2, 3}
carreras = {10}
filas = []

def insertar(carrera, corredor, dorsal):
    if carrera is None or corredor is None:
        return "clave primaria nula"
    if carrera not in carreras or corredor not in corredores:
        return "clave ajena sin destino"
    if dorsal is not None and dorsal <= 0:
        return "CHECK dorsal > 0"
    for c, r, d in filas:
        if (c, r) == (carrera, corredor):
            return "clave primaria repetida"
        if c == carrera and d is not None and d == dorsal:
            return "dorsal repetido en la carrera"
    filas.append((carrera, corredor, dorsal))
    return "guardada"

pruebas = [(10, 1, 7), (10, 2, 7), (10, 2, None), (10, 3, None),
           (10, 1, 8), (10, 9, 5), (10, 3, -1)]
for p in pruebas:
    print(p, "->", insertar(*p))
print(len(filas), "filas guardadas")`,
observa:['Quita `d is not None and` y la inscripción de `(10, 3, None)` se rechazará, porque `None == None` es verdadero en Python. SQL trata el nulo de otra manera.','Un gestor real no recorre todas las filas. Crea un índice para cada `PRIMARY KEY` y cada `UNIQUE`, como verás en [[15.08]].']}],
ejercicios:[
{p:'Una tabla `reserva` tiene `UNIQUE (sala, hora)`. Se insertan por orden (A, 9), (A, 10), (B, 9), (A, 9), (B, NULL) y (B, NULL). ¿Cuántas filas quedan en PostgreSQL con la configuración por defecto?',r:5,u:'filas',pista:'Solo se repite una pareja sin nulos.',sol:'Se rechaza el segundo (A, 9). Las dos filas (B, NULL) entran, porque un nulo no es igual a otro. Quedan 5.',py:'f=[];n=0\nfor x in [("A",9),("A",10),("B",9),("A",9),("B",None),("B",None)]:\n    if None in x or x not in f:\n        f.append(x)\nprint(len(f))'},
{p:'Un cliente tiene 3 pedidos y cada pedido, 4 líneas. Las dos claves ajenas están declaradas con `ON DELETE CASCADE`. ¿Cuántas filas desaparecen al borrar el cliente, contando la suya?',r:16,u:'filas',pista:'El borrado en cascada continúa de tabla en tabla.',sol:'1 cliente + 3 pedidos + 3 × 4 líneas = 16.',py:'print(1+3+3*4)'},
{p:'¿Cuántas de estas edades acepta una columna definida como `edad integer CHECK (edad >= 18)`? Valores: 17, 18, NULL, 40, −5, NULL.',r:4,u:'valores',pista:'El `CHECK` rechaza solo cuando la condición es falsa.',sol:'Entran 18, 40 y los dos nulos. Para impedir los nulos hace falta `NOT NULL`.',py:'print(sum(1 for e in [17,18,None,40,-5,None] if e is None or e>=18))'}],
reto:{t:'Encontrar referencias huérfanas',p:['Al heredar una base sin claves ajenas, lo primero es buscar filas que apuntan a algo inexistente. Completa `huerfanas(filas, columna, claves)`. `filas` es una lista de diccionarios y `claves`, los identificadores válidos.','Devuelve la lista de filas cuya columna no es nula y no está en `claves`, en su orden original.'],
plantilla:String.raw`def huerfanas(filas, columna, claves):
    # Una referencia nula es válida: significa "sin relación"
    pass`,
solucion:String.raw`def huerfanas(filas, columna, claves):
    validas = set(claves)
    return [f for f in filas
            if f[columna] is not None and f[columna] not in validas]`,
casos:[['huerfanas([{"id": 1, "club": 5}], "club", [5, 6])','[]'],['huerfanas([{"id": 1, "club": 9}], "club", [5, 6])','[{"id": 1, "club": 9}]'],['huerfanas([{"id": 1, "club": None}], "club", [])','[]'],['huerfanas([], "club", [1])','[]'],['[f["id"] for f in huerfanas([{"id": 1, "c": 0}, {"id": 2, "c": 3}, {"id": 3, "c": 4}], "c", [3])]','[1, 3]']],
comentario:'Compara con `is not None`. Si escribes `if f[columna]`, el identificador 0 se trataría como nulo y el último caso fallaría. En SQL la misma búsqueda es un `LEFT JOIN` que se queda con las filas sin pareja.'},
practica:['Para añadir una clave ajena a una tabla grande en producción, PostgreSQL permite declararla con `NOT VALID` y comprobar después las filas antiguas con `VALIDATE CONSTRAINT`. Así las escrituras nuevas quedan protegidas desde el principio y el bloqueo dura menos.','La aplicación también debe validar, porque puede dar mensajes claros junto al campo equivocado. Las dos comprobaciones tienen trabajos distintos: una ayuda a la persona y la otra protege los datos.','Pon nombre a las restricciones, por ejemplo `CONSTRAINT dorsal_unico UNIQUE (carrera_id, dorsal)`. Cuando falle, el programa podrá reconocer el nombre y traducirlo a «Ese dorsal ya está ocupado».'],
errores:[
['Comprobar primero y escribir después','Consultar si el dorsal está libre y luego insertarlo deja un hueco entre los dos pasos. Otra petición puede ocuparlo. La restricción única cierra ese hueco.'],
['Creer que la clave sustituta evita duplicados','El `id` siempre es distinto, así que la misma persona entra dos veces sin problema. Hace falta un `UNIQUE` sobre el dato real.'],
['Usar valores inventados en lugar de NULL','Una fecha 01/01/1900 para «no se sabe» acaba entrando en medias y filtros. El nulo expresa la ausencia y el gestor sabe tratarlo.'],
['Poner CASCADE en todas partes','Es adecuado cuando el hijo no tiene sentido sin el padre. En datos contables o históricos conviene impedir el borrado.']],
test:[
['¿Qué distingue a una clave candidata de una superclave?',['No le sobra ninguna columna','Está formada por una sola columna','Puede repetirse en varias filas'],0,'Toda clave candidata es superclave. Además es mínima.'],
['¿Qué hace `CHECK (precio > 0)` con un precio nulo?',['Lo rechaza','Lo acepta','Lo cambia por 0'],1,'La condición resulta desconocida y solo se rechaza lo que es falso.'],
['¿Qué efecto tiene por defecto borrar una fila a la que apuntan otras?',['Se borran todas','El gestor lo impide','Las referencias pasan a valer 0'],1,'El comportamiento por defecto es `NO ACTION`, que produce un error si quedan referencias.'],
['¿Para qué sirve `UNIQUE (carrera_id, dorsal)`?',['Para que cada dorsal sea único dentro de su carrera','Para que cada dorsal exista una vez en toda la tabla','Para ordenar por dorsal'],0,'La unicidad se aplica a la pareja, no a cada columna por separado.'],
['¿Por qué el correo suele ser mala clave primaria?',['Porque una clave primaria tiene que ser un número para poder indexarse','Porque puede cambiar y habría que actualizar todas las referencias','Porque dos personas no pueden tener el mismo'],1,'La clave se copia en otras tablas. Un valor estable evita propagar cambios.']],
fuentes:[['PostgreSQL · Constraints (inglés)','https://www.postgresql.org/docs/current/ddl-constraints.html'],['Adrienne Watt · Integrity Rules and Constraints (inglés)','https://opentextbc.ca/dbdesign01/chapter/chapter-9-integrity-rules-and-constraints/'],['Clave primaria · Wikipedia','https://es.wikipedia.org/wiki/Clave_primaria']]
})
ampliar('15.03',{
minutos:65,
clave:'Normalizar es repartir los datos para que cada hecho esté escrito una sola vez. Si el teléfono de un club aparece en cien filas, cambiarlo exige acertar cien veces. Las dependencias entre columnas te dicen dónde hay que cortar.',
objetivos:['Escribir las dependencias funcionales de una tabla a partir de las reglas del problema.','Calcular el cierre de un conjunto de columnas y usarlo para encontrar claves.','Descomponer una tabla hasta tercera forma normal sin perder información.','Decidir cuándo compensa repetir datos a propósito.'],
requiere:['15.02','03.04'],
abre:['15.05','15.10','20.08'],
desarrollo:[
{t:'Tres averías que causa la repetición',p:[
'La hoja del club tiene una fila por inscripción con licencia, nombre, club, teléfono del club, carrera, ciudad y dorsal. Esa mezcla provoca tres problemas.',
{lista:['**Al modificar.** Si el club Norte cambia de teléfono, hay que tocar todas sus filas. Si se escapa una, quedan dos teléfonos y nadie sabe cuál vale.','**Al insertar.** No puedes registrar un club nuevo hasta que alguno de sus corredores se inscriba en algo.','**Al borrar.** Si eliminas la única inscripción de Eva, desaparece también el teléfono del club Sur.']},
'Las tres tienen la misma causa: hay hechos sobre cosas distintas en la misma fila.']},
{t:'Dependencias funcionales',p:[
'Se dice que **X determina Y**, y se escribe X → Y, cuando dos filas con el mismo X tienen por fuerza el mismo Y. La licencia determina el nombre. El club determina su teléfono. La carrera determina la ciudad.',
'Son reglas del problema, no coincidencias. Que hoy todos los corredores de Jaca sean del club Norte no crea la dependencia ciudad → club. Los datos pueden desmentir una dependencia, pero nunca demostrarla.',
'Con ellas se calcula el **cierre** de unas columnas: todo lo que queda determinado al conocerlas. Se empieza con las columnas dadas y se añade el lado derecho de cada regla cuyo lado izquierdo ya esté completo, hasta que no crece. Si el cierre abarca la tabla entera, esas columnas son superclave.']},
{t:'Las tres primeras formas normales',p:[
{pasos:[
['Primera (1FN)','Cada celda contiene un solo valor. Nada de «10K, Trail» en una celda ni de columnas carrera1, carrera2 y carrera3.'],
['Segunda (2FN)','Si la clave tiene varias columnas, ningún dato depende solo de una parte. Con clave (licencia, carrera), el nombre depende solo de la licencia, así que sobra ahí.'],
['Tercera (3FN)','Ningún dato depende de otro que no sea clave. Si licencia → club y club → teléfono, el teléfono depende de la licencia a través del club y debe salir a la tabla `club`.']]},
'Se resume en una frase: cada dato depende **de la clave, de toda la clave y solo de la clave**. La forma normal de **Boyce-Codd** es algo más estricta: el lado izquierdo de toda dependencia no trivial tiene que ser superclave.']},
{t:'Partir sin perder nada',p:[
'Descomponer consiste en llevarse una dependencia a su propia tabla. Para X → Y se crea una tabla con X e Y, se quita Y de la original y se conserva X como enlace.',
'El corte es **sin pérdida** si al volver a unir las tablas aparecen exactamente las filas de partida. Para dos tablas, basta que las columnas comunes sean clave de una de ellas. Si cortas por una columna que no determina nada, la unión inventa combinaciones que nunca existieron. Aparecen filas de más y, con ellas, se pierde la información de cuáles eran verdaderas.']},
{t:'Repetir a propósito',p:[
'Una base normalizada exige unir tablas para leer. En informes que recorren millones de filas a veces se **desnormaliza**: se guarda un total ya calculado o se copia el nombre junto a cada venta. Es una decisión razonable si está claro cuál es el dato original y quién actualiza la copia.',
'No todo lo que parece repetido lo es. El precio de la línea de pedido coincide con el del producto el día de la compra, pero es otro hecho: lo que se cobró. Si lo quitas, al subir el precio cambiarán las facturas antiguas.']}
],
formal:[
{n:'Dependencia funcional',f:'X → Y  ⟺  t_{1}[X] = t_{2}[X] ⟹ t_{1}[Y] = t_{2}[Y]',d:'Debe cumplirse en cualquier contenido válido de la tabla, no solo en el actual.'},
{n:'Cierre',f:'X^{+} = { A : X → A se deduce de las reglas }',d:'X es superclave si su cierre contiene todas las columnas.'},
{n:'Tercera forma normal',f:'X → A no trivial ⟹ X es superclave, o A pertenece a alguna clave candidata',d:'Siempre se puede llegar a ella conservando todas las dependencias.'},
{n:'Boyce-Codd (FNBC)',f:'X → A no trivial ⟹ X es superclave',d:'Elimina más redundancia. A veces obliga a renunciar a comprobar alguna dependencia dentro de una sola tabla.'},
{n:'Corte sin pérdida',f:'R_{1} ∩ R_{2} → R_{1}  o bien  R_{1} ∩ R_{2} → R_{2}',d:'Las columnas comunes determinan una de las dos partes.'}],
ejemplo:{t:'De una hoja a cuatro tablas',p:[
'Columnas: licencia (L), nombre (N), club (C), teléfono del club (T), carrera (R), ciudad (Y) y dorsal (D). Reglas: L → N, C. C → T. R → Y. L, R → D.',
'Primero se busca la clave. Descubre cómo crece el cierre de {L, R}.'],
traza:{cab:['Regla usada','Columnas conocidas'],filas:[['Inicio','L, R'],['L → N, C','L, R, N, C'],['C → T','L, R, N, C, T'],['R → Y','L, R, N, C, T, Y'],['L, R → D','L, R, N, C, T, Y, D']],pie:'Están las siete columnas. Ni L ni R bastan por separado, así que {L, R} es clave candidata.'},
fin:['Ahora se corta. N y C dependen solo de L, e Y solo de R: incumplen la segunda forma y salen a `corredor(L, N, C)` y `carrera(R, Y)`. El teléfono depende de C, que no es clave de `corredor`: incumple la tercera y sale a `club(C, T)`. En la original queda `inscripcion(L, R, D)`.','Con 500 inscripciones y 8 clubes, el teléfono pasa de estar escrito 500 veces a estarlo 8. Cambiarlo es actualizar una fila.']},
codigo:[{t:'Cierre y búsqueda de claves',p:['Con el cierre se pueden encontrar todas las claves candidatas probando combinaciones de menor a mayor tamaño.'],
src:String.raw`from itertools import combinations

def cierre(columnas, reglas):
    c = set(columnas)
    cambia = True
    while cambia:
        cambia = False
        for izq, der in reglas:
            if set(izq) <= c and not set(der) <= c:
                c |= set(der)
                cambia = True
    return c

def claves(todas, reglas):
    halladas = []
    for k in range(1, len(todas) + 1):
        for combo in combinations(todas, k):
            if any(set(h) <= set(combo) for h in halladas):
                continue
            if cierre(combo, reglas) == set(todas):
                halladas.append("".join(combo))
    return halladas

reglas = [("L", "NC"), ("C", "T"), ("R", "Y"), ("LR", "D")]
for x in ["L", "C", "LR"]:
    print(x, "->", "".join(sorted(cierre(x, reglas))))
print("Claves:", claves("LNCTRYD", reglas))
print("Con D,R -> L:", claves("LNCTRYD", reglas + [("DR", "L")]))`,
observa:['La última línea añade otra regla real: en una carrera, el dorsal identifica al corredor. Aparece una segunda clave candidata, {R, D}. En la tabla sería el `UNIQUE (carrera_id, dorsal)` de la ficha anterior.']},
{t:'Una descomposición que inventa filas',p:['Se parte una tabla por la ciudad, que no determina ni al corredor ni a la carrera, y se vuelve a unir.'],
src:String.raw`original = [("Ana", "Jaca", "10K"), ("Luis", "Jaca", "Trail"), ("Eva", "Teruel", "10K")]
a = sorted({(n, c) for n, c, r in original})
b = sorted({(c, r) for n, c, r in original})
unida = sorted((n, c, r) for n, c in a for c2, r in b if c == c2)
for fila in unida:
    print(fila, "" if fila in original else "<- no existía")`,
observa:['Salen cinco filas en lugar de tres. Las columnas comunes deben ser clave de una de las partes.']}],
ejercicios:[
{p:'Con las reglas A → B, B → C y D → E, ¿cuántas columnas tiene el cierre de {A}?',r:3,u:'columnas',pista:'La propia A cuenta.',sol:'De A sale B y de B sale C. D no se alcanza, así que E tampoco. El cierre es {A, B, C}.',py:'c={"A"}\nfor _ in range(5):\n    for i,d in [("A","B"),("B","C"),("D","E")]:\n        if i in c: c.add(d)\nprint(len(c))'},
{p:'En la tabla del ejercicio anterior, con columnas A, B, C, D y E, ¿cuál es la única clave candidata? Escribe las letras en orden alfabético.',r:'AD',pista:'Las columnas que no aparecen a la derecha de ninguna regla están en todas las claves.',sol:'A y D no se deducen de nada, así que deben estar. El cierre de {A, D} ya contiene las cinco columnas.',py:'print("AD")'},
{p:'Una tabla de 10.000 ventas repite en cada fila la dirección de su tienda, de 60 caracteres. Hay 25 tiendas. ¿Cuántos caracteres de direcciones ahorra llevarlas a la tabla `tienda`?',r:598500,u:'caracteres',pista:'Resta lo que ocupan 25 direcciones a lo que ocupan 10.000.',sol:'10.000 × 60 = 600.000 y 25 × 60 = 1.500. La diferencia es 598.500. El ahorro de espacio es secundario: lo que importa es que cada dirección se corrige en un solo sitio.',py:'print(10000*60-25*60)'}],
reto:{t:'¿Se cumple esta dependencia en los datos?',p:['Completa `violaciones(filas, x, y)`. Recibe una lista de diccionarios y dos nombres de columna, y devuelve la lista ordenada de valores de `x` que aparecen con más de un valor de `y`.','Si está vacía, los datos no desmienten x → y. Es una comprobación útil antes de separar una tabla real.'],
plantilla:String.raw`def violaciones(filas, x, y):
    # Agrupa los valores de y que acompañan a cada x
    pass`,
solucion:String.raw`def violaciones(filas, x, y):
    grupos = {}
    for f in filas:
        grupos.setdefault(f[x], set()).add(f[y])
    return sorted(v for v, g in grupos.items() if len(g) > 1)`,
casos:[['violaciones([{"club": "Norte", "tel": 1}, {"club": "Norte", "tel": 1}], "club", "tel")','[]'],['violaciones([{"club": "Norte", "tel": 1}, {"club": "Norte", "tel": 2}], "club", "tel")','["Norte"]'],['violaciones([], "a", "b")','[]'],['violaciones([{"a": 2, "b": 1}, {"a": 1, "b": 1}, {"a": 2, "b": 3}, {"a": 1, "b": 4}], "a", "b")','[1, 2]'],['violaciones([{"a": 1, "b": 5}, {"a": 2, "b": 5}], "a", "b")','[]']],
comentario:'En el último caso, dos valores de x comparten el mismo y. Eso está permitido: la dependencia va en un solo sentido.'},
practica:['En una aplicación que registra operaciones, la tercera forma normal es un buen punto de partida. La mayoría de los diseños llegan a ella solos si el modelo entidad-relación separa bien las cosas.','Al migrar hojas de cálculo, busca primero las violaciones de cada dependencia que supones cierta. Suelen aparecer variantes del mismo valor: «Zaragoza», «zaragoza» y «Zaragoza ». Hay que unificarlas antes de crear la tabla.','Los almacenes de datos para análisis repiten a propósito, con tablas anchas pensadas para leer. Lo verás en [[20.08]]. El sistema de origen sigue normalizado, así que la copia se puede reconstruir.'],
errores:[
['Deducir dependencias mirando los datos','Una muestra pequeña cumple muchas reglas por casualidad. Pregunta si podría existir una excepción.'],
['Confundir normalizar con poner identificadores','Añadir un `id` numérico a la hoja no elimina el teléfono repetido. Lo que lo elimina es llevarlo a la tabla de clubes.'],
['Quitar un histórico por parecer repetido','El precio cobrado o la dirección de envío de un pedido son hechos del pasado. No deben cambiar cuando cambie el dato actual.'],
['Desnormalizar por intuición','Antes mide. Un índice adecuado resuelve muchas consultas lentas sin crear copias que haya que mantener al día.']],
test:[
['¿Qué significa X → Y?',['Dos filas con el mismo X tienen el mismo Y','Cada valor de Y aparece con un solo valor de X','Las filas se ordenan por X y después por Y'],0,'La dependencia no dice nada del sentido contrario.'],
['Clave (pedido, producto) y columna `nombre_producto`. ¿Qué forma normal se incumple?',['La primera','La segunda','Ninguna'],1,'El nombre depende solo de producto, que es una parte de la clave.'],
['Clave `empleado`, con departamento y ciudad del departamento. ¿Qué se incumple?',['La primera','La segunda','La tercera'],2,'La ciudad depende del departamento, que no es clave. La clave tiene una sola columna, así que la segunda forma se cumple.'],
['¿Cuándo es sin pérdida un corte en dos tablas?',['Cuando las columnas comunes son clave de una de ellas','Cuando las dos tablas quedan con el mismo número de filas','Cuando no comparten ninguna columna'],0,'Así cada fila de una parte encuentra una sola pareja en la otra y la unión no inventa nada.'],
['¿Por qué se guarda el precio en la línea de pedido?',['Porque así la tabla de pedidos cumple la tercera forma normal','Porque es el precio que se cobró, que no debe variar después','Porque unir la tabla de productos daría filas repetidas'],1,'Es un hecho distinto del precio actual del producto.']],
fuentes:[['Adrienne Watt · Functional Dependencies (inglés)','https://opentextbc.ca/dbdesign01/chapter/chapter-11-functional-dependencies/'],['Adrienne Watt · Normalization (inglés)','https://opentextbc.ca/dbdesign01/chapter/chapter-12-normalization/'],['Normalización de bases de datos · Wikipedia','https://es.wikipedia.org/wiki/Normalizaci%C3%B3n_de_bases_de_datos']]
})
ampliar('15.04',{
minutos:60,
clave:'En SQL describes el resultado que quieres y el gestor decide cómo obtenerlo. Casi todos los errores vienen de no saber en qué orden se aplican las cláusulas: primero se eligen las filas, después se calculan las columnas y al final se ordena y se recorta.',
objetivos:['Escribir consultas con `SELECT`, `FROM`, `WHERE`, `ORDER BY` y `LIMIT`.','Seguir el orden lógico de evaluación para saber qué nombres existen en cada cláusula.','Predecir el resultado de condiciones con valores nulos.','Pasar valores a una consulta con parámetros y no pegando texto.'],
requiere:['15.02','03.02'],
abre:['15.05','15.06','15.08'],
desarrollo:[
{t:'Pedir en vez de recorrer',p:[
'Quieres los tres mejores tiempos de la 10K de Jaca. En Python escribirías un bucle, una lista, una ordenación y un corte. En SQL describes el resultado:',
{codigo:String.raw`SELECT corredor, minutos
FROM   resultado
WHERE  carrera = '10K Jaca'
ORDER  BY minutos
LIMIT  3;`},
'No has dicho si hay que leer toda la tabla o usar un índice. Eso lo decide el **planificador**, y puede cambiar de método cuando la tabla crece sin que toques la consulta. Es el estilo declarativo de [[10.08]].']},
{t:'El orden en que se entiende una consulta',p:[
'Se escribe empezando por `SELECT`, pero se evalúa empezando por `FROM`. Cada cláusula recibe la tabla que ha dejado la anterior.',
{pasos:[['FROM y JOIN','Reúnen las filas de partida.'],['WHERE','Descarta filas una a una.'],['GROUP BY y HAVING','Forman grupos y descartan grupos. Los verás en [[15.05]].'],['SELECT','Calcula las columnas de salida y les pone nombre.'],['DISTINCT','Quita filas de salida repetidas.'],['ORDER BY','Ordena.'],['LIMIT y OFFSET','Recortan.']]},
'Esto explica un error frecuente. Si escribes `SELECT minutos / 60 AS horas … WHERE horas < 1`, PostgreSQL responde que la columna `horas` no existe: cuando se evalúa `WHERE`, el `SELECT` todavía no ha puesto ese nombre. En `ORDER BY horas` sí funciona, porque va después.',
'Es un orden **lógico**. El gestor puede ejecutar los pasos de otra manera siempre que el resultado sea el mismo.']},
{t:'Condiciones y valores nulos',p:[
'En `WHERE` se combinan comparaciones con `AND`, `OR` y `NOT`. Como en Python, `AND` se aplica antes que `OR`. Pon paréntesis cuando mezcles los dos.',
'También tienes `BETWEEN a AND b`, que incluye los dos extremos, `IN (…)` para una lista y `LIKE` para patrones, con `%` como cualquier texto y `_` como un carácter.',
'Un corredor que abandona tiene `minutos` nulo. La condición `minutos > 40` da desconocido para él, y `WHERE` solo deja pasar lo verdadero. Lo sorprendente es que `NOT (minutos > 40)` tampoco lo incluye. Para buscarlo se escribe `minutos IS NULL`. La comparación `minutos = NULL` nunca es verdadera.']},
{t:'Sin ORDER BY no hay orden',p:[
'Una tabla es un conjunto de filas, sin primera ni última. Si no pides un orden, el gestor las devuelve como le resulte más barato. Puede parecer estable durante meses y cambiar tras una actualización o un mantenimiento.',
'Con `LIMIT` el orden también tiene que ser **completo**. Si hay dos corredores con 38 minutos y pides tres filas, el empate se resuelve de cualquier manera. Añade un desempate: `ORDER BY minutos, corredor`. Los nulos van al final en orden ascendente en PostgreSQL, y se puede cambiar con `NULLS FIRST`. Otros gestores los colocan al principio.']},
{t:'Parámetros: los datos no son código',p:[
'Si construyes la consulta pegando lo que escribe el usuario, alguien puede enviar `\' OR 1=1 --` y cambiar su significado. Es la **inyección SQL**. Se evita separando la consulta de los valores:',
{codigo:String.raw`cursor.execute(
    "SELECT nombre FROM corredor WHERE licencia = %s",
    (licencia,))`},
'El gestor recibe la estructura por un lado y el valor por otro, así que el valor nunca se interpreta como SQL. No es un formato de texto: aquí `%s` no lleva comillas y no se usa el operador `%` de Python. El símbolo depende de la biblioteca; en `sqlite3` es `?`.']}
],
formal:[
{n:'Selección',f:'σ_{condición}(R) = { t ∈ R : condición(t) es verdadera }',d:'Es el `WHERE`. Descarta tanto lo falso como lo desconocido.'},
{n:'Proyección',f:'π_{a, b}(R) = { (t.a, t.b) : t ∈ R }',d:'Es la lista del `SELECT`. En álgebra relacional quita repetidos. En SQL hay que pedirlo con `DISTINCT`.'},
{n:'Lógica de tres valores',f:'F ∧ ? = F   V ∨ ? = V   V ∧ ? = ?   F ∨ ? = ?   ¬? = ?',d:'El signo ? es desconocido. Solo se resuelve cuando el otro valor decide por sí solo.'},
{n:'Orden lógico',f:'FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT',d:'Un nombre solo puede usarse en los pasos posteriores a aquel en que se crea.'},
{n:'Página k de tamaño p',f:'LIMIT p OFFSET (k − 1) · p',d:'El gestor recorre también las filas saltadas, así que las páginas lejanas salen caras.'}],
ejemplo:{t:'Una consulta paso a paso',p:[
'Tabla `resultado` con (corredor, club, minutos): (Ana, Norte, 41), (Luis, Sur, 38), (Eva, Norte, NULL), (Iker, Norte, 38), (Sara, Sur, 52), (Noa, Norte, 47).',
{codigo:String.raw`SELECT corredor, minutos / 10.0 AS por_km
FROM   resultado
WHERE  club = 'Norte' AND minutos < 45
ORDER  BY por_km
LIMIT  1;`}],
traza:{cab:['Paso','Filas que quedan','Explicación'],filas:[['FROM','6','Todas'],['club = Norte','4','Ana, Eva, Iker, Noa'],['minutos < 45','2','Noa no cumple. Eva da desconocido y también cae'],['SELECT','2','(Ana, 4,1) y (Iker, 3,8)'],['ORDER BY','2','(Iker, 3,8) y (Ana, 4,1)'],['LIMIT 1','1','(Iker, 3,8)']]},
fin:['El 10.0 evita un error habitual: en PostgreSQL, dividir dos enteros descarta los decimales, así que `41 / 10` vale 4 y los dos corredores empatarían de forma engañosa.','Si quisieras contar a Eva como abandono, tendrías que pedirla aparte con `OR minutos IS NULL`.']},
codigo:[{t:'Lógica de tres valores',p:['`None` representa lo desconocido. El programa evalúa una condición sobre cada fila y muestra cuáles pasan el `WHERE`.'],
src:String.raw`def menor(a, b):
    return None if a is None or b is None else a < b

def no(p):
    return None if p is None else not p

def y(p, q):
    if p is False or q is False:
        return False
    return None if p is None or q is None else True

def o(p, q):
    return no(y(no(p), no(q)))

filas = [("Ana", 41), ("Luis", 38), ("Eva", None), ("Noa", 47)]
condiciones = [
    ("minutos < 45", lambda m: menor(m, 45)),
    ("NOT minutos < 45", lambda m: no(menor(m, 45))),
    ("minutos < 45 OR NOT minutos < 45",
     lambda m: o(menor(m, 45), no(menor(m, 45)))),
    ("minutos IS NULL", lambda m: m is None),
]
for texto, cond in condiciones:
    pasan = [n for n, m in filas if cond(m) is True]
    print(texto, "->", pasan)`,
observa:['La tercera condición parece cumplirse siempre, porque dice «una cosa o su contraria». Aun así Eva no aparece. Con nulos, «p o no p» puede ser desconocido.']}],
ejercicios:[
{p:'Una columna tiene los valores 5, NULL, 8, 3, NULL, 10. ¿Cuántas filas devuelve `WHERE x <> 8`?',r:3,u:'filas',pista:'Comparar un nulo con algo da desconocido.',sol:'Pasan 5, 3 y 10. Los nulos no son distintos de 8, son desconocidos. Para incluirlos se escribe `x IS DISTINCT FROM 8`.',py:'print(sum(1 for x in [5,None,8,3,None,10] if x is not None and x!=8))'},
{p:'Quieres la página 4 de un listado con 25 filas por página. ¿Qué valor pones en `OFFSET`?',r:75,u:'filas',pista:'Hay que saltar las tres primeras páginas.',sol:'(4 − 1) × 25 = 75.',py:'print((4-1)*25)'},
{p:'¿Cuántas de estas edades cumplen `edad BETWEEN 18 AND 35 OR edad = 60 AND socio`? Filas (edad, socio): (18, no), (35, sí), (36, sí), (60, no), (60, sí), (17, sí).',r:3,u:'filas',pista:'`BETWEEN` incluye los extremos y `AND` se aplica antes que `OR`.',sol:'Pasan (18, no), (35, sí) y (60, sí). La condición de socio solo afecta al caso de 60 años.',py:'print(sum(1 for e,s in [(18,0),(35,1),(36,1),(60,0),(60,1),(17,1)] if 18<=e<=35 or e==60 and s))'}],
reto:{t:'Un SELECT en miniatura',p:['Completa `consultar(filas, donde, orden, limite)`. `filas` es una lista de diccionarios. `donde` es una función que devuelve `True`, `False` o `None`. `orden` es el nombre de una columna y `limite`, el máximo de filas.','Aplica el orden lógico: filtra, ordena de menor a mayor con los nulos al final y recorta.'],
plantilla:String.raw`def consultar(filas, donde, orden, limite):
    # WHERE, luego ORDER BY y por último LIMIT
    return filas`,
solucion:String.raw`def consultar(filas, donde, orden, limite):
    pasan = [f for f in filas if donde(f) is True]
    con = [f for f in pasan if f[orden] is not None]
    sin = [f for f in pasan if f[orden] is None]
    return (sorted(con, key=lambda f: f[orden]) + sin)[:limite]`,
casos:[['[f["m"] for f in consultar([{"m": 41}, {"m": 38}, {"m": 50}], lambda f: f["m"] < 45, "m", 5)]','[38, 41]'],['[f["m"] for f in consultar([{"m": None}, {"m": 38}], lambda f: True, "m", 5)]','[38, None]'],['consultar([{"m": None}], lambda f: None, "m", 5)','[]'],['[f["m"] for f in consultar([{"m": 3}, {"m": 1}, {"m": 2}], lambda f: True, "m", 2)]','[1, 2]'],['consultar([{"m": 1}], lambda f: True, "m", 0)','[]']],
comentario:'Recortar antes de ordenar es el error que más cambia el resultado: devolvería filas cualesquiera, ordenadas entre sí. El `is True` descarta también lo desconocido.'},
practica:['Pide solo las columnas que vas a usar. `SELECT *` es cómodo para explorar, pero en un programa trae datos innecesarios y puede romperse cuando alguien añade una columna.','Para recorrer listados largos, muchas aplicaciones evitan `OFFSET` y usan la última fila vista: `WHERE (minutos, id) > (41, 1870) ORDER BY minutos, id LIMIT 25`. Con un índice adecuado, la página 1.000 cuesta como la primera.','Antes de un `UPDATE` o un `DELETE` a mano, ejecuta un `SELECT` con el mismo `WHERE` y mira cuántas filas salen. Olvidar el `WHERE` afecta a toda la tabla.'],
errores:[
['Comparar con = NULL','Nunca es verdadero y no da error. Usa `IS NULL` o `IS NOT NULL`.'],
['Usar NOT IN con una subconsulta que contiene nulos','`x NOT IN (1, NULL)` no es verdadero para ningún x, así que la consulta devuelve cero filas. `NOT EXISTS` se comporta como esperas.'],
['Confiar en el orden de inserción','Sin `ORDER BY` el resultado puede salir en cualquier orden, también cuando en tus pruebas ha salido siempre igual.'],
['Pegar valores en el texto de la consulta','Además del riesgo de inyección, falla con apellidos como O\'Donnell. Usa parámetros siempre.']],
test:[
['¿Por qué falla `SELECT precio * 2 AS doble FROM p WHERE doble > 10`?',['Porque el alias se crea después de evaluar WHERE','Porque falta ORDER BY','Porque los alias no se pueden usar nunca'],0,'Hay que repetir la expresión en el `WHERE` o usar una subconsulta.'],
['¿Qué devuelve `WHERE nota = NULL`?',['Las filas sin nota','Ninguna fila','Un error'],1,'La comparación da desconocido en todos los casos.'],
['Hay empates en la columna de orden y usas `LIMIT 10`. ¿Qué ocurre?',['Siempre salen las mismas diez filas','Las filas empatadas del corte pueden variar','El gestor devuelve más de diez'],1,'Se arregla añadiendo al orden una columna única como desempate.'],
['¿Cómo evitan los parámetros la inyección SQL?',['Borran las comillas y los puntos y coma del texto','Envían el valor separado de la estructura de la consulta','Cifran el valor antes de enviarlo al servidor'],1,'El valor se trata como dato, contenga lo que contenga.'],
['¿Qué condición selecciona a quien no terminó, si `minutos` es nulo en ese caso?',['`minutos IS NULL`','`NOT (minutos > 0)`','`minutos = 0`'],0,'La segunda da desconocido para los nulos y la fila se descarta.']],
fuentes:[['PostgreSQL · SELECT, con el orden de procesamiento (inglés)','https://www.postgresql.org/docs/current/sql-select.html'],['PostgreSQL · Table Expressions (inglés)','https://www.postgresql.org/docs/current/queries-table-expressions.html'],['SQLite · SELECT, con diagramas de sintaxis (inglés)','https://www.sqlite.org/lang_select.html']]
})
ampliar('15.05',{
minutos:65,
clave:'Una unión combina filas de dos tablas que cumplen una condición. Si una fila tiene tres parejas, sale tres veces. Tener eso presente antes de sumar o contar evita la mayoría de los totales inflados.',
objetivos:['Elegir entre `INNER`, `LEFT` y `FULL JOIN` según qué filas deban conservarse.','Calcular cuántas filas producirá una unión antes de ejecutarla.','Agrupar con `GROUP BY` y filtrar grupos con `HAVING`.','Detectar y corregir sumas duplicadas por unir varias tablas.'],
requiere:['15.04','15.03'],
abre:['15.06','15.08','20.04'],
desarrollo:[
{t:'Volver a juntar lo que se separó',p:[
'Tras normalizar, el nombre del corredor está en una tabla y sus inscripciones en otra. Para listar «Ana, 10K» hay que juntarlas por la clave:',
{codigo:String.raw`SELECT c.nombre, i.carrera
FROM   corredor c
JOIN   inscripcion i ON i.corredor_id = c.id;`},
'Piensa en la unión como dos pasos. Primero se forman todas las parejas posibles de filas. Después se quedan las que cumplen el `ON`. El gestor lo hace de forma más eficiente, pero el resultado es ese. Si olvidas la condición, con 1.000 corredores y 5.000 inscripciones salen cinco millones de filas.']},
{t:'Qué pasa con las filas sin pareja',p:[
{tabla:{cab:['Unión','Conserva'],filas:[['`INNER JOIN` o `JOIN`','Solo las filas con pareja en los dos lados'],['`LEFT JOIN`','Además, las de la izquierda sin pareja, con nulos a la derecha'],['`RIGHT JOIN`','Además, las de la derecha sin pareja'],['`FULL JOIN`','Además, las de los dos lados sin pareja'],['`CROSS JOIN`','Todas las combinaciones, sin condición']]}},
'La elección depende de la pregunta. «Inscripciones con su corredor» pide `JOIN`. «Corredores y cuántas inscripciones tiene cada uno» pide `LEFT JOIN`, porque quien no tiene ninguna debe aparecer con un cero.',
'Un filtro sobre la tabla derecha en el `WHERE` deshace el `LEFT JOIN`: `WHERE i.anio = 2026` elimina las filas con nulos. Si quieres conservarlas, la condición va en el `ON`.']},
{t:'Agrupar y resumir',p:[
'`GROUP BY` reparte las filas en grupos y deja una por grupo. Las columnas del `SELECT` tienen que estar en el `GROUP BY`, depender de él o ir dentro de una función de agregación: `COUNT`, `SUM`, `AVG`, `MIN` o `MAX`.',
'`COUNT(*)` cuenta filas. `COUNT(columna)` cuenta las filas donde la columna no es nula. Tras un `LEFT JOIN`, un corredor sin inscripciones ocupa una fila llena de nulos: `COUNT(*)` diría 1 y `COUNT(i.carrera)` dice 0, que es lo correcto.',
'`SUM` y `AVG` también ignoran los nulos. La media de 10, 20 y NULL es 15. Si no queda ningún valor, `SUM` devuelve nulo, y por eso se escribe a menudo `COALESCE(SUM(x), 0)`.']},
{t:'WHERE filtra filas y HAVING, grupos',p:[
'«Clubes con más de dos corredores mayores de 40» tiene las dos cosas. La edad es de cada fila y va en `WHERE`. El recuento es del grupo y va en `HAVING COUNT(*) > 2`.',
'El orden importa: primero caen las filas, luego se agrupa y después caen los grupos. Una condición que puede ir en `WHERE` conviene ponerla ahí, porque reduce el trabajo de agrupar.']},
{t:'El total inflado',p:[
'Un pedido tiene 3 líneas y 2 pagos. Si unes `pedido` con `linea` y con `pago` a la vez, cada línea se empareja con cada pago y salen 6 filas. La suma de importes de línea se cuenta dos veces y la de pagos, tres.',
'Un `DISTINCT` dentro de la suma no lo arregla, porque eliminaría también dos líneas legítimas del mismo importe. La solución es **agregar antes de unir**: calcular el total de líneas por pedido y el total de pagos por pedido en dos subconsultas y unir esos resultados, que ya tienen una fila por pedido.']}
],
formal:[
{n:'Unión interna',f:'R ⋈_{θ} S = σ_{θ}(R × S)',d:'Producto cartesiano seguido de un filtro.'},
{n:'Filas de una unión por igualdad',f:'|R ⋈ S| = Σ_{v} n_{R}(v) · n_{S}(v)',d:'Para cada valor v de la clave se multiplican las apariciones en cada tabla.'},
{n:'Unión externa izquierda',f:'|R ⟕ S| = |R ⋈ S| + (filas de R sin pareja)',d:'Ninguna fila de la izquierda desaparece.'},
{n:'Agregación',f:'_{g}γ_{f(x)}(R) : una fila (g, f({ x del grupo g })) por grupo',d:'Sin `GROUP BY`, toda la tabla forma un solo grupo.'},
{n:'Recuentos',f:'COUNT(*) − COUNT(x) = número de nulos en x',d:'Es una forma rápida de medir cuántos datos faltan.'}],
ejemplo:{t:'Un pedido con dos tipos de detalle',p:[
'El pedido 1 tiene líneas de 10, 10 y 30 euros y pagos de 20 y 30 euros. Quieres saber si está pagado. La consulta directa une las tres tablas. Descubre las filas que genera.'],
traza:{cab:['Fila','Línea','Pago','Suma líneas','Suma pagos'],filas:[['1','10','20','10','20'],['2','10','30','20','50'],['3','10','20','30','70'],['4','10','30','40','100'],['5','30','20','70','120'],['6','30','30','100','150']]},
fin:['La consulta dice que se deben 100 y se han pagado 150. Los importes reales son 50 y 50: el pedido está pagado. Las líneas se han multiplicado por 2 pagos y los pagos por 3 líneas.',
{codigo:String.raw`SELECT p.id, l.total, g.pagado
FROM   pedido p
LEFT JOIN (SELECT pedido_id, SUM(importe) AS total
           FROM linea GROUP BY pedido_id) l ON l.pedido_id = p.id
LEFT JOIN (SELECT pedido_id, SUM(importe) AS pagado
           FROM pago GROUP BY pedido_id) g ON g.pedido_id = p.id;`},
'Con `SUM(DISTINCT importe)` las líneas sumarían 40, porque se perdería uno de los dos importes de 10.']},
codigo:[{t:'JOIN, LEFT JOIN y los dos recuentos',p:['La función une dos listas igual que lo haría el gestor. Después se cuentan inscripciones por corredor de dos maneras.'],
src:String.raw`corredores = [(1, "Ana"), (2, "Luis"), (3, "Eva")]
inscripciones = [(1, "10K"), (1, "Trail"), (2, "10K")]

def unir(izq, der, izquierda=False):
    salida = []
    for a in izq:
        parejas = [b for b in der if b[0] == a[0]]
        if parejas:
            salida += [(a[1], b[1]) for b in parejas]
        elif izquierda:
            salida.append((a[1], None))
    return salida

print("JOIN:     ", unir(corredores, inscripciones))
filas = unir(corredores, inscripciones, izquierda=True)
print("LEFT JOIN:", filas)

print("corredor  COUNT(*)  COUNT(carrera)")
for nombre in ["Ana", "Luis", "Eva"]:
    grupo = [c for n, c in filas if n == nombre]
    print(f"{nombre:<9} {len(grupo):>8} {sum(c is not None for c in grupo):>15}")`,
observa:['Eva tiene una fila en el `LEFT JOIN`, pero ninguna inscripción. Solo el recuento de la columna da cero.']}],
ejercicios:[
{p:'En la tabla A la clave tiene los valores 1, 1, 2, 3. En B, los valores 1, 1, 1, 3, 4. ¿Cuántas filas devuelve `A JOIN B` por igualdad de la clave?',r:7,u:'filas',pista:'Multiplica las apariciones de cada valor.',sol:'El valor 1 aporta 2 × 3 = 6 y el 3 aporta 1 × 1 = 1. El 2 y el 4 no tienen pareja. Total, 7.',py:'A=[1,1,2,3];B=[1,1,1,3,4]\nprint(sum(a==b for a in A for b in B))'},
{p:'Con las mismas tablas, ¿cuántas filas devuelve `A FULL JOIN B`?',r:9,u:'filas',pista:'Suma a las anteriores las que no tienen pareja en cada lado.',sol:'7 con pareja, más el 2 de A y el 4 de B: 9.',py:'A=[1,1,2,3];B=[1,1,1,3,4]\nprint(sum(a==b for a in A for b in B)+sum(a not in B for a in A)+sum(b not in A for b in B))'},
{p:'Los valores de un grupo son 4, NULL, 8, NULL y 6. ¿Cuánto vale `AVG(x)`?',r:6,pista:'Los nulos no cuentan ni en la suma ni en el divisor.',sol:'(4 + 8 + 6) / 3 = 6. Si los nulos debieran contar como cero, `AVG(COALESCE(x, 0))` daría 3,6.',py:'print((4+8+6)/3)'},
{p:'Un pedido tiene 4 líneas y 3 envíos. Unes las tres tablas y sumas el coste de los envíos, que en realidad es de 18 euros. ¿Qué total sale?',r:72,u:'euros',pista:'Cada envío se repite una vez por cada línea.',sol:'18 × 4 = 72 euros.',py:'print(18*4)'}],
reto:{t:'Total por grupo con ceros',p:['Completa `totales(clientes, pedidos)`. `clientes` es una lista de nombres y `pedidos`, una lista de tuplas `(cliente, importe)`, donde el importe puede ser `None`.','Devuelve una lista de tuplas `(cliente, número de pedidos, total)` en el orden de `clientes`, incluidos los que no tienen pedidos. Un importe nulo cuenta como pedido y suma 0. Los pedidos de clientes que no están en la lista se ignoran.'],
plantilla:String.raw`def totales(clientes, pedidos):
    # Equivale a un LEFT JOIN seguido de GROUP BY
    return []`,
solucion:String.raw`def totales(clientes, pedidos):
    cuenta = {c: 0 for c in clientes}
    suma = {c: 0 for c in clientes}
    for cliente, importe in pedidos:
        if cliente in cuenta:
            cuenta[cliente] += 1
            suma[cliente] += importe or 0
    return [(c, cuenta[c], suma[c]) for c in clientes]`,
casos:[['totales(["Ana"], [("Ana", 10), ("Ana", 5)])','[("Ana", 2, 15)]'],['totales(["Ana", "Luis"], [("Luis", 7)])','[("Ana", 0, 0), ("Luis", 1, 7)]'],['totales([], [("Ana", 1)])','[]'],['totales(["Ana"], [("Ana", None), ("Ana", 4)])','[("Ana", 2, 4)]'],['totales(["Ana"], [("Zoe", 9)])','[("Ana", 0, 0)]']],
comentario:'La función recorre cada lista una vez, gracias al diccionario. Un gestor hace algo parecido cuando elige una unión por tabla hash y una agregación por tabla hash.'},
practica:['Antes de dar por bueno un informe, comprueba el número de filas en cada unión. Si `pedido` tiene 1.200 filas y tras unir con `cliente` hay 1.260, algún cliente está duplicado.','Compara siempre un total con otra fuente. Un `SUM` sobre la tabla original sin uniones tiene que coincidir con el total del informe agrupado.','Los programas que usan un ORM también unen tablas, aunque no veas el SQL. Un fallo clásico es cargar 100 pedidos y pedir después el cliente de cada uno: 101 consultas en lugar de una o dos. Se conoce como problema N+1.'],
errores:[
['Unir dos detalles independientes a la vez','Líneas y pagos del mismo pedido se multiplican entre sí. Agrega cada uno por separado.'],
['Filtrar la tabla derecha en WHERE','Convierte el `LEFT JOIN` en un `JOIN` normal, porque los nulos no cumplen la condición. Muévelo al `ON`.'],
['Usar COUNT(*) tras un LEFT JOIN','Cuenta 1 para quien no tiene nada. Cuenta una columna obligatoria de la tabla derecha.'],
['Tapar duplicados con DISTINCT','Oculta el síntoma y puede borrar filas correctas. Averigua antes qué unión las multiplica.']],
test:[
['Quieres todos los clientes, tengan pedidos o no. ¿Qué unión usas desde `cliente`?',['`JOIN`','`LEFT JOIN`','`CROSS JOIN`'],1,'Conserva todas las filas de la tabla izquierda.'],
['Una clave aparece 3 veces en una tabla y 4 en la otra. ¿Cuántas filas aporta a la unión?',['7','4','12'],2,'Cada aparición se empareja con todas las de la otra tabla: 3 × 4.'],
['¿Dónde va la condición «grupos con más de 5 ventas»?',['En HAVING','En WHERE','En ON'],0,'El recuento solo existe después de agrupar.'],
['¿Qué cuenta `COUNT(telefono)`?',['Todas las filas','Los teléfonos distintos','Las filas con teléfono no nulo'],2,'Para los distintos se escribe `COUNT(DISTINCT telefono)`.'],
['¿Cómo se corrige una suma inflada por unir líneas y pagos?',['Sumando con `SUM(DISTINCT importe)`','Agregando cada tabla por pedido antes de unir','Cambiando el `JOIN` por un `LEFT JOIN`'],1,'Así cada parte aporta una sola fila por pedido y no hay nada que multiplicar.']],
fuentes:[['PostgreSQL · Table Expressions, uniones y GROUP BY (inglés)','https://www.postgresql.org/docs/current/queries-table-expressions.html'],['PostgreSQL · Aggregate Functions (inglés)','https://www.postgresql.org/docs/16/functions-aggregate.html'],['JOIN · Wikipedia','https://es.wikipedia.org/wiki/Join']]
})
ampliar('15.06',{
minutos:60,
clave:'Una función de ventana calcula algo sobre un grupo de filas relacionadas y deja el resultado al lado de cada fila. Permite comparar cada dato con su grupo, con el anterior o con el acumulado sin perder el detalle.',
objetivos:['Distinguir una ventana de un `GROUP BY`.','Usar `PARTITION BY` y `ORDER BY` para numerar, comparar con la fila anterior y acumular.','Elegir entre `ROW_NUMBER`, `RANK` y `DENSE_RANK` cuando hay empates.','Definir el marco de una media móvil y evitar el marco por defecto cuando estorba.'],
requiere:['15.05'],
abre:['20.06','20.04'],
desarrollo:[
{t:'Cuando agrupar borra demasiado',p:[
'Tienes los entrenamientos de varios corredores y quieres ver, junto a cada uno, cuánto se aleja de la media de su corredor. Con `GROUP BY` consigues la media, pero desaparecen los entrenamientos. Tendrías que calcularla aparte y volver a unirla.',
'Con una ventana basta una columna más:',
{codigo:String.raw`SELECT corredor, fecha, km,
       AVG(km) OVER (PARTITION BY corredor) AS media
FROM   entreno;`},
'La palabra `OVER` es la que convierte la agregación en ventana. Entran diez filas y salen diez filas.']},
{t:'Las tres piezas de OVER',p:[
{lista:['`PARTITION BY` divide las filas en grupos independientes. Si falta, toda la tabla es un grupo.','`ORDER BY` ordena dentro de cada grupo. Solo afecta al cálculo, no al orden en que se muestra el resultado.','El **marco** dice qué filas del grupo participan para cada fila: desde el principio, las tres últimas, una antes y una después.']},
'Las ventanas se calculan después de `WHERE`, `GROUP BY` y `HAVING`, junto con el `SELECT`. Por eso no se pueden usar dentro de `WHERE`. Para quedarte con el mejor entrenamiento de cada corredor, numera en una subconsulta y filtra fuera.']},
{t:'Numerar cuando hay empates',p:[
'Tres corredores hacen 38, 38 y 41 minutos. ¿En qué puesto queda el tercero? Hay tres respuestas y cada función da una.',
{tabla:{cab:['Minutos','`ROW_NUMBER`','`RANK`','`DENSE_RANK`'],filas:[['38','1','1','1'],['38','2','1','1'],['41','3','3','2']]}},
'`RANK` es la clasificación deportiva habitual: dos primeros y después un tercero. `DENSE_RANK` numera marcas distintas. `ROW_NUMBER` nunca repite, así que en un empate asigna los números de forma arbitraria si no añades un desempate al orden.']},
{t:'Mirar a la fila de al lado',p:[
'`LAG(km)` trae el valor de la fila anterior de la partición y `LEAD(km)`, el de la siguiente. Con `km - LAG(km) OVER (PARTITION BY corredor ORDER BY fecha)` obtienes cuánto ha subido o bajado respecto al entrenamiento previo.',
'En la primera fila no hay anterior y el resultado es nulo. Es la respuesta correcta: no hay con qué comparar. Convertirla en 0 diría que no hubo cambio.']},
{t:'Acumulados, medias móviles y la trampa del marco',p:[
'Con `ORDER BY`, `SUM(km) OVER (…)` se vuelve un acumulado. El marco por defecto es `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, y `RANGE` incluye también las filas **empatadas** con la actual en la columna de orden. Si hay dos entrenamientos el mismo día, los dos muestran el acumulado con ambos sumados.',
'Para avanzar fila a fila se escribe `ROWS`. Una media móvil de tres entrenamientos es:',
{codigo:String.raw`AVG(km) OVER (PARTITION BY corredor ORDER BY fecha, id
              ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)`},
'Las dos primeras filas promedian menos de tres valores. Y «tres filas» no es «tres días»: si faltan fechas, la ventana abarca más tiempo del que crees.']},
{t:'Ventanas sobre grupos y ventanas con nombre',p:[
'Como las ventanas se calculan después de agrupar, pueden trabajar con el resultado de un `GROUP BY`. Para saber qué parte del total representa cada club:',
{codigo:String.raw`SELECT club, SUM(km) AS km,
       100.0 * SUM(km) / SUM(SUM(km)) OVER () AS porcentaje
FROM   entreno
GROUP  BY club;`},
'El `SUM` interior suma los entrenamientos de cada club. El exterior, con `OVER ()`, suma esos totales. Los paréntesis vacíos indican una sola partición con todas las filas.',
'Si repites la misma ventana en varias columnas, dale nombre al final de la consulta con `WINDOW v AS (PARTITION BY corredor ORDER BY fecha)` y escribe `OVER v`. Un cambio en la definición se hace en un solo lugar.']}
],
formal:[
{n:'Función de ventana',f:'v(t) = f({ u ∈ partición(t) : u está en el marco de t })',d:'Hay un resultado por cada fila t. El número de filas no cambia.'},
{n:'RANK',f:'rank(t) = 1 + |{ u : u va estrictamente antes que t }|',d:'Tras un empate de k filas, el siguiente puesto salta k posiciones.'},
{n:'DENSE_RANK',f:'dense(t) = 1 + |{ valores distintos anteriores al de t }|',d:'No deja huecos en la numeración.'},
{n:'Marco por filas',f:'ROWS BETWEEN k PRECEDING AND CURRENT ROW = { t_{i−k}, …, t_{i} }',d:'Cuenta posiciones, con independencia de los valores.'},
{n:'Diferencia con la anterior',f:'Δ_{i} = x_{i} − LAG(x)_{i} = x_{i} − x_{i−1}',d:'Es nula en la primera fila de cada partición.'}],
ejemplo:{t:'Semanas de entrenamiento de Ana',p:[
'Ana corre 20, 30, 25, 45 y 40 km en cinco semanas. Calcula el acumulado, la diferencia con la semana anterior y la media móvil de tres semanas.'],
traza:{cab:['Semana','km','Acumulado','Diferencia','Media de 3'],filas:[['1','20','20','nulo','20,0'],['2','30','50','+10','25,0'],['3','25','75','−5','25,0'],['4','45','120','+20','33,3'],['5','40','160','−5','36,7']]},
fin:['En la semana 4 el volumen salta un 80 % respecto a la 3, y la media móvil lo suaviza a un aumento de un tercio. La diferencia sirve para detectar cambios bruscos y la media, para ver la tendencia.','Si quisieras mostrar la media solo cuando haya tres valores, puedes numerar las filas y dejar nulo el resultado con `CASE WHEN n >= 3`.']},
codigo:[{t:'Las tres numeraciones y una ventana móvil',p:['El programa calcula cada función con su definición, sin intentar ser rápido, para que se vea qué cuenta cada una.'],
src:String.raw`marcas = [("Luis", 38), ("Iker", 38), ("Ana", 41), ("Noa", 41), ("Eva", 45)]
minutos = [m for _, m in marcas]

print("corredor min  row rank dense")
for i, (nombre, m) in enumerate(marcas):
    row = i + 1
    rank = 1 + sum(x < m for x in minutos)
    dense = 1 + len({x for x in minutos if x < m})
    print(f"{nombre:<8} {m} {row:>4} {rank:>4} {dense:>5}")

def movil(xs, k):
    salida = []
    for i in range(len(xs)):
        marco = xs[max(0, i - k + 1): i + 1]
        salida.append(round(sum(marco) / len(marco), 1))
    return salida

print("media de 3:", movil([20, 30, 25, 45, 40], 3))`,
observa:['Tras los dos empates de 38, `RANK` salta al 3 y `DENSE_RANK` sigue en el 2. Eva es quinta en el primero y tiene la tercera mejor marca en el segundo.']},
{t:'RANGE y ROWS con fechas repetidas',p:['Hay dos entrenamientos el día 2. Compara los dos acumulados.'],
src:String.raw`entrenos = [(1, 10), (2, 5), (2, 8), (3, 6)]
print("día km  RANGE ROWS")
for i, (dia, km) in enumerate(entrenos):
    por_rango = sum(k for d, k in entrenos if d <= dia)
    por_filas = sum(k for d, k in entrenos[:i + 1])
    print(f"{dia:>3} {km:>2} {por_rango:>6} {por_filas:>4}")`,
observa:['Con el marco por defecto, las dos filas del día 2 muestran 23. Al final del día los dos coinciden.']}],
ejercicios:[
{p:'Los minutos ordenados son 35, 36, 36, 36, 40. ¿Qué valor da `RANK` a la fila de 40?',r:5,pista:'Cuenta cuántas filas van estrictamente antes.',sol:'Hay cuatro filas antes, así que su puesto es el 5. `DENSE_RANK` daría 3.',py:'x=[35,36,36,36,40]\nprint(1+sum(v<40 for v in x))'},
{p:'Una tabla tiene 1.200 ventas de 15 tiendas. ¿Cuántas filas devuelve `SELECT tienda, SUM(importe) OVER (PARTITION BY tienda) FROM venta`?',r:1200,u:'filas',pista:'Fíjate en que no hay `GROUP BY`.',sol:'Una ventana conserva todas las filas: 1.200. Cada una lleva el total de su tienda. Con `GROUP BY tienda` saldrían 15.',py:'print(1200)'},
{p:'Valores por orden: 6, 9, 12, 3, 9. ¿Cuánto vale la media de la cuarta fila con `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW`?',r:8,pista:'Entran la fila actual y las dos anteriores.',sol:'(9 + 12 + 3) / 3 = 8.',py:'x=[6,9,12,3,9]\nprint(sum(x[1:4])/3)'}],
reto:{t:'El mejor de cada grupo',p:['Completa `mejores(filas, n)`. Cada fila es `(corredor, club, minutos)`. Devuelve las filas cuyo `RANK` dentro del club, por minutos ascendentes, sea como mucho n. Los empates pueden dar más de n filas.','Ordena la salida por club, después por minutos y después por corredor.'],
plantilla:String.raw`def mejores(filas, n):
    # RANK = 1 + número de filas del mismo club con menos minutos
    return []`,
solucion:String.raw`def mejores(filas, n):
    elegidas = []
    for corredor, club, m in filas:
        rank = 1 + sum(1 for _, c, x in filas if c == club and x < m)
        if rank <= n:
            elegidas.append((corredor, club, m))
    return sorted(elegidas, key=lambda f: (f[1], f[2], f[0]))`,
casos:[['mejores([("Ana", "N", 41), ("Iker", "N", 38), ("Luis", "S", 39)], 1)','[("Iker", "N", 38), ("Luis", "S", 39)]'],['mejores([("Ana", "N", 38), ("Iker", "N", 38), ("Eva", "N", 50)], 1)','[("Ana", "N", 38), ("Iker", "N", 38)]'],['mejores([("A", "N", 1), ("B", "N", 1), ("C", "N", 2)], 2)','[("A", "N", 1), ("B", "N", 1)]'],['mejores([], 3)','[]'],['mejores([("A", "N", 5)], 0)','[]']],
comentario:'Esta versión compara todas las parejas y es cuadrática. Un gestor ordena cada partición una vez y recorre el resultado. En el tercer caso C queda fuera porque su puesto es el 3: hay dos por delante.'},
practica:['El patrón más usado es quedarse con la última versión de cada cosa: numerar con `ROW_NUMBER() OVER (PARTITION BY producto ORDER BY fecha DESC, id DESC)` y filtrar por 1 en una consulta exterior. Sirve también para eliminar duplicados conservando uno.','En análisis de producto, `LAG` sobre la fecha de cada evento permite partir la actividad en sesiones: si han pasado más de 30 minutos desde el evento anterior, empieza una nueva.','Las ventanas suelen exigir ordenar cada partición. Un índice que ya tenga ese orden, primero las columnas de `PARTITION BY` y después las de `ORDER BY`, puede evitar la ordenación.'],
errores:[
['Filtrar una ventana en WHERE','El `WHERE` se evalúa antes. Hace falta una subconsulta o una expresión `WITH`.'],
['Olvidar el marco en LAST_VALUE','El marco por defecto acaba en la fila actual, así que `LAST_VALUE` devuelve un valor igual al actual. Amplíalo hasta `UNBOUNDED FOLLOWING` o usa `FIRST_VALUE` con el orden invertido.'],
['Creer que el ORDER BY de OVER ordena el resultado','Solo organiza el cálculo. Si quieres una salida ordenada, añade un `ORDER BY` al final de la consulta.'],
['Confundir tres filas con tres días','Si faltan días, el marco por filas cubre más tiempo. Rellena las fechas o usa `RANGE` con un intervalo.']],
test:[
['¿Qué hace una función de ventana con el número de filas?',['Lo conserva','Lo reduce a una por grupo','Lo duplica'],0,'El cálculo se añade como una columna junto a cada fila.'],
['Para una clasificación deportiva 1, 1, 3, ¿qué función usas?',['`ROW_NUMBER`','`DENSE_RANK`','`RANK`'],2,'`DENSE_RANK` daría 1, 1, 2 y `ROW_NUMBER`, 1, 2, 3.'],
['¿Qué devuelve `LAG(x)` en la primera fila de cada partición?',['0','Nulo','El último valor'],1,'No hay fila anterior. Se puede indicar otro valor como tercer argumento.'],
['¿Qué divide las filas en grupos independientes?',['`ROWS BETWEEN`','`ORDER BY`','`PARTITION BY`'],2,'El cálculo empieza de nuevo en cada partición.'],
['Dos filas empatan en la fecha y usas el acumulado por defecto. ¿Qué ocurre?',['Las dos muestran el mismo acumulado','Una de las dos se descarta','Se produce un error'],0,'El marco `RANGE` incluye las filas empatadas con la actual.']],
fuentes:[['PostgreSQL · Window Functions, tutorial (inglés)','https://www.postgresql.org/docs/current/tutorial-window.html'],['PostgreSQL · Value Expressions, sintaxis y marcos (inglés)','https://www.postgresql.org/docs/current/sql-expressions.html']]
})
ampliar('15.07',{
minutos:70,
clave:'Una transacción agrupa varias operaciones para que ocurran todas o ninguna. Cuando muchas personas escriben a la vez, el nivel de aislamiento decide qué puede ver cada una del trabajo de las demás, y qué errores raros quedan permitidos.',
objetivos:['Delimitar una transacción y explicar qué garantiza cada letra de ACID.','Reconocer una lectura no repetible, una actualización perdida y un sesgo de escritura.','Elegir entre bloqueo, actualización atómica y un nivel de aislamiento más alto.','Escribir un reintento correcto ante un conflicto de serialización.'],
requiere:['15.04','07.06'],
abre:['16.09','18.03'],
desarrollo:[
{t:'Dos pasos que no pueden quedarse a medias',p:[
'Ana transfiere 30 euros a Luis. Son dos actualizaciones: restar en una cuenta y sumar en la otra. Si el servidor se apaga entre las dos, el dinero desaparece. Con una **transacción** las dos cuentan como una:',
{codigo:String.raw`BEGIN;
UPDATE cuenta SET saldo = saldo - 30 WHERE id = 1;
UPDATE cuenta SET saldo = saldo + 30 WHERE id = 2;
COMMIT;`},
'Hasta el `COMMIT` nadie más ve los cambios. Con `ROLLBACK`, o si se corta la conexión, es como si nada hubiera pasado.']},
{t:'Las cuatro garantías',p:[
{lista:['**Atomicidad.** Se aplica todo o nada.','**Consistencia.** Al confirmar se cumplen las restricciones declaradas. Las reglas que no hayas declarado son responsabilidad tuya.','**Aislamiento.** Las transacciones simultáneas no se estorban más de lo que permita el nivel elegido.','**Durabilidad.** Lo confirmado sobrevive a un apagón, porque antes de responder se escribe en un registro en disco.']},
'Ese registro se llama WAL en PostgreSQL. Al arrancar tras una caída, el gestor lo recorre y rehace lo confirmado que no había llegado a las tablas.']},
{t:'Lo que puede salir mal con dos a la vez',p:[
{lista:['**Lectura sucia.** Lees un cambio que la otra transacción acaba deshaciendo.','**Lectura no repetible.** Lees la misma fila dos veces y ha cambiado entre medias.','**Lectura fantasma.** Repites una búsqueda y aparecen filas nuevas.','**Actualización perdida.** Dos transacciones leen 100, cada una resta lo suyo en su programa y escribe el resultado. La segunda pisa a la primera.','**Sesgo de escritura.** Dos médicos de guardia comprueban que hay otro de guardia y los dos se dan de baja. Cada uno escribe una fila distinta y no queda nadie.']},
'El último es el más difícil de ver, porque ninguna fila se pisa. Lo que se rompe es una condición que afecta a varias.']},
{t:'Niveles de aislamiento',p:[
'El estándar SQL define cuatro niveles. Esto es lo que ocurre en PostgreSQL, donde el nivel por defecto es `READ COMMITTED`:',
{tabla:{cab:['Nivel','No repetible','Fantasma','Anomalía de serialización'],filas:[['Read committed','Posible','Posible','Posible'],['Repeatable read','No','No','Posible'],['Serializable','No','No','No']],pie:'PostgreSQL no permite lecturas sucias en ningún nivel. El estándar sí tolera fantasmas en repeatable read.'}},
'En `READ COMMITTED` cada instrucción ve lo confirmado hasta que empieza esa instrucción. En `REPEATABLE READ`, toda la transacción trabaja con la misma **foto**. `SERIALIZABLE` garantiza que el resultado equivale a haberlas ejecutado de una en una, en algún orden.',
'Los dos niveles superiores no esperan siempre: si detectan un conflicto, cancelan una transacción con el código `40001`. El programa debe repetirla **entera**, incluidas las lecturas.']},
{t:'Cómo proteger una actualización',p:[
{pasos:[['Que lo haga una sola instrucción','`UPDATE cuenta SET saldo = saldo - 30 WHERE id = 1 AND saldo >= 30`. El gestor bloquea la fila y recalcula con el valor más reciente. Si afecta a 0 filas, no había saldo.'],['Bloquear al leer','`SELECT … FOR UPDATE` reserva la fila hasta el final de la transacción. Sirve cuando hay que decidir algo en el programa entre la lectura y la escritura.'],['Comprobar la versión','Se guarda un número de versión y se actualiza con `WHERE id = 1 AND version = 7`. Si no afecta a ninguna fila, alguien se adelantó. Es el bloqueo optimista.'],['Subir el aislamiento','`SERIALIZABLE` con reintentos cubre también el sesgo de escritura.']]},
'Los bloqueos pueden formar un ciclo: A espera a B y B espera a A. El gestor detecta el interbloqueo y cancela a una de las dos. Acceder a las filas siempre en el mismo orden lo evita, como en [[07.07]].']}
],
formal:[
{n:'Transacción',f:'T = o_{1}, o_{2}, …, o_{n}, y al final COMMIT o ROLLBACK',d:'Las operaciones intermedias no son visibles para las demás.'},
{n:'Ejecución serializable',f:'resultado(T_{1} ∥ T_{2}) = resultado(T_{1}; T_{2})  o  resultado(T_{2}; T_{1})',d:'Basta con que coincida con alguno de los órdenes. No se promete cuál.'},
{n:'Conflicto',f:'dos operaciones sobre el mismo dato, de transacciones distintas, y al menos una escribe',d:'Dos lecturas nunca entran en conflicto.'},
{n:'Prueba del grafo',f:'serializable por conflictos ⟺ el grafo de precedencia no tiene ciclos',d:'Se dibuja una flecha de T_{i} a T_{j} cuando una operación de T_{i} choca con otra posterior de T_{j}.'},
{n:'Actualización condicional',f:'UPDATE … WHERE id = k AND version = v  ⟹  filas afectadas ∈ {0, 1}',d:'Un 0 indica que hay que volver a leer y decidir.'}],
ejemplo:{t:'Dos cobros sobre la misma cuenta',p:[
'La cuenta tiene 100 euros. Dos cobros, de 30 y de 50, leen el saldo, restan en el programa y escriben el resultado. El saldo correcto al final es 20. Descubre qué ocurre con esta mezcla en `READ COMMITTED`.'],
traza:{cab:['Instante','Cobro A (30)','Cobro B (50)','Saldo guardado'],filas:[['1','lee 100','','100'],['2','','lee 100','100'],['3','escribe 70 y confirma','','70'],['4','','escribe 50 y confirma','50']]},
fin:['Se ha cobrado 80 y el saldo solo ha bajado 50. La escritura de A se ha perdido. Ninguna instrucción ha fallado.','Con `UPDATE cuenta SET saldo = saldo - 50`, B no usa el 100 que leyó antes: calcula sobre el 70 y queda 20. En `REPEATABLE READ`, el paso 4 daría un error de serialización y B tendría que empezar de nuevo.']},
codigo:[{t:'Probar todas las mezclas posibles',p:['Cada cobro tiene dos pasos, leer y escribir. El programa ejecuta las seis formas de intercalarlos y muestra el saldo final.'],
src:String.raw`from itertools import permutations

def ejecutar(orden, importes):
    saldo, leido, paso = 100, {}, {"A": 0, "B": 0}
    for t in orden:
        if paso[t] == 0:
            leido[t] = saldo
        else:
            saldo = leido[t] - importes[t]
        paso[t] += 1
    return saldo

mezclas = sorted(set(permutations("AABB")))
for m in mezclas:
    final = ejecutar(m, {"A": 30, "B": 50})
    print("".join(m), final, "" if final == 20 else "<- se pierde un cobro")`,
observa:['Solo son correctas las dos en las que un cobro termina antes de que empiece el otro. Esas son las ejecuciones en serie. En las pruebas manuales casi siempre ocurre una de ellas, y por eso el fallo aparece en producción.']},
{t:'Bloqueo optimista con reintento',p:['La fila lleva un número de versión. Una escritura con una versión antigua no se aplica.'],
src:String.raw`fila = {"saldo": 100, "version": 1}

def escribir(saldo, version):
    if fila["version"] != version:
        return 0
    fila["saldo"] = saldo
    fila["version"] += 1
    return 1

def cobrar(importe, interrupcion=None):
    for intento in range(1, 4):
        saldo, version = fila["saldo"], fila["version"]
        if interrupcion and intento == 1:
            interrupcion()
        if saldo < importe:
            return "sin saldo"
        if escribir(saldo - importe, version):
            return "cobrado en el intento " + str(intento)
    return "demasiados conflictos"

print("B:", cobrar(50, interrupcion=lambda: print("A:", cobrar(30))))
print(fila)`,
observa:['B vuelve a leer antes de repetir. Si reintentara solo la escritura con el saldo antiguo, perdería el cobro de A.']}],
ejercicios:[
{p:'Dos transacciones tienen 2 pasos cada una y se conserva el orden interno. ¿De cuántas maneras pueden intercalarse? ¿Y si tienen 3 pasos cada una? Responde a la segunda pregunta.',r:20,u:'maneras',pista:'Elige qué posiciones ocupa la primera transacción.',sol:'Con 2 pasos son C(4, 2) = 6. Con 3, C(6, 3) = 20. Solo dos son ejecuciones en serie. El número crece deprisa, así que probar a mano no sirve para encontrar estos fallos.',py:'import math\nprint(math.comb(6,3))'},
{p:'Hay 40 entradas. Dos ventas, de 3 y de 5, leen 40 a la vez, restan en el programa y escriben. Primero confirma la de 3 y después la de 5. ¿Qué cantidad queda guardada?',r:35,u:'entradas',pista:'La última escritura usa el valor que leyó al principio.',sol:'La segunda escribe 40 − 5 = 35. Deberían quedar 32: se venderán 3 entradas de más.',py:'print(40-5)'},
{p:'Una transacción tiene un 10 % de probabilidad de conflicto en cada intento, de forma independiente. ¿Qué porcentaje falla después de 3 intentos?',r:.1,tol:.001,u:'%',pista:'Tienen que fallar los tres.',sol:'0,1^{3} = 0,001, es decir, el 0,1 %. En la práctica los conflictos no son independientes cuando hay mucha carga, y por eso se espera un poco entre intentos.',py:'print(0.1**3*100)'}],
reto:{t:'Transferir todo o nada',p:['Completa `transferir(cuentas, origen, destino, importe)`. Modifica el diccionario `cuentas` y devuelve `True`. Si el importe no es positivo, falta alguna cuenta o no hay saldo, devuelve `False` y deja `cuentas` exactamente como estaba.'],
plantilla:String.raw`def transferir(cuentas, origen, destino, importe):
    # Comprueba todo antes de modificar nada
    cuentas[origen] -= importe
    cuentas[destino] += importe
    return True`,
solucion:String.raw`def transferir(cuentas, origen, destino, importe):
    if importe <= 0 or origen not in cuentas or destino not in cuentas:
        return False
    if cuentas[origen] < importe:
        return False
    cuentas[origen] -= importe
    cuentas[destino] += importe
    return True`,
casos:[['(lambda c: (transferir(c, "a", "b", 30), c))({"a": 100, "b": 0})','(True, {"a": 70, "b": 30})'],['(lambda c: (transferir(c, "a", "z", 30), c))({"a": 100})','(False, {"a": 100})'],['(lambda c: (transferir(c, "a", "b", 101), c))({"a": 100, "b": 5})','(False, {"a": 100, "b": 5})'],['(lambda c: (transferir(c, "a", "b", 100), c))({"a": 100, "b": 5})','(True, {"a": 0, "b": 105})'],['(lambda c: (transferir(c, "a", "a", 40), c))({"a": 100})','(True, {"a": 100})'],['(lambda c: (transferir(c, "a", "b", -5), c))({"a": 10, "b": 10})','(False, {"a": 10, "b": 10})']],
comentario:'La plantilla falla con la cuenta inexistente: resta el dinero y después se produce el error. Comprobar antes de modificar basta cuando nadie más toca los datos. Con varias conexiones hace falta además una transacción.'},
practica:['Mantén cortas las transacciones. Si abres una, llamas a un servicio de pago que tarda dos segundos y luego confirmas, las filas quedan bloqueadas todo ese tiempo y las demás peticiones esperan.','Un `ROLLBACK` no deshace un correo enviado ni un cobro hecho en otro sistema. Para eso se guarda en la misma transacción una fila que dice «hay que enviar este correo» y otro proceso la atiende. Se llama bandeja de salida y se trata en [[18.05]].','Comprueba el nivel por defecto de tu gestor. PostgreSQL usa read committed y MySQL con InnoDB, repeatable read, y sus detalles tampoco coinciden. El mismo código puede comportarse de forma distinta.'],
errores:[
['Leer, calcular en el programa y escribir','En read committed puede perder actualizaciones. Usa una instrucción única, un bloqueo o una versión.'],
['Pensar que BEGIN y COMMIT bastan','Garantizan que se aplica todo o nada, pero no que las demás transacciones esperen. El aislamiento depende del nivel y de los bloqueos.'],
['Reintentar solo la última instrucción','Tras un conflicto, lo leído ya no vale. Hay que repetir la transacción completa desde la primera lectura.'],
['Capturar el error y seguir','En PostgreSQL, tras un error la transacción queda inutilizable hasta el `ROLLBACK`. Las instrucciones siguientes también fallan.']],
test:[
['¿Qué garantiza la atomicidad?',['Que se aplican todas las operaciones o ninguna','Que ninguna otra transacción ve los cambios a medias','Que los cambios sobreviven a un corte de luz'],0,'Es la A de ACID. No habla de otras transacciones.'],
['Dos médicos se dan de baja a la vez y la guardia queda vacía. ¿Qué anomalía es?',['Lectura no repetible','Sesgo de escritura','Lectura sucia'],1,'Cada uno modifica una fila distinta tras leer una condición común.'],
['¿Cuál es el nivel por defecto en PostgreSQL?',['Serializable','Repeatable read','Read committed'],2,'Cada instrucción ve lo confirmado hasta su comienzo.'],
['Recibes un error 40001. ¿Qué haces?',['Repetir la transacción entera','Repetir solo la última instrucción','Ignorarlo, porque ya se guardó'],0,'Ese código indica un conflicto de serialización. La transacción se ha cancelado y puede reintentarse.'],
['¿Qué opción evita la actualización perdida con una sola instrucción?',['`UPDATE … SET saldo = saldo - 30`','`SELECT saldo` y después `UPDATE … SET saldo = 70`','`SELECT saldo` dos veces seguidas'],0,'El gestor calcula sobre el valor actual con la fila bloqueada.']],
fuentes:[['PostgreSQL · Transaction Isolation (inglés)','https://www.postgresql.org/docs/current/transaction-iso.html'],['PostgreSQL · SET TRANSACTION (inglés)','https://www.postgresql.org/docs/current/sql-set-transaction.html'],['ACID · Wikipedia','https://es.wikipedia.org/wiki/ACID']]
})
ampliar('15.08',{
minutos:65,
clave:'Un índice es una copia ordenada de algunas columnas que permite ir directo a las filas buscadas. Acelera unas consultas y encarece todas las escrituras. El plan de ejecución te dice si se está usando y por qué.',
objetivos:['Explicar cómo encuentra un árbol B una clave entre millones con pocas lecturas.','Elegir el orden de las columnas de un índice compuesto.','Leer un plan con `EXPLAIN ANALYZE` y localizar estimaciones malas.','Reconocer cuándo leer la tabla entera es la mejor opción.'],
requiere:['15.05','12.03','11.08'],
abre:['15.09','20.08'],
desarrollo:[
{t:'Leer la tabla entera',p:[
'Buscas las inscripciones del corredor 4.217 en una tabla de un millón de filas. Sin ayuda, el gestor tiene que leerlas todas: es un **recorrido secuencial**. Las filas se guardan en páginas, de 8 KB en PostgreSQL, y con 100 filas por página son 10.000 páginas para encontrar unas pocas.',
'Un libro resuelve esto con el índice del final: palabras ordenadas y, junto a cada una, los números de página. La base de datos hace lo mismo con una estructura aparte.']},
{t:'El árbol B',p:[
'El índice habitual es un **árbol B**. Cada nodo ocupa una página y contiene cientos de claves ordenadas con sus enlaces. Se empieza en la raíz, se elige el enlace que corresponde y se baja hasta una hoja, donde está la clave con la posición de la fila en la tabla.',
'Lo que lo hace rápido es la anchura. Con 300 enlaces por nodo, tres niveles alcanzan 300^{3} = 27 millones de claves. Además, todas las hojas están a la misma profundidad y enlazadas entre sí, así que recorrer un intervalo consiste en llegar al principio y avanzar.',
{figura:faNiveles({niveles:[['raíz: menor o mayor que 500'],['1 a 499','500 en adelante'],['1 a 249','250 a 499','500 a 749','750 o más']],notas:['1 página','300 páginas','90.000 páginas'],titulo:'Árbol B de tres niveles con raíz, nodos intermedios y hojas'}),pie:'Cada búsqueda baja por un solo camino. A la derecha, las páginas de cada nivel si cada nodo tuviera 300 enlaces. El dibujo solo muestra dos por nodo.'},
'El orden permite responder a igualdades, a intervalos, a `ORDER BY` y a textos que empiezan por algo. No ayuda con `LIKE \'%lopez\'`, porque el principio es desconocido.']},
{t:'Índices de varias columnas',p:[
'Un índice sobre `(club_id, fecha)` está ordenado primero por club y, dentro de cada club, por fecha. Es como una agenda ordenada por apellido y nombre: sirve para buscar un apellido, o un apellido con su nombre, pero no para buscar a todas las personas llamadas Ana.',
'La regla para ordenar las columnas es poner primero las que se comparan con **igualdad** y después la del **intervalo** o el orden. Para `club_id = 7 AND fecha >= …`, el índice `(club_id, fecha)` va al punto exacto y lee solo lo necesario. Con `(fecha, club_id)` habría que leer todas las fechas del intervalo y descartar los demás clubes.',
'Hay una excepción: PostgreSQL puede saltar por los valores de la primera columna si hay muy pocos distintos. No cuentes con ello para diseñar.']},
{t:'Por qué a veces no se usa',p:[
{lista:['**La consulta pide muchas filas.** Con un índice hay que saltar de fila en fila por toda la tabla. Si se va a leer una parte grande, es más barato recorrerla entera y en orden.','**La columna va dentro de una función.** `WHERE lower(correo) = …` no puede usar un índice sobre `correo`. Hace falta uno sobre la expresión `lower(correo)`.','**La tabla es pequeña.** Si cabe en unas pocas páginas, el índice añade trabajo.','**Las estadísticas están anticuadas.** El planificador decide con estimaciones. `ANALYZE` las renueva.']},
'El planificador compara costes estimados y elige el menor. Que no use tu índice suele tener una razón que se ve en el plan.']},
{t:'Leer un plan',p:[
'`EXPLAIN` muestra el plan sin ejecutar la consulta. `EXPLAIN ANALYZE` la ejecuta y añade las medidas reales, así que con un `DELETE` borra de verdad.',
{codigo:String.raw`Index Scan using idx_club_fecha on inscripcion
  (cost=0.42..36.50 rows=12 width=40)
  (actual time=0.031..0.058 rows=9.00 loops=1)
  Index Cond: ((club_id = 7) AND (fecha >= '2026-01-01'))`},
'Se lee de dentro hacia fuera. `cost` está en unidades arbitrarias, no en milisegundos. Compara el `rows` estimado con el real: aquí son 12 y 9, una buena estimación. Si dijera 12 y fueran 90.000, el planificador habría elegido el método creyendo que había poco trabajo.']}
],
formal:[
{n:'Altura de un árbol B',f:'niveles = ⌈log_{b} n⌉',d:'b son los enlaces por nodo y n, las claves. Al ser b grande, la altura crece muy despacio.'},
{n:'Coste del recorrido secuencial',f:'páginas · 1,0 + filas · 0,01',d:'Son los valores por defecto de `seq_page_cost` y `cpu_tuple_cost` en PostgreSQL. Con un filtro se suma algo más por fila.'},
{n:'Selectividad',f:'s = filas que cumplen / filas totales',d:'Cuanto menor es, más compensa el índice.'},
{n:'Uso de un índice compuesto',f:'igualdades en las primeras columnas + un intervalo en la siguiente',d:'Las condiciones sobre columnas posteriores se comprueban dentro del índice, pero no reducen la parte que se lee.'},
{n:'Coste de escritura',f:'escrituras por INSERT ≈ 1 + número de índices',d:'Cada índice hay que mantenerlo al día.'}],
ejemplo:{t:'¿Índice o tabla entera?',p:[
'Una tabla tiene 1.000.000 de filas en 10.000 páginas. Modelo sencillo: leer una página en orden cuesta 1, saltar a una página suelta cuesta 4 y procesar una fila, 0,01. El peor caso del índice es que cada fila esté en una página distinta, y bajar por el árbol cuesta 3 saltos.',
'El recorrido entero cuesta 10.000 + 10.000 = 20.000. Compara según cuántas filas pida la consulta.'],
traza:{cab:['Filas pedidas','Selectividad','Índice: 12 + 4,01 · filas','Tabla','Gana'],filas:[['10','0,001 %','52,1','20.000','Índice'],['1.000','0,1 %','4.022','20.000','Índice'],['5.000','0,5 %','20.062','20.000','Empate'],['50.000','5 %','200.512','20.000','Tabla'],['500.000','50 %','2.005.012','20.000','Tabla']]},
fin:['En este modelo la frontera está alrededor del 0,5 % de las filas. En una tabla real sube si las filas buscadas están juntas en el disco, si las páginas ya están en memoria o si el disco es rápido en saltos.','Por eso un índice sobre una columna con dos valores, como `activo`, suele quedarse sin usar.']},
codigo:[{t:'Contar lecturas con y sin índice',p:['Se guarda una tabla por páginas y un índice ordenado de pares (clave, página). El programa cuenta las páginas que lee cada método.'],
src:String.raw`from bisect import bisect_left, bisect_right
import random

random.seed(7)
filas = [random.randrange(500) for _ in range(20000)]
POR_PAGINA = 100
paginas = [filas[i:i + POR_PAGINA] for i in range(0, len(filas), POR_PAGINA)]
indice = sorted((v, p) for p, pag in enumerate(paginas) for v in pag)
claves = [v for v, _ in indice]

def con_indice(desde, hasta):
    a, b = bisect_left(claves, desde), bisect_right(claves, hasta)
    return len({p for _, p in indice[a:b]})

print("páginas de la tabla:", len(paginas))
print("igualdad lee menos:", con_indice(42, 42) < len(paginas) / 2)
print("intervalo ancho lee todas:", con_indice(0, 249) == len(paginas))`,
observa:['Imprime `con_indice(42, 42)` y ve ampliando el intervalo. Con pocos valores ya se tocan casi todas las páginas, aunque la mayoría de sus filas no interesen.']},
{t:'El orden de las columnas',p:['Dos índices sobre las mismas columnas y una consulta: club 7 desde el día 20.'],
src:String.raw`filas = [(club, dia) for club in range(10) for dia in range(30)]

def leidas(indice, primera, condicion):
    # Se lee el tramo que delimitan las columnas útiles
    return len([f for f in indice if primera(f)]), len([f for f in indice if condicion(f)])

cond = lambda f: f[0] == 7 and f[1] >= 20
print("(club, dia): lee", *leidas(sorted(filas), cond, cond))
por_dia = sorted(filas, key=lambda f: (f[1], f[0]))
print("(dia, club): lee", *leidas(por_dia, lambda f: f[1] >= 20, cond))`,
observa:['El primer número son las entradas leídas y el segundo, las útiles. Con la igualdad delante se leen 10 para obtener 10. Con el intervalo delante, 100.']}],
ejercicios:[
{p:'Un árbol B tiene 200 enlaces por nodo. ¿Cuántos niveles hacen falta para 5.000.000 de claves?',r:3,u:'niveles',pista:'200^{2} = 40.000 y 200^{3} = 8.000.000.',sol:'Dos niveles se quedan cortos y tres llegan a 8 millones. Un árbol binario equilibrado necesitaría unos 23.',py:'n=1;k=0\nwhile n<5000000:\n    n*=200;k+=1\nprint(k)'},
{p:'Una tabla ocupa 2.500 páginas y tiene 100.000 filas. Con los costes por defecto, ¿qué coste estima PostgreSQL para `SELECT * FROM t` sin condiciones?',r:3500,pista:'Páginas por 1,0 más filas por 0,01.',sol:'2.500 × 1 + 100.000 × 0,01 = 3.500.',py:'print(2500*1+100000*0.01)'},
{p:'Una tabla recibe 400 inserciones por segundo y tiene 6 índices. Contando una escritura en la tabla y otra en cada índice, ¿cuántas escrituras lógicas por segundo hay?',r:2800,u:'escrituras',pista:'Cada fila nueva se escribe en 1 + 6 sitios.',sol:'400 × 7 = 2.800. Si dos índices no se usan nunca, borrarlos ahorra 800.',py:'print(400*7)'}],
reto:{t:'¿Qué columnas aprovecha el índice?',p:['Completa `aprovechadas(indice, condiciones)`. `indice` es la lista de columnas en orden. `condiciones` asocia una columna con `"="` o `"rango"`.','Devuelve las columnas que limitan el tramo leído: todas las igualdades desde la izquierda y, como mucho, un rango justo después. Se detiene en la primera columna sin condición.'],
plantilla:String.raw`def aprovechadas(indice, condiciones):
    # Recorre las columnas de izquierda a derecha
    return [c for c in indice if c in condiciones]`,
solucion:String.raw`def aprovechadas(indice, condiciones):
    usadas = []
    for columna in indice:
        tipo = condiciones.get(columna)
        if tipo is None:
            break
        usadas.append(columna)
        if tipo == "rango":
            break
    return usadas`,
casos:[['aprovechadas(["club", "fecha"], {"club": "=", "fecha": "rango"})','["club", "fecha"]'],['aprovechadas(["fecha", "club"], {"club": "=", "fecha": "rango"})','["fecha"]'],['aprovechadas(["club", "fecha"], {"fecha": "="})','[]'],['aprovechadas(["a", "b", "c"], {"a": "=", "c": "="})','["a"]'],['aprovechadas([], {"a": "="})','[]'],['aprovechadas(["a", "b", "c"], {"a": "=", "b": "=", "c": "="})','["a", "b", "c"]']],
comentario:'Es la regla de PostgreSQL para árboles B sin contar la optimización de salto. Con ella puedes ordenar las columnas de un índice antes de crearlo.'},
practica:['Empieza por las consultas que más tiempo suman, no por la más lenta. La extensión `pg_stat_statements` guarda cuántas veces se ejecuta cada una y su tiempo total. Una de 5 ms que se repite un millón de veces pesa más que un informe de un minuto.','En PostgreSQL las claves ajenas no crean índice en la tabla que apunta. Si borras clientes o listas sus pedidos a menudo, crea tú el índice sobre `pedido.cliente_id`.','En producción, usa `CREATE INDEX CONCURRENTLY`. Tarda más, pero no bloquea las escrituras mientras se construye.'],
errores:[
['Crear un índice por cada columna','Cada uno ocupa espacio y frena las escrituras. Un índice compuesto bien ordenado sustituye a varios.'],
['Probar con una tabla casi vacía','Con 50 filas el planificador lee la tabla entera y hace bien. Prueba con un volumen parecido al real.'],
['Aplicar una función a la columna indexada','`WHERE EXTRACT(year FROM fecha) = 2026` impide usar el índice de `fecha`. Escribe el intervalo: `fecha >= \'2026-01-01\' AND fecha < \'2027-01-01\'`.'],
['Leer el coste como si fueran milisegundos','Es una unidad interna para comparar planes. El tiempo real aparece en `actual time`.']],
test:[
['¿Por qué un árbol B necesita tan pocos niveles?',['Porque cada nodo tiene cientos de enlaces','Porque cada nodo guarda una sola clave','Porque las claves se guardan comprimidas en disco'],0,'La altura es un logaritmo de base grande.'],
['Índice `(pais, ciudad)`. ¿Qué consulta lo aprovecha mejor?',['`WHERE ciudad = \'Jaca\' ORDER BY pais, ciudad`','`WHERE pais = \'ES\' AND ciudad = \'Jaca\'`','`WHERE ciudad = \'Jaca\'`'],1,'Las dos igualdades siguen el orden del índice desde la izquierda.'],
['La consulta devuelve el 60 % de la tabla. ¿Qué plan es razonable?',['Recorrido secuencial','Buscar cada fila por el índice','Crear otro índice igual'],0,'Saltar millones de veces cuesta más que leer todo en orden.'],
['¿Qué riesgo tiene `EXPLAIN ANALYZE DELETE …`?',['Ninguno, solo estima','Que ejecuta el borrado','Que borra el índice'],1,'`ANALYZE` ejecuta la instrucción. Puedes envolverla en una transacción y hacer `ROLLBACK`.'],
['El plan estima 10 filas y salen 200.000. ¿Qué pruebas primero?',['Renovar las estadísticas con `ANALYZE`','Crear un índice por cada columna de la consulta','Dar más memoria al servidor'],0,'Una estimación tan mala lleva a elegir mal el método. Suele deberse a estadísticas antiguas o a columnas relacionadas entre sí.']],
fuentes:[['Markus Winand · Use The Index, Luke, el árbol B (inglés)','https://use-the-index-luke.com/sql/anatomy/the-tree'],['PostgreSQL · Using EXPLAIN (inglés)','https://www.postgresql.org/docs/current/using-explain.html'],['PostgreSQL · Multicolumn Indexes (inglés)','https://www.postgresql.org/docs/current/indexes-multicolumn.html']]
})
ampliar('15.09',{
minutos:65,
clave:'Administrar una base de datos es conseguir que siga funcionando cuando algo va mal: un permiso de más, un disco lleno, un borrado por error. Casi todo el trabajo se hace antes, y la prueba de que está bien hecho es haber restaurado una copia.',
objetivos:['Repartir permisos con roles según lo que necesita cada programa.','Elegir entre volcado lógico y copia física con archivo de cambios.','Calcular cuántos datos y cuánto tiempo se perderían en un fallo.','Explicar qué hace `VACUUM` y calcular cuándo salta de forma automática.'],
requiere:['15.07','15.08','07.10'],
abre:['19.10','18.09'],
desarrollo:[
{t:'Roles y permisos',p:[
'La aplicación del club se conecta con el usuario administrador porque «así no da problemas». Un día un error en el código ejecuta `DROP TABLE`, y puede. Con un usuario que solo leyera y escribiera filas, habría sido un mensaje de error.',
'En PostgreSQL todo son **roles**. Unos inician sesión y otros sirven como grupo de permisos:',
{codigo:String.raw`CREATE ROLE lectura;
GRANT USAGE ON SCHEMA public TO lectura;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO lectura;
CREATE ROLE informes LOGIN IN ROLE lectura;`},
'Conviene separar al menos tres: uno que cambia la estructura y solo se usa en las migraciones, otro para la aplicación y otro de solo lectura. Es el **mínimo privilegio** de [[19.04]]. Ten en cuenta que `ON ALL TABLES` afecta a las tablas que existen en ese momento. Para las futuras está `ALTER DEFAULT PRIVILEGES`.']},
{t:'Dos familias de copias',p:[
{tabla:{cab:['','Volcado lógico','Copia física con WAL'],filas:[['Herramienta','`pg_dump`','`pg_basebackup` y archivo continuo'],['Contiene','Instrucciones y datos de una base','Los archivos de todo el servidor y los cambios'],['Se recupera hasta','El momento del volcado','Cualquier instante posterior a la copia base'],['Entre versiones mayores','Sí','No'],['Con bases muy grandes','Lento','Adecuado']]}},
'El **WAL** es el registro donde se apunta cada cambio antes de tocar las tablas. Si guardas una copia base y todos los WAL posteriores en otro lugar, puedes reconstruir la base tal como estaba a las 11:59, un minuto antes de un borrado accidental. Se llama recuperación a un punto en el tiempo o **PITR**.']},
{t:'Una réplica no es una copia de seguridad',p:[
'Una réplica es otro servidor que aplica los cambios casi al momento. Protege si se estropea la máquina principal. No protege de un `DELETE` equivocado, porque lo repite un instante después.',
'Hacen falta las dos cosas. La réplica reduce el tiempo de parada y la copia permite volver atrás. Las decisiones se expresan con dos números: el **RPO**, cuántos minutos de datos aceptas perder, y el **RTO**, cuánto puede durar la recuperación.']},
{t:'VACUUM y las versiones muertas',p:[
'Para que los lectores no bloqueen a los que escriben, PostgreSQL no modifica las filas en su sitio. Un `UPDATE` crea una versión nueva y deja la anterior, que alguna transacción todavía puede estar viendo. Cuando nadie la necesita, es una **fila muerta** que ocupa espacio.',
'`VACUUM` marca ese espacio como reutilizable. El proceso **autovacuum** lo lanza solo cuando hay bastantes filas muertas: por defecto, 50 más el 20 % de la tabla. Rara vez hay que desactivarlo, aunque en tablas grandes conviene que actúe antes.',
'Una transacción abierta durante horas impide limpiar todo lo que ha quedado obsoleto desde que empezó. La tabla crece sin tener más datos. Es una causa habitual de discos llenos.']},
{t:'Conexiones, vigilancia y versiones',p:[
'Cada conexión es un proceso del servidor. Con cientos de ellas, la memoria se va en atenderlas. Un **agrupador** como PgBouncer mantiene unas pocas abiertas y las reparte.',
'Vigila al menos el espacio en disco, las conexiones, la transacción más antigua, el retraso de las réplicas y la edad de la última copia restaurada. PostgreSQL publica una versión mayor al año y mantiene cada una durante cinco. Las versiones menores corrigen fallos y se aplican reiniciando. Las mayores requieren una migración planificada.']}
],
formal:[
{n:'Pérdida máxima de datos (RPO)',f:'RPO ≥ tiempo entre copias, o retraso del archivo de WAL',d:'Con un volcado diario se puede perder hasta un día.'},
{n:'Tiempo de recuperación (RTO)',f:'RTO ≈ detectar + decidir + copiar datos + aplicar WAL + comprobar',d:'La copia de los datos suele ser solo una parte.'},
{n:'Umbral de autovacuum',f:'filas muertas > mín(50 + 0,2 · filas, 100.000.000)',d:'Valores por defecto. El límite superior existe desde PostgreSQL 18.'},
{n:'Conexiones necesarias',f:'L = λ · W',d:'Ley de Little: peticiones por segundo por segundos que cada una ocupa la conexión.'},
{n:'Permiso efectivo',f:'permisos(rol) = propios ∪ permisos de los roles que hereda',d:'Quitar un permiso a un rol no sirve si lo sigue recibiendo por otro.'}],
ejemplo:{t:'El borrado de las 12:00',p:[
'Hay una copia base cada domingo a las 3:00 y los WAL se archivan de forma continua. Un miércoles a las 12:00 alguien borra la tabla de inscripciones. Se descubre a las 12:20.'],
traza:{cab:['Hora','Acción','Por qué'],filas:[['12:20','Se bloquea la entrada de la aplicación','Evita que se siga trabajando sobre datos incompletos'],['12:25','Se elige el objetivo: 11:59','Justo antes del borrado'],['12:30','Se restaura la copia del domingo en otro servidor','El original no se toca, por si hace falta'],['13:10','Se aplican los WAL desde el domingo hasta las 11:59','Rehacen tres días de cambios'],['13:40','Se comprueban recuentos y se copia la tabla de vuelta','Se conserva lo escrito en otras tablas'],['13:55','Se abre la aplicación','Faltan las inscripciones de 11:59 a 12:20']]},
fin:['La parada ha durado 1 h 35 min desde que se detectó y se ha perdido, como mucho, un minuto de inscripciones anteriores al borrado. Con un volcado de las 3:00 se habrían perdido las nueve horas de esa mañana.','La réplica no habría servido: a las 12:00 y un instante ya tampoco tenía la tabla.']},
codigo:[{t:'Cuándo actúa autovacuum',p:['Compara la configuración por defecto con una más estricta para tablas grandes.'],
src:String.raw`def umbral(filas, base=50, factor=0.2, tope=100_000_000):
    return min(base + factor * filas, tope)

print(f"{'filas':>14} {'factor 0,2':>12} {'factor 0,02':>12}")
for filas in [1_000, 100_000, 10_000_000, 1_000_000_000]:
    a, b = umbral(filas), umbral(filas, factor=0.02)
    print(f"{filas:>14,} {a:>12,.0f} {b:>12,.0f}")`,
observa:['Con diez millones de filas, la limpieza espera a dos millones de versiones muertas. Se puede ajustar en una sola tabla: `ALTER TABLE t SET (autovacuum_vacuum_scale_factor = 0.02)`.']},
{t:'Versiones de una fila',p:['Un modelo mínimo: cada versión sabe qué transacción la creó y cuál la sustituyó.'],
src:String.raw`versiones = []          # [creada_por, borrada_por, valor]

def actualizar(tx, valor):
    if versiones:
        versiones[-1][1] = tx
    versiones.append([tx, None, valor])

def ver(foto):
    for creada, borrada, valor in versiones:
        if creada <= foto and (borrada is None or borrada > foto):
            return valor

def vacuum(mas_antigua):
    antes = len(versiones)
    versiones[:] = [v for v in versiones if v[1] is None or v[1] > mas_antigua]
    return antes - len(versiones)

for tx, valor in [(1, "Ana"), (5, "Ana M."), (9, "Ana Mur")]:
    actualizar(tx, valor)
print("foto 6 ve:", ver(6), "| foto 9 ve:", ver(9))
print("con la transacción 3 abierta limpia", vacuum(3))
print("sin transacciones antiguas limpia", vacuum(9))`,
observa:['Mientras exista una transacción con la foto 3 no se puede retirar nada. En cuanto termina, desaparecen dos versiones.']}],
ejercicios:[
{p:'Una tabla tiene 250.000 filas. Con la configuración por defecto, ¿cuántas filas muertas hay que superar para que actúe autovacuum?',r:50050,u:'filas',pista:'50 más el 20 % de la tabla.',sol:'50 + 0,2 × 250.000 = 50.050.',py:'print(int(50+0.2*250000))'},
{p:'La web recibe 400 peticiones por segundo y cada una ocupa la conexión 15 ms. ¿Cuántas conexiones están ocupadas de media?',r:6,u:'conexiones',pista:'Pasa los milisegundos a segundos y multiplica.',sol:'400 × 0,015 = 6. Un grupo de 10 o 15 absorbe los picos. Abrir 200 no aceleraría nada.',py:'print(400*0.015)'},
{p:'Restaurar consiste en copiar 180 GB a 50 MB/s y después aplicar 20 minutos de WAL. ¿Cuántos minutos dura en total? Usa 1 GB = 1.000 MB.',r:80,u:'minutos',pista:'Calcula primero los segundos de la copia.',sol:'180.000 / 50 = 3.600 s, que son 60 minutos. Con los WAL, 80. Falta añadir el tiempo de darse cuenta y de comprobar.',py:'print(180000/50/60+20)'}],
reto:{t:'¿Hasta dónde se puede recuperar?',p:['Completa `plan(copias, wal_hasta, objetivo)`. Las horas son números. `copias` son los momentos en que terminó cada copia base y `wal_hasta`, el último instante cubierto por el archivo de WAL, sin huecos.','Devuelve la copia más reciente que no sea posterior al objetivo, porque obliga a aplicar menos WAL. Si no hay ninguna o el archivo no llega al objetivo, devuelve `None`.'],
plantilla:String.raw`def plan(copias, wal_hasta, objetivo):
    # No se puede retroceder desde una copia posterior al objetivo
    return max(copias)`,
solucion:String.raw`def plan(copias, wal_hasta, objetivo):
    validas = [c for c in copias if c <= objetivo]
    if not validas:
        return None
    copia = max(validas)
    if objetivo > copia and objetivo > wal_hasta:
        return None
    return copia`,
casos:[['plan([0, 24, 48], 60, 59)','48'],['plan([0, 24, 48], 60, 30)','24'],['plan([24, 48], 60, 10)','None'],['plan([0, 24], 40, 50)','None'],['plan([], 60, 10)','None'],['plan([0, 24], 5, 24)','24']],
comentario:'Los WAL solo se aplican hacia delante. Por eso, para volver a la hora 30, la copia de la 48 no sirve. En el último caso el objetivo coincide con la copia y no hace falta ningún WAL.'},
practica:['Programa una restauración de prueba cada cierto tiempo, en otra máquina y con un cronómetro. Una copia que nunca se ha restaurado puede llevar meses vacía o con un error que nadie mira.','Los servicios gestionados, como Amazon RDS, Azure Database o Cloud SQL, se encargan de copias, réplicas y versiones menores. Sigues siendo responsable de los permisos, de los índices, del coste y de comprobar que la retención elegida te sirve.','Antes de un cambio de estructura en producción, prueba cuánto bloquea. Fija `lock_timeout` a unos segundos: si no consigue el bloqueo, falla y lo reintentas, en lugar de dejar una cola de consultas esperando.'],
errores:[
['Tratar la réplica como copia de seguridad','Repite también los errores. Necesitas poder volver a un momento anterior.'],
['Guardar la copia en el mismo servidor','Un fallo de disco o un ataque se lleva las dos. Al menos una debe estar en otro lugar y con otras credenciales.'],
['Desactivar autovacuum porque consume','El trabajo se acumula y acaba siendo peor. Es preferible que limpie poco y a menudo.'],
['Confundir VACUUM con VACUUM FULL','El primero convive con las lecturas y escrituras. El segundo reescribe la tabla y la bloquea por completo mientras dura.']],
test:[
['¿Qué permite el archivo continuo de WAL junto a una copia base?',['Volver a un instante concreto','Repartir las consultas entre varias máquinas','Recuperar solo una tabla'],0,'Se restaura la copia y se rehacen los cambios hasta el momento elegido.'],
['Alguien borra una tabla por error. ¿Qué ocurre en la réplica?',['Conserva la tabla','También la pierde','Se detiene y avisa'],1,'La réplica aplica los mismos cambios que el servidor principal.'],
['¿Qué deja un `UPDATE` en PostgreSQL?',['Una versión antigua que habrá que limpiar','Una copia de toda la tabla en el archivo WAL','Nada, porque escribe encima de la fila'],0,'Permite que otras transacciones sigan viendo el valor anterior.'],
['Aceptas perder como mucho 5 minutos de datos. ¿Qué has fijado?',['El RTO','El RPO','El umbral de autovacuum'],1,'El RTO mide cuánto dura la recuperación.'],
['¿Con qué rol debe conectarse la aplicación?',['Con el mismo que ejecuta las migraciones','Con uno limitado a las operaciones que necesita','Con el superusuario, para que nada falle'],1,'Si la aplicación tiene un fallo, el daño queda acotado.']],
fuentes:[['PostgreSQL · Backup and Restore (inglés)','https://www.postgresql.org/docs/current/backup.html'],['PostgreSQL · Continuous Archiving and PITR (inglés)','https://www.postgresql.org/docs/current/continuous-archiving.html'],['PostgreSQL · Routine Vacuuming (inglés)','https://www.postgresql.org/docs/current/routine-vacuuming.html'],['PostgreSQL · Versioning Policy (inglés)','https://www.postgresql.org/support/versioning/']]
})
ampliar('15.10',{
minutos:60,
clave:'NoSQL agrupa bases de datos que renuncian a parte del modelo relacional para ganar otra cosa: documentos flexibles, claves muy rápidas o datos repartidos entre muchas máquinas. Se diseñan a partir de las consultas, y cambiar de consulta después sale caro.',
objetivos:['Distinguir las familias clave-valor, documento, columnas anchas y grafo.','Modelar un caso con documentos y decidir entre incrustar y referenciar.','Elegir una clave de partición que reparta la carga.','Justificar cuándo basta una base relacional.'],
requiere:['15.03','15.07'],
abre:['18.03','18.04','20.09'],
desarrollo:[
{t:'Por qué aparecieron',p:[
'Una base relacional en un solo servidor llega muy lejos. Se complica cuando los datos o las escrituras no caben en una máquina. Repartir tablas entre servidores hace que las uniones y las transacciones tengan que cruzar la red.',
'A mediados de la década de 2000, Google y Amazon publicaron cómo resolvían ese problema con Bigtable y Dynamo. La idea común es limitar lo que se puede pedir para que cada petición se resuelva en una sola máquina. De ahí salieron muchos sistemas que se agrupan bajo el nombre **NoSQL**.']},
{t:'Cuatro familias',p:[
{tabla:{cab:['Familia','Cómo guarda','Ejemplos','Encaja con'],filas:[['Clave-valor','Un valor por clave','Redis, DynamoDB','Sesiones, cachés, contadores'],['Documento','Objetos anidados, parecidos a JSON','MongoDB, Firestore','Catálogos, contenidos'],['Columnas anchas','Filas agrupadas por partición y ordenadas dentro','Cassandra, Bigtable','Series de eventos con muchas escrituras'],['Grafo','Nodos y aristas','Neo4j','Recorridos de muchos saltos']]}},
'Las fronteras no son estrictas. DynamoDB admite también documentos, y PostgreSQL guarda y busca JSON con el tipo `jsonb`.']},
{t:'Incrustar o referenciar',p:[
'En una base de documentos, un pedido puede llevar dentro sus líneas. Se lee con una sola petición y se guarda de forma atómica. A eso se le llama **incrustar**. La alternativa es guardar el identificador y hacer otra lectura: **referenciar**.',
{lista:['Incrusta lo que se lee siempre junto, pertenece solo a ese documento y tiene un tamaño limitado: las líneas de un pedido.','Referencia lo que se comparte entre documentos, cambia por su cuenta o crece sin límite: los comentarios de un vídeo popular.']},
'Si copias el nombre del autor en cada artículo, leer es rápido y cambiarlo obliga a modificar todos. Es la redundancia de [[15.03]], esta vez elegida a propósito. En MongoDB, además, un documento no puede superar los 16 MB.']},
{t:'La clave de partición',p:[
'En un sistema repartido, una función hash de la **clave de partición** decide en qué máquina está cada dato. Pedir por esa clave va a una sola máquina. Pedir por otra cosa obliga a preguntar a todas.',
'Una mala clave concentra el trabajo. Si particionas las lecturas de sensores por fecha, todas las escrituras de hoy caen en la misma máquina mientras las demás descansan. Si particionas por sensor, se reparten y cada consulta «sensor 12, última hora» va a un solo sitio.',
'Dentro de la partición, una **clave de ordenación** permite pedir intervalos. Con partición `sensor` y orden `instante`, los datos de una hora están seguidos.']},
{t:'Lo que se pierde y cómo decidir',p:[
'En el modelo relacional describes los datos y después preguntas lo que quieras. Aquí se empieza por la lista de consultas y se crea una organización para cada una. Una pregunta nueva puede exigir copiar los datos con otra clave.',
'También cambian las garantías. Muchos sistemas permiten leer un valor atrasado a cambio de responder más rápido, y las transacciones entre varios registros tienen límites. Lo verás en [[18.03]].',
'Para una aplicación nueva, una base relacional suele ser la elección prudente: admite consultas imprevistas y protege los datos. Añade otro sistema cuando una necesidad medida lo justifique, como una caché o millones de eventos por minuto. Cada sistema adicional trae copias, permisos y vigilancia propios.']}
],
formal:[
{n:'Almacén clave-valor',f:'poner(k, v)   obtener(k) → v   borrar(k)',d:'El sistema no mira dentro del valor, así que no puede buscar por su contenido.'},
{n:'Partición',f:'máquina(k) = h(k) mod N',d:'Versión sencilla. Al cambiar N se mueven casi todos los datos, y por eso los sistemas reales reparten intervalos o usan un anillo hash.'},
{n:'Desequilibrio',f:'carga máxima / carga media',d:'Vale 1 con un reparto perfecto. Si es 5, el sistema se satura con la quinta parte de su capacidad teórica.'},
{n:'Coste de leer',f:'incrustado: 1 lectura   referenciado: 1 + r lecturas',d:'r es el número de documentos referidos, o 1 si se piden todos juntos.'},
{n:'Coste de cambiar un dato copiado',f:'c escrituras, con c = número de copias',d:'Compensa copiar si se lee muchas más veces de las que se cambia.'}],
ejemplo:{t:'Un blog con documentos',p:[
'Cada artículo tiene autor, etiquetas y comentarios. La portada muestra los últimos diez artículos con el nombre del autor. La página del artículo enseña los veinte comentarios más recientes.'],
traza:{cab:['Dato','Decisión','Motivo'],filas:[['Etiquetas','Incrustar','Son pocas y se leen siempre con el artículo'],['Nombre del autor','Copiar junto a su id','Evita diez lecturas en la portada. Cambia muy poco'],['Biografía del autor','Referenciar','Solo se muestra en su página'],['Comentarios','Colección aparte','Pueden ser miles y crecen sin límite'],['Los 20 últimos','Copiarlos en el artículo, si hace falta','La página se sirve con una lectura']]},
fin:['El documento queda así:',{codigo:String.raw`{
  "_id": "a81",
  "titulo": "Cómo elegir zapatillas",
  "autor": {"id": "u7", "nombre": "Ana"},
  "etiquetas": ["material", "asfalto"],
  "comentarios": 1843
}`},'Si Ana cambia de nombre, un proceso actualiza sus artículos. Durante unos minutos habrá páginas con el nombre anterior, y en este caso es aceptable. En una factura no lo sería.']},
codigo:[{t:'Repartir lecturas de sensores',p:['Se simulan 6 días de lecturas de 40 sensores en 4 máquinas y se comparan dos claves de partición. La función hash es una suma sencilla para que el resultado sea siempre igual.'],
src:String.raw`def h(texto):
    v = 7
    for c in texto:
        v = (v * 31 + ord(c)) % 1000003
    return v

lecturas = [(f"s{s:02d}", f"dia{d}") for d in range(6) for s in range(40)]

def reparto(clave, datos):
    cuenta = [0] * 4
    for r in datos:
        cuenta[h(clave(r)) % 4] += 1
    return cuenta

hoy = [r for r in lecturas if r[1] == "dia5"]
for nombre, clave in [("día", lambda r: r[1]), ("sensor", lambda r: r[0])]:
    c = reparto(clave, hoy)
    print(f"por {nombre:<7} escrituras de hoy {c}  desequilibrio {max(c) / (sum(c) / 4):.1f}")`,
observa:['Con el día como clave, una máquina recibe todo el trabajo de hoy y el desequilibrio es el máximo posible con cuatro. Con el sensor, cada una recibe su parte.']}],
ejercicios:[
{p:'La portada muestra 10 artículos de 10 autores distintos. Si el nombre del autor está referenciado y cada referencia se pide por separado, ¿cuántas lecturas hacen falta? La lista de artículos cuenta como una.',r:11,u:'lecturas',pista:'Una por la lista y otra por cada autor.',sol:'1 + 10 = 11. Pidiendo los autores juntos serían 2 y con el nombre copiado, 1.',py:'print(1+10)'},
{p:'Un nombre copiado está en 300 documentos y cambia una vez al año. Cada documento se lee 50 veces al día y la copia ahorra una lectura cada vez. ¿Cuántas operaciones netas se ahorran al año, con 365 días y contando 300 escrituras del cambio?',r:5474700,u:'operaciones',pista:'Lecturas ahorradas menos escrituras del cambio.',sol:'300 × 50 × 365 = 5.475.000 lecturas ahorradas. Menos 300 escrituras, 5.474.700.',py:'print(300*50*365-300)'},
{p:'Cuatro máquinas reciben 700, 100, 100 y 100 peticiones por segundo. ¿Cuál es el desequilibrio, máximo dividido entre media?',r:2.8,tol:.01,pista:'La media es el total entre cuatro.',sol:'La media es 1.000 / 4 = 250 y 700 / 250 = 2,8. Si cada máquina aguanta 700, el conjunto ya está al límite con 1.000 peticiones, en lugar de 2.800.',py:'print(700/250)'}],
reto:{t:'Incrustar las líneas en los pedidos',p:['Completa `incrustar(pedidos, lineas)`. Los pedidos son diccionarios con `id` y las líneas, diccionarios con `pedido_id`, `producto` y `cantidad`.','Devuelve pedidos nuevos con un campo `lineas`, que es la lista de sus líneas sin `pedido_id`. No modifiques las listas de entrada. Un pedido sin líneas lleva una lista vacía.'],
plantilla:String.raw`def incrustar(pedidos, lineas):
    # Agrupa primero las líneas por pedido
    return pedidos`,
solucion:String.raw`def incrustar(pedidos, lineas):
    grupos = {}
    for l in lineas:
        limpia = {"producto": l["producto"], "cantidad": l["cantidad"]}
        grupos.setdefault(l["pedido_id"], []).append(limpia)
    salida = []
    for p in pedidos:
        doc = dict(p)
        doc["lineas"] = grupos.get(p["id"], [])
        salida.append(doc)
    return salida`,
casos:[['incrustar([{"id": 1}], [{"pedido_id": 1, "producto": "gel", "cantidad": 2}])','[{"id": 1, "lineas": [{"producto": "gel", "cantidad": 2}]}]'],['incrustar([{"id": 1}], [])','[{"id": 1, "lineas": []}]'],['incrustar([], [])','[]'],['len(incrustar([{"id": 1}, {"id": 2}], [{"pedido_id": 2, "producto": "a", "cantidad": 1}, {"pedido_id": 2, "producto": "b", "cantidad": 1}])[1]["lineas"])','2'],['(lambda ps: (incrustar(ps, []), ps)[1])([{"id": 1}])','[{"id": 1}]']],
comentario:'Es la unión que en SQL harías en cada lectura, hecha una sola vez al escribir. Agrupar antes evita recorrer todas las líneas por cada pedido.'},
practica:['Escribe la lista de consultas antes de elegir nada: qué se pide, con qué clave, cuántas veces por segundo y con qué frescura. Si no puedes escribirla porque el producto aún está cambiando, es una razón para quedarte con una base relacional.','Que la base no exija un esquema no significa que no exista. Pasa a estar en el código, que tendrá que entender documentos escritos hace tres años con otros campos. Muchos equipos añaden validación, que MongoDB también ofrece.','Es común combinar: PostgreSQL como fuente principal, Redis para la caché y un buscador para texto. Funciona si queda claro cuál de los tres manda cuando no coinciden.'],
errores:[
['Elegirlo «porque escala» sin haber medido','Un servidor PostgreSQL bien configurado atiende a la mayoría de las aplicaciones. Mide la carga prevista antes de renunciar a uniones y restricciones.'],
['Copiar el modelo relacional en documentos','Cinco colecciones que siempre se leen juntas obligan a hacer las uniones en el programa, sin las ventajas de ninguno de los dos modelos.'],
['Incrustar listas que crecen sin fin','El documento engorda, cada lectura lo trae entero y acaba topando con el límite de tamaño.'],
['Particionar por fecha','Concentra en una sola máquina todas las escrituras recientes.']],
test:[
['¿Por dónde empieza el diseño en estas bases de datos?',['Por las consultas que hay que atender','Por las entidades y sus relaciones, hasta la tercera forma normal','Por el número de máquinas del clúster'],0,'La organización física se elige para que cada consulta vaya a pocas máquinas.'],
['¿Qué conviene incrustar en un pedido?',['Sus líneas','El historial completo del cliente','El catálogo de productos'],0,'Son pocas, solo pertenecen a ese pedido y se leen con él.'],
['¿Qué problema da la fecha como clave de partición?',['Dos registros del mismo día se sobrescriben','Todas las escrituras de hoy van a la misma máquina','Las fechas ocupan demasiado como clave'],1,'El resto de las máquinas queda sin trabajo.'],
['En un almacén clave-valor puro, ¿qué consulta es difícil?',['Obtener la sesión de un usuario por su clave','Buscar todas las sesiones con más de tres productos','Borrar una clave'],1,'El sistema no conoce el contenido del valor y tendría que recorrerlos todos.'],
['¿Cuándo compensa copiar un dato en muchos documentos?',['Cuando se lee mucho y cambia poco','Cuando cambia a cada momento','Siempre'],0,'Cada cambio obliga a escribir en todas las copias.']],
fuentes:[['MongoDB · Data Modeling, buenas prácticas (inglés)','https://www.mongodb.com/docs/manual/data-modeling/best-practices/'],['AWS · Componentes básicos de DynamoDB (inglés)','https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html'],['NoSQL · Wikipedia','https://es.wikipedia.org/wiki/NoSQL']]
})
