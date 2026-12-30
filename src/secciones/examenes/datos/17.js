dato('17',{
test:[
['17.01','El cliente pide «un botón para exportar a Excel». Preguntas para qué y responde que copia los totales en un correo cada lunes. ¿Qué has descubierto?',['Que quizá necesita un correo automático y no el botón','Que el requisito estaba bien escrito','Que también hay que poder exportar los totales a PDF y a CSV','Que el cliente no sabe usar Excel'],'Lo pedido era una solución. El problema de fondo admite otras más simples.'],
['17.01','¿Qué criterio de aceptación está mejor escrito?',['Dado un cupo lleno, al inscribirse se ofrece la lista de espera','La inscripción debe ser intuitiva','El sistema gestionará bien los cupos','Las inscripciones serán rápidas y seguras para todos los corredores'],'Tiene situación, acción y resultado, así que se puede probar. Los demás dependen de quién los juzgue.'],
['17.02','Trabajas en una rama durante tres semanas y la fusión da 60 conflictos. ¿Qué hábito lo reduce más?',['Integrar cambios pequeños con frecuencia','Resolver los conflictos en una rama aparte al terminar','Usar nombres de rama más claros','Hacer un único commit al final'],'Los conflictos crecen con el tiempo que dos versiones pasan separadas.'],
['17.02','¿Qué hace `git bisect`?',['Busca por mitades el commit que introdujo un fallo','Divide un commit grande en dos','Compara dos ramas línea a línea y muestra las diferencias','Une los commits repetidos'],'Prueba el commit central y descarta la mitad. Con 1.000 commits bastan unas 10 pruebas.'],
['17.03','El código usa `importe: float` en todas partes y se han sumado euros con dólares. ¿Qué introduce el modelo?',['Un objeto valor con importe y moneda','Un comentario en cada función','Una clase base para los números','Una constante global con el tipo de cambio del día'],'El tipo `Dinero` puede negarse a sumar monedas distintas, así que el error no llega a producirse.'],
['17.03','El equipo dice «reserva», el código dice `Booking2` y la base de datos `tmp_slot`. ¿Qué falta?',['Un lenguaje común entre el negocio y el código','Una base de datos normalizada','Más comentarios en las clases','Una guía con las equivalencias entre las tres palabras'],'Cuando cada sitio usa su palabra, cada conversación obliga a traducir y se cuelan errores.'],
['17.04','La clase `Informe` calcula datos, les da formato HTML y los envía por correo. ¿Qué cambio la haría fallar sin tener relación con los cálculos?',['Un cambio de proveedor de correo','Un error en una fórmula','Un dato de entrada nuevo','Una regla nueva de redondeo'],'Hay tres motivos para tocar la misma clase. Separarlos evita que uno rompa a los otros.'],
['17.04','Cada método de pago nuevo obliga a añadir un `elif` en cuatro funciones. ¿Qué propone el principio abierto/cerrado?',['Que cada método de pago sea una pieza que se añade','Que solo una persona del equipo pueda modificar esas funciones','Que las cuatro funciones se unan en una','Que los pagos se guarden en una base cerrada'],'Con una interfaz común, el código que cobra no cambia. Compensa cuando los casos nuevos llegan a menudo.'],
['17.05','Crear un objeto exige elegir entre cinco clases según la configuración, y esa elección está copiada en ocho sitios. ¿Qué patrón aplicas?',['Fábrica','Observador','Adaptador','Decorador'],'Se reúne la decisión en un sitio y el resto pide el objeto sin saber su clase.'],
['17.05','Un `Singleton` da acceso global a la conexión. ¿Qué inconveniente aparece en las pruebas?',['Unas pruebas afectan a otras por el estado compartido','No se puede crear ninguna conexión','Cada prueba necesita su propia base de datos en otra máquina','La conexión se cierra al leerla'],'La dependencia queda oculta y es difícil sustituirla. Pasar la conexión como argumento lo evita.'],
['17.06','Un cambio en el módulo de facturas obliga siempre a cambiar también el de clientes. ¿Qué indica?',['Que la frontera entre los dos está mal puesta','Que falta un tercer módulo de utilidades','Que cada módulo debería ser un servicio independiente','Que hay pocas pruebas'],'Lo que cambia junto debería estar junto, o comunicarse por una interfaz que no cambie.'],
['17.06','Un módulo `utils` tiene 4.000 líneas y lo usan todos. ¿Qué problema crea?',['Tocarlo puede afectar a cualquier parte','Los programas tardan más en calcular','Los demás módulos no se pueden probar','Python limita el tamaño de los módulos'],'Tiene baja cohesión y todos dependen de él. Conviene llevar cada función al módulo que le da sentido.'],
['17.07',['¿Qué defecto tiene esta prueba?',{codigo:'def test_descuento():\n    assert descuento(100) == 100 * 0.9 - 5'}],['Repite la fórmula del código en vez de un valor conocido','No usa una clase de pruebas','Solo tiene una comprobación','Debería comprobar también que la función no devuelve un texto'],'Si la fórmula está mal entendida, la prueba tendrá el mismo error. Mejor `== 85`, calculado a mano.'],
['17.07','Una prueba comprueba que se llamó a `guardar` con ciertos argumentos y falla en cada refactorización. ¿Qué te dice?',['Que está atada a los detalles y no al resultado','Que hay que dejar de refactorizar','Que falta cobertura','Que `guardar` tiene un fallo que solo aparece a veces'],'Las pruebas útiles comprueban lo que se observa desde fuera, así que sobreviven a los cambios internos.'],
['17.08','Las pruebas usan SQLite y la aplicación, PostgreSQL. ¿Qué riesgo queda?',['Diferencias de comportamiento que solo aparecen en producción','Que las pruebas tarden más que con el gestor de la aplicación','Que no se puedan ejecutar en paralelo','Que SQLite borre los datos'],'Cambian los tipos, los bloqueos y parte del SQL. Un contenedor con el mismo gestor lo resuelve.'],
['17.08','Dos pruebas pasan por separado y fallan juntas. ¿Qué buscas?',['Datos que una deja y la otra encuentra','Un error de sintaxis en la segunda','Una dependencia sin instalar','Un servidor demasiado rápido'],'Comparten estado. Cada prueba debe preparar lo que necesita y no contar con el orden.'],
['17.09','Encuentras un fallo mientras refactorizas. ¿Qué haces?',['Lo anotas y lo corriges en un cambio aparte','Lo corriges en el mismo commit y lo explicas en el mensaje','Lo dejas para siempre como está','Deshaces toda la refactorización'],'Si mezclas las dos cosas, nadie sabe qué línea cambia el comportamiento.'],
['17.09',['¿Qué refactorización mejora más esta condición?',{codigo:'if u.edad > 17 and u.pais == "ES" and not u.baja:\n    inscribir(u)'}],['Extraerla a una función `puede_inscribirse(u)`','Partirla en tres `if` anidados','Cambiar `and` por `or` y negar la condición completa','Añadir un comentario con la fecha'],'El nombre explica la intención, y la regla queda en un sitio donde se puede probar.'],
['17.10','Un equipo entrega entre 4 y 12 tareas por semana y quedan 40. ¿Qué previsión es más honesta?',['Un rango con su probabilidad, de 4 a 8 semanas','Exactamente 5 semanas','3 semanas y media','No se puede decir nada'],'Se puede simular con los datos pasados. Una fecha única esconde la incertidumbre.'],
['17.10','¿Qué documento ahorra más preguntas a quien llega nuevo al proyecto?',['Un README que explica cómo arrancarlo y probarlo','Un diagrama de clases con todos los métodos','Un acta de cada reunión','Un comentario en cada línea'],'Se usa el primer día y se nota si se queda viejo. Lo demasiado detallado deja de coincidir con el código.']
],
problemas:[
{f:'17.10',p:'Un equipo tiene de media 18 tareas en curso y termina 6 por semana. ¿Cuántas semanas tarda una tarea de media, según la ley de Little?',r:3,u:'semanas',sol:'18 / 6 = 3.',py:'print(18/6)'},
{f:'17.07',p:['¿Cuántas pruebas hacen falta como mínimo para recorrer todos los caminos de esta función?',{codigo:'def f(a, b):\n    if a:\n        x()\n    if b:\n        y()\n    else:\n        z()'}],r:4,u:'pruebas',sol:'Hay dos decisiones independientes: 2 · 2 = 4 caminos. Para cubrir solo las líneas bastan 2.',py:'print(2*2)'},
{f:'17.02',p:'Un fallo se introdujo en alguno de 500 commits seguidos. ¿Cuántas pruebas necesita `git bisect` como mucho?',r:9,u:'pruebas',sol:'2^{8} = 256 no llega y 2^{9} = 512 sí.',py:'from math import ceil,log2\nprint(ceil(log2(500)))'},
{f:'17.07',p:'Un envío es gratis desde 50 € y tiene un máximo de 30 kg. Pruebas cada frontera con el valor justo por debajo, el exacto y el justo por encima, combinando las dos. ¿Cuántos casos salen?',r:9,u:'casos',sol:'3 valores de importe por 3 de peso son 9.',py:'print(3*3)'},
{f:'17.08',p:'Un conjunto de 200 pruebas tiene un 0,5 % de fallos al azar en cada una. ¿En qué porcentaje de las ejecuciones falla al menos una? Redondea a la unidad.',r:63,tol:0.6,u:'%',sol:'1 − 0,995^{200} = 63,3 %. Unas pocas pruebas inestables bastan para que nadie se fíe del resultado.',py:'print(round(100*(1-.995**200)))'},
{f:'17.06',p:'En un sistema de 8 módulos, ¿cuántas parejas de módulos podrían llegar a depender una de otra, sin contar la dirección?',r:28,u:'parejas',sol:'C(8, 2) = 28.',py:'print(8*7//2)'}
],
programas:[
{ficha:'17.06',t:'Orden de construcción',p:['Un proyecto se describe con un diccionario que asocia cada módulo con la lista de los que necesita.','Escribe `orden(deps)`, que devuelve una lista en la que cada módulo aparece después de sus dependencias. Cuando haya varios disponibles, elige el primero por orden alfabético. Si hay un ciclo, devuelve `None`.','Todos los módulos aparecen como clave.'],plantilla:String.raw`def orden(deps):
    return sorted(deps)
`,solucion:String.raw`def orden(deps):
    hechos = []
    faltan = sorted(deps)
    while faltan:
        listo = None
        for m in faltan:
            if all(d in hechos for d in deps[m]):
                listo = m
                break
        if listo is None:
            return None
        hechos.append(listo)
        faltan.remove(listo)
    return hechos
`,casos:[['orden({"web": ["api"], "api": ["datos"], "datos": []})','["datos", "api", "web"]'],['orden({"a": ["b"], "b": ["a"]})','None'],['orden({"c": [], "b": [], "a": ["c"]})','["b", "c", "a"]'],['orden({})','[]'],['orden({"a": [], "b": ["a"], "c": ["a"], "d": ["b", "c"]})','["a", "b", "c", "d"]'],['orden({"x": ["x"]})','None']],comentario:'Si en una vuelta no hay ningún módulo disponible, todos esperan a otro y existe un ciclo. Es el orden topológico aplicado a módulos.'},
{ficha:'17.03',t:'Un objeto valor',p:['Escribe la clase `Dinero(centimos, moneda)`. La suma con `+` solo admite la misma moneda y en otro caso lanza `ValueError`. Dos objetos con los mismos datos son iguales.','El método `repartir(n)` devuelve una lista de `n` objetos que suman exactamente el total, con los céntimos sobrantes en los primeros. Los importes no son negativos.'],plantilla:String.raw`class Dinero:
    def __init__(self, centimos, moneda):
        self.centimos = centimos
        self.moneda = moneda

    def __add__(self, otro):
        return self

    def repartir(self, n):
        return [self]

def suma(a, b):
    try:
        r = a + b
        return (r.centimos, r.moneda)
    except ValueError:
        return "error"
`,solucion:String.raw`class Dinero:
    def __init__(self, centimos, moneda):
        self.centimos = centimos
        self.moneda = moneda

    def __eq__(self, otro):
        return self.centimos == otro.centimos and self.moneda == otro.moneda

    def __hash__(self):
        return hash((self.centimos, self.moneda))

    def __add__(self, otro):
        if self.moneda != otro.moneda:
            raise ValueError("monedas distintas")
        return Dinero(self.centimos + otro.centimos, self.moneda)

    def repartir(self, n):
        base = self.centimos // n
        sobra = self.centimos % n
        return [Dinero(base + (1 if i < sobra else 0), self.moneda) for i in range(n)]

def suma(a, b):
    try:
        r = a + b
        return (r.centimos, r.moneda)
    except ValueError:
        return "error"
`,casos:[['suma(Dinero(150, "EUR"), Dinero(50, "EUR"))','(200, "EUR")'],['suma(Dinero(150, "EUR"), Dinero(50, "USD"))','"error"'],['Dinero(5, "EUR") == Dinero(5, "EUR")','True'],['Dinero(5, "EUR") == Dinero(5, "USD")','False'],['[d.centimos for d in Dinero(1000, "EUR").repartir(3)]','[334, 333, 333]'],['[d.centimos for d in Dinero(2, "EUR").repartir(4)]','[1, 1, 0, 0]']],comentario:'La clase guarda céntimos enteros, así que el reparto no pierde nada. El error aparece donde se mezcla la moneda y no semanas después en un informe.'}
]})
