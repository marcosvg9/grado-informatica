dato('premio-netflix',{
area:'datos',anio:2007,fecha:'De 2006 a 2010',
titulo:'El premio Netflix y los datos sin nombre',
pregunta:'Si borras los nombres de una tabla, ¿ya es anónima?',
resumen:'Netflix publicó 100 millones de valoraciones de películas para un concurso y quitó los nombres. Dos investigadores demostraron que unas pocas películas y fechas bastaban para reconocer a una persona entre casi medio millón.',
datos:[['Valoraciones publicadas','100.480.507'],['Personas','480.189'],['Premio','1 millón de dólares'],['Identificación con 8 películas y fechas aproximadas','99 % de los registros']],
situacion:[
'Diriges el equipo de datos. Vais a publicar valoraciones reales para que cualquiera intente mejorar vuestras recomendaciones. La tabla tiene un número en lugar del nombre, la película, la nota y la fecha. Algunas notas se han modificado un poco.',
'El equipo legal pregunta si es anónima. Alguien contesta que sí, porque nadie puede saber quién es la persona 123.456 mirando solo sus películas.'],
decide:'¿La publicas así? ¿Qué intentarías hacer con esa tabla si quisieras reconocer a alguien?',
cronologia:{cab:['Fecha','Qué ocurre'],filas:[
['2 de octubre de 2006','Empieza el concurso y se publican los datos.'],
['18 de octubre de 2006','Arvind Narayanan y Vitaly Shmatikov, de la Universidad de Texas, publican la primera versión de su trabajo.'],
['2008','El estudio aparece en un congreso de seguridad.'],
['Septiembre de 2009','Un equipo de siete personas gana el premio.'],
['12 de marzo de 2010','Netflix cancela la segunda edición tras una demanda y las preguntas de la FTC.']]},
despues:['El concurso cumplió su objetivo técnico y mejoró las predicciones un 10 %. Sus datos dejaron de distribuirse.'],
causa:[
{t:'Todos somos raros',p:[
'Mucha gente ha visto las diez películas más populares. Muy poca ha visto las mismas ocho en las mismas semanas que tú. Cada dato, por separado, señala a una multitud. Al combinarlos, la multitud se queda en una persona.',
'Los investigadores vieron que casi nadie tenía a otra persona parecida en la tabla. Esa dispersión, que complica las recomendaciones, facilita el reconocimiento.']},
{t:'La otra tabla',p:[
'Hace falta algo de información de fuera. Puede ser una conversación o una web donde alguien puntúa películas con su nombre. Al cruzarla con las valoraciones públicas de IMDb, los autores encontraron dos coincidencias muy fuertes. Con ellas aparecían también las películas que esas personas no habían comentado en público.']},
{t:'El ruido no protegía',p:[
'El método admite errores en las fechas y en algunas películas. Modificar unas pocas notas no cambia el conjunto. Las películas poco vistas pesan más, porque informan más, la misma idea de [[26.01]].']}],
codigo:{t:'Reconocer un registro',p:['La tabla es pequeña e inventada. Tu pista tiene tres películas con fechas aproximadas y un dato equivocado.'],
src:String.raw`import math

tabla = {
    101: {"Titanic": 10, "Matrix": 40, "Amélie": 75, "Brazil": 90},
    102: {"Titanic": 12, "Matrix": 300, "Shrek": 200},
    103: {"Titanic": 11, "Shrek": 40, "Amélie": 210},
    104: {"Titanic": 95, "Matrix": 42, "Shrek": 77},
    105: {"Matrix": 41, "Shrek": 12, "Titanic": 230},
}
pista = {"Matrix": 38, "Brazil": 97, "Titanic": 60}   # el día de Titanic está mal

vistas = {}
for registro in tabla.values():
    for peli in registro:
        vistas[peli] = vistas.get(peli, 0) + 1

def parecido(registro):
    puntos = 0
    for peli, dia in pista.items():
        if peli in registro and abs(registro[peli] - dia) <= 14:
            puntos += 1 / math.log(1 + vistas[peli])   # lo raro pesa más
    return puntos

orden = sorted(tabla, key=lambda n: (-parecido(tabla[n]), n))
for n in orden:
    print(n, f"{parecido(tabla[n]):.2f}")
print("Candidato:", orden[0], "| todo lo que ha visto:", ", ".join(sorted(tabla[orden[0]])))
`,
observa:['Ninguna película identifica a nadie por sí sola, salvo la menos vista. El artículo exige además que el primer candidato saque bastante ventaja al segundo. Si no la hay, responde «no lo sé» en lugar de señalar a cualquiera.']},
ejercicios:[
{p:'¿Cuántas valoraciones hay de media por persona? Redondea al entero.',r:209,pista:'Divide las dos cifras de la ficha.',sol:['100.480.507 / 480.189 = 209,25. Con 209 pares de película y fecha, cada registro es una huella.'],py:'print(round(100480507/480189))'},
{p:'¿Cuántos bits hacen falta para señalar a una persona entre 480.189? Da un decimal.',r:18.9,tol:0.05,u:'bits',pista:'Logaritmo en base 2.',sol:['log_{2}(480.189) = 18,9 bits. Cada pista resta unos cuantos.'],py:'import math\nprint(math.log2(480189))'},
{p:'Si una película la ha visto 1 de cada 64 personas, ¿cuántos bits aporta saber que tú la has visto?',r:6,u:'bits',pista:'64 es una potencia de dos.',sol:['log_{2}(64) = 6 bits. Tres pistas así, si fueran independientes, casi bastarían para llegar a los 18,9.'],py:'import math\nprint(round(math.log2(64)))'}],
informe:[
'El 99 % se refiere a registros que quedan **señalados de forma única** al conocer 8 valoraciones, 2 de ellas quizá erróneas, y fechas con un margen de 14 días. No significa que se pusiera nombre al 99 % de los clientes.',
'La prueba con IMDb usó unas decenas de usuarios y los autores la presentan como demostración de que es posible. No pudieron confirmar la identidad con Netflix. La empresa sostenía que había eliminado toda la información que identificaba a sus clientes, y esa frase era cierta solo si no existía ninguna otra tabla con la que cruzarla.'],
cambios:[
['Anónimo y sin nombre son cosas distintas','El reglamento europeo distingue los datos anónimos de los seudónimos. Los segundos siguen siendo datos personales. Lo tienes en [[29.03]].'],
['Privacidad diferencial','Consiste en publicar resultados con ruido calculado, de forma que casi no cambien si se quita a una persona.'],
['Acceso controlado','Muchos datos se consultan hoy en entornos cerrados, con contrato y registro de uso.'],
['Atacarse antes de publicar','Un equipo intenta reconocer personas con fuentes públicas. Si lo consigue, no se publica.']],
respuesta:[
'Publicarla así no es prudente. La prueba está a tu alcance: pide a varias personas de la empresa ocho películas y fechas aproximadas y busca sus registros. Si los encuentras, cualquiera puede hacerlo.',
'Para el concurso había opciones intermedias. Quitar las fechas o agruparlas por trimestres reduce mucho el riesgo, aunque no lo elimina. Evaluar los programas en servidores propios evita entregar la tabla.',
'También hay que pensar en el daño. Las películas revelan ideas políticas, religión u orientación sexual. Y una publicación no se puede deshacer.'],
test:[
['¿Qué permite reconocer a alguien en una tabla sin nombres?',['Cruzar varios datos con otra fuente','Conocer el número de registro','Descifrar los nombres borrados'],0,'Los nombres no estaban. La combinación de películas y fechas hacía de identificador.'],
['¿Qué película aporta más información?',['Una que ha visto muy poca gente','La más vista','La mejor valorada'],0,'Lo raro descarta a más personas.'],
['¿Qué significa el 99 % del estudio?',['Registros señalados de forma única con esas pistas','Clientes a los que se puso nombre','Aciertos del sistema de recomendación'],0,'Es una medida de lo distinguibles que son los registros.'],
['¿Cuál es la mejor prueba antes de publicar?',['Intentar reconocer a personas que han dado permiso','Comprobar que no hay columna de nombres','Contar las filas'],0,'La anonimidad se comprueba atacándola con otra información.']],
fichas:['19.02','29.03','20.10','26.01'],
fuentes:[['Narayanan y Shmatikov, artículo completo (en inglés)','https://arxiv.org/abs/cs/0610105'],['New York Times, cancelación del segundo concurso','https://www.stat.cmu.edu/~brian/303-2012-full/303-2011/303-2010/0-from%20the%20world/2010-03-12%20Netflix%20Cancels%20Contest%20Plans%20and%20Settles%20Suit%20-%20Bits%20Blog%20-%20NYTimes.pdf']]
})

dato('excel-covid',{
area:'datos',anio:2020,fecha:'Del 25 de septiembre al 2 de octubre de 2020',
titulo:'La hoja de cálculo que perdió 15.841 contagios',
pregunta:'¿Cómo desaparecen casi 16.000 casos sin que salte un solo error?',
resumen:'En plena segunda ola, Inglaterra dejó fuera de sus cifras 15.841 positivos de covid. Los laboratorios enviaban los datos bien. Al importarlos, unos archivos superaban el tamaño admitido y las filas sobrantes se perdieron en silencio.',
datos:[['Casos no contados','15.841'],['Días afectados','8'],['Filas en el formato XLS','65.536'],['Filas en el formato XLSX','1.048.576']],
situacion:[
'Te encargas de juntar los resultados de los laboratorios. Llegan en archivos de texto y un programa los pasa a una plantilla de hoja de cálculo, de ahí al panel nacional y al equipo que llama a los contactos.',
'Los contagios suben cada día. Tu panel muestra 7.000 casos nuevos y la cifra parece creíble. Un laboratorio comenta de pasada que ayer envió más positivos de los que ve publicados.'],
decide:'¿Qué comprobarías primero? ¿Qué control pondrías para que el próximo aviso no dependa de un comentario?',
cronologia:{cab:['Fecha de 2020','Qué ocurre'],filas:[
['25 de septiembre','Empiezan a perderse casos.'],
['30 de septiembre a 2 de octubre','Se concentran 11.968, tres de cada cuatro.'],
['2 de octubre, noche','Se detecta el problema.'],
['3 de octubre, 1:00','Todos los casos pasan al equipo de rastreo.'],
['3 y 4 de octubre','Las cifras diarias dan un salto al añadir los atrasados.'],
['5 de octubre','La prensa explica el papel de la hoja de cálculo.']]},
despues:['Quienes dieron positivo recibieron su resultado a tiempo. El retraso afectó al aviso a sus contactos.'],
causa:[
{t:'Un formato de otra época',p:[
'Según la BBC, la plantilla usaba el formato XLS, que admite 65.536 filas. Su sustituto, XLSX, existe desde 2007 y admite 16 veces más. Cada prueba ocupaba varias filas, así que una plantilla se llenaba con unos 1.400 casos.']},
{t:'Cortar sin avisar',p:[
'Si abres a mano un archivo demasiado grande, Excel lo advierte. Si lo hace un programa, puede que nadie vea el mensaje. El resultado es un archivo correcto en apariencia, con menos filas.']},
{t:'Una cifra creíble',p:[
'El total no era cero ni negativo. Subía, como se esperaba. Nadie comparaba lo enviado por los laboratorios con lo cargado en el panel. Los controles de [[20.10]] sirven para eso.']}],
codigo:{t:'Un importador que calla y otro que cuadra',p:['El límite se ha reducido a 1.000 filas para que quepa en la página. Cada caso ocupa cuatro filas.'],
src:String.raw`LIMITE = 1000
FILAS_POR_CASO = 4

def crear_archivo(casos):
    return [(c, dato) for c in range(casos) for dato in range(FILAS_POR_CASO)]

def importar(filas):
    return filas[:LIMITE]               # lo que sobra se pierde

def contar_casos(filas):
    return len(set(c for c, _ in filas))

def importar_y_cuadrar(filas):
    cargadas = importar(filas)
    if len(cargadas) != len(filas):
        return "ERROR: llegan " + str(len(filas)) + " filas y se cargan " + str(len(cargadas))
    return "correcto, " + str(contar_casos(cargadas)) + " casos"

for casos in [120, 240, 310, 420]:
    filas = crear_archivo(casos)
    print("enviados", casos, "| contados", contar_casos(importar(filas)), "|", importar_y_cuadrar(filas))
`,
observa:['A partir de cierto día el contador se queda en 250. Un tope plano en una serie que venía subiendo es otra señal que se puede vigilar. Cuadrar el número de filas cuesta una línea.']},
ejercicios:[
{p:'De los 15.841 casos, 11.968 eran de los tres últimos días. ¿Qué porcentaje es? Da un decimal.',r:75.6,tol:0.05,u:'%',pista:'Divide y multiplica por 100.',sol:['11.968 / 15.841 = 75,55 %, que redondeado es 75,6 %.'],py:'print(11968/15841*100)'},
{p:'¿Cuántas veces más filas admite XLSX (1.048.576) que XLS (65.536)?',r:16,u:'veces',pista:'Las dos son potencias de dos.',sol:['2^{20} / 2^{16} = 2^{4} = 16. Cambiar de formato habría retrasado el problema sin resolverlo.'],py:'print(1048576//65536)'},
{p:'Si en 65.536 filas caben unos 1.400 casos, ¿cuántas filas ocupa cada uno, redondeando al entero?',r:47,u:'filas',pista:'Divide.',sol:['65.536 / 1.400 = 46,8, unas 47. Es una estimación a partir de una cifra ya redondeada.'],py:'print(round(65536/1400))'}],
informe:[
'El comunicado oficial da los números y dice que algunos archivos superaban el tamaño máximo. **No menciona Excel.** Ese detalle procede de la BBC y de otros medios, con fuentes internas. Es una versión muy aceptada, pero conviene citar cada parte a quien la dijo.',
'Dos economistas estimaron después cuántos contagios y muertes pudo causar el retraso en los rastreos. Es un estudio estadístico con supuestos discutibles y aquí no usamos sus cifras.'],
cambios:[
['Archivos más pequeños','El remedio inmediato fue dividir los envíos.'],
['Cuadrar siempre','Cada archivo debe llegar con su número de filas, y el receptor compara antes de publicar.'],
['Fallar haciendo ruido','Ante un archivo que no cabe, parar la carga es mejor que publicar una cifra incompleta.'],
['Una base de datos','No tiene ese límite de filas, valida los tipos y permite reconstruir quién cargó qué.']],
respuesta:[
'Empieza por el comentario del laboratorio. Pide su total de ayer y compáralo con lo cargado de ese laboratorio. Es una comparación de dos números y se hace en minutos.',
'Si no coinciden, busca dónde se pierden contando filas en cada paso: archivo recibido, plantilla, panel. El primer paso con menos filas que el anterior es el culpable.',
'El control permanente es ese mismo recuento, hecho en cada carga y con alguien que reciba la alarma. No hace falta sustituir todo el sistema ese día para dejar de perder datos.'],
test:[
['¿Por qué no saltó ningún error?',['El archivo cortado seguía siendo válido','Los laboratorios ocultaron los datos','El panel estaba apagado'],0,'Un archivo con menos filas se abre sin problemas. Solo el recuento lo descubre.'],
['¿Qué dice el comunicado oficial sobre Excel?',['No lo menciona, habla del tamaño de los archivos','Le atribuye toda la culpa','Niega que se usara'],0,'La hoja de cálculo aparece en las informaciones de prensa.'],
['¿Qué control detecta antes el problema?',['Comparar filas enviadas con filas cargadas','Mirar si el total es positivo','Hacer una copia de la plantilla'],0,'El total parecía razonable todos los días.'],
['¿Pasar a XLSX resolvía el problema de fondo?',['No, solo ponía el tope más lejos','Sí, porque no tiene límite','Sí, porque avisa por correo'],0,'También tiene un máximo. Lo que falta es comprobar que llega todo.']],
fichas:['20.01','20.07','20.10','15.02'],
fuentes:[['Gobierno del Reino Unido, comunicado sobre los casos retrasados (en inglés)','https://www.gov.uk/government/news/phe-statement-on-delayed-reporting-of-covid-19-cases'],['BBC, el papel de Excel, copia abreviada','https://efcog.org/wp-content/uploads/Wgs/Safety%20Working%20Group/_Quality%20Assurance%20Subgroup/Software%20QA/Meeting%20Records/2020%20FALL%2C%20VIRTUAL/BBC%20News%20Excel%20Issue%20with%20Covid-19%20results_shortened.pdf'],['ICAEW, los límites de cada formato','https://icaew.com/technical/technology/excel-community/excel-community-articles/2020/excel-tip-of-the-week-366-lost-coronavirus-cases']]
})

dato('the-dao',{
area:'datos',anio:2016,fecha:'17 de junio de 2016',
titulo:'The DAO y el contrato que pagaba antes de apuntar',
pregunta:'Si el código es la ley, ¿es un robo usarlo de una forma que nadie previó?',
resumen:'The DAO era un fondo de inversión escrito como un contrato en Ethereum, sin directivos. Reunió unos 150 millones de dólares. Alguien descubrió que el contrato entregaba el dinero antes de anotar la retirada, y pidió la suya muchas veces dentro de la misma operación.',
datos:[['Recaudado','Unos 12 millones de ether'],['Desviado','3,6 millones de ether'],['Valor de lo recaudado','Unos 150 millones de dólares'],['Bifurcación de la red','20 de julio de 2016']],
situacion:[
'Formas parte de la comunidad de Ethereum. Casi un tercio del fondo ha pasado a otro contrato controlado por quien atacó. Las reglas del propio fondo retienen ese dinero varias semanas, así que todavía no puede sacarlo.',
'Una propuesta es cambiar las reglas de toda la red para devolver el dinero. Funcionaría si la mayoría adopta la versión nueva. Quienes se oponen recuerdan que la red se creó para que nadie pudiera alterar una operación, y que el contrato hizo lo que decía su código.'],
decide:'¿Cambiarías las reglas de la red? Da el mejor argumento a favor y el mejor en contra.',
cronologia:{cab:['Fecha de 2016','Qué ocurre'],filas:[
['30 de abril a 28 de mayo','Se venden unos 1.150 millones de participaciones.'],
['9 de junio','Se publica un aviso sobre este tipo de fallo en contratos de Ethereum.'],
['17 de junio','Empieza el desvío. La Fundación Ethereum lo explica ese día y dice que la red funciona bien.'],
['20 de julio','La red cambia sus reglas en el bloque 1.920.000 y el dinero pasa a un contrato de devolución.'],
['Desde entonces','Una parte de la comunidad sigue con las reglas originales, en Ethereum Classic.'],
['25 de julio de 2017','El regulador estadounidense, la SEC, concluye que las participaciones eran valores financieros.']]},
despues:['Según la Fundación, alrededor del 85 % de la capacidad de minado pasó a la cadena nueva el mismo día.'],
causa:[
{t:'Pagar primero y apuntar después',p:[
'La retirada tenía tres pasos: mirar el saldo, enviar el dinero y poner el saldo a cero. En Ethereum, enviar dinero a un contrato ejecuta código de ese contrato. El del atacante volvía a pedir la retirada. Como el saldo aún no estaba a cero, el fondo pagaba otra vez.',
'Se llama reentrada. Se parece a sacar dinero en un cajero que actualiza la cuenta cuando te marchas.']},
{t:'No hace falta que haya dos procesos',p:[
'El efecto recuerda a una condición de carrera, pero aquí todo sucede en un solo hilo. La causa es ceder el control a un desconocido cuando tus datos están a medias. Puede pasar en cualquier programa que llame a una función ajena.']},
{t:'Un programa que no se puede corregir',p:[
'El contrato publicado no se podía modificar. Esa propiedad da confianza a quien participa y convierte cualquier error en permanente. Lo tratas en [[24.05]].']}],
codigo:{t:'Retirar varias veces',p:['El atacante es una función que, al recibir dinero, vuelve a llamar al fondo. El segundo fondo cambia el orden de dos líneas.'],
src:String.raw`class Fondo:
    def __init__(self, saldos, apunta_antes):
        self.saldos = dict(saldos)
        self.caja = sum(saldos.values())
        self.apunta_antes = apunta_antes

    def retirar(self, quien, recibir):
        cantidad = self.saldos[quien]
        if cantidad == 0 or self.caja < cantidad:
            return
        if self.apunta_antes:
            self.saldos[quien] = 0
        self.caja -= cantidad
        recibir(cantidad)             # se ejecuta código ajeno
        self.saldos[quien] = 0

saldos = {"ana": 40, "luis": 50, "atacante": 10}
for apunta_antes in [False, True]:
    fondo = Fondo(saldos, apunta_antes)
    botin = []
    def recibir(cantidad):
        botin.append(cantidad)
        fondo.retirar("atacante", recibir)
    fondo.retirar("atacante", recibir)
    print("Apunta antes de pagar:", apunta_antes)
    print("  el atacante tenía 10 y saca", sum(botin), "en", len(botin), "pagos")
    print("  quedan", fondo.caja, "para ana y luis, que tenían 90")
`,
observa:['La corrección no añade ninguna comprobación. Solo cambia el orden: primero anotas y después llamas a código ajeno. Es una costumbre útil también fuera de los contratos.']},
ejercicios:[
{p:'¿Qué porcentaje de los 12 millones de ether se desvió?',r:30,u:'%',pista:'3,6 entre 12.',sol:['3,6 / 12 = 30 %. La SEC lo describe como un tercio aproximado.'],py:'print(round(3.6/12*100))'},
{p:'Si 12 millones de ether valían 150 millones de dólares, ¿cuánto valía cada uno? Da un decimal.',r:12.5,u:'dólares',pista:'Divide.',sol:['150 / 12 = 12,5 dólares al cerrar la venta. El precio cambió mucho después.'],py:'print(150/12)'},
{p:'En el programa, el atacante tiene 10 y la caja 100. ¿Cuántos pagos recibe con el fondo vulnerable?',r:10,u:'pagos',pista:'Se repite mientras quede dinero suficiente.',sol:['100 / 10 = 10 pagos. Se lleva también lo de las otras dos personas.'],py:'print(100//10)'}],
informe:[
'La Fundación Ethereum explicó el mecanismo el mismo día y separó el fallo del contrato del funcionamiento de la red. Tenía interés en esa distinción, que además es correcta.',
'El informe de la SEC trata otra cuestión: si esas participaciones estaban sujetas a la ley de valores. Da las cifras y las fechas, y no analiza el código. Para el fallo técnico hay que ir a la primera fuente. Quién atacó no se ha establecido en un juicio.'],
cambios:[
['Comprobar, anotar, llamar','Es el orden recomendado en contratos: primero las condiciones, después tus datos y al final las llamadas externas.'],
['Cerrojos de reentrada','Una variable impide entrar de nuevo en la función mientras no termine.'],
['Auditorías y límites','Los fondos posteriores suelen empezar con topes de dinero y revisiones externas.'],
['Reglas para emergencias','El debate enseñó que toda red acaba necesitando decidir quién puede cambiar las normas y cómo.']],
respuesta:[
'A favor: la mayoría de quienes participaban entendía el contrato de otra manera, el daño era grande y reciente, y el cambio se decidió a la vista de todos. Cada persona podía elegir qué versión usar.',
'En contra: si una operación se deshace cuando perjudica a mucha gente influyente, la promesa de que nadie puede alterarla vale menos. También abre la pregunta de por qué esta vez sí y otras no.',
'No hay una respuesta única. Un buen texto distingue el hecho técnico, que el código permitía la retirada, de la valoración, si eso la hace legítima. Un juez miraría también lo que las partes creían haber acordado.'],
test:[
['¿Qué error tenía el contrato?',['Enviaba el dinero antes de anotar la retirada','Guardaba mal las contraseñas','Sumaba mal los saldos'],0,'Durante el envío, el saldo seguía sin actualizar y se podía pedir otra vez.'],
['¿Falló la red de Ethereum?',['No, ejecutó el contrato tal como estaba escrito','Sí, perdió bloques','Sí, aceptó firmas falsas'],0,'El error estaba en un programa que se ejecutaba sobre la red.'],
['¿Cuál es la corrección más sencilla?',['Poner el saldo a cero antes de enviar','Enviar cantidades más pequeñas','Exigir dos contraseñas'],0,'Con el saldo ya a cero, la segunda petición no obtiene nada.'],
['¿Qué es Ethereum Classic?',['La cadena que mantuvo las reglas originales','El contrato que devolvió el dinero','La versión de prueba de la red'],0,'Surgió de quienes no aceptaron el cambio de reglas.']],
fichas:['24.05','24.04','15.07','29.05'],
fuentes:[['Fundación Ethereum, aviso del 17 de junio de 2016 (en inglés)','https://blog.ethereum.org/2016/06/17/critical-update-re-dao-vulnerability/'],['Fundación Ethereum, bifurcación completada','https://blog.ethereum.org/2016/07/20/hard-fork-completed'],['SEC, informe sobre The DAO','https://api.iosco.org/library/ico-statements/United%20States%20-%20SEC%20-%20Report%20of%20Investigation%20into%20the%20DAO.pdf']]
})
