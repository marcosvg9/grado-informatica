nuevoBloque("28","Diseño de interfaces y experiencia de usuario","VI. Ampliación y ejercicio profesional",["Percepción, atención y memoria","Investigación con usuarios","Personas, escenarios y mapas de recorrido","Arquitectura de la información","Bocetos, wireframes y prototipos","Tipografía, color y jerarquía visual","Sistemas de diseño","Estados, formularios y mensajes de error","Evaluación heurística y pruebas de usabilidad","Métricas y experimentos A/B"])

ampliar('28.01',{
minutos:55,
clave:'Antes de elegir colores conviene saber cómo ve, atiende y recuerda una persona. Agrupar bien, reducir decisiones y poner cerca lo que se usa mucho ahorra tiempo y errores. Son efectos conocidos que se pueden estimar y comprobar con usuarios.',
objetivos:['Usar proximidad, semejanza y región común para agrupar.','Estimar el tiempo de apuntar y de elegir.','Reducir lo que la persona debe recordar.','Reconocer los límites de estas leyes.'],
requiere:['16.02'],
abre:['28.04','28.06','28.09'],
desarrollo:[
{t:'Ver grupos antes que leer',p:[
'Imagina un formulario de reserva con doce campos separados por la misma distancia. Nadie sabe dónde acaba «tus datos» y empieza «el pago». El ojo busca grupos antes de leer, y si no se los das, los inventa.',
{lista:['**Proximidad:** lo que está cerca parece ir junto.','**Semejanza:** lo que tiene el mismo aspecto parece hacer lo mismo.','**Región común:** lo que comparte un borde o un fondo se lee como una unidad.']},
'La proximidad es la más barata. Basta con que la etiqueta esté más cerca de su campo que del anterior.']},
{t:'La atención es estrecha',p:[
'Una persona concentrada en una tarea puede no ver algo grande y evidente si no lo espera. Se llama **ceguera por falta de atención**. Explica por qué un aviso en la esquina no lo lee nadie.',
'Para que algo destaque tiene que ser distinto de lo que lo rodea. Si hay cinco botones llamativos, ninguno lo es. Reserva el color fuerte para una sola acción por pantalla.']},
{t:'Elegir y apuntar cuesta tiempo',p:[
'La **ley de Hick** dice que decidir tarda más cuantas más opciones hay, pero el aumento es logarítmico: pasar de 2 a 4 pesa tanto como pasar de 8 a 16. Se cumple con opciones conocidas e igual de probables. Si hay que leerlas una a una, el tiempo crece en proporción a su número.',
'La **ley de Fitts** dice que alcanzar un objetivo tarda más si está lejos o es pequeño. Por eso un botón principal grande y cerca del último campo funciona mejor que un enlace diminuto en la otra punta.']},
{t:'Reconocer es más fácil que recordar',p:[
'La memoria de trabajo guarda pocas cosas a la vez. El famoso «siete más o menos dos» se midió con listas cortas de números o palabras, y trabajos posteriores bajan la cifra a unos cuatro grupos.',
'No significa que un menú deba tener siete opciones: el menú está a la vista y no hay que memorizarlo. Significa que no debes pedir a nadie que recuerde un código de una pantalla para escribirlo en la siguiente.']},
{t:'Lo que ya se sabe',p:[
'Quien llega a tu web ha pasado mucho más tiempo en otras. Espera el carrito arriba a la derecha y el logotipo enlazado al inicio. Romper una costumbre tiene un precio, así que hazlo solo si ganas algo claro.']}
],
formal:[
{n:'Ley de Fitts',f:'T = a + b · log_{2}(D/W + 1)',d:'D es la distancia al centro del objetivo y W su anchura en la dirección del movimiento. a y b se miden para cada dispositivo.'},
{n:'Índice de dificultad',f:'ID = log_{2}(D/W + 1) bits',d:'Un bit más por cada vez que se duplica D/W + 1.'},
{n:'Ley de Hick',f:'T = a + b · log_{2}(n + 1)',d:'n son las opciones igual de probables.'},
{n:'Búsqueda leyendo una a una',f:'T ≈ t_{leer} · (n + 1)/2',d:'De media se encuentra a mitad de una lista sin ordenar.'}],
ejemplo:{t:'Dos sitios para el botón Guardar',p:[
'Suponemos a = 0,1 s y b = 0,15 s por bit, valores inventados pero razonables para un ratón. Comparamos cuatro diseños.'],
traza:{cab:['Diseño','D','W','ID','Tiempo'],filas:[['Pequeño y lejos','620 px','20 px','5,00 bits','0,85 s'],['Grande y lejos','620 px','124 px','2,58 bits','0,49 s'],['Pequeño y cerca','140 px','20 px','3,00 bits','0,55 s'],['Grande y cerca','140 px','140 px','1,00 bits','0,25 s']]},
fin:['Agrandar y acercar ayudan por separado y juntos aún más. Medio segundo parece poco. En un programa que alguien usa 300 veces al día son tres minutos diarios, y los objetivos pequeños además provocan fallos.']},
codigo:[{t:'Hick frente a leer una lista',p:['Compara el tiempo de elegir entre opciones conocidas con el de recorrer una lista desordenada. Las constantes son ilustrativas.'],
src:String.raw`import math

def hick(n, a=0.2, b=0.15):
    return a + b * math.log(n + 1, 2)

def leer(n, por_opcion=0.24):
    return por_opcion * (n + 1) / 2

print("opciones  conocidas  leyendo")
for n in [1, 3, 7, 15, 31, 63]:
    print(f"{n:8d} {hick(n):9.2f}s {leer(n):7.2f}s")

# Un menu de 64 opciones o dos niveles de 8
plano = leer(64)
dos_niveles = 2 * leer(8) + 0.4   # 0,4 s de abrir el segundo nivel
print(f"64 en una lista: {plano:.2f}s   8 y 8: {dos_niveles:.2f}s")`,
observa:['Leer una lista crece mucho más deprisa que elegir entre opciones conocidas. Agrupar en dos niveles ayuda, siempre que la persona acierte con el grupo. Si se equivoca tiene que volver, y eso no está en la cuenta.']}],
ejercicios:[
{p:'Un botón mide 40 px de ancho y está a 600 px. ¿Cuál es su índice de dificultad en bits?',r:4,u:'bits',pista:'log_{2}(600/40 + 1).',sol:'600/40 + 1 = 16, y log_{2} 16 = 4.',py:'import math\nprint(math.log2(600/40+1))'},
{p:'Con a = 0,1 s y b = 0,2 s por bit, ¿cuánto se tarda en alcanzar un objetivo de ID 3?',r:.7,tol:.001,u:'s',pista:'a + b · ID.',sol:'0,1 + 0,2 × 3 = 0,7 s.',py:'print(0.1+0.2*3)'},
{p:'Con a = 0,2 s y b = 0,15 s, ¿cuántos segundos añade pasar de 7 a 15 opciones conocidas según Hick?',r:.15,tol:.001,u:'s',pista:'log_{2} 8 y log_{2} 16.',sol:'Pasa de 3 a 4 bits, así que añade un b: 0,15 s.',py:'import math\nprint(0.15*(math.log2(16)-math.log2(8)))'}],
reto:{t:'Agrupar por proximidad',p:['Completa `grupos(posiciones, hueco)`. Recibe posiciones verticales ordenadas y devuelve una lista de grupos. Un elemento empieza grupo nuevo si su distancia al anterior es **mayor** que `hueco`.','Es lo que hace tu ojo con un formulario.'],
plantilla:String.raw`def grupos(posiciones, hueco):
    resultado = []
    # Recorre y decide si abre grupo
    return [posiciones, resultado]`,
solucion:String.raw`def grupos(posiciones, hueco):
    resultado = []
    for p in posiciones:
        if resultado and p - resultado[-1][-1] <= hueco:
            resultado[-1].append(p)
        else:
            resultado.append([p])
    return resultado`,
casos:[['grupos([0, 10, 50, 60], 20)','[[0, 10], [50, 60]]'],['grupos([0, 20, 40], 20)','[[0, 20, 40]]'],['grupos([0, 21], 20)','[[0], [21]]'],['grupos([], 5)','[]'],['grupos([7], 5)','[[7]]']],
comentario:'Se compara con el último del grupo, no con el primero. Así una columna larga con separación regular sigue siendo un solo grupo.'},
practica:['Entorna los ojos o desenfoca una captura. Si no distingues los grupos ni la acción principal, el diseño depende de que alguien lo lea entero.','Coloca cada mensaje donde ya está mirando la persona: junto al botón que acaba de pulsar, no en la otra esquina.','Usa estas leyes para comparar dos diseños, no para predecir segundos exactos. Las constantes cambian con la persona, el dispositivo y la práctica.'],
errores:[
['Limitar todo a siete elementos','La cifra trata de recordar, no de ver. Una lista larga, visible y ordenada puede ser perfecta.'],
['Destacar todo','El contraste es relativo. Al subir el volumen de todo vuelves al punto de partida.'],
['Separar por igual todos los elementos','El espacio también informa. Usa menos dentro del grupo y más entre grupos.'],
['Esconder opciones para que haya menos','Si la persona las necesita, ahora además tiene que encontrarlas.']],
test:[
['¿Qué une una etiqueta con su campo de la forma más simple?',['Acercarlos más que al resto','Ponerles el mismo color','Separarlos con una línea'],0,'La proximidad crea el grupo sin añadir nada.'],
['Según Fitts, ¿qué reduce el tiempo de llegar a un botón?',['Hacerlo más ancho o acercarlo','Darle más contraste','Quitar los botones vecinos'],0,'Solo cuentan la distancia y el tamaño.'],
['¿Cuándo se aplica bien la ley de Hick?',['Con opciones conocidas e igual de probables','Al buscar en una lista desordenada','Al escribir texto libre'],0,'Si hay que leer una a una, el tiempo crece de forma lineal.'],
['¿Por qué no se ve un aviso grande en una esquina?',['La atención está en otra tarea y no se espera','El ojo no percibe nada que quede lejos del centro','Los avisos solo se ven si son rojos'],0,'Es la ceguera por falta de atención.'],
['¿Qué exige más memoria?',['Copiar a mano un código de la pantalla anterior','Reconocer una opción en un menú visible','Elegir entre dos botones con nombre'],0,'Obliga a retener el dato mientras cambia la pantalla.']],
fuentes:[['Laws of UX · Catálogo de principios con sus referencias (inglés)','https://lawsofux.com/'],['Nielsen Norman Group · 10 Usability Heuristics for User Interface Design (inglés)','https://www.nngroup.com/articles/ten-usability-heuristics/']]
})

ampliar('28.02',{
minutos:60,
clave:'Investigar con usuarios es sustituir suposiciones por observaciones antes de construir. Se elige el método según la pregunta: hablar y observar explican por qué ocurre algo, y contar dice con qué frecuencia. Unas pocas conversaciones bien hechas evitan meses en la dirección equivocada.',
objetivos:['Elegir un método según la pregunta.','Escribir preguntas que no empujen la respuesta.','Reclutar a las personas adecuadas.','Convertir notas en hallazgos con pruebas.'],
requiere:['28.01'],
abre:['28.03','28.09','29.06'],
desarrollo:[
{t:'Primero, la pregunta',p:[
'Una biblioteca quiere una aplicación porque «la gente ya no reserva libros». ¿No saben que se puede? ¿La web es incómoda? ¿El libro que buscan nunca está? Cada causa lleva a un producto distinto, y adivinar sale caro.',
'Escribe qué decisión depende de la investigación. Si ninguna respuesta posible cambiaría lo que vas a hacer, no hace falta investigar.']},
{t:'Elegir el método',p:[
{tabla:{cab:['Quieres saber','Método','Personas'],filas:[['Por qué y cómo hacen algo','Entrevista u observación','5 a 10 por perfil'],['Si entienden tu diseño','Prueba de usabilidad','Unas 5 por ronda'],['Cuántas hacen algo','Encuesta o datos de uso','Cientos'],['Qué versión funciona mejor','Experimento A/B','Miles']],pie:'Son órdenes de magnitud, no reglas.'}},
'Los métodos **cualitativos** descubren problemas y motivos. Los **cuantitativos** miden su tamaño. Suele convenir empezar por los primeros: no puedes preguntar en una encuesta por algo que no se te ha ocurrido.']},
{t:'Preguntar sin empujar',p:[
'«¿Te gustaría reservar desde el móvil?» recibe un sí de cortesía. Pregunta por hechos recientes: «Cuéntame la última vez que quisiste un libro. ¿Qué hiciste primero?».',
{lista:['Preguntas abiertas: cómo, qué, cuéntame.','Una sola cosa por pregunta.','Pasado concreto antes que futuro imaginado.','Silencio después de la respuesta. A menudo lo mejor llega entonces.']}]},
{t:'A quién y con qué permiso',p:[
'Busca personas que hayan vivido la situación, no a tus amigos ni a quien ya domina el producto. Incluye a quien dejó de usarlo y a personas con discapacidad.',
'Explica para qué es, pide el consentimiento, avisa si grabas y deja claro que pueden parar. Las notas son datos personales: guarda lo mínimo y bórralo cuando no haga falta. Lo verás en [[29.03]].']},
{t:'De las notas al hallazgo',p:[
'Escribe cada observación en una nota: una frase, con quién la dijo o la hizo. Agrupa por parecido y pon nombre a cada grupo al final, no al principio.',
'Un buen **hallazgo** tiene tres partes: qué pasa, en cuántas personas lo viste y qué consecuencia tiene. «4 de 6 buscaron el libro en Google porque el buscador de la web exige el título exacto» se puede discutir y resolver.']}
],
formal:[
{n:'Probabilidad de observar un problema',f:'P = 1 − (1 − p)^n',d:'p es la proporción de personas a las que les pasa y n las que observas.'},
{n:'Personas necesarias',f:'n = ⌈ln(1 − P) / ln(1 − p)⌉',d:'Para ver al menos una vez algo de frecuencia p con probabilidad P.'},
{n:'Margen de error de una encuesta',f:'e ≈ 1,96 · √(p(1 − p)/n)',d:'Al 95 % y con muestra aleatoria. Una encuesta abierta en una web no lo es.'},
{n:'Hallazgo',f:'conducta + evidencia + consecuencia',d:'Sin evidencia es una opinión.'}],
ejemplo:{t:'Arreglar un guion de entrevista',p:['Estas preguntas estaban en el primer borrador para la biblioteca.'],
traza:{cab:['Borrador','Problema','Mejor'],filas:[['¿Te parece complicada la web?','Sugiere la respuesta','Enséñame cómo reservaste la última vez'],['¿Usarías una aplicación?','Pide adivinar el futuro','¿Qué haces cuando un libro no está?'],['¿Buscas y reservas a menudo?','Dos preguntas en una','¿Cuándo buscaste uno por última vez?'],['¿Por qué no usas el filtro?','Suena a reproche','¿Qué esperabas encontrar aquí?']]},
fin:['La versión buena pide historias y demostraciones. Una persona que dice «reservo siempre por la web» y luego no encuentra el botón te enseña más con las manos que con las palabras.']},
codigo:[{t:'¿A cuántas personas hace falta ver?',p:['Calcula la probabilidad de observar al menos una vez problemas de distinta frecuencia.'],
src:String.raw`import math

def ver(p, n):
    return 1 - (1 - p) ** n

def necesarias(p, objetivo):
    return math.ceil(math.log(1 - objetivo) / math.log(1 - p))

print("frecuencia    3      5      10     n para el 90 %")
for p in [0.50, 0.31, 0.10, 0.02]:
    fila = "".join(f"{100 * ver(p, n):6.0f}%" for n in [3, 5, 10])
    print(f"{100 * p:6.0f} %  {fila}  {necesarias(p, 0.9):8d}")`,
observa:['Con cinco personas ves casi seguro lo que le ocurre a la mitad y casi nunca lo que le ocurre al 2 %. Una muestra pequeña sirve para encontrar problemas frecuentes, no para afirmar que no existen los raros.']}],
ejercicios:[
{p:'Un problema afecta al 40 % de las personas. Observas a 4. ¿Con qué probabilidad lo ves al menos una vez? Responde en %, con un decimal.',r:87,tol:.1,u:'%',pista:'1 − 0,6^{4}.',sol:'0,6^{4} = 0,1296. 1 − 0,1296 = 0,8704, el 87,0 %.',py:'print(round(100*(1-0.6**4),1))'},
{p:'¿Cuántas personas hacen falta para tener al menos un 95 % de probabilidad de ver algo que le pasa al 25 %?',r:11,u:'personas',pista:'ln 0,05 / ln 0,75 y redondea hacia arriba.',sol:'2,996/0,288 = 10,4, así que 11.',py:'import math\nprint(math.ceil(math.log(0.05)/math.log(0.75)))'},
{p:'En una muestra aleatoria de 400 personas, el 50 % usa el móvil para reservar. ¿Cuál es el margen de error al 95 %, en puntos porcentuales?',r:4.9,tol:.05,u:'puntos',pista:'1,96 · √(0,25/400).',sol:'√0,000625 = 0,025, por 1,96 da 0,049: 4,9 puntos.',py:'print(196*(0.25/400)**0.5)'}],
reto:{t:'Contar hallazgos con evidencia',p:['Completa `hallazgos(notas, minimo)`. Cada nota es `(persona, tema)`. Devuelve una lista de pares `(tema, personas distintas)` con los temas vistos en al menos `minimo` personas.','Ordena de más a menos personas y, si empatan, por nombre del tema. Una persona que repite el tema cinco veces cuenta una.'],
plantilla:String.raw`def hallazgos(notas, minimo):
    # Agrupa las personas de cada tema
    return None`,
solucion:String.raw`def hallazgos(notas, minimo):
    temas = {}
    for persona, tema in notas:
        temas.setdefault(tema, set()).add(persona)
    lista = [(t, len(p)) for t, p in temas.items() if len(p) >= minimo]
    return sorted(lista, key=lambda x: (-x[1], x[0]))`,
casos:[['hallazgos([("ana","busca"),("ana","busca"),("leo","busca"),("leo","aviso")], 1)',"[('busca', 2), ('aviso', 1)]"],['hallazgos([("ana","x"),("ana","x")], 2)','[]'],['hallazgos([], 1)','[]'],['hallazgos([("a","z"),("b","c")], 1)',"[('c', 1), ('z', 1)]"]],
comentario:'Contar menciones en lugar de personas hace que quien más habla decida el producto.'},
practica:['Ensaya la entrevista con alguien del equipo. Descubrirás preguntas confusas y que siempre dura más de lo previsto.','Ve con otra persona: una conversa y otra anota. Comparad notas al terminar, antes de que se enfríen.','Trae a la persona que decide a ver dos sesiones. Observar a alguien atascarse convence más que un informe.','Cuando compartas resultados, separa lo que viste de lo que interpretas. «Volvió atrás tres veces» es un hecho. «Estaba perdido» es tu lectura, y puede haber otra.'],
errores:[
['Preguntar qué quieren y construirlo','La gente conoce sus problemas mejor que las soluciones. Investiga lo primero y diseña lo segundo.'],
['Convertir 3 de 5 en un 60 % de los clientes','Con cinco personas el margen es enorme. Di «3 de 5» y no des porcentajes.'],
['Entrevistar solo a clientes contentos','Los problemas graves están en quienes se fueron.'],
['Defender el diseño durante la sesión','Si explicas cómo se usa, dejas de ver que no se entiende.']],
test:[
['Quieres saber por qué se abandona un formulario. ¿Qué método va primero?',['Observar y entrevistar a unas pocas personas','Enviar una encuesta cerrada a miles','Hacer un experimento A/B'],0,'Todavía no conoces las causas posibles.'],
['¿Cuál de estas preguntas es mejor?',['Cuéntame la última vez que reservaste','¿Verdad que reservar te resulta fácil?','¿Pagarías por reservar antes?'],0,'Pide un hecho reciente y no sugiere nada.'],
['De 5 personas, ninguna tuvo un problema. ¿Qué concluyes?',['Que probablemente no es muy frecuente','Que el problema no existe en el producto','Que afecta a menos del 1 % de los clientes'],0,'Un problema raro pasa inadvertido en muestras pequeñas.'],
['¿Qué contiene un buen hallazgo?',['Conducta, evidencia y consecuencia','Opinión, nota y propuesta de diseño','Las funciones más pedidas'],0,'Así se puede comprobar y priorizar.'],
['¿Qué haces con las grabaciones?',['Pedir permiso antes y borrarlas cuando no hagan falta','Guardarlas por si sirven en otro estudio','Compartirlas con toda la empresa'],0,'Son datos personales.']],
fuentes:[['GOV.UK Service Manual · Using in-depth interviews (inglés)','https://www.gov.uk/service-manual/user-research/using-in-depth-interviews'],['Nielsen Norman Group · When to Use Which User-Experience Research Methods (inglés)','https://www.nngroup.com/articles/which-ux-research-methods/']]
})

ampliar('28.03',{
minutos:55,
clave:'Los datos de la investigación se olvidan si nadie los usa. Personas, escenarios y mapas de recorrido los resumen en una forma que ayuda a decidir. Funcionan cuando nacen de observaciones reales y contestan una pregunta de diseño concreta.',
objetivos:['Construir una persona a partir de datos.','Escribir un escenario sin describir la solución.','Dibujar un mapa de recorrido y leer sus puntos bajos.','Detectar una persona inventada.'],
requiere:['28.02'],
abre:['28.04','28.05','29.06'],
desarrollo:[
{t:'Para qué sirven',p:[
'Has hablado con doce usuarios de la biblioteca. En la reunión siguiente alguien dice «el usuario quiere más filtros» y otro «el usuario quiere menos cosas». Cada uno piensa en alguien distinto, a veces en sí mismo.',
'Una **persona** es un personaje que resume a un grupo real de usuarios con objetivos y conductas parecidos. Permite decir «esto ayuda a Carmen, pero complica a Iván» y discutir sobre algo concreto.']},
{t:'Qué lleva una persona',p:[
{lista:['Qué intenta conseguir y por qué.','Cómo lo hace ahora y con qué herramientas.','Qué le frena.','En qué contexto: prisa, móvil, ruido, ayuda de otra persona.','De cuántas entrevistas sale.']},
'La edad, la foto y la afición al yoga solo entran si cambian el diseño. Agrupa por conducta: dos personas de 25 y 70 años que reservan igual pertenecen al mismo grupo. Tres o cuatro suelen bastar, y una debe ser la principal.']},
{t:'El escenario',p:[
'Un **escenario** cuenta una situación con principio y final, sin nombrar botones: «Carmen sale de clase con diez minutos. Quiere saber si la novela del trabajo está en la biblioteca antes de cruzar la ciudad».',
'Al no describir la pantalla, deja abiertas varias soluciones: un buscador, un aviso o un mensaje. También te da una prueba lista: ¿puede Carmen resolverlo en diez minutos con nuestro prototipo?']},
{t:'El mapa de recorrido',p:[
'El **mapa de recorrido** pone en una línea de tiempo lo que hace, piensa y siente una persona para lograr un objetivo. Elige una sola persona y un solo escenario por mapa.',
{pasos:[['Fases','Enterarse, buscar, reservar, recoger, devolver.'],['Acciones y canales','Qué hace en cada fase y dónde: web, teléfono, mostrador.'],['Emoción','Una línea que sube y baja, apoyada en citas.'],['Oportunidades','Qué cambiar, quién se encarga y cómo se sabrá.']]},
'El valor aparece entre canales. Cada departamento cree que su parte funciona, pero la persona sufre el hueco: la web dice «disponible» y en el mostrador no lo encuentran.']},
{t:'Tareas por hacer',p:[
'Otra forma de resumir es el **trabajo por hacer**: «Cuando [situación], quiero [acción], para [resultado]». Encaja si los usuarios son muy variados pero comparten el momento. Puedes combinarlo con personas.']}
],
formal:[
{n:'Persona',f:'objetivos + conductas + contexto + origen de los datos',d:'Representa a un grupo, no a un individuo ni a la media.'},
{n:'Trabajo por hacer',f:'cuando S, quiero A, para R',d:'S es la situación, A lo que se intenta y R el beneficio.'},
{n:'Distancia entre conductas',f:'d(x, y) = Σ_{i} |x_{i} − y_{i}|',d:'Con respuestas en la misma escala, agrupa a quienes tienen poca distancia.'},
{n:'Punto de dolor prioritario',f:'gravedad × personas afectadas',d:'Ordena las oportunidades. No sustituye a hablarlo.'}],
ejemplo:{t:'El recorrido de Carmen',p:['Emoción de 1, muy mala, a 5, muy buena, según lo que contaron seis personas con su mismo patrón.'],
traza:{cab:['Fase','Qué hace','Emoción','Qué dijo'],filas:[['Enterarse','Recibe la lista de lecturas','3','«Seguro que está todo cogido»'],['Buscar','Escribe el título en la web','2','«Si pongo un acento mal, no sale»'],['Reservar','Pulsa Reservar','4','«Vale, hecho»'],['Recoger','Va y aún no está listo','1','«Podían haberme avisado»'],['Devolver','Lo deja en el buzón','4','«Rápido»']]},
fin:['El punto más bajo no está en la web sino en la recogida. Rediseñar el buscador ayudaría, pero un mensaje «ya puedes recogerlo» arregla el peor momento. Sin el mapa, el equipo web no lo habría visto.']},
codigo:[{t:'Agrupar entrevistados por conducta',p:['Cada persona responde de 1 a 5 a cuatro conductas: visitas, uso del móvil, planificación y necesidad de ayuda. Se une a quien esté cerca del primer miembro del grupo.'],
src:String.raw`gente = {
    "P1": [5, 5, 1, 1], "P2": [4, 5, 2, 1], "P3": [5, 4, 1, 2],
    "P4": [2, 1, 5, 4], "P5": [1, 2, 5, 5], "P6": [2, 5, 5, 1],
}
edades = {"P1": 19, "P2": 61, "P3": 34, "P4": 68, "P5": 24, "P6": 40}

def distancia(a, b):
    return sum(abs(x - y) for x, y in zip(a, b))

grupos = []
for nombre, datos in gente.items():
    for g in grupos:
        if distancia(gente[g[0]], datos) <= 4:
            g.append(nombre)
            break
    else:
        grupos.append([nombre])

for g in grupos:
    medias = [sum(gente[p][i] for p in g) / len(g) for i in range(4)]
    print(g, "conducta", " ".join(f"{m:.1f}" for m in medias),
          "edades", [edades[p] for p in g])`,
observa:['Los grupos mezclan edades muy distintas porque se forman por conducta. P6 queda solo: con un caso no se crea una persona, pero sí conviene buscar a más gente parecida. Cambia el umbral de 4 a 7 y P6 acabará en el primer grupo, aunque planifica al revés que ellos.']}],
ejercicios:[
{p:'Dos entrevistados responden [4, 2, 5] y [1, 3, 5]. ¿Qué distancia de conducta hay?',r:4,u:'',pista:'Suma las diferencias sin signo.',sol:'3 + 1 + 0 = 4.',py:'print(sum(abs(a-b) for a,b in zip([4,2,5],[1,3,5])))'},
{p:'El problema A tiene gravedad 4 y afecta a 3 de 12 personas. El B tiene gravedad 2 y afecta a 9. ¿Qué prioridad, gravedad por personas, tiene el mayor?',r:18,u:'puntos',pista:'Calcula los dos productos.',sol:'A da 12 y B da 18. B va primero, salvo que A impida terminar la tarea.',py:'print(max(4*3,2*9))'},
{p:'Un recorrido tiene emociones 3, 2, 4, 1 y 4. ¿Cuál es la mayor caída entre dos fases seguidas?',r:3,u:'puntos',pista:'Resta cada fase a la anterior.',sol:'De 4 a 1 caen 3 puntos.',py:'e=[3,2,4,1,4]\nprint(max(a-b for a,b in zip(e,e[1:])))'}],
reto:{t:'Encontrar el peor momento',p:['Completa `peor(recorrido)`. Recibe pares `(fase, emociones)`, donde `emociones` es la lista de notas de varias personas. Devuelve la fase con la media más baja.','Si empatan, gana la que aparece antes. Ignora las fases sin notas y devuelve `None` si no queda ninguna.'],
plantilla:String.raw`def peor(recorrido):
    # Calcula la media de cada fase
    return ""`,
solucion:String.raw`def peor(recorrido):
    mejor, minimo = None, None
    for fase, notas in recorrido:
        if not notas:
            continue
        media = sum(notas) / len(notas)
        if minimo is None or media < minimo:
            mejor, minimo = fase, media
    return mejor`,
casos:[['peor([("buscar", [2, 3]), ("recoger", [1, 1, 2]), ("devolver", [4])])',"'recoger'"],['peor([("a", [2]), ("b", [2])])',"'a'"],['peor([("a", []), ("b", [5])])',"'b'"],['peor([])','None']],
comentario:'La media esconde desacuerdos. Si una fase tiene unos y cincos, probablemente estás mezclando dos personas distintas.'},
practica:['Pon en cada persona una línea que diga «basada en 6 entrevistas de marzo». Quien la lea sabrá cuánto fiarse y cuándo caduca.','Úsala en las discusiones y en los criterios de aceptación. Una lámina que nadie nombra en un mes no está sirviendo.','Haz el mapa con gente de varios departamentos en la misma sala. La conversación vale más que el dibujo final.'],
errores:[
['Inventar personas en una reunión','Documentan prejuicios con foto. Si no hay datos, llámalas hipótesis y ve a comprobarlas.'],
['Llenarlas de datos demográficos','Nadie diseña mejor por saber que tiene un gato. Deja lo que cambia decisiones.'],
['Escribir la solución en el escenario','«Pulsa el botón azul» cierra las opciones antes de pensar.'],
['Mezclar dos personas en un mapa','La línea de emoción pierde sentido. Haz dos mapas.']],
test:[
['¿Por qué se agrupa a los usuarios en personas?',['Por objetivos y conductas parecidos','Por edad, ciudad y nivel de estudios','Por el dispositivo que usan'],0,'Lo que hacen es lo que afecta al diseño.'],
['¿Cuál es un buen escenario?',['Carmen tiene diez minutos y quiere saber si hay un ejemplar','Carmen pulsa el menú, elige Catálogo y escribe el título','Carmen ve una tabla con todos los ejemplares'],0,'Cuenta la situación sin fijar la interfaz.'],
['¿Dónde suelen aparecer los problemas en un mapa?',['En el paso de un canal a otro','En la primera pantalla que se ve','En el paso que dura más'],0,'Nadie se siente responsable de esos huecos.'],
['No tienes datos y haces una persona. ¿Qué es?',['Una hipótesis que hay que comprobar','Un hallazgo, si el equipo la acepta','Un perfil representativo'],0,'Puede orientar, pero dilo con claridad.'],
['¿Qué parte es el resultado en «Cuando salgo de clase, quiero ver si está el libro, para no hacer el viaje en balde»?',['No hacer el viaje en balde','Salir de clase a tiempo','Ver si está el libro'],0,'Es el beneficio que busca.']],
fuentes:[['Nielsen Norman Group · Journey Mapping 101 (inglés)','https://www.nngroup.com/articles/journey-mapping-101/'],['Nielsen Norman Group · Personas 101 (vídeo, inglés)','https://www.nngroup.com/videos/personas-101/']]
})

ampliar('28.04',{
minutos:60,
clave:'La arquitectura de la información decide cómo se agrupan, se nombran y se encuentran los contenidos. Se diseña con las palabras de quien busca, no con el organigrama de la empresa, y se puede probar antes de dibujar una sola pantalla.',
objetivos:['Separar contenido, organización, etiquetas y navegación.','Interpretar una ordenación de tarjetas.','Probar un árbol de menús.','Decidir entre anchura y profundidad.'],
requiere:['28.01','28.02','05.05'],
abre:['28.05','28.09'],
desarrollo:[
{t:'Encontrar es la mitad del trabajo',p:[
'Un ayuntamiento tiene 600 páginas ordenadas por departamento. Para empadronarte debes saber que lo lleva «Estadística». La información existe y está bien escrita, pero solo la encuentra quien ya conoce la casa por dentro.',
'La **arquitectura de la información** se ocupa de cuatro cosas: cómo se agrupan los contenidos, cómo se llaman, cómo se navega y cómo se busca.']},
{t:'Formas de organizar',p:[
{lista:['**Exactas:** por alfabeto, fecha o lugar. Van bien si ya sabes qué buscas.','**Por tema o tarea:** «Tráfico», «Pagar un recibo». Ayudan a explorar, pero siempre hay casos dudosos.','**Por público:** «Estudiantes», «Empresas». Solo si nadie duda de cuál es el suyo.','**Por facetas:** varios criterios a la vez, como talla, color y precio.']},
'Casi todo sitio mezcla varias. Lo importante es no mezclarlas en el mismo nivel de un menú.']},
{t:'Ordenar tarjetas',p:[
'En la **ordenación de tarjetas** escribes cada contenido en una tarjeta y pides a varias personas que las agrupen como les parezca. En la variante abierta también ponen nombre a los grupos.',
'Cuenta cuántas veces acaban juntas dos tarjetas. Los pares altos deben ir en el mismo sitio. Los pares a medias son contenidos que cada uno busca en un lugar distinto, y ahí conviene un enlace cruzado.',
'Nielsen propone unas 15 personas, bastantes más que en una prueba de usabilidad. El motivo es que aquí no buscas fallos, sino un patrón entre formas de pensar muy distintas. Escucha además lo que dicen al dudar: «esto lo pondría con los impuestos» vale más que la tarjeta colocada.']},
{t:'Probar el árbol',p:[
'La **prueba de árbol** hace el camino contrario. Enseñas solo los menús en texto y pides una tarea: «¿Dónde mirarías cómo cambiar de médico?». Mides cuántas aciertan y cuántas van directas, sin retroceder.',
'La tarjeta genera ideas y el árbol las evalúa. Como no hay diseño visual, si fallan sabes que la culpa es de los grupos o de los nombres.']},
{t:'Etiquetas, anchura y rastro',p:[
'Usa las palabras que escribe la gente en el buscador. «Bajas y altas» es claro dentro de la oficina y confuso fuera. Una etiqueta debe permitir predecir qué hay detrás.',
'Pocos niveles con más opciones suele funcionar mejor que muchos niveles con pocas, porque cada nivel es una ocasión de equivocarse. Y como mucha gente llega desde un buscador a una página interior, cada página debe decir dónde está con un título y una ruta de navegación.']}
],
formal:[
{n:'Coincidencia de dos tarjetas',f:'c(a, b) = personas que las juntan / total',d:'Va de 0 a 1. Es la base del análisis de tarjetas.'},
{n:'Hojas de un árbol',f:'hojas = b^d',d:'b opciones por nivel y d niveles.'},
{n:'Éxito al bajar niveles',f:'P = q_{1} · q_{2} · … · q_{d}',d:'q_{i} es la probabilidad de acertar en el nivel i sin retroceder.'},
{n:'Franqueza',f:'llegadas sin retroceder / intentos',d:'En inglés, directness. Baja cuando las etiquetas hacen dudar.'}],
ejemplo:{t:'¿Dónde va «Tarjeta sanitaria»?',p:['Veinte personas ordenaron tarjetas de una web municipal. Esta es la coincidencia de tres parejas y la decisión.'],
traza:{cab:['Pareja','Juntas','Coincidencia','Decisión'],filas:[['Padrón y Certificados','18 de 20','0,90','Mismo grupo'],['Tarjeta sanitaria y Salud','11 de 20','0,55','Grupo principal'],['Tarjeta sanitaria y Certificados','8 de 20','0,40','Enlace cruzado'],['Padrón y Deportes','0 de 20','0,00','Separados']]},
fin:['Después se probó el árbol con la tarea «necesitas renovar tu tarjeta sanitaria». Acertaron 17 de 20 y 14 fueron directas. El enlace cruzado recogió a dos de las que empezaron por Certificados.']},
codigo:[{t:'Matriz de coincidencias',p:['Cuatro personas agrupan seis contenidos. El programa cuenta las parejas y las lista de más a menos clara.'],
src:String.raw`from itertools import combinations
personas = [
    [["padron", "certificado"], ["piscina", "cursos"], ["multa", "recibo"]],
    [["padron", "certificado", "recibo"], ["piscina", "cursos"], ["multa"]],
    [["padron", "certificado"], ["piscina", "cursos"], ["multa", "recibo"]],
    [["padron", "multa", "recibo"], ["certificado", "cursos"], ["piscina"]],
]
juntas = {}
for grupos in personas:
    for g in grupos:
        for a, b in combinations(sorted(g), 2):
            juntas[(a, b)] = juntas.get((a, b), 0) + 1

for (a, b), n in sorted(juntas.items(), key=lambda x: (-x[1], x[0])):
    c = n / len(personas)
    nota = "mismo grupo" if c >= 0.7 else "dudoso" if c >= 0.4 else ""
    print(f"{a + ' + ' + b:24s} {c:.2f} {nota}")`,
observa:['Hay tres parejas claras, con 0,75. Pero ojo: recibo va con multa y la mitad de las veces también con padrón. Ese es el contenido que pide un enlace cruzado. Con cuatro personas cada opinión pesa un 25 %, así que esto es solo una muestra del método.']}],
ejercicios:[
{p:'De 15 personas, 12 pusieron juntas dos tarjetas. ¿Cuál es la coincidencia?',r:.8,tol:.001,u:'',pista:'12/15.',sol:'12/15 = 0,8. Van en el mismo grupo.',py:'print(12/15)'},
{p:'Un menú tiene 4 niveles con 5 opciones cada uno. ¿A cuántas páginas finales llega?',r:625,u:'páginas',pista:'b^{d}.',sol:'5^{4} = 625.',py:'print(5**4)'},
{p:'En cada nivel acierta el 90 %. ¿Qué porcentaje llega sin errores tras 4 niveles? Usa un decimal.',r:65.6,tol:.05,u:'%',pista:'0,9^{4}.',sol:'0,9^{4} = 0,6561. Con 2 niveles sería el 81 %, por eso la profundidad se paga.',py:'print(round(100*0.9**4,1))'}],
reto:{t:'Ruta de navegación',p:['Completa `ruta(arbol, destino)`. El árbol es un diccionario que asocia cada página con la lista de sus hijas, y la raíz es `"Inicio"`. Devuelve la lista de páginas desde `"Inicio"` hasta el destino, o `None` si no está.'],
plantilla:String.raw`def ruta(arbol, destino):
    camino = ["Inicio"]
    # Baja por las ramas
    return camino`,
solucion:String.raw`def ruta(arbol, destino):
    def bajar(pagina):
        if pagina == destino:
            return [pagina]
        for hija in arbol.get(pagina, []):
            resto = bajar(hija)
            if resto:
                return [pagina] + resto
        return None
    return bajar("Inicio")`,
casos:[['ruta({"Inicio": ["Salud", "Ocio"], "Ocio": ["Piscina"]}, "Piscina")',"['Inicio', 'Ocio', 'Piscina']"],['ruta({"Inicio": ["Salud"]}, "Inicio")',"['Inicio']"],['ruta({"Inicio": ["Salud"]}, "Multas")','None'],['ruta({"Inicio": ["A", "B"], "A": ["C"], "B": ["D"], "D": ["E"]}, "E")',"['Inicio', 'B', 'D', 'E']"]],
comentario:'Es una búsqueda en profundidad como la de los árboles. En una web real cada página guarda su padre y la ruta se obtiene subiendo.'},
practica:['Empieza por un inventario: una fila por página con título, visitas, fecha y responsable. Muchas veces la mejor mejora es borrar.','Mira los registros del buscador interno. Las búsquedas sin resultado son un regalo: te dicen qué falta o qué palabra no usas.','Si cambias direcciones, redirige las antiguas. Los marcadores y enlaces ajenos siguen apuntando allí.','Revisa el árbol cada cierto tiempo. Los sitios crecen añadiendo páginas donde hay hueco, y en dos años el menú deja de parecerse a lo que probaste. Poner a una persona responsable de aprobar entradas nuevas en el menú evita casi todo el desorden.'],
errores:[
['Copiar el organigrama','La persona no sabe ni quiere saber qué departamento lo lleva, y además los departamentos cambian de nombre más que las necesidades.'],
['Crear un cajón llamado Otros','Es la señal de que faltan grupos o sobran contenidos.'],
['Fiarlo todo al buscador','Mucha gente no sabe qué palabra poner hasta que ve las opciones.'],
['Aplicar una regla fija de tres clics','Importa que cada paso sea claro, no el número exacto.']],
test:[
['¿Qué método sirve para descubrir agrupaciones?',['La ordenación de tarjetas','La prueba de árbol','El análisis de los clics'],0,'Genera propuestas a partir de cómo piensa la gente.'],
['¿Y para comprobar un menú ya decidido?',['La prueba de árbol','La entrevista abierta','El mapa de recorrido'],0,'Mide si encuentran cosas usando solo los nombres.'],
['Un contenido se reparte a medias entre dos grupos. ¿Qué haces?',['Elegir uno y enlazarlo desde el otro','Crear un grupo llamado Varios','Dejarlo en el que tenga más votos'],0,'Así lo encuentra quien piense de cualquiera de las dos formas.'],
['¿Qué problema tiene un menú muy profundo?',['Los errores de cada nivel se acumulan','Cada nivel muestra demasiadas opciones','No se puede volver atrás'],0,'Las probabilidades de acierto se multiplican.'],
['¿De dónde sacas buenas etiquetas?',['De las palabras que usa la gente al buscar','De los nombres de cada departamento','De los menús de la competencia'],0,'Deben ser predecibles para quien llega de fuera.']],
fuentes:[['Nielsen Norman Group · Tree Testing (inglés)','https://www.nngroup.com/articles/tree-testing/'],['Nielsen Norman Group · Card Sorting: How Many Users to Test (inglés)','https://www.nngroup.com/articles/card-sorting-how-many-users-to-test/'],['Nielsen Norman Group · Information Architecture: Study Guide (inglés)','https://www.nngroup.com/articles/ia-study-guide/']]
})

ampliar('28.05',{
minutos:55,
clave:'Un prototipo es una pregunta hecha objeto. Se dibuja lo justo para poder responderla: un boceto para explorar ideas, un wireframe para ordenar la pantalla y algo interactivo para probar el flujo. Cuanto antes falle una idea, menos cuesta.',
objetivos:['Elegir la fidelidad según la pregunta.','Recorrer un flujo buscando callejones sin salida.','Preparar un prototipo para una prueba.','Decidir cuándo tirar lo hecho.'],
requiere:['28.03','28.04'],
abre:['28.06','28.09','29.07'],
desarrollo:[
{t:'Equivocarse barato',p:[
'Un equipo pasa seis semanas programando una reserva en cinco pasos. En la primera prueba nadie entiende el paso dos. Con papel y rotulador lo habrían visto la primera tarde.',
'Un **prototipo** no es una versión pequeña del producto. Es lo mínimo que te permite aprender algo. Por eso empieza escribiendo la pregunta: ¿entienden que pueden reservar un libro prestado?',
'La pregunta también te dice cuándo parar. Si solo dudas del nombre de un botón, no necesitas dibujar el proceso de pago. Y si la duda es si alguien pagaría por esto, quizá baste una página que lo explique y un formulario de interés.']},
{t:'Tres niveles de detalle',p:[
{tabla:{cab:['','Boceto','Wireframe','Prototipo interactivo'],filas:[['Se hace en','Minutos','Una hora','Horas o días'],['Sirve para','Explorar ideas','Decidir contenido y orden','Probar un flujo'],['No contesta','Si se entiende','Si gusta el aspecto','Si aguanta la carga']]}},
'Un **wireframe** es un plano de la pantalla: cajas, textos y prioridades, sin color ni fotos. Usa textos reales. El relleno en latín esconde que el título verdadero ocupa tres líneas.']},
{t:'Primero muchas, luego una',p:[
'Dibuja seis versiones distintas en ocho minutos antes de pulir ninguna. Las dos primeras suelen ser lo que ya conocías. Comparar opciones también hace más fácil la crítica: se habla de las ideas y no de tu dibujo.',
'Lo tosco tiene una ventaja. Ante un acabado perfecto la gente comenta el tono de azul. Ante un boceto se atreve a decir que falta un paso.']},
{t:'El flujo es un grafo',p:[
'Cada pantalla es un vértice y cada acción una arista. Así puedes comprobar cosas antes de la prueba: que se llega a todas las pantallas, que ninguna es un callejón y cuántos pasos exige la tarea principal.',
{figura:`<svg viewBox="0 0 560 190" role="img" aria-label="Flujo de pantallas: Buscar, Ficha, Reservar y Hecho; desde Ficha también Agotado y Aviso"><defs><marker id="f2805" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#0e6e62"/></marker><marker id="g2805" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#49645f"/></marker></defs><path d="M115 50H147" stroke="#0e6e62" stroke-width="3" marker-end="url(#f2805)"/><path d="M260 50H292" stroke="#0e6e62" stroke-width="3" marker-end="url(#f2805)"/><path d="M405 50H437" stroke="#0e6e62" stroke-width="3" marker-end="url(#f2805)"/><path d="M207 70V122" stroke="#49645f" stroke-width="2" marker-end="url(#g2805)"/><path d="M260 150H292" stroke="#49645f" stroke-width="2" marker-end="url(#g2805)"/><rect x="10" y="30" width="105" height="40" rx="8" fill="#10312b" stroke="#10312b" stroke-width="1.5"/><text x="62" y="55" text-anchor="middle" font-size="15" fill="#ffffff">Buscar</text><rect x="155" y="30" width="105" height="40" rx="8" fill="#10312b" stroke="#10312b" stroke-width="1.5"/><text x="207" y="55" text-anchor="middle" font-size="15" fill="#ffffff">Ficha</text><rect x="300" y="30" width="105" height="40" rx="8" fill="#10312b" stroke="#10312b" stroke-width="1.5"/><text x="352" y="55" text-anchor="middle" font-size="15" fill="#ffffff">Reservar</text><rect x="445" y="30" width="105" height="40" rx="8" fill="#10312b" stroke="#10312b" stroke-width="1.5"/><text x="497" y="55" text-anchor="middle" font-size="15" fill="#ffffff">Hecho</text><rect x="155" y="130" width="105" height="40" rx="8" fill="#ffffff" stroke="#10312b" stroke-width="1.5"/><text x="207" y="155" text-anchor="middle" font-size="15" fill="#10312b">Agotado</text><rect x="300" y="130" width="105" height="40" rx="8" fill="#ffffff" stroke="#10312b" stroke-width="1.5"/><text x="352" y="155" text-anchor="middle" font-size="15" fill="#10312b">Aviso</text></svg>`,pie:'El camino feliz está resaltado. De Aviso no sale ninguna flecha: hay que decidir a dónde va la persona después.'},
'Dibuja también los caminos tristes: no hay resultados, se corta la red, la sesión caduca.']},
{t:'De prototipo a producto',p:[
'El código de un prototipo suele ser malo a propósito. No tiene seguridad ni pruebas, así que lo normal es tirarlo y reescribir la idea. Lo que se conserva es lo aprendido.',
'Al entregarlo a quien programa, añade lo que el dibujo no dice: estados, tamaños, textos de error y comportamiento con teclado.']}
],
formal:[
{n:'Fidelidad',f:'visual, de contenido y de interacción',d:'Son tres ejes separados. Puedes tener textos reales en un dibujo feo.'},
{n:'Pantallas alcanzables',f:'R = vértices a los que hay camino desde el inicio',d:'Se obtiene con un recorrido del grafo.'},
{n:'Callejón',f:'vértice no final sin aristas de salida',d:'La persona solo puede cerrar o retroceder.'},
{n:'Coste esperado de una idea',f:'C_{proto} + P(funciona) · C_{construir}',d:'Sin prototipo se paga siempre la construcción, funcione o no.'}],
ejemplo:{t:'¿Merece la pena prototipar?',p:['Construir una función cuesta 20 días. Un prototipo con prueba cuesta 2 y detecta las malas ideas. Suponemos que siempre acierta, para simplificar.'],
traza:{cab:['Prob. de que funcione','Sin prototipo','Con prototipo','Diferencia'],filas:[['0,3','20 días','2 + 6 = 8 días','ahorra 12'],['0,5','20 días','2 + 10 = 12 días','ahorra 8'],['0,8','20 días','2 + 16 = 18 días','ahorra 2'],['0,95','20 días','2 + 19 = 21 días','pierde 1']]},
fin:['Cuanta más duda, más compensa. Si ya sabes casi seguro que funciona, porque copias un patrón conocido, constrúyelo. En la realidad la prueba también mejora las buenas ideas, así que la cuenta se queda corta.']},
codigo:[{t:'Revisar un flujo',p:['Recorre las pantallas desde el inicio y avisa de las inalcanzables y de los callejones.'],
src:String.raw`from collections import deque
flujo = {
    "buscar": ["ficha", "sin resultados"],
    "ficha": ["reservar", "agotado"],
    "reservar": ["hecho"],
    "agotado": ["aviso"],
    "aviso": [],
    "sin resultados": ["buscar"],
    "hecho": [],
    "ayuda": ["buscar"],
}
finales = ["hecho"]

pasos = {"buscar": 0}
cola = deque(["buscar"])
while cola:
    actual = cola.popleft()
    for s in flujo[actual]:
        if s not in pasos:
            pasos[s] = pasos[actual] + 1
            cola.append(s)

print("Pasos hasta hecho:", pasos["hecho"])
print("No se llega a:", [p for p in flujo if p not in pasos])
print("Callejones:", [p for p in flujo if not flujo[p] and p not in finales])`,
observa:['Encuentra dos olvidos muy comunes: una pantalla de ayuda que nadie enlaza y un aviso sin salida. Añade `"buscar"` a la lista de `aviso` y enlaza la ayuda desde `buscar`.']}],
ejercicios:[
{p:'Un prototipo cuesta 3 días y construir cuesta 25. La idea funciona con probabilidad 0,4. ¿Cuántos días cuesta de media con prototipo?',r:13,u:'días',pista:'3 + 0,4 × 25.',sol:'3 + 10 = 13 días, frente a 25 si se construye siempre.',py:'print(3+0.4*25)'},
{p:'Con los mismos costes, ¿a partir de qué probabilidad de éxito deja de compensar? Responde en %.',r:88,u:'%',pista:'Iguala 3 + 25p a 25.',sol:'25p = 22, p = 0,88.',py:'print(100*(25-3)/25)'},
{p:'Un flujo tiene 5 pasos y en cada uno abandona el 10 % de quienes llegan. ¿Qué porcentaje termina? Usa un decimal.',r:59,tol:.1,u:'%',pista:'0,9^{5}.',sol:'0,9^{5} = 0,5905. Quitar un paso subiría el total al 65,6 %.',py:'print(round(100*0.9**5,1))'}],
reto:{t:'Camino más corto entre pantallas',p:['Completa `pasos(flujo, inicio, fin)`. Devuelve el menor número de acciones para ir de una pantalla a otra, o `None` si no se puede. `flujo` asocia cada pantalla con la lista de siguientes.'],
plantilla:String.raw`def pasos(flujo, inicio, fin):
    # Recorre por niveles
    return -1`,
solucion:String.raw`def pasos(flujo, inicio, fin):
    vistos = {inicio: 0}
    cola = [inicio]
    for actual in cola:
        if actual == fin:
            return vistos[actual]
        for s in flujo.get(actual, []):
            if s not in vistos:
                vistos[s] = vistos[actual] + 1
                cola.append(s)
    return None`,
casos:[['pasos({"a": ["b", "c"], "b": ["d"], "c": ["d"], "d": []}, "a", "d")','2'],['pasos({"a": ["b"], "b": ["a"]}, "a", "a")','0'],['pasos({"a": ["b"], "b": ["a"], "c": []}, "a", "c")','None'],['pasos({"a": ["b", "d"], "b": ["c"], "c": ["d"]}, "a", "d")','1']],
comentario:'Es un recorrido en anchura. El bucle `for` sobre una lista que crece hace de cola.'},
practica:['Prueba en papel con alguien delante: tú haces de ordenador y cambias las hojas cuando pulsa. Funciona sorprendentemente bien.','Haz navegable solo el camino de la tarea que vas a probar. El resto puede ser una pantalla que diga «esto aún no está».','Si publicas un prototipo, protégelo con contraseña y avisa de que lo es. Alguien puede tomarlo por un servicio real y meter sus datos.','Guarda junto a cada prototipo una nota con la pregunta, la fecha y la respuesta que obtuviste. Dentro de seis meses alguien propondrá otra vez la misma idea, y podrás enseñarle qué pasó en lugar de repetir la prueba.'],
errores:[
['Empezar por el diseño final','Cuesta más cambiarlo y cuesta más criticarlo.'],
['Enamorarse de la primera idea','Obligarte a dibujar varias es la forma barata de evitarlo.'],
['Subir el prototipo a producción','Aprender rápido y aguantar usuarios reales son objetivos distintos.'],
['Dibujar solo el camino feliz','Los errores y los estados vacíos son donde más ayuda necesita la persona.']],
test:[
['¿Qué decides primero al hacer un prototipo?',['Qué quieres aprender','Qué programa usar','Qué pantallas dibujar'],0,'La pregunta fija el nivel de detalle.'],
['¿Qué ventaja tiene un boceto feo en una prueba?',['La gente critica la idea y no el acabado','La gente termina las tareas en menos tiempo','Se mide mejor el tiempo de cada tarea'],0,'Se percibe como algo que aún puede cambiar.'],
['¿Qué es un callejón en un flujo?',['Una pantalla no final de la que no se puede seguir','Una pantalla a la que no llega ningún camino','Una pantalla final que confirma la operación'],0,'Es un vértice sin salida.'],
['¿Cuándo aporta menos un prototipo?',['Cuando el patrón ya es conocido y funciona','Cuando construir el producto es muy caro','Cuando hay varias ideas en duda'],0,'Hay poco que aprender.'],
['¿Por qué usar textos reales en un wireframe?',['Muestran si el contenido cabe y se entiende','Hacen que el boceto parezca ya un producto real','Evitan tener que escribirlos después'],0,'El texto es una parte del diseño.']],
fuentes:[['GOV.UK Service Manual · Making prototypes (inglés)','https://www.gov.uk/service-manual/design/making-prototypes'],['GOV.UK · Using prototypes in user research (inglés)','https://userresearch.blog.gov.uk/2014/08/27/using-prototypes-in-user-research/']]
})

ampliar('28.06',{
minutos:65,
clave:'La jerarquía visual dice por dónde empezar sin explicarlo. Se construye con tamaño, peso, color y espacio, usados con pocas reglas constantes. El contraste no es cuestión de gusto: se calcula, tiene un mínimo y decide si alguien puede leerte.',
objetivos:['Crear una escala de tamaños y espacios.','Calcular el contraste entre dos colores.','Marcar prioridades con pocos recursos.','Evitar que el color sea la única señal.'],
requiere:['16.01','16.03','28.01'],
abre:['28.07','28.08'],
desarrollo:[
{t:'Qué se lee primero',p:[
'Una factura muestra veinte datos del mismo tamaño. La persona busca dos: cuánto y cuándo. Si el importe es grande y la fecha está al lado, tarda un segundo. Si no, tiene que leerlo todo.',
'La **jerarquía visual** ordena la mirada. Dispones de tamaño, grosor, color, posición y espacio alrededor. Con usar dos a la vez basta: un título grande y grueso no necesita además ser rojo.']},
{t:'La letra',p:[
'Una familia con varios grosores suele ser suficiente. Para texto seguido parte de 16 px o más, una línea de entre 45 y 75 caracteres y un interlineado cercano a 1,5 veces el tamaño. Son convenciones prudentes, no leyes.',
'En lugar de inventar cada tamaño, usa una **escala**: multiplica siempre por la misma razón. Con base 16 y razón 1,25 salen 16, 20, 25 y 31. Cuatro o cinco tamaños cubren casi cualquier pantalla y se distinguen bien entre sí.']},
{t:'El espacio',p:[
'Haz lo mismo con las separaciones: 4, 8, 16, 24, 32. El espacio dentro de un grupo debe ser menor que el que lo separa del siguiente. Es la proximidad de [[28.01]] convertida en números.',
'El hueco también da importancia. Un importe solo, rodeado de blanco, parece más relevante que otro mayor apretado entre líneas. Cuando algo no destaca lo suficiente, prueba primero a quitar lo que tiene alrededor.']},
{t:'El color',p:[
'Reparte los colores por función: neutros para textos y fondos, uno principal para la acción, y otros para éxito, aviso y error. Un color que significa «pulsable» no debe usarse como adorno.',
'Parte de la población distingue mal algunos colores, sobre todo rojo y verde. Acompaña el color con un texto, un icono o una forma. Prueba a mirar tu pantalla en blanco y negro.',
'Decide también la proporción. Una pauta clásica deja la mayor parte para el neutro, algo menos para el color secundario y muy poco para el de acción. Cuanto menos aparece un color, más fuerza tiene al aparecer.']},
{t:'El contraste se calcula',p:[
'Las pautas WCAG 2.2 piden, en su nivel AA, una razón de al menos **4,5:1** para el texto normal y **3:1** para el grande, que es el de 24 px o más, o unos 18,5 px en negrita. No se redondea: 4,48 no llega.',
'El texto de ejemplo dentro de un campo también cuenta. Un botón desactivado y un logotipo están exentos, aunque eso no los hace legibles.']}
],
formal:[
{n:'Canal lineal',f:'c ≤ 0,04045 → c/12,92; si no, ((c + 0,055)/1,055)^{2,4}',d:'c es el valor del canal entre 0 y 1.'},
{n:'Luminancia relativa',f:'L = 0,2126 R + 0,7152 G + 0,0722 B',d:'El verde pesa mucho más que el azul porque el ojo es más sensible a él.'},
{n:'Razón de contraste',f:'(L_{claro} + 0,05) / (L_{oscuro} + 0,05)',d:'Va de 1 a 21.'},
{n:'Escala tipográfica',f:'t_{n} = base · razón^n',d:'Con razones entre 1,2 y 1,33 la diferencia se nota sin exagerar.'}],
ejemplo:{t:'Grises y colores sobre blanco',p:['Calculamos la luminancia y el contraste de varios textos sobre un fondo blanco, con luminancia 1.'],
traza:{cab:['Color','Luminancia','Contraste','Texto normal'],filas:[['#000000','0','21,00','Sí'],['#767676','0,1812','4,54','Sí, por poco'],['#777777','0,1845','4,48','No'],['#999999','0,3185','2,85','No'],['#FFCC00','0,6445','1,51','No']]},
fin:['Un solo paso de gris separa cumplir de no cumplir, y a simple vista son iguales. El amarillo sobre blanco no se lee ni en grande. Con texto oscuro encima, en cambio, el mismo amarillo da un contraste de más de 9.']},
codigo:[{t:'Medir el contraste',p:['La fórmula de WCAG aplicada a la paleta de esta web.'],
src:String.raw`def luminancia(color):
    canales = []
    for i in (1, 3, 5):
        c = int(color[i:i + 2], 16) / 255
        canales.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    r, g, b = canales
    return 0.2126 * r + 0.7152 * g + 0.0722 * b

def contraste(a, b):
    claro, oscuro = sorted([luminancia(a), luminancia(b)], reverse=True)
    return (claro + 0.05) / (oscuro + 0.05)

parejas = [("verde", "#0e6e62", "#ffffff"), ("naranja", "#aa491d", "#ffffff"),
           ("gris claro", "#8fa8a0", "#ffffff"), ("gris claro", "#8fa8a0", "#10312b"),
           ("azul puro", "#0000ff", "#ffffff"), ("rojo puro", "#ff0000", "#ffffff")]
for nombre, texto, fondo in parejas:
    r = contraste(texto, fondo)
    nivel = "texto normal" if r >= 4.5 else "solo grande" if r >= 3 else "no sirve"
    print(f"{nombre:11s} sobre {fondo}  {r:5.2f}  {nivel}")`,
observa:['El mismo gris suspende sobre blanco y aprueba sobre verde oscuro: el contraste es de la pareja, no del color. El rojo puro no llega para texto normal. Prueba a oscurecerlo hasta que pase.']}],
ejercicios:[
{p:'Dos colores tienen luminancia 0,75 y 0,15. ¿Cuál es su razón de contraste?',r:4,tol:.001,u:': 1',pista:'Suma 0,05 a cada una.',sol:'0,80/0,20 = 4. Sirve para texto grande y no para el normal.',py:'print((0.75+0.05)/(0.15+0.05))'},
{p:'Sobre blanco, con luminancia 1, ¿cuál es la mayor luminancia que puede tener un texto normal para llegar a 4,5? Usa cuatro decimales.',r:.1833,tol:.0001,u:'',pista:'1,05/(L + 0,05) = 4,5.',sol:'L = 1,05/4,5 − 0,05 = 0,1833.',py:'print(round(1.05/4.5-0.05,4))'},
{p:'Una escala parte de 16 px con razón 1,5. ¿Cuántos píxeles tiene el segundo escalón por encima de la base?',r:36,u:'px',pista:'16 · 1,5^{2}.',sol:'16 × 2,25 = 36 px. Con esa razón los títulos crecen muy deprisa.',py:'print(16*1.5**2)'}],
reto:{t:'Elegir el color del texto',p:['Completa `mejor_texto(lum_fondo)`. Recibe la luminancia de un fondo y devuelve `"negro"` o `"blanco"`, el que dé más contraste. Si empatan, `"negro"`.','El negro tiene luminancia 0 y el blanco 1.'],
plantilla:String.raw`def mejor_texto(lum_fondo):
    # Calcula los dos contrastes
    return "gris"`,
solucion:String.raw`def mejor_texto(lum_fondo):
    con_negro = (lum_fondo + 0.05) / 0.05
    con_blanco = 1.05 / (lum_fondo + 0.05)
    return "negro" if con_negro >= con_blanco else "blanco"`,
casos:[['mejor_texto(1)',"'negro'"],['mejor_texto(0)',"'blanco'"],['mejor_texto(0.5)',"'negro'"],['mejor_texto(0.2)',"'negro'"],['mejor_texto(0.15)',"'blanco'"]],
comentario:'El cambio está en 0,179, muy por debajo de 0,5. Por eso mucha gente pone texto blanco sobre fondos medios que piden texto negro.'},
practica:['Diseña primero en blanco y negro. Si la jerarquía funciona sin color, el color la reforzará. Si no funciona, solo la tapará.','Comprueba el contraste también en los estados: al pasar el ratón, con el foco, en modo oscuro y sobre fotos.','Aumenta la letra del navegador al 200 %. Si los textos se cortan o se solapan, has fijado alturas que no debías.','Elige la letra con texto real de tu proyecto, con tildes, cifras y nombres largos. Comprueba que se distinguen la I mayúscula, la l minúscula y el 1, y que las cifras de una tabla quedan alineadas.'],
errores:[
['Usar gris muy claro por elegancia','Se ve bien en tu monitor y desaparece en un móvil al sol.'],
['Señalar un error solo en rojo','Añade un texto y un icono. Quien no distingue el rojo no verá nada.'],
['Centrar párrafos largos','El ojo no encuentra el inicio de cada línea. Alinea a la izquierda.'],
['Usar un tamaño distinto en cada pantalla','Sin escala, las diferencias parecen descuidos y no jerarquía.']],
test:[
['¿Qué contraste mínimo pide WCAG AA al texto normal?',['4,5:1','3:1','7:1'],0,'El 3:1 es para texto grande.'],
['Tu texto da 4,48:1. ¿Cumple?',['No, el valor no se redondea','Sí, porque se redondea a 4,5','Sí, si la letra es negra'],0,'El umbral es estricto.'],
['¿Qué ayuda más a ver dos grupos separados?',['Más espacio entre ellos que dentro','El mismo espacio en toda la página','Una letra distinta en cada uno'],0,'La proximidad actúa antes de leer.'],
['¿Por qué pesa tanto el verde en la luminancia?',['El ojo es más sensible a él','Las pantallas tienen solo verde','Es el color de los enlaces'],0,'Aporta más del 70 % del valor.'],
['¿Cómo marcas un campo erróneo?',['Con texto, icono y color','Con borde rojo y fondo rosa','Con un aviso al enviar'],0,'Dos señales que no dependan del color lo hacen accesible.']],
fuentes:[['W3C · Understanding SC 1.4.3: Contrast (Minimum) (inglés)','https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html'],['W3C · Web Content Accessibility Guidelines 2.2 (inglés)','https://www.w3.org/TR/WCAG22/']]
})

ampliar('28.07',{
minutos:60,
clave:'Un sistema de diseño reúne decisiones, componentes y normas para que muchas pantallas hechas por personas distintas parezcan un solo producto. Su pieza más pequeña es el token, un nombre para una decisión visual que se cambia en un único sitio.',
objetivos:['Distinguir tokens, componentes y patrones.','Organizar tokens por capas.','Definir los estados y límites de un componente.','Decidir qué entra en el sistema.'],
requiere:['16.08','28.06'],
abre:['28.08','28.10'],
desarrollo:[
{t:'El problema de los 37 azules',p:[
'Una empresa revisa su web y encuentra 37 azules y 14 botones distintos. Cada uno se creó con prisa y buena intención. Ahora cambiar la marca exige tocar cientos de archivos, y corregir un fallo de foco hay que hacerlo catorce veces.',
'Un **sistema de diseño** es el acuerdo que evita repetir decisiones. Incluye código, diseño y, sobre todo, normas de uso.',
'No es lo mismo que una guía de estilo en PDF. La guía cuenta cómo debería ser un botón. El sistema te da el botón ya hecho, probado y con una versión, y por eso se usa cuando hay prisa, que es casi siempre.']},
{t:'Tres niveles',p:[
{lista:['**Tokens:** decisiones con nombre, como `color.accion` o `espacio.2`.','**Componentes:** piezas reutilizables, como un botón o un campo.','**Patrones:** formas de resolver una tarea, como pedir una dirección o confirmar un borrado.']},
'Un componente sin patrón se usa mal. Dice cómo es una ventana emergente, pero no cuándo conviene evitarla.']},
{t:'Tokens por capas',p:[
'Los **tokens básicos** guardan valores: `azul.600` es `#1D4ED8`. Los **tokens de función** apuntan a ellos: `color.accion` es `{azul.600}`. Los componentes solo usan los segundos.',
'Así el modo oscuro cambia a qué apunta cada función sin tocar un solo botón. El nombre dice para qué sirve y no cómo es: `color.peligro` sigue siendo correcto si mañana es naranja.',
'Un grupo de la comunidad del W3C publicó en octubre de 2025 la primera versión estable de un formato JSON para compartirlos entre herramientas. Usa `$value` y `$type`, y las referencias van entre llaves. No es un estándar oficial del W3C.']},
{t:'Un componente completo',p:[
'Un botón no es un rectángulo con texto. Hay que decidir sus variantes, sus tamaños y sus estados: normal, con el ratón encima, con foco, pulsado, cargando y desactivado. También qué pasa con un texto largo y cómo lo anuncia un lector de pantalla.',
'Documenta cuándo usarlo y cuándo no. Una sola acción principal por pantalla es una regla del sistema, no del botón.']},
{t:'Mantenerlo vivo',p:[
'Es un producto cuyos usuarios son otros equipos. Necesita versiones, notas de cambios y un camino para proponer mejoras. Una regla útil: algo entra cuando ya se ha usado en tres sitios. Antes no sabes qué parte es común.',
'También hay que decidir quién manda. En un modelo **central** un equipo pequeño lo construye todo: es coherente, pero se convierte en cuello de botella. En uno **federado** cada equipo aporta piezas y un grupo las revisa: llega más lejos y pide más disciplina.']}
],
formal:[
{n:'Resolver una referencia',f:'valor(t) = t si es literal; valor(u) si t = {u}',d:'Si se vuelve a un token ya visitado hay un ciclo y es un error.'},
{n:'Combinaciones de un componente',f:'variantes × tamaños × estados × temas',d:'Crece muy deprisa. Cada opción añadida multiplica las pruebas.'},
{n:'Adopción',f:'usos del componente oficial / usos totales de esa pieza',d:'Mide si el sistema ayuda de verdad.'},
{n:'Versión',f:'mayor.menor.parche',d:'Quitar o renombrar una propiedad exige subir la versión mayor.'}],
ejemplo:{t:'Del token al botón en dos temas',p:['El botón principal usa `accion.fondo` y `accion.texto`. Solo cambia la capa del medio.'],
traza:{cab:['Token de función','Tema claro','Tema oscuro'],filas:[['accion.fondo','{verde.700} → #0E6E62','{verde.200} → #A7D8CF'],['accion.texto','{blanco} → #FFFFFF','{verde.900} → #10312B'],['pagina.fondo','{blanco} → #FFFFFF','{verde.900} → #10312B']]},
fin:['El código del botón es idéntico en los dos temas. Fíjate en que no basta con invertir: en el tema oscuro el fondo del botón se aclara y su texto se oscurece para conservar el contraste. Hay que calcularlo otra vez con [[28.06]].']},
codigo:[{t:'Resolver tokens y detectar errores',p:['Sigue las referencias entre llaves hasta llegar a un valor. Avisa de las rotas y de los ciclos.'],
src:String.raw`tokens = {
    "verde.700": "#0E6E62", "verde.200": "#A7D8CF",
    "verde.900": "#10312B", "blanco": "#FFFFFF",
    "accion.fondo": "{verde.700}", "accion.texto": "{blanco}",
    "boton.fondo": "{accion.fondo}", "boton.borde": "{accion.borde}",
    "a": "{b}", "b": "{a}",
}

def resolver(nombre, tabla):
    vistos = []
    while True:
        if nombre in vistos:
            return "ERROR ciclo: " + " > ".join(vistos + [nombre])
        if nombre not in tabla:
            return "ERROR no existe: " + nombre
        vistos.append(nombre)
        valor = tabla[nombre]
        if not valor.startswith("{"):
            return valor
        nombre = valor[1:-1]

oscuro = dict(tokens)
oscuro["accion.fondo"] = "{verde.200}"
oscuro["accion.texto"] = "{verde.900}"
for t in ["boton.fondo", "accion.texto", "boton.borde", "a"]:
    print(f"{t:13s} claro {resolver(t, tokens)}")
    print(f"{'':13s} oscuro {resolver(t, oscuro)}")`,
observa:['`boton.fondo` cambia de tema sin tocar su definición. El borde roto y el ciclo se detectan al construir, antes de que lleguen a la pantalla. Define `accion.borde` y elimina el ciclo.']}],
ejercicios:[
{p:'Un botón tiene 3 variantes, 3 tamaños, 6 estados y 2 temas. ¿Cuántas combinaciones hay que revisar?',r:108,u:'combinaciones',pista:'Multiplica.',sol:'3 × 3 × 6 × 2 = 108. Se comprueban con capturas automáticas, no a mano.',py:'print(3*3*6*2)'},
{p:'Quitas un tamaño que casi nadie usa del botón anterior. ¿Cuántas combinaciones te ahorras?',r:36,u:'combinaciones',pista:'Calcula con 2 tamaños.',sol:'Quedan 72, así que son 36 menos.',py:'print(3*6*2)'},
{p:'En la web hay 260 botones y 195 usan el componente oficial. ¿Qué porcentaje de adopción hay?',r:75,u:'%',pista:'195/260.',sol:'195/260 = 75 %. Mira qué les falta a los otros 65.',py:'print(100*195/260)'}],
reto:{t:'Encontrar valores sueltos',p:['Completa `sueltos(estilos, tokens)`. `estilos` es una lista de pares `(archivo, valor)`. Devuelve, en orden y sin repetir, los valores que empiezan por `#` y no están entre los valores de `tokens`.','Compara sin distinguir mayúsculas y devuelve los colores en minúscula.'],
plantilla:String.raw`def sueltos(estilos, tokens):
    # Busca colores escritos a mano
    return None`,
solucion:String.raw`def sueltos(estilos, tokens):
    conocidos = [v.lower() for v in tokens.values()]
    resultado = []
    for archivo, valor in estilos:
        v = valor.lower()
        if v.startswith("#") and v not in conocidos and v not in resultado:
            resultado.append(v)
    return resultado`,
casos:[['sueltos([("a.css", "#FFF000"), ("b.css", "#0e6e62")], {"accion": "#0E6E62"})',"['#fff000']"],['sueltos([("a.css", "16px")], {})','[]'],['sueltos([("a", "#111"), ("b", "#111"), ("c", "#222")], {"x": "#222"})',"['#111']"],['sueltos([], {"x": "#222"})','[]']],
comentario:'Es la idea de una regla de lint. Puesta en la integración continua impide que aparezca el azul número 38.'},
practica:['Empieza con un inventario: captura todos los botones que existen y ponlos juntos. Esa imagen convence a cualquiera de que hace falta el sistema.','Si tu proyecto es pequeño, adopta un sistema publicado y ajusta sus tokens. Construir uno propio es un producto entero.','Mete la accesibilidad en el componente. Un campo bien hecho una vez arregla cientos de formularios.','Publica una página por componente con el ejemplo vivo, el código, cuándo usarlo y cuándo no. Si alguien tiene que preguntar en un chat, falta esa página o no se encuentra.'],
errores:[
['Llamar al token por su aspecto','`rojoClaro` deja de tener sentido cuando cambia la marca. Usa su función.'],
['Crear componentes con veinte opciones','Acaba siendo más difícil que escribirlo a mano. Haz dos sencillos.'],
['Imponerlo sin escuchar','Si un equipo lo evita, averigua qué caso no cubre.'],
['Tratarlo como un proyecto con final','Sin mantenimiento, en un año cada equipo tendrá su copia y volverás a los 37 azules.']],
test:[
['¿Qué debe usar el código de un botón?',['Tokens de función','Colores escritos a mano','Tokens básicos'],0,'Así cambia de tema sin tocar el componente.'],
['¿Cuál es un patrón?',['Cómo pedir una dirección paso a paso','Un botón con sus tamaños y estados','El color de la acción principal'],0,'Resuelve una tarea combinando componentes.'],
['¿Cuándo conviene añadir un componente?',['Cuando ya se repite en varios sitios','En cuanto lo necesita una sola pantalla','Al empezar el sistema'],0,'Al repetirse se ve qué es común.'],
['El token A apunta a B y B a A. ¿Qué ocurre?',['Hay un ciclo y no se obtiene un valor','Los dos toman el valor por defecto','Gana el que se definió primero'],0,'La herramienta debe detenerse y avisar.'],
['Renombras una propiedad que usan otros equipos. ¿Qué versión subes?',['La mayor','La menor','La de parche'],0,'Rompe el código que ya la usaba.']],
fuentes:[['Design Tokens Community Group · Format Module 2025.10 (inglés)','https://www.designtokens.org/tr/2025.10/format/'],['GOV.UK Design System · Ejemplo público de componentes y patrones (inglés)','https://design-system.service.gov.uk/patterns/validation/']]
})

ampliar('28.08',{
minutos:60,
clave:'Una pantalla tiene muchos más estados que el que sale en el diseño: vacía, cargando, con error, a medias. Los formularios concentran casi todos. Pedir menos, avisar a tiempo y explicar cómo arreglarlo evita más abandonos que cualquier adorno.',
objetivos:['Enumerar los estados de una pantalla.','Decidir cuándo validar un campo.','Escribir mensajes de error útiles.','Conservar lo que la persona ya escribió.'],
requiere:['16.03','16.07','28.05'],
abre:['28.09','28.10'],
desarrollo:[
{t:'Los estados que nadie dibuja',p:[
'El diseño enseña una lista con ocho reservas preciosas. El primer día hay cero, y la persona ve una pantalla en blanco. ¿Está rota? ¿Está cargando?',
{lista:['**Vacío:** explica qué habrá aquí y ofrece el primer paso.','**Cargando:** muestra que pasa algo, sin que la página salte al llegar los datos.','**Error:** qué ha fallado y qué se puede hacer.','**Parcial:** una parte cargó y otra no.','**Lleno:** nombres larguísimos y 4.000 filas.']}]},
{t:'Pedir lo justo',p:[
'Cada campo es trabajo, una ocasión de fallar y un dato que tendrás que proteger. Pregunta para qué se usa. Si la respuesta es «por si acaso», quítalo.',
'Una columna, etiquetas visibles encima de cada campo y el tipo de teclado adecuado resuelven la mayor parte. Acepta espacios y guiones en un teléfono o una tarjeta: limpiarlos es trabajo del programa.']},
{t:'Cuándo avisar',p:[
'Marcar un correo como erróneo mientras la persona escribe la tercera letra es corregir a alguien a mitad de frase. El sistema de diseño del Gobierno británico recomienda no validar al salir del campo y esperar a que se pulse el botón de continuar.',
'Hay excepciones razonables, como un contador de caracteres o los requisitos de una contraseña que se van cumpliendo. En cualquier caso, el servidor valida siempre, porque el navegador se puede saltar.']},
{t:'Un buen mensaje',p:[
'Tiene que decir qué pasa y cómo arreglarlo con las palabras de la etiqueta. «Campo inválido» no ayuda. «Escribe una fecha de recogida posterior a hoy» sí.',
'Colócalo junto al campo y repítelo en un resumen al principio, con enlaces a cada campo. Lleva el foco del teclado a ese resumen. Y **conserva todo lo escrito**, incluido lo erróneo.']},
{t:'Prevenir y deshacer',p:[
'Mejor que un buen mensaje es que no haga falta. Desactivar fechas pasadas en un calendario evita el error, siempre que se entienda por qué no se pueden pulsar.',
'Para acciones peligrosas, permite **deshacer** antes que preguntar. La décima vez que sale «¿Estás seguro?» se acepta sin leer. Reserva la confirmación para lo que no tiene vuelta atrás y di qué se va a perder.']}
],
formal:[
{n:'Pantalla como estados',f:'E ∈ {vacío, cargando, datos, error}',d:'Un único valor evita mezclas imposibles, como cargando y error a la vez.'},
{n:'Probabilidad de terminar',f:'P = Π_{i} (1 − a_{i})',d:'a_{i} es el abandono en el campo o paso i.'},
{n:'Área mínima de un control',f:'24 × 24 px CSS',d:'Criterio 2.5.8 de WCAG 2.2, nivel AA, con excepciones como la separación suficiente o los enlaces dentro de una frase.'},
{n:'Mensaje de error',f:'qué ocurre + cómo arreglarlo',d:'Con las mismas palabras que la etiqueta.'}],
ejemplo:{t:'Reescribir cuatro mensajes',p:['Un formulario de reserva mostraba estos textos.'],
traza:{cab:['Antes','Qué falla','Después'],filas:[['Error 422','Habla del sistema','No se ha guardado la reserva. Revisa los dos campos marcados'],['Campo obligatorio','No dice cuál ni qué','Escribe tu número de carné'],['Formato inválido','No da el formato','El carné tiene 8 números, por ejemplo 20431187'],['¡Ups! Algo salió mal','No ofrece salida','No podemos conectar. Tus datos siguen aquí. Prueba otra vez']]},
fin:['Las versiones nuevas son algo más largas y mucho más útiles. La última tranquiliza sobre lo que más preocupa: no haber perdido el trabajo. Solo se puede escribir si de verdad lo conservas.']},
codigo:[{t:'Validar con mensajes que ayudan',p:['Cada regla devuelve un texto o nada. El resultado conserva los valores y sirve tanto para el resumen como para cada campo.'],
src:String.raw`import re

def revisar(datos):
    errores = []
    carne = "".join(c for c in datos["carne"] if c not in " .-")
    if carne == "":
        errores.append(("carne", "Escribe tu número de carné"))
    elif not re.match(r"^[0-9]{8}$", carne):
        errores.append(("carne", f"El carné tiene 8 números y has escrito {len(carne)} caracteres"))
    dia = datos["dia"]
    if dia == "":
        errores.append(("dia", "Elige el día de recogida"))
    elif int(dia) <= datos["hoy"]:
        errores.append(("dia", "El día de recogida debe ser posterior a hoy"))
    return errores

intentos = [
    {"hoy": 14, "carne": "", "dia": ""},
    {"hoy": 14, "carne": "2043 11", "dia": "12"},
    {"hoy": 14, "carne": "2043-1187", "dia": "16"},
]
for datos in intentos:
    errores = revisar(datos)
    print("Escrito:", repr(datos["carne"]), repr(datos["dia"]))
    if not errores:
        print("  Reserva guardada")
    for campo, texto in errores:
        print(f"  [{campo}] {texto}")`,
observa:['El tercer intento lleva un guion y se acepta. Hay mensajes distintos para vacío y para mal escrito. Añade un límite de 30 días y redacta su mensaje sin usar la palabra «inválido».']}],
ejercicios:[
{p:'Un formulario tiene 8 campos y en cada uno abandona el 3 %. ¿Qué porcentaje lo termina? Usa un decimal.',r:78.4,tol:.1,u:'%',pista:'0,97^{8}.',sol:'0,97^{8} = 0,7837.',py:'print(round(100*0.97**8,1))'},
{p:'Con 10.000 personas, ¿cuántas más terminan si lo dejas en 5 campos? Redondea a unidades.',r:750,tol:1,u:'personas',pista:'0,97^{5} − 0,97^{8}.',sol:'0,8587 − 0,7837 = 0,0750, unas 750 personas.',py:'print(round(10000*(0.97**5-0.97**8)))'},
{p:'Un icono mide 16 × 16 px. ¿Cuántos píxeles de relleno pones a cada lado para llegar a 24 × 24?',r:4,u:'px',pista:'Reparte la diferencia entre dos lados.',sol:'(24 − 16)/2 = 4 px. El dibujo no cambia y la zona pulsable sí.',py:'print((24-16)/2)'}],
reto:{t:'Elegir el estado de la pantalla',p:['Completa `estado(cargando, error, datos)`. Devuelve uno de estos textos: `"datos"`, `"datos con aviso"`, `"cargando"`, `"error"` o `"vacio"`.','Si hay datos se enseñan siempre, con aviso si además hay error. Sin datos: primero mira si está cargando, después si hay error y, si no, está vacío. `datos` es una lista.'],
plantilla:String.raw`def estado(cargando, error, datos):
    # Decide el orden de las preguntas
    return ""`,
solucion:String.raw`def estado(cargando, error, datos):
    if datos:
        return "datos con aviso" if error else "datos"
    if cargando:
        return "cargando"
    if error:
        return "error"
    return "vacio"`,
casos:[['estado(False, False, [1, 2])',"'datos'"],['estado(False, True, [1])',"'datos con aviso'"],['estado(True, False, [])',"'cargando'"],['estado(False, True, [])',"'error'"],['estado(False, False, [])',"'vacio'"],['estado(True, False, [1])',"'datos'"]],
comentario:'Con una sola función que decide, no queda ninguna combinación sin pensar. Fíjate en que al recargar no se borran los datos que ya había.'},
practica:['Pide que el diseño de cada pantalla incluya vacío, carga, error y texto largo. Es una lista de cuatro que evita muchas reuniones.','Rellena tu formulario solo con el teclado y después con la red desconectada. Aparecerán casi todos los fallos.','Registra qué mensajes de error salen más, sin guardar lo que se escribió. El más repetido suele señalar una pregunta mal hecha, no gente torpe.','Si un formulario es largo, divídelo en páginas con una pregunta o un grupo pequeño en cada una y guarda el avance. En el móvil se agradece, y al volver tras una interrupción la persona sigue donde estaba.'],
errores:[
['Usar el texto de ejemplo como etiqueta','Desaparece al escribir y deja a la persona sin saber qué pedía.'],
['Vaciar el formulario tras un error','Es la forma más segura de que no vuelva a intentarlo.'],
['Desactivar el botón sin decir por qué','La persona ve algo gris y no sabe qué falta. Deja pulsar y explica.'],
['Culpar a la persona','«Has olvidado» o «prohibido» no arreglan nada. Di qué hacer y usa un tono neutro, sin bromas en mitad de un problema.']],
test:[
['¿Qué debe explicar una pantalla vacía?',['Qué habrá aquí y cómo empezar','Solo que no hay datos','Que ha habido un error al cargar'],0,'Es la primera impresión de quien llega.'],
['¿Dónde se valida siempre?',['En el servidor','En el navegador','En la aplicación móvil'],0,'El navegador ayuda, pero cualquiera puede saltárselo.'],
['¿Qué mensaje es mejor?',['Escribe un correo con @, por ejemplo ana@correo.es','El formato del campo correo no es válido','Se ha producido un error en el formulario'],0,'Dice qué hacer.'],
['¿Qué es preferible para archivar un mensaje?',['Hacerlo y ofrecer deshacer','Preguntar siempre si la persona está segura','Pedir la contraseña'],0,'Es reversible, así que no conviene interrumpir.'],
['Tras un error de envío, ¿qué haces con lo escrito?',['Conservarlo todo','Borrar los campos erróneos','Borrar el formulario por seguridad'],0,'Corregir es más fácil que repetir.']],
fuentes:[['GOV.UK Design System · Recover from validation errors (inglés)','https://design-system.service.gov.uk/patterns/validation/'],['GOV.UK Design System · Error message (inglés)','https://design-system.service.gov.uk/components/error-message/'],['W3C · Understanding SC 2.5.8: Target Size (Minimum) (inglés)','https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html']]
})

ampliar('28.09',{
minutos:65,
clave:'Hay dos formas rápidas de encontrar problemas de uso. En la evaluación heurística varios expertos revisan la interfaz con una lista de principios. En la prueba de usabilidad personas reales intentan tareas delante de ti. La segunda casi siempre sorprende.',
objetivos:['Aplicar las diez heurísticas de Nielsen.','Preparar y moderar una prueba.','Puntuar la gravedad de un problema.','Calcular e interpretar el cuestionario SUS.'],
requiere:['28.02','28.05','28.08'],
abre:['28.10'],
desarrollo:[
{t:'Revisar con una lista',p:[
'Has diseñado la reserva y te parece clarísima. Claro, la has hecho tú. Una **evaluación heurística** pide a otras personas que la recorran buscando incumplimientos de principios conocidos.',
'Conviene que sean de tres a cinco evaluadores y que trabajen por separado antes de juntar los resultados. Cada uno ve cosas distintas, y si van juntos se contagian.']},
{t:'Las diez heurísticas',p:[
{pasos:[['Estado visible','Se sabe qué está pasando.'],['Lenguaje del usuario','Palabras de la calle, no del sistema.'],['Control','Se puede cancelar y deshacer.'],['Consistencia','Lo mismo se llama y se comporta igual.'],['Prevención de errores','Es difícil equivocarse.'],['Reconocer, no recordar','Las opciones están a la vista.'],['Eficiencia','Hay atajos para quien lo usa a diario.'],['Diseño sobrio','No compite lo secundario con lo importante.'],['Recuperación','Los errores se explican y se arreglan.'],['Ayuda','Se encuentra y va a la tarea.']]}]},
{t:'Ver a alguien intentarlo',p:[
'En una **prueba de usabilidad** das una tarea con un objetivo, no con instrucciones: «Quieres leer esta novela el fin de semana. Consíguela». Si dices «pulsa Reservar» ya has resuelto el problema.',
'Pide que piense en voz alta. Aclara que se prueba la web y no a la persona. Cuando se atasque, cuenta hasta diez antes de hablar y responde con otra pregunta: «¿Qué esperarías que pasara?».']},
{t:'¿Cuántas personas?',p:[
{figura:faCurvas({curvas:[['L = 31 %',x=>100*(1-Math.pow(.69,x)),'#0e6e62'],['L = 10 %',x=>100*(1-Math.pow(.9,x)),'#aa491d']],maxX:15,maxY:100,ejeX:'personas observadas',ejeY:'% de problemas vistos',titulo:'Porcentaje de problemas encontrados según el número de participantes'}),pie:'L es la probabilidad media de que una persona tropiece con un problema dado.'},
'Nielsen propone cinco por ronda, porque en sus proyectos cada persona encontraba de media el 31 % de los problemas. Lo importante es repetir: tres rondas de cinco, arreglando entre medias, enseñan más que una de quince.',
'Si tus problemas son más raros o tus usuarios muy variados, cinco se quedan cortos. Mira la segunda curva.']},
{t:'Poner orden',p:[
'Puntúa cada problema de **0 a 4**: 0 no es un problema, 1 es estético, 2 menor, 3 importante y 4 una catástrofe que hay que arreglar antes de publicar. Cuentan la frecuencia, el impacto y si se repite. Usa la media de al menos tres personas.',
'El cuestionario **SUS** resume la impresión general en diez frases y una nota de 0 a 100. No es un porcentaje. La media de muchos estudios ronda 68.']}
],
formal:[
{n:'Problemas encontrados',f:'N · (1 − (1 − L)^n)',d:'N es el total, n las personas y L la probabilidad de ver cada uno.'},
{n:'Éxito en la tarea',f:'terminan / participantes',d:'Con pocas personas, da la fracción y no el porcentaje.'},
{n:'SUS',f:'2,5 · (Σ_{impares} (x − 1) + Σ_{pares} (5 − x))',d:'x va de 1 a 5. Las frases pares son negativas, por eso se invierten.'},
{n:'Gravedad',f:'media de las notas de los evaluadores',d:'La opinión de uno solo es poco fiable.'}],
ejemplo:{t:'Resultado de una ronda',p:['Cinco personas intentaron conseguir una novela en el prototipo. Tres evaluadores pusieron la gravedad.'],
traza:{cab:['Problema','Personas','Notas','Gravedad','Heurística'],filas:[['No ven que la reserva ya está hecha','4 de 5','4, 3, 4','3,67','Estado visible'],['«Fondo» no se entiende como sede','3 de 5','3, 3, 2','2,67','Lenguaje'],['No se puede cancelar','1 de 5','3, 4, 3','3,33','Control'],['El icono está torcido','0 de 5','1, 1, 0','0,67','Diseño sobrio']]},
fin:['Cancelar solo le ocurrió a una persona y aun así va segundo, porque quien lo sufre queda atrapado. El icono lo vieron los expertos y ningún usuario: se arregla si sobra tiempo. En la siguiente ronda se prueba si los cambios funcionan.']},
codigo:[{t:'Calcular SUS',p:['Puntúa tres cuestionarios y muestra lo fácil que es equivocarse con las frases negativas.'],
src:String.raw`def sus(respuestas):
    total = 0
    for i, x in enumerate(respuestas, 1):
        total += (x - 1) if i % 2 == 1 else (5 - x)
    return total * 2.5

grupo = {
    "P1": [5, 1, 5, 1, 4, 2, 5, 1, 4, 2],
    "P2": [4, 2, 4, 1, 4, 2, 4, 2, 3, 2],
    "P3": [2, 4, 3, 4, 2, 4, 2, 4, 2, 5],
}
notas = []
for persona, r in grupo.items():
    n = sus(r)
    notas.append(n)
    ingenua = sum(r) * 2
    print(f"{persona}: SUS {n:5.1f}   sumando sin invertir {ingenua}")
print(f"Media {sum(notas) / len(notas):.1f}, rango {min(notas):.1f} a {max(notas):.1f}")`,
observa:['Sin invertir las frases negativas, P3, que lo ha pasado fatal, sacaría la nota más alta. La media esconde a P3: con tan pocas personas interesa más lo que le pasó que el número.']}],
ejercicios:[
{p:'Con L = 0,31, ¿qué porcentaje de problemas esperas encontrar con 3 personas? Usa un decimal.',r:67.1,tol:.1,u:'%',pista:'1 − 0,69^{3}.',sol:'0,69^{3} = 0,3285. Quedan 67,1 %.',py:'print(round(100*(1-0.69**3),1))'},
{p:'Alguien responde 3 a las diez frases del SUS. ¿Qué nota sale?',r:50,u:'puntos',pista:'Cada frase aporta 2.',sol:'10 × 2 × 2,5 = 50, por debajo de la media habitual de 68.',py:'print(2.5*(5*(3-1)+5*(5-3)))'},
{p:'Tres evaluadores dan 4, 2 y 3 a un problema. ¿Cuál es su gravedad media?',r:3,u:'',pista:'Suma y divide entre 3.',sol:'9/3 = 3: importante, prioridad alta.',py:'print((4+2+3)/3)'}],
reto:{t:'Ordenar los problemas',p:['Completa `prioridad(problemas)`. Cada problema es `(nombre, notas, afectados)`. Devuelve los nombres ordenados por gravedad media de mayor a menor. Si empatan, primero el que afecta a más personas y después por nombre.','Descarta los que tengan media menor que 1.'],
plantilla:String.raw`def prioridad(problemas):
    # Calcula la media y ordena
    return None`,
solucion:String.raw`def prioridad(problemas):
    lista = []
    for nombre, notas, afectados in problemas:
        media = sum(notas) / len(notas)
        if media >= 1:
            lista.append((-media, -afectados, nombre))
    return [nombre for _, _, nombre in sorted(lista)]`,
casos:[['prioridad([("icono", [1, 0, 1], 0), ("cancelar", [3, 4, 3], 1), ("aviso", [4, 3, 4], 4)])',"['aviso', 'cancelar']"],['prioridad([("a", [2], 1), ("b", [2], 5)])',"['b', 'a']"],['prioridad([("z", [3, 1], 2), ("c", [2, 2], 2)])',"['c', 'z']"],['prioridad([])','[]']],
comentario:'El orden es una propuesta. Si dos problemas se arreglan con el mismo cambio, hazlos juntos aunque uno sea menor.'},
practica:['Escribe las tareas y pásalas a alguien que no conozca el producto. Si la tarea contiene la palabra del botón, cámbiala.','Graba la pantalla con permiso y anota la hora de cada tropiezo. Un vídeo de veinte segundos vale por diez páginas.','Reserva tiempo para arreglar entre rondas antes de reclutar. Probar sin poder cambiar nada es gastar la buena voluntad de la gente.','Las dos técnicas se llevan bien. Pasa antes la revisión heurística y arregla lo evidente. Así las personas que vienen a la prueba no gastan su hora tropezando con fallos que ya conocías.'],
errores:[
['Preguntar si les ha gustado','Casi todos dirán que sí. Mira lo que hacen.'],
['Tratar las heurísticas como leyes','Son guías para encontrar sospechas. La prueba con usuarios decide.'],
['Leer un SUS de 70 como un 70 % de satisfechos','Es una nota en su propia escala. Compárala con otras notas SUS.'],
['Ayudar demasiado pronto','El silencio incómodo es donde aparece el problema. Fuera de la sesión no estarás ahí para echar una mano.']],
test:[
['¿Cuál es una buena tarea?',['Consigue esta novela para el fin de semana','Pulsa Reservar y elige la novela para el viernes','Dime si te gusta la portada'],0,'Da un objetivo y no el camino.'],
['¿Por qué evalúan por separado los expertos?',['Para no influirse y ver más problemas','Para repartirse las pantallas entre todos','Para tardar menos en la evaluación'],0,'Luego se juntan las listas.'],
['Una persona pregunta «¿tengo que pulsar aquí?». ¿Qué dices?',['¿Qué esperas que pase si lo haces?','Sí, y después pulsa en Continuar','No, busca un poco más abajo'],0,'Devuelves la pregunta sin dar la respuesta.'],
['Un SUS de 68 significa que el producto',['Está más o menos en la media','Suspende por poco','Gusta al 68 % de las personas'],0,'Es la media de cientos de estudios.'],
['¿Qué es mejor con 15 participantes?',['Tres rondas de 5 con arreglos entre medias','Una ronda de 15 para tener más datos','Quince encuestas al terminar'],0,'Cada ronda comprueba los arreglos y descubre lo que tapaban.']],
fuentes:[['Nielsen Norman Group · 10 Usability Heuristics (inglés)','https://www.nngroup.com/articles/ten-usability-heuristics/'],['Nielsen Norman Group · Why You Only Need to Test with 5 Users (inglés)','https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/'],['Nielsen Norman Group · Severity Ratings for Usability Problems (inglés)','https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/'],['MeasuringU · Measuring Usability with the SUS (inglés)','https://measuringu.com/sus/']]
})

ampliar('28.10',{
minutos:70,
clave:'Un experimento A/B reparte a los usuarios al azar entre dos versiones y compara una métrica elegida de antemano. El azar es lo que permite hablar de causa. El tamaño de la muestra se fija antes de empezar y no se para al ver un número bonito.',
objetivos:['Elegir una métrica principal y sus vigilantes.','Calcular el tamaño de muestra.','Analizar una diferencia de proporciones.','Reconocer el daño de mirar antes de tiempo.'],
requiere:['04.07','28.09'],
abre:['29.06','19.10'],
desarrollo:[
{t:'¿Fue el cambio o fue el lunes?',p:[
'Publicas un botón nuevo el lunes y las reservas suben un 8 %. También empezaron los exámenes. Comparar antes y después no separa las dos causas.',
'En un **experimento A/B**, cada persona ve al azar la versión A o la B durante los mismos días. Los exámenes afectan a las dos por igual. Si al final difieren más de lo que explica la suerte, la causa razonable es el cambio.']},
{t:'Qué medir',p:[
'El marco **HEART** de Google da cinco familias: satisfacción, compromiso, adopción, retención y éxito en la tarea. No hacen falta todas. Para elegir se va del **objetivo** a la **señal** y de ahí a la **métrica**.',
'Objetivo: conseguir el libro sin ayuda. Señal: termina la reserva sin volver atrás. Métrica: porcentaje de búsquedas que acaban en reserva. Usa proporciones o medias por persona, porque los totales crecen solos cuando hay más usuarios.',
'Elige **una** métrica principal y algunas **vigilantes** que no deben empeorar: errores, tiempo de carga, cancelaciones.']},
{t:'Cuánta gente hace falta',p:[
'Depende de la tasa actual y del cambio más pequeño que te importa. Si quieres detectar la mitad de efecto necesitas **cuatro veces** más personas. Por eso los sitios pequeños rara vez pueden hacer A/B de detalles, y ganan más con las pruebas de [[28.09]].']},
{t:'Repartir bien',p:[
'Asigna a la persona, no a la visita, para que no vea hoy una versión y mañana otra. Lo habitual es calcular un resumen con su identificador y el nombre del experimento.',
'Comprueba que el reparto real se parece al previsto. Si pediste mitad y mitad y salen 5.200 y 4.800, algo está roto y el resultado no vale.']},
{t:'No mirar y parar',p:[
'Si revisas cada día y paras en cuanto sale «significativo», das a la suerte muchas ocasiones de engañarte. En el ejemplo de Evan Miller, un cambio que no hace nada sale ganador el 26 % de las veces en lugar del 5 %.',
'Fija el tamaño y espera, al menos semanas completas. Si necesitas parar antes, existen métodos secuenciales pensados para ello.']}
],
formal:[
{n:'Tamaño por versión',f:'n ≈ 16 · p(1 − p) / δ^{2}',d:'p es la tasa actual y δ el cambio mínimo en valor absoluto. Da un 80 % de potencia con un 5 % de significación.'},
{n:'Tasa conjunta',f:'p = (x_{A} + x_{B}) / (n_{A} + n_{B})',d:'Supone que no hay diferencia.'},
{n:'Estadístico z',f:'z = (p_{B} − p_{A}) / √(p(1 − p)(1/n_{A} + 1/n_{B}))',d:'Si |z| > 1,96, la diferencia es significativa al 5 %.'},
{n:'Varias comparaciones',f:'1 − 0,95^k',d:'Probabilidad de al menos un falso positivo en k pruebas independientes sin efecto.'}],
ejemplo:{t:'El botón «Reservar» frente a «Lo quiero»',p:['La tasa actual es del 5 % y solo interesa un cambio de al menos 1 punto. n ≈ 16 × 0,05 × 0,95 / 0,01^{2} = 7.600 por versión. Se redondea a 8.000 y se espera hasta tenerlas.'],
traza:{cab:['Versión','Personas','Reservas','Tasa'],filas:[['A, Reservar','8.000','400','5,0 %'],['B, Lo quiero','8.000','472','5,9 %']],pie:'z = 2,51 y valor p = 0,012.'},
fin:['La diferencia es significativa. Falta mirar si importa: el intervalo del 95 % va de unos 0,2 a 1,6 puntos más. Las cancelaciones, que eran la métrica vigilante, no cambiaron, así que se publica B.']},
codigo:[{t:'El peligro de mirar cada día',p:['Simula experimentos en los que A y B son iguales. En cada uno se mira diez veces. Usa un generador propio para que el resultado se repita.'],
src:String.raw`import math
semilla = 20261
def azar():
    global semilla
    semilla = semilla * 48271 % 2147483647
    return semilla / 2147483647

def normal():
    return math.sqrt(-2 * math.log(azar())) * math.cos(2 * math.pi * azar())

experimentos, miradas = 1000, 10
al_final = al_mirar = 0
for e in range(experimentos):
    suma, alarma = 0, False
    for dia in range(1, miradas + 1):
        suma += normal()             # ruido nuevo de cada dia
        z = suma / math.sqrt(dia)
        if abs(z) > 1.96:
            alarma = True
    al_mirar += alarma
    al_final += abs(z) > 1.96

print(f"Falsos ganadores esperando al final: {100 * al_final / experimentos:.1f} %")
print(f"Falsos ganadores parando al mirar:   {100 * al_mirar / experimentos:.1f} %")`,
observa:['No hay ninguna diferencia real, y aun así parar en cuanto aparece una multiplica los falsos ganadores. Cambia `miradas` a 1 y a 30 para ver la tendencia.']}],
ejercicios:[
{p:'La tasa actual es del 20 % y quieres detectar un cambio de 2 puntos. ¿Cuántas personas por versión, con la regla del 16?',r:6400,u:'personas',pista:'16 × 0,2 × 0,8 / 0,02^{2}.',sol:'2,56/0,0004 = 6.400 por versión, 12.800 en total.',py:'print(round(16*0.2*0.8/0.02**2))'},
{p:'¿Y si quieres detectar solo 1 punto?',r:25600,u:'personas',pista:'La mitad de efecto, cuatro veces más.',sol:'6.400 × 4 = 25.600 por versión.',py:'print(round(16*0.2*0.8/0.01**2))'},
{p:'Miras 10 métricas independientes sin ningún efecto real, cada una al 5 %. ¿Qué probabilidad hay de que alguna salga significativa? En %, un decimal.',r:40.1,tol:.1,u:'%',pista:'1 − 0,95^{10}.',sol:'0,95^{10} = 0,5987, así que 40,1 %. Por eso se elige una principal antes.',py:'print(round(100*(1-0.95**10),1))'}],
reto:{t:'Leer el resultado',p:['Completa `decidir(xa, na, xb, nb, minimo)`. Devuelve `"esperar"` si alguna versión tiene menos de `minimo` personas.','Después calcula z con la tasa conjunta. Devuelve `"gana B"` si z > 1,96, `"gana A"` si z < −1,96 y `"sin diferencia clara"` en otro caso.'],
plantilla:String.raw`import math

def decidir(xa, na, xb, nb, minimo):
    # Comprueba el tamaño y calcula z
    return ""`,
solucion:String.raw`import math

def decidir(xa, na, xb, nb, minimo):
    if min(na, nb) < minimo:
        return "esperar"
    p = (xa + xb) / (na + nb)
    error = math.sqrt(p * (1 - p) * (1 / na + 1 / nb))
    if error == 0:
        return "sin diferencia clara"
    z = (xb / nb - xa / na) / error
    if z > 1.96:
        return "gana B"
    if z < -1.96:
        return "gana A"
    return "sin diferencia clara"`,
casos:[['decidir(400, 8000, 472, 8000, 7600)',"'gana B'"],['decidir(200, 4000, 250, 4000, 7600)',"'esperar'"],['decidir(300, 6000, 330, 6000, 6000)',"'sin diferencia clara'"],['decidir(472, 8000, 400, 8000, 7600)',"'gana A'"],['decidir(0, 100, 0, 100, 50)',"'sin diferencia clara'"]],
comentario:'El segundo caso daría z = 2,43 si no se comprobara el tamaño. La regla de esperar es la que te protege de tu propia impaciencia.'},
practica:['Escribe antes de empezar la hipótesis, la métrica, el tamaño, la fecha y qué harás con cada resultado. Una página basta.','Haz de vez en cuando una prueba A/A, con dos versiones iguales. Si gana una más del 5 % de las veces, tu sistema mide mal.','«Sin diferencia clara» también es un resultado. Quédate con la versión más sencilla de mantener.','Guarda un registro de todos los experimentos, también de los que no salieron. Quien llegue después verá qué se probó y no confundirá una racha de suerte con una ley. Además, muestra qué parte de vuestras ideas funciona, que suele ser menor de lo que se cree.'],
errores:[
['Parar en cuanto sale significativo','Infla los falsos positivos. Fija el final antes.'],
['Buscar un segmento donde sí ganó','Entre veinte grupos, alguno ganará por suerte. Trátalo como una idea para otro experimento.'],
['Confundir significativo con importante','Con un millón de personas, una mejora ridícula sale significativa. Mira el tamaño del efecto.'],
['Optimizar clics engañando','Un diseño que confunde sube la métrica hoy y las bajas mañana. Para eso están las vigilantes.']],
test:[
['¿Qué permite hablar de causa en un A/B?',['El reparto al azar','El número de visitas','Que dure un mes'],0,'Reparte por igual todo lo demás.'],
['Quieres detectar un efecto tres veces menor. ¿Cuánta gente más?',['Nueve veces más','Tres veces más','Seis veces más'],0,'El tamaño depende de 1/δ al cuadrado.'],
['¿Qué se asigna a una versión?',['La persona','Cada visita','Cada página'],0,'Así su experiencia es constante.'],
['Pediste 50/50 y sale 52/48 con 10.000 personas. ¿Qué haces?',['Investigar el fallo antes de leer resultados','Leer los resultados, porque el desvío es pequeño','Quitar gente al azar hasta igualar'],0,'El azar solo explicaría algo así muy rara vez.'],
['Tienes 200 visitas al mes. ¿Qué conviene?',['Pruebas de usabilidad','Un A/B del color de un botón','Diez A/B a la vez'],0,'No hay muestra para detectar cambios pequeños.']],
fuentes:[['Evan Miller · How Not To Run an A/B Test (inglés)','https://www.evanmiller.org/how-not-to-run-an-ab-test.html'],['Rodden, Hutchinson y Fu · Measuring the User Experience on a Large Scale, Google Research (inglés)','https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/']]
})
