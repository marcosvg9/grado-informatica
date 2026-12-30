nuevoBloque("29","Profesión, derecho y empresa","VI. Ampliación y ejercicio profesional",["Propiedad intelectual del software","Licencias de código abierto","Protección de datos en la práctica","Regulación digital europea","Ética y responsabilidad profesional","Gestión de producto","Estimación, costes y precios","Empleo, trabajo autónomo y contratos","Comunicación técnica y trabajo en equipo","Porfolio y entrevistas técnicas"])

ampliar('29.01',{
revisada:'2026-12-30',
minutos:55,
clave:'El código tiene dueño desde que se escribe, sin registrarlo. La ley protege cómo está expresado el programa, no la idea. Saber quién tiene los derechos, el empleado, la empresa o el cliente, evita los conflictos más caros de un proyecto.',
objetivos:['Distinguir expresión protegida e idea libre.','Saber a quién pertenece el código en cada relación.','Reconocer qué puede hacer un usuario legítimo.','Separar derecho de autor, marca, patente y secreto.'],
requiere:['01.10'],
abre:['29.02','29.05','29.08'],
desarrollo:[
{t:'¿De quién es esto?',p:[
'Haces una aplicación de reservas para una academia. Te pagan, la entregas y dos años después la academia la vende a otras. ¿Puede? ¿Y puedes tú reutilizar tu módulo de calendario con otro cliente? Si no lo escribisteis, tendréis un problema.',
'Esta ficha explica el marco español a diciembre de 2026. Sirve para entender y preguntar mejor. Para un contrato real, consulta a un profesional.']},
{t:'Qué se protege',p:[
'En España los programas se protegen por la **Ley de Propiedad Intelectual**, como un libro. Entran el código fuente, el ejecutable, la documentación preparatoria y los manuales, si son originales. Los derechos nacen al crear la obra. Registrarla es voluntario y sirve como prueba.',
'Quedan fuera las **ideas y principios**, incluidos los de las interfaces. Cualquiera puede hacer otro programa de reservas con las mismas funciones. Lo que no puede es copiar tu código, ni siquiera cambiando los nombres de las variables.']},
{t:'Quién es el titular',p:[
{tabla:{cab:['Situación','Quién explota el programa'],filas:[['Lo haces por tu cuenta','Tú'],['Empleado, dentro de sus funciones o por encargo de la empresa','La empresa, salvo pacto'],['Varios autores en una obra unitaria','Todos, en la proporción que acuerden'],['Autónomo por encargo','El autor, salvo lo que diga el contrato']]}},
'La última fila sorprende. Pagar un encargo no transfiere todos los derechos por sí solo. Por ley, si no se dice otra cosa, una cesión de uso se entiende **no exclusiva e intransferible**. Por eso el contrato debe decir qué se cede, para qué, dónde y cuánto tiempo.',
'Además existen los **derechos morales**, como que se reconozca tu autoría. Son de la persona y no se pueden vender.']},
{t:'Qué puede hacer quien lo usa',p:[
'Quien tiene derecho a usar un programa puede hacer lo necesario para usarlo, corregir errores salvo pacto contrario, y guardar una **copia de seguridad**, que el contrato no puede prohibir. También puede observar cómo funciona para entender las ideas que hay detrás.',
'Descompilar está permitido solo para lograr que otro programa se entienda con él, con límites estrictos: que la información no esté ya disponible y que no se use para clonarlo.']},
{t:'Las otras protecciones',p:[
{lista:['**Marca:** protege el nombre y el logotipo. Se registra.','**Secreto empresarial:** protege información valiosa mientras tomes medidas para mantenerla en secreto.','**Patente:** protege invenciones técnicas. En Europa un programa «como tal» no se patenta, aunque sí puede patentarse una invención que lo utilice.','**Bases de datos:** tienen una protección propia si reunirlas exigió una inversión importante.']},
'¿Y el código que escribe una herramienta de IA? La autoría en España corresponde a personas, así que lo generado sin aportación creativa humana tiene una protección dudosa. Revisa también las condiciones de la herramienta y de la empresa.']}
],
formal:[
{n:'Duración, autor persona',f:'vida del autor + 70 años',d:'Regla general. Se cuenta desde el 1 de enero del año siguiente.'},
{n:'Duración, titular persona jurídica',f:'70 años desde la divulgación',d:'O desde la creación, si nunca se publicó. También desde el 1 de enero siguiente.'},
{n:'Cesión',f:'derechos + finalidad + territorio + tiempo + exclusividad',d:'Lo que no se escribe se interpreta de forma restrictiva.'},
{n:'Programa creado por asalariado',f:'en sus funciones o siguiendo instrucciones → empresa',d:'Artículo 97.4 de la ley, salvo pacto en contrario.'}],
ejemplo:{t:'Cuatro piezas de una misma aplicación',p:['Marta es autónoma y entrega la aplicación de la academia. El contrato dice que cede en exclusiva «el código desarrollado específicamente para este proyecto».'],
traza:{cab:['Pieza','Origen','¿Puede reutilizarla Marta?'],filas:[['Pantallas de reservas','Hechas para la academia','No, las cedió en exclusiva'],['Módulo de calendario','Lo tenía de antes','Sí, no se hizo para este proyecto'],['Biblioteca de fechas','Código abierto con licencia MIT','Sí, cumpliendo la licencia'],['Idea de avisar por mensaje','Conversación con el cliente','Sí, una idea no se protege']]},
fin:['Marta debería haber listado el calendario en un anexo de «componentes previos» y dar a la academia permiso para usarlo. Sin esa línea habría que discutir después qué se hizo cuándo. Un historial de Git con fechas ayuda mucho.']},
codigo:[{t:'¿Cuándo deja de estar protegido?',p:['Calcula el primer día en que una obra queda libre según las dos reglas generales. No contempla casos especiales, como autores fallecidos antes de 1987.'],
src:String.raw`def libre_persona(ano_muerte, plazo=70):
    # El plazo empieza el 1 de enero del ano siguiente
    return ano_muerte + plazo + 1

def libre_empresa(ano_creacion, ano_divulgacion=None, plazo=70):
    inicio = ano_divulgacion if ano_divulgacion else ano_creacion
    return inicio + plazo + 1

casos = [
    ("Autora fallecida en 2026", libre_persona(2026)),
    ("Empresa, creado 2020 y publicado 2024", libre_empresa(2020, 2024)),
    ("Empresa, creado 2020 y nunca publicado", libre_empresa(2020)),
]
for texto, ano in casos:
    print(f"{texto}: libre desde el 1 de enero de {ano}")
print(f"Codigo de hoy en una empresa: dentro de {libre_empresa(2026) - 2026} anos")`,
observa:['Para el software, el plazo es casi eterno: ningún programa comercial moderno está en dominio público por antigüedad. «Es viejo» o «está abandonado» no significa que se pueda copiar.']}],
ejercicios:[
{p:'Una empresa crea un programa en 2023 y lo publica en 2025. ¿En qué año queda libre, el 1 de enero?',r:2096,u:'',pista:'Cuenta 70 años desde el 1 de enero siguiente a la publicación.',sol:'El plazo corre de 2026 a 2095 inclusive. Queda libre en 2096.',py:'print(2025+70+1)'},
{p:'Tres autores acuerdan repartir en proporción 5, 3 y 2 los ingresos de un programa. Entran 12.000 €. ¿Cuánto recibe el segundo?',r:3600,u:'€',pista:'3 de 10 partes.',sol:'12.000 × 3/10 = 3.600 €.',py:'print(12000*3/10)'},
{p:'Un encargo cuesta 6.000 € con cesión no exclusiva. La exclusiva sube el precio un 40 %. ¿Cuánto cuesta?',r:8400,u:'€',pista:'6.000 × 1,4.',sol:'8.400 €. La exclusiva impide volver a venderlo, y eso tiene un precio.',py:'print(6000*1.4)'}],
reto:{t:'¿Quién tiene los derechos?',p:['Completa `titular(relacion, en_funciones, pacto)`. `relacion` es `"propio"`, `"empleado"` o `"encargo"`.','Si `pacto` no es `None`, manda el pacto y se devuelve su valor. Si no, devuelve `"empresa"` para un empleado que lo hizo dentro de sus funciones, y `"autor"` en los demás casos.'],
plantilla:String.raw`def titular(relacion, en_funciones, pacto):
    # Primero mira si hay pacto
    return ""`,
solucion:String.raw`def titular(relacion, en_funciones, pacto):
    if pacto is not None:
        return pacto
    if relacion == "empleado" and en_funciones:
        return "empresa"
    return "autor"`,
casos:[['titular("empleado", True, None)',"'empresa'"],['titular("empleado", False, None)',"'autor'"],['titular("encargo", True, None)',"'autor'"],['titular("encargo", True, "cliente")',"'cliente'"],['titular("empleado", True, "autor")',"'autor'"]],
comentario:'La realidad tiene más matices, como usar el portátil de la empresa o hacer algo muy cercano a tu puesto. El orden de las preguntas, en cambio, es ese.'},
practica:['Antes de aceptar un empleo, lee la cláusula de propiedad intelectual. Algunas quieren abarcar también tus proyectos personales. Puedes pedir una lista de proyectos excluidos.','En un encargo, escribe la lista de componentes previos y de terceros. Una página evita la mayoría de los conflictos.','Deja rastro: repositorio con fechas, correos con el alcance y, si el proyecto vale dinero, inscripción en el Registro de la Propiedad Intelectual.'],
errores:[
['Creer que sin el símbolo © es libre','La protección es automática. El símbolo solo informa.'],
['Copiar de un repositorio público sin licencia','Público significa que puedes verlo, no que puedas usarlo. Sigue en [[29.02]].'],
['Dar por hecho que pagar es comprar todo','Lo que se transfiere es lo que dice el contrato.'],
['Tener miedo de contar una idea','Las ideas no se protegen y casi todos están ocupados con las suyas. Lo valioso es ejecutarla.']],
test:[
['¿Qué protege el derecho de autor en un programa?',['Su expresión, como el código','Su idea, si es original','Las funciones que ofrece'],0,'Las ideas y principios quedan fuera.'],
['Una empleada programa en su puesto y no hay pacto. ¿Quién explota el código?',['La empresa','La empleada','Es de dominio público'],0,'Lo dice el artículo 97.4.'],
['¿Hace falta registrar el código para que esté protegido?',['No, el registro sirve como prueba','Sí, antes de publicarlo por primera vez','Sí, si se quiere vender'],0,'Nace protegido al crearse.'],
['¿Qué puede hacer siempre un usuario legítimo?',['Una copia de seguridad necesaria para el uso','Instalarlo en todos los equipos de su empresa','Publicar el código descompilado'],0,'El contrato no se lo puede prohibir.'],
['Quieres que nadie más use el nombre de tu aplicación. ¿Qué registras?',['Una marca','Una patente','Una copia del código'],0,'La marca protege los signos que distinguen un producto.']],
fuentes:[['BOE · Ley de Propiedad Intelectual, texto consolidado','https://www.boe.es/buscar/pdf/1996/BOE-A-1996-8930-consolidado.pdf'],['Ministerio de Cultura · Ley de Propiedad Intelectual, texto en PDF','https://www.cultura.gob.es/en/dam/jcr:eef3508f-49a6-428c-aa4b-9afdc5d39828/rdlegislativo-1-1996.pdf'],['Conceptos Jurídicos · Artículo 97 de la Ley de Propiedad Intelectual, comentado','https://www.conceptosjuridicos.com/articulos/ley-propiedad-intelectual-articulo-97/']]
})

ampliar('29.02',{
minutos:60,
clave:'Una licencia de código abierto es un permiso con condiciones. Las permisivas piden poco: conservar el aviso. Las de copyleft piden compartir con la misma licencia lo que distribuyas. Sin licencia no hay permiso, por muy público que sea el repositorio.',
objetivos:['Comparar licencias permisivas y copyleft.','Saber qué dispara cada obligación.','Detectar incompatibilidades entre dependencias.','Elegir una licencia para tu proyecto.'],
requiere:['29.01','18.02'],
abre:['29.10','17.09'],
desarrollo:[
{t:'Permiso con condiciones',p:[
'Tu proyecto instala 12 bibliotecas y ellas traen otras 180. Cada una es una obra ajena. Puedes usarlas porque sus autores publicaron una **licencia**, y solo si cumples lo que pide.',
'Que un programa sea de código abierto no significa que no tenga dueño ni que sea gratis cumplir. Tampoco impide venderlo: todas estas licencias permiten el uso comercial.']},
{t:'Las dos familias',p:[
{tabla:{cab:['Licencia','Qué pide al distribuir','Alcance'],filas:[['MIT','Conservar licencia y autoría','Ninguno sobre tu código'],['Apache 2.0','Lo mismo, y señalar cambios. Incluye permiso de patentes','Ninguno sobre tu código'],['MPL 2.0','Publicar los cambios en sus archivos','Archivo'],['LGPL 3.0','Publicar los cambios en la biblioteca y permitir sustituirla','Biblioteca'],['GPL 3.0','Dar el código de la obra completa con la misma licencia','Obra completa'],['AGPL 3.0','Como la GPL, también si se usa a través de la red','Obra completa']]}},
'El **copyleft** usa el derecho de autor al revés: en vez de prohibir copiar, exige que las copias sigan siendo libres.']},
{t:'Qué activa la obligación',p:[
'En la GPL la clave es **distribuir**. Si modificas un programa GPL y lo usas solo dentro de tu empresa, no debes publicar nada. Si entregas el ejecutable a un cliente, él tiene derecho al código fuente.',
'Un servicio web no entrega el programa, y por ahí se escapaba la obligación. La **AGPL** lo cierra: quien usa por la red una versión modificada tiene derecho a su código.']},
{t:'Compatibilidad',p:[
'Al unir piezas en una sola obra hay que cumplir todas las licencias a la vez. MIT encaja casi en cualquier sitio. Apache 2.0 se puede combinar con GPL 3, y el conjunto se distribuye como GPL 3. En cambio, según la Free Software Foundation, no es compatible con la GPL 2 a secas, por sus cláusulas de patentes.',
'La compatibilidad va en una dirección. Puedes meter código MIT en un proyecto GPL, pero no llevar código GPL a un proyecto MIT y seguir llamándolo MIT.',
{figura:'<svg viewBox="0 0 560 134" role="img" aria-label="El código MIT puede entrar en obras Apache, GPL y AGPL, pero no al revés"><rect x="25" y="44" width="70" height="32" rx="7" fill="#b4edcf"/><text x="60" y="65" text-anchor="middle" fill="#10312b">MIT</text><rect x="148" y="44" width="104" height="32" rx="7" fill="#b4edcf"/><text x="200" y="65" text-anchor="middle" fill="#10312b">Apache 2.0</text><rect x="305" y="44" width="90" height="32" rx="7" fill="#103b34"/><text x="350" y="65" text-anchor="middle" fill="#ffffff">GPL 3.0</text><rect x="444" y="44" width="96" height="32" rx="7" fill="#103b34"/><text x="492" y="65" text-anchor="middle" fill="#ffffff">AGPL 3.0</text><path d="M95 60L138 60" stroke="#0e6e62" stroke-width="2.5" fill="none"/><path d="M147 60L136 65L136 55Z" fill="#0e6e62"/><path d="M252 60L295 60" stroke="#0e6e62" stroke-width="2.5" fill="none"/><path d="M304 60L293 65L293 55Z" fill="#0e6e62"/><path d="M395 60L434 60" stroke="#0e6e62" stroke-width="2.5" fill="none"/><path d="M443 60L432 65L432 55Z" fill="#0e6e62"/><path d="M490 96L71 96" stroke="#aa491d" stroke-width="2.5" stroke-dasharray="5 5" fill="none"/><path d="M62 96L73 91L73 101Z" fill="#aa491d"/><text x="276" y="120" text-anchor="middle" fill="#aa491d">en este sentido no se puede</text><text x="130" y="28" text-anchor="middle" fill="#49645f">permisivas</text><text x="421" y="28" text-anchor="middle" fill="#49645f">con copyleft</text></svg>',pie:'Sigue las flechas verdes: el conjunto se distribuye con la licencia de llegada, y cada parte conserva sus avisos.'}]},
{t:'Elegir la tuya',p:[
'¿Quieres que lo use cualquiera, incluso en productos cerrados? MIT o Apache 2.0. ¿Quieres que las mejoras vuelvan a la comunidad? GPL o AGPL. ¿Es una biblioteca y buscas un punto medio? MPL o LGPL.',
'Copia el texto oficial en un archivo `LICENSE`. No escribas la tuya ni añadas «prohibido el uso comercial»: dejaría de ser código abierto y nadie sabría combinarla. Para textos e imágenes existen las Creative Commons.']}
],
formal:[
{n:'Sin licencia',f:'permisos = los que da la ley',d:'Ver el código en una plataforma no autoriza a usarlo, modificarlo ni distribuirlo.'},
{n:'Obligaciones de una obra combinada',f:'unión de las condiciones de cada parte',d:'Si dos condiciones se contradicen, no se puede distribuir.'},
{n:'Dirección de la compatibilidad',f:'MIT → Apache 2.0 → GPL 3.0 → AGPL 3.0',d:'La flecha indica hacia dónde puede integrarse el código. El conjunto queda bajo la última.'},
{n:'Identificador SPDX',f:'MIT, Apache-2.0, GPL-3.0-only, AGPL-3.0-or-later',d:'Nombres normalizados que leen las herramientas. «Only» y «or-later» cambian mucho.'}],
ejemplo:{t:'¿Puedo publicar esto así?',p:['Una empresa quiere sacar una aplicación de escritorio cerrada. Revisa sus dependencias.'],
traza:{cab:['Dependencia','Licencia','¿Encaja?','Qué hacer'],filas:[['Interfaz','MIT','Sí','Incluir el aviso'],['Cliente HTTP','Apache 2.0','Sí','Incluir licencia y NOTICE'],['Lector de PDF','GPL 3.0','No','Sustituirlo, comprar otra licencia o abrir la aplicación'],['Gráficas','Sin licencia','No','Preguntar al autor o quitarla'],['Compilador','GPL 3.0','Sí','Nada, se usa como herramienta y no va dentro']]},
fin:['El lector de PDF es el problema, y descubrirlo una semana antes del lanzamiento es lo peor. La fila del compilador muestra que importa qué se distribuye, no qué se usa para trabajar. Conviene confirmar que su salida no lleve condiciones propias.']},
codigo:[{t:'Revisar las licencias de un proyecto',p:['Un control sencillo como los que se ponen en la integración continua. La política depende de cómo se entrega el producto.'],
src:String.raw`politica = {
    "app cerrada": {"MIT", "BSD-3-Clause", "Apache-2.0", "MPL-2.0"},
    "servicio web": {"MIT", "BSD-3-Clause", "Apache-2.0", "MPL-2.0", "GPL-3.0"},
}
dependencias = [
    ("interfaz", "MIT"), ("http", "Apache-2.0"), ("pdf", "GPL-3.0"),
    ("graficas", None), ("busqueda", "AGPL-3.0"),
]

def revisar(entrega):
    permitidas = politica[entrega]
    problemas = []
    for nombre, licencia in dependencias:
        if licencia is None:
            problemas.append(f"{nombre}: sin licencia, no hay permiso")
        elif licencia not in permitidas:
            problemas.append(f"{nombre}: {licencia} necesita revision")
    return problemas

for entrega in politica:
    print(entrega.upper())
    for p in revisar(entrega):
        print("  -", p)`,
observa:['La GPL deja de ser un problema en el servicio web, porque ahí no se distribuye el programa. La AGPL sí lo es en los dos. El control no decide: señala lo que una persona debe mirar.']}],
ejercicios:[
{p:'Un proyecto tiene 192 dependencias. El 75 % es MIT, 24 son Apache 2.0 y 18 son BSD. ¿Cuántas quedan por revisar?',r:6,u:'dependencias',pista:'192 × 0,75 y resta.',sol:'144 + 24 + 18 = 186. Quedan 6.',py:'print(192-192*0.75-24-18)'},
{p:'Sustituir un componente GPL cuesta 9 días a 320 € al día. Una licencia comercial cuesta 1.900 €. ¿Cuánto ahorras con la opción barata?',r:980,u:'€',pista:'Compara 9 × 320 con 1.900.',sol:'2.880 − 1.900 = 980 € a favor de comprar la licencia.',py:'print(9*320-1900)'},
{p:'Combinas código MIT, Apache 2.0 y GPL 3.0 en un programa que distribuyes. ¿Bajo qué licencia va el conjunto? Escríbela como en SPDX, con la versión.',r:'GPL-3.0',u:'',pista:'Mira el final de la cadena de compatibilidad.',sol:'GPL-3.0. Las partes MIT y Apache conservan sus avisos.',py:'print("GPL-3.0")'}],
reto:{t:'Licencia del conjunto',p:['Completa `conjunto(licencias)`. Con la cadena MIT, Apache-2.0, GPL-3.0, AGPL-3.0, devuelve la que está más a la derecha entre las usadas.','Si alguna es `None` o no está en la cadena, devuelve `"revisar"`. Con la lista vacía devuelve `"libre eleccion"`.'],
plantilla:String.raw`CADENA = ["MIT", "Apache-2.0", "GPL-3.0", "AGPL-3.0"]

def conjunto(licencias):
    # Busca la mas exigente
    return CADENA[0] + "?"`,
solucion:String.raw`CADENA = ["MIT", "Apache-2.0", "GPL-3.0", "AGPL-3.0"]

def conjunto(licencias):
    if not licencias:
        return "libre eleccion"
    mayor = 0
    for l in licencias:
        if l not in CADENA:
            return "revisar"
        mayor = max(mayor, CADENA.index(l))
    return CADENA[mayor]`,
casos:[['conjunto(["MIT", "GPL-3.0", "Apache-2.0"])',"'GPL-3.0'"],['conjunto(["MIT", "MIT"])',"'MIT'"],['conjunto(["MIT", None])',"'revisar'"],['conjunto(["GPL-2.0", "Apache-2.0"])',"'revisar'"],['conjunto([])',"'libre eleccion'"],['conjunto(["AGPL-3.0", "MIT"])',"'AGPL-3.0'"]],
comentario:'GPL-2.0 se manda a revisar a propósito: con Apache 2.0 no se puede combinar y una cadena simple no sabe expresarlo.'},
practica:['Mira la licencia antes de instalar, junto con el mantenimiento y la seguridad. Cambiar después cuesta mucho más.','Genera un inventario de componentes, SBOM, en cada versión. Sirve para licencias y también para saber en minutos si te afecta una vulnerabilidad.','Si aceptas contribuciones, deja escrito bajo qué licencia llegan. Cambiarla más tarde exige el permiso de todos los autores.'],
errores:[
['Pensar que GitHub da permiso','Al publicar en abierto permites ver y bifurcar en la plataforma. Para usarlo en tu producto hace falta licencia.'],
['Borrar los avisos de autor','Es la única condición de MIT y la que más se incumple.'],
['Temer la GPL por usarla dentro','Sin distribución no hay obligación de publicar. Con la AGPL, revisa el uso por red.'],
['Copiar un fragmento y olvidar su origen','Anota de dónde viene. Una licencia también cubre trozos de código.']],
test:[
['¿Qué puedes hacer con un repositorio público sin licencia?',['Mirarlo, pero no usarlo en tu producto','Usarlo si citas al autor','Usarlo si no cobras por el producto'],0,'Sin licencia se aplican los derechos del autor.'],
['¿Qué activa la obligación principal de la GPL?',['Distribuir el programa','Modificarlo para uso interno','Ejecutarlo en tu servidor'],0,'El uso interno no obliga a publicar.'],
['¿Qué añade la AGPL?',['Cuenta también el uso a través de la red','Prohíbe cobrar por el servicio','Permite cerrar los cambios propios'],0,'Se pensó para servicios web.'],
['¿Se puede vender software GPL?',['Sí, entregando el código y los mismos derechos','No, porque el software libre tiene que ser gratuito','Sí, y cerrar el código a quien paga'],0,'Libre no significa gratis.'],
['¿Cuál elegirías para que cualquiera use tu biblioteca sin apenas condiciones?',['MIT','AGPL 3.0','Ninguna'],0,'Solo pide conservar el aviso.']],
fuentes:[['Choose a License · Tabla de permisos y condiciones (inglés)','https://choosealicense.com/appendix/'],['Choose a License · No license (inglés)','https://choosealicense.com/no-permission/'],['GNU · License Compatibility and Relicensing (inglés)','https://www.gnu.org/licenses/license-compatibility.html'],['SPDX · License List (inglés)','https://spdx.org/licenses/']]
})

ampliar('29.03',{
minutos:65,
clave:'Proteger datos no es poner una casilla. Es saber qué datos tienes, para qué, con qué base legal, cuánto tiempo y quién los toca. Si lo decides al diseñar, el cumplimiento sale casi solo. Si lo dejas para el final, sale carísimo.',
objetivos:['Reconocer un dato personal y sus roles.','Elegir una base jurídica para cada finalidad.','Aplicar minimización y plazos de borrado.','Reaccionar ante una solicitud o una brecha.'],
requiere:['17.10','10.03'],
abre:['29.04','29.05'],
desarrollo:[
{t:'Una app de comedor',p:[
'Un colegio te pide una aplicación para elegir menú. Guardas nombre, curso, alergias y si el menú es sin cerdo. Sin darte cuenta tienes datos de **menores**, de **salud** y quizá de **religión**. Los dos últimos son categorías especiales, con protección reforzada.',
'Es **dato personal** todo lo que se refiere a alguien identificado o identificable: también un identificador de dispositivo o una matrícula. Cambiar el nombre por un código no lo hace anónimo si alguien conserva la tabla.']},
{t:'Quién es quién',p:[
'El colegio decide para qué se usan los datos: es el **responsable**. Tú los tratas por encargo suyo: eres el **encargado**. Entre los dos tiene que haber un contrato que diga qué haces, con qué medidas y qué pasa al terminar. Si alojas en un proveedor de nube, es un subencargado y el colegio debe saberlo.']},
{t:'La base jurídica',p:[
{lista:['**Contrato:** hace falta para dar el servicio que te piden.','**Obligación legal:** una ley obliga a guardarlo, como las facturas.','**Consentimiento:** libre, específico y con una acción clara. Una casilla ya marcada no vale.','**Interés legítimo:** exige comparar tu interés con los derechos de la persona.','**Interés público** e **interés vital:** para administraciones y emergencias.']},
'El consentimiento no es la opción por defecto. Si la persona no puede decir que no sin consecuencias, no es libre. Y se puede retirar en cualquier momento.']},
{t:'Diseñar con menos',p:[
'**Minimización:** pide solo lo necesario. Para el comedor basta «sin gluten», no el informe médico. **Limitación del plazo:** decide cuándo se borra cada cosa y haz que ocurra solo. **Por defecto:** la opción más privada viene ya puesta.',
'Apunta cada uso en el **registro de actividades**: finalidad, datos, base, plazo y destinatarios. Si el riesgo es alto, como perfilar a mucha gente o tratar datos sensibles a gran escala, antes hay que hacer una evaluación de impacto.']},
{t:'Solicitudes y sustos',p:[
'Cualquiera puede pedir acceso, rectificación, supresión, oposición, limitación o portabilidad. Hay **un mes** para responder, ampliable otros dos si es complejo y avisando dentro del primero. Es gratis.',
'Si hay una **brecha** con riesgo para las personas, el responsable avisa a la autoridad en **72 horas** desde que la conoce. Si el riesgo es alto, avisa también a los afectados. Una pérdida de disponibilidad, como un cifrado malicioso, también es una brecha.']}
],
formal:[
{n:'Tratamiento lícito',f:'finalidad concreta + base jurídica + información',d:'Falta una y no se puede empezar.'},
{n:'Plazo de respuesta',f:'1 mes, + 2 si es complejo',d:'Se cuenta desde que se recibe la solicitud.'},
{n:'Aviso de brecha',f:'t_{aviso} − t_{conocimiento} ≤ 72 h',d:'Son horas seguidas, también en festivo. Puede enviarse por fases.'},
{n:'k-anonimato',f:'cada combinación aparece ≥ k veces',d:'Mide si alguien destaca en una tabla. Un k alto ayuda, pero no garantiza el anonimato.'}],
ejemplo:{t:'El registro de la app de comedor',p:['Antes de programar, el equipo rellena una fila por finalidad.'],
traza:{cab:['Finalidad','Datos','Base','Se borra'],filas:[['Servir el menú','Nombre, curso, tipo de menú','Servicio de comedor','Al acabar el curso'],['Evitar alergias','Alimentos que evitar','Consentimiento explícito de la familia','Al darse de baja'],['Cobrar','Datos bancarios','Contrato y ley fiscal','Según el plazo legal'],['Calcular compras','Número de menús por día','No son datos personales','Sin límite']]},
fin:['Al escribirlo aparecen decisiones de diseño. La cocina solo necesita «mesa 4, sin gluten», así que no ve nombres. La última fila usa totales, siempre que en un día no haya un único menú especial que delate a alguien.']},
codigo:[{t:'¿Se puede reconocer a alguien?',p:['La tabla no tiene nombres. Aun así, contamos cuántas personas comparten cada combinación de curso, zona y menú.'],
src:String.raw`from collections import Counter
filas = [
    ("3A", "Norte", "normal"), ("3A", "Norte", "normal"),
    ("3A", "Sur", "sin gluten"), ("3B", "Norte", "normal"),
    ("3B", "Norte", "normal"), ("3B", "Sur", "normal"),
    ("3A", "Norte", "sin gluten"), ("3B", "Sur", "normal"),
]

def analizar(filas, nombre):
    veces = Counter(filas)
    unicos = [f for f in filas if veces[f] == 1]
    print(f"{nombre}: k = {min(veces.values())}, reconocibles {len(unicos)} de {len(filas)}")
    for f in unicos:
        print("   ", f)

analizar(filas, "Tabla completa")
sin_zona = [(c, m) for c, z, m in filas]
analizar(sin_zona, "Sin la zona")`,
observa:['Dos personas son únicas y su alergia queda a la vista de quien conozca el barrio. Quitar una columna que nadie necesitaba sube k de 1 a 2. Minimizar protege incluso cuando la tabla se filtra.']}],
ejercicios:[
{p:'Conoces una brecha el viernes a las 18:00. ¿A qué hora del lunes vence el plazo de 72 horas?',r:18,u:'h',pista:'72 horas son tres días exactos.',sol:'Viernes 18:00 + 72 h = lunes 18:00. El fin de semana cuenta.',py:'print((18+72)%24)'},
{p:'Guardas 14 campos por alumno y solo usas 5. Hay 640 alumnos. ¿Cuántos valores dejas de almacenar al quitar los que sobran?',r:5760,u:'valores',pista:'9 campos por 640.',sol:'(14 − 5) × 640 = 5.760 valores que ya no se pueden filtrar.',py:'print((14-5)*640)'},
{p:'Una tabla agrupa a las personas en combinaciones con 7, 3, 12 y 4 casos. ¿Cuál es su k?',r:3,u:'',pista:'El grupo más pequeño.',sol:'k = 3: cada persona se confunde al menos con otras dos.',py:'print(min(7,3,12,4))'}],
reto:{t:'Borrar lo que ha caducado',p:['Completa `caducados(registros, plazos, hoy)`. Cada registro es `(id, tipo, dia)`, con el día en que se guardó como número. `plazos` da los días máximos por tipo.','Devuelve los `id` que hay que borrar: los que llevan **más** días que su plazo y también los que tienen un tipo sin plazo definido, porque nadie ha justificado guardarlos.'],
plantilla:String.raw`def caducados(registros, plazos, hoy):
    # Recorre y compara
    return None`,
solucion:String.raw`def caducados(registros, plazos, hoy):
    borrar = []
    for ident, tipo, dia in registros:
        if tipo not in plazos or hoy - dia > plazos[tipo]:
            borrar.append(ident)
    return borrar`,
casos:[['caducados([(1, "menu", 0), (2, "menu", 80)], {"menu": 30}, 100)','[1]'],['caducados([(1, "menu", 70)], {"menu": 30}, 100)','[]'],['caducados([(7, "foto", 99)], {"menu": 30}, 100)','[7]'],['caducados([], {"menu": 30}, 100)','[]'],['caducados([(1, "factura", 0), (2, "menu", 60)], {"menu": 30, "factura": 2000}, 100)','[2]']],
comentario:'En un sistema real, los tipos sin plazo se avisan antes de borrar. Lo importante es que no puedan quedarse para siempre sin que nadie lo decida.'},
practica:['Dibuja por dónde pasan los datos: formularios, registros, copias, hojas de cálculo, proveedores de correo y analítica. Los olvidos casi siempre están en las copias y en los registros.','Usa datos inventados en las pruebas. Copiar producción al portátil es una de las fugas más comunes.','Ensaya una brecha: quién decide, a quién se llama y dónde está el formulario. Con 72 horas no hay tiempo para averiguarlo.'],
errores:[
['Pedir consentimiento para todo','Si el dato es imprescindible para el servicio, la base suele ser el contrato. Pedir permiso confunde.'],
['Llamar anónimo a lo seudonimizado','Si se puede volver a la persona, sigue siendo dato personal.'],
['Guardarlo todo por si acaso','Cada dato de más es coste, riesgo y trabajo cuando alguien pide borrarlo.'],
['Copiar la política de otra web','Describe tratamientos que no haces y calla los tuyos.']],
test:[
['¿Quién decide la finalidad del tratamiento?',['El responsable','El encargado','El proveedor de nube'],0,'El encargado actúa siguiendo sus instrucciones.'],
['¿Qué consentimiento es válido?',['Una acción clara y libre para algo concreto','Una casilla marcada que se puede quitar','Seguir navegando tras ver el aviso'],0,'El silencio no es consentimiento.'],
['¿Cuánto hay para responder a una solicitud de acceso?',['Un mes, en general','72 horas','Tres meses, en general'],0,'Las 72 horas son para las brechas.'],
['Un cifrado malicioso deja los datos inaccesibles y no se copian. ¿Es una brecha?',['Sí, afecta a la disponibilidad','No, nadie ha leído los datos','Solo si se paga el rescate pedido'],0,'Cuentan confidencialidad, integridad y disponibilidad.'],
['¿Qué es minimizar?',['Recoger solo lo necesario para la finalidad','Guardar todos los datos en un sitio cifrado','Pedir todo y borrar después lo que sobre'],0,'Lo que no tienes no se puede perder.']],
fuentes:[['AEPD · Guía del RGPD para responsables de tratamiento','https://www.aepd.es/guias/guia-rgpd-para-responsables-de-tratamiento.pdf'],['AEPD · Brechas de datos personales','https://www.aepd.es/es/derechos-y-deberes/cumple-tus-deberes/medidas-de-cumplimiento/brechas-de-datos-personales']]
})

ampliar('29.04',{
revisada:'2026-12-30',
minutos:65,
clave:'Europa regula el software según el papel que cumples y el riesgo que creas. El Reglamento de IA, la ley de ciberresiliencia y las normas de datos y plataformas tienen calendarios distintos. Lo útil no es memorizarlos, sino saber qué preguntas te sitúan.',
objetivos:['Situar un sistema de IA en su nivel de riesgo.','Conocer el calendario vigente a finales de 2026.','Saber qué pide la ciberresiliencia a un producto digital.','Comprobar una norma en su fuente oficial.'],
requiere:['29.03','17.09','21.10'],
abre:['29.05','29.06'],
desarrollo:[
{t:'Primero, qué eres tú',p:[
'Vendes un programa que ordena currículos con IA. ¿Eres quien lo **desarrolla** y pone en el mercado, o quien lo **usa** en su empresa? ¿Es un producto que se instala o un servicio? La misma tecnología tiene obligaciones distintas según la respuesta.',
'Un **reglamento** europeo se aplica directamente en todos los países. Una **directiva** necesita que cada país apruebe una ley. Esa diferencia explica por qué la NIS2, sobre ciberseguridad de sectores esenciales, debía estar lista en octubre de 2024 y en España seguía sin una ley que la incorporase en diciembre de 2026. En julio de ese año la Comisión llevó a España, y a otros tres países, ante el Tribunal de Justicia de la Unión por ese retraso.']},
{t:'Reglamento de IA: cuatro niveles',p:[
{lista:['**Inaceptable:** prohibido. Puntuación social, manipulación dañina o reconocer emociones en el trabajo y en clase, con excepciones.','**Alto:** permitido con requisitos. Seleccionar personal, puntuar exámenes, conceder crédito.','**Transparencia:** hay que avisar. Un asistente conversacional o una imagen generada.','**Mínimo:** sin reglas específicas. Un filtro de correo basura o la IA de un videojuego.']},
'Lo que cuenta es el **uso**, no el algoritmo. El mismo modelo es de riesgo mínimo si ordena tus fotos y alto si ordena candidatos.']},
{t:'El calendario cambió en 2026',p:[
'Muchas guías siguen citando agosto de 2026 para todo. El Reglamento (UE) 2026/1744, conocido como ómnibus digital de IA, retrasó la parte de alto riesgo.',
{tabla:{cab:['Fecha','Qué se aplica'],filas:[['2 feb. 2025','Primeras prohibiciones'],['2 ago. 2025','Modelos de uso general'],['2 ago. 2026','Aplicación general y transparencia'],['2 dic. 2026','Nueva prohibición de imágenes sexuales sin consentimiento y de abuso infantil. Fin del margen para marcar contenido en sistemas que ya existían'],['2 dic. 2027','Alto riesgo del anexo III, como empleo o educación'],['2 ago. 2028','Alto riesgo dentro de productos regulados']],pie:'Situación a diciembre de 2026, según la Comisión Europea.'}},
{figura:'<svg viewBox="0 0 560 208" role="img" aria-label="Calendario del Reglamento de IA entre febrero de 2025 y agosto de 2028"><path d="M30 105L540 105" stroke="#8fa8a0" stroke-width="3" fill="none"/><path d="M55.2 105L55.2 77" stroke="#0e6e62" stroke-width="2" fill="none"/><circle cx="55.2" cy="105" r="7" fill="#0e6e62"/><text x="58" y="51" text-anchor="middle" fill="#0e6e62">2 feb. 2025</text><text x="58" y="69" text-anchor="middle" fill="#10312b">prohibiciones</text><path d="M116.2 105L116.2 133" stroke="#0e6e62" stroke-width="2" fill="none"/><circle cx="116.2" cy="105" r="7" fill="#0e6e62"/><text x="116.2" y="150" text-anchor="middle" fill="#0e6e62">2 ago. 2025</text><text x="116.2" y="168" text-anchor="middle" fill="#10312b">uso general</text><path d="M238.2 105L238.2 77" stroke="#0e6e62" stroke-width="2" fill="none"/><circle cx="238.2" cy="105" r="7" fill="#0e6e62"/><text x="238.2" y="51" text-anchor="middle" fill="#0e6e62">2 ago. 2026</text><text x="238.2" y="69" text-anchor="middle" fill="#10312b">transparencia</text><path d="M278.8 105L278.8 133" stroke="#0e6e62" stroke-width="2" fill="none"/><circle cx="278.8" cy="105" r="7" fill="#0e6e62"/><text x="278.8" y="150" text-anchor="middle" fill="#0e6e62">2 dic. 2026</text><text x="278.8" y="168" text-anchor="middle" fill="#10312b">más prohibiciones</text><path d="M400.8 105L400.8 77" stroke="#aa491d" stroke-width="2" fill="none"/><circle cx="400.8" cy="105" r="7" fill="#aa491d"/><text x="400.8" y="51" text-anchor="middle" fill="#aa491d">2 dic. 2027</text><text x="400.8" y="69" text-anchor="middle" fill="#10312b">alto riesgo, anexo III</text><path d="M482.2 105L482.2 133" stroke="#aa491d" stroke-width="2" fill="none"/><circle cx="482.2" cy="105" r="7" fill="#aa491d"/><text x="482.2" y="150" text-anchor="middle" fill="#aa491d">2 ago. 2028</text><text x="482.2" y="168" text-anchor="middle" fill="#10312b">en productos</text><text x="55" y="196" fill="#0e6e62">verde: ya se aplica</text><text x="505" y="196" text-anchor="end" fill="#aa491d">naranja: pendiente</text></svg>',pie:'Los mismos plazos en una línea de tiempo, vistos a 30 de diciembre de 2026.'}]},
{t:'Ciberresiliencia: productos con software',p:[
'El Reglamento de Ciberresiliencia, CRA, afecta a quien fabrica productos con elementos digitales, desde una cámara hasta un programa. Pide seguridad desde el diseño, gestión de vulnerabilidades y actualizaciones.',
'Se aplica por completo el **11 de diciembre de 2027**, pero desde el **11 de septiembre de 2026** ya hay que notificar las vulnerabilidades explotadas y los incidentes graves: alerta en 24 horas, notificación en 72 e informe final después.']},
{t:'Datos y plataformas',p:[
'El **Reglamento de Datos**, aplicable desde septiembre de 2025, da a quien usa un aparato conectado acceso a los datos que genera y facilita cambiar de proveedor de nube. El **de Servicios Digitales**, DSA, regula cómo las plataformas gestionan contenidos ilegales y explican sus decisiones. El **de Mercados Digitales**, DMA, limita a unas pocas empresas muy grandes: a finales de 2026 son siete, entre ellas Alphabet, Amazon, Apple y Meta.',
'Todo esto se suma a la protección de datos. Cumplir una no te libra de las otras.']}
],
formal:[
{n:'Clasificar un sistema de IA',f:'prohibido → alto riesgo → transparencia → mínimo',d:'Pregunta en ese orden. Un sistema de alto riesgo también puede tener deberes de transparencia.'},
{n:'Reglamento',f:'se aplica en toda la UE tal cual',d:'Puede tener fechas distintas por artículos.'},
{n:'Directiva',f:'objetivo común + ley de cada país',d:'Mira siempre la norma nacional.'},
{n:'Plazos de aviso del CRA',f:'24 h → 72 h → informe final',d:'El final llega 14 días después de tener la corrección, o un mes después de la notificación si es un incidente grave.'}],
ejemplo:{t:'Cuatro productos de la misma empresa',p:['La empresa los clasifica según su uso previsto, a 30 de diciembre de 2026.'],
traza:{cab:['Producto','Nivel','Desde cuándo','Qué hacer ya'],filas:[['Asistente de la tienda','Transparencia','Ago. 2026','Decir que es una IA'],['Filtro de currículos','Alto, anexo III','Dic. 2027','Datos, registros y supervisión humana'],['Detector de emociones en reuniones','Prohibido','Feb. 2025','No venderlo'],['Corrector ortográfico','Mínimo','Sin plazo','Nada específico']]},
fin:['El filtro de currículos tiene un año de margen, no una exención. Los registros y la calidad de los datos no se improvisan, y la protección de datos y la ley laboral ya se le aplican hoy.']},
codigo:[{t:'Un clasificador de preguntas',p:['Sigue el orden de la norma con unas pocas categorías de ejemplo. Es una ayuda para pensar, no un dictamen.'],
src:String.raw`prohibidos = ["puntuacion social", "emociones en el trabajo"]
alto = {"empleo": "2027-12-02", "educacion": "2027-12-02",
        "credito": "2027-12-02", "producto regulado": "2028-08-02"}

def clasificar(uso, habla_con_personas=False, genera_contenido=False):
    if uso in prohibidos:
        return "PROHIBIDO", "2025-02-02"
    if uso in alto:
        return "alto riesgo", alto[uso]
    if habla_con_personas or genera_contenido:
        return "transparencia", "2026-08-02"
    return "minimo", None

hoy = "2026-12-30"
sistemas = [("asistente de tienda", "ventas", True), ("filtro de cv", "empleo", False),
            ("lector de caras", "emociones en el trabajo", False), ("antispam", "correo", False)]
for nombre, uso, habla in sistemas:
    nivel, fecha = clasificar(uso, habla)
    if fecha is None:
        estado = "sin obligaciones especificas"
    else:
        estado = "ya se aplica" if fecha <= hoy else "se aplica desde " + fecha
    print(f"{nombre:20s} {nivel:14s} {estado}")`,
observa:['Las fechas en formato año-mes-día se comparan bien como texto. Si una fecha cambia, y ya ha pasado una vez, solo tocas los datos y no la lógica.']}],
ejercicios:[
{p:'Descubres una vulnerabilidad explotada el martes a las 10:00. ¿Cuántas horas hay entre el límite de la alerta temprana y el de la notificación completa?',r:48,u:'h',pista:'24 h y 72 h.',sol:'72 − 24 = 48 horas.',py:'print(72-24)'},
{p:'¿Cuántos días faltan desde el 30 de diciembre de 2026 hasta el 2 de diciembre de 2027?',r:337,u:'días',pista:'Un año menos 28 días.',sol:'Del 30 de diciembre al 30 de diciembre hay 365. Restas 28: 337.',py:'from datetime import date\nprint((date(2027,12,2)-date(2026,12,30)).days)'},
{p:'Una norma permite multas de hasta 15 millones de euros o el 3 % de la facturación mundial, lo que sea mayor. La empresa factura 800 millones. ¿Cuál es el máximo en millones?',r:24,u:'millones de €',pista:'Compara 15 con el 3 % de 800.',sol:'0,03 × 800 = 24, mayor que 15.',py:'print(max(15,0.03*800))'}],
reto:{t:'Qué me obliga hoy',p:['Completa `vigentes(normas, hoy)`. Cada norma es `(nombre, tipo, fecha, nacional)`. `tipo` es `"reglamento"` o `"directiva"`, y `nacional` es la fecha de la ley que la incorpora, o `None`.','Un reglamento está vigente si su fecha ha llegado. Una directiva, a estos efectos, solo si existe ley nacional y su fecha ha llegado. Devuelve los nombres en el mismo orden. Las fechas son textos `"AAAA-MM-DD"`.'],
plantilla:String.raw`def vigentes(normas, hoy):
    # Cuidado con las directivas
    return None`,
solucion:String.raw`def vigentes(normas, hoy):
    lista = []
    for nombre, tipo, fecha, nacional in normas:
        aplicable = fecha if tipo == "reglamento" else nacional
        if aplicable is not None and aplicable <= hoy:
            lista.append(nombre)
    return lista`,
casos:[['vigentes([("Datos", "reglamento", "2025-09-12", None), ("NIS2", "directiva", "2024-10-17", None)], "2026-12-30")',"['Datos']"],['vigentes([("CRA", "reglamento", "2027-12-11", None)], "2026-12-30")','[]'],['vigentes([("X", "directiva", "2020-01-01", "2021-05-05")], "2021-05-05")',"['X']"],['vigentes([], "2026-12-30")','[]']],
comentario:'Es una simplificación útil. Una directiva sin incorporar puede tener algunos efectos frente al Estado, y los reglamentos suelen entrar por partes.'},
practica:['Ve siempre a la fuente: EUR-Lex o el BOE, y la página de la Comisión para el calendario. Mira la fecha de cualquier artículo, incluida esta ficha.','Lleva una lista de tus productos con uso previsto, papel que cumples, normas y responsable. Una tabla actualizada vale más que un informe de cien páginas.','Muchas obligaciones son buena ingeniería: registros, inventario de componentes, actualizaciones y documentación. Empieza por ahí.'],
errores:[
['Fiarse de un calendario antiguo','El de la IA se modificó en julio de 2026. Comprueba la versión vigente.'],
['Creer que solo afecta a grandes empresas','Varias normas alivian a las pequeñas, pero casi ninguna las excluye del todo.'],
['Clasificar por la tecnología','Un modelo sencillo que decide quién consigue un empleo es de alto riesgo.'],
['Pensar que fuera de Europa no se aplica','Cuenta si ofreces el producto en la Unión, no dónde está tu oficina.']],
test:[
['¿Qué decide el nivel de riesgo de una IA?',['Para qué se usa','El número de parámetros','El lenguaje de programación'],0,'La norma clasifica usos.'],
['¿Desde cuándo se aplican las reglas de alto riesgo del anexo III?',['2 de diciembre de 2027','2 de agosto de 2026','2 de febrero de 2025'],0,'El cambio de 2026 las retrasó.'],
['¿Qué diferencia una directiva?',['Necesita una ley de cada país','Se aplica igual en todos','Es solo una recomendación'],0,'El reglamento se aplica directamente.'],
['Un fabricante detecta una vulnerabilidad que se está explotando. ¿Cuál es el primer plazo?',['24 horas','72 horas','14 días'],0,'La obligación de avisar rige desde septiembre de 2026.'],
['Tu tienda usa un asistente automático. ¿Qué debes hacer?',['Informar de que es una IA','Nada, si no guarda datos','Pedir una autorización previa'],0,'Es un deber de transparencia.']],
fuentes:[['Comisión Europea · Calendario de aplicación del Reglamento de IA (inglés)','https://ai-act-service-desk.ec.europa.eu/en/ai-act/timeline/timeline-implementation-eu-ai-act'],['EUR-Lex · Reglamento (UE) 2026/1744 (inglés)','https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng'],['Comisión Europea · Obligaciones de notificación del Reglamento de Ciberresiliencia','https://digital-strategy.ec.europa.eu/es/policies/cra-reporting'],['Comisión Europea · Data Act (inglés)','https://digital-strategy.ec.europa.eu/en/policies/data-act'],['Comisión Europea · Preguntas y respuestas sobre el Reglamento de Servicios Digitales (inglés)','https://digital-strategy.ec.europa.eu/en/faqs/digital-services-act-questions-and-answers'],['Comisión Europea · Empresas designadas por el Reglamento de Mercados Digitales (inglés)','https://digital-markets-act.ec.europa.eu/gatekeepers-portal_en'],['Comisión Europea · Recurso contra España y otros países por la NIS2 (inglés)','https://digital-strategy.ec.europa.eu/en/news/commission-refers-ireland-spain-france-and-netherlands-court-justice-failing-transpose-rules']]
})

ampliar('29.05',{
revisada:'2026-12-30',
minutos:55,
clave:'La ley marca un mínimo y llega tarde. Cada día tomas decisiones técnicas que afectan a personas que no están en la reunión. La ética profesional consiste en verlas a tiempo, analizarlas con método y saber decir que no con argumentos.',
objetivos:['Identificar a los afectados por un sistema.','Analizar un dilema paso a paso.','Medir un trato desigual entre grupos.','Plantear una objeción de forma eficaz.'],
requiere:['01.10','29.03'],
abre:['29.06','29.09'],
desarrollo:[
{t:'Nadie te pide que hagas daño',p:[
'Te piden que el botón de darse de baja «no se vea tanto». O que envíes ya la versión, aunque el fallo de seguridad «casi nunca» ocurra. Los problemas éticos reales tienen este aspecto: pequeños, urgentes y con una buena excusa.',
'La pregunta «¿es legal?» no basta. Algo puede ser legal y engañar, y la norma puede llegar años después del daño.']},
{t:'Lo que dice la profesión',p:[
'El código ético de la ACM, una asociación internacional de informática, resume lo esencial: contribuir al bienestar, evitar el daño, ser honesto, no discriminar, respetar el trabajo ajeno, la privacidad y la confidencialidad.',
'También pide algo menos citado: trabajar solo en lo que sabes hacer, dar evaluaciones completas con sus riesgos y avisar de las señales de peligro. No da respuestas automáticas. Sirve para nombrar qué está en juego.']},
{t:'Un método para pensar',p:[
{pasos:[['Hechos','Qué se sabe y qué se supone.'],['Afectados','Quién gana, quién pierde y quién no puede quejarse.'],['Alternativas','Al menos tres. Casi nunca son solo «hacerlo» o «dimitir».'],['Pruebas','¿Lo explicarías a un afectado? ¿Y si saliera en las noticias?'],['Decisión','Escríbela, con sus razones y con lo que harás si sale mal.']]},
'Escribir es la parte importante. Obliga a aclarar y deja constancia de que se pensó.']},
{t:'Trato desigual que nadie programó',p:[
'Un sistema que selecciona candidatos aprende de decisiones pasadas y repite sus sesgos. Quitar la columna de sexo no lo arregla: el código postal o el nombre de un club pueden sustituirla.',
'Hay que **medir por grupos**. Una comprobación sencilla compara las tasas de selección. Si el grupo menos favorecido queda por debajo del 80 % del más favorecido, conviene investigar. Es una señal de alerta que se usa en Estados Unidos, no un límite legal español ni una prueba de discriminación.']},
{t:'Decir que no',p:[
'Empieza por entender el objetivo y ofrece otra forma de lograrlo: «Si la baja es fácil, tendremos menos reclamaciones y más gente que vuelve». Habla del riesgo concreto y propón un paso pequeño.',
'Si no funciona, déjalo por escrito y sube un nivel. Para infracciones graves existe en España la Ley 2/2023, que obliga a tener un canal interno a las empresas de 50 o más personas, entre otras organizaciones, y protege a quien informa. Antes de dar ese paso, busca consejo.']}
],
formal:[
{n:'Daño esperado',f:'Σ probabilidad × gravedad × personas',d:'Ayuda a comparar, pero no justifica un daño grave a pocos por un beneficio pequeño a muchos.'},
{n:'Tasa de selección',f:'elegidos_{g} / candidatos_{g}',d:'Se calcula para cada grupo g.'},
{n:'Razón de impacto',f:'tasa menor / tasa mayor',d:'Por debajo de 0,8 se suele investigar.'},
{n:'Patrón oscuro',f:'diseño que lleva a hacer algo que no se quería',d:'Por ejemplo, darse de alta con un clic y de baja con ocho pasos y una llamada.'}],
ejemplo:{t:'El fallo que casi nunca ocurre',p:['Una app de citas médicas pierde una reserva de cada 5.000 y no avisa. Hay que decidir si se lanza mañana. Se esperan 20.000 reservas al mes.'],
traza:{cab:['Alternativa','Citas perdidas al mes','Coste','Problema'],filas:[['Lanzar y callar','4','Ninguno','Alguien puede quedarse sin atención'],['Lanzar avisando en letra pequeña','4','Ninguno','Nadie lo lee'],['Lanzar con comprobación y mensaje','0 sin avisar','2 días','Se retrasa un poco'],['Retrasar todo un mes','0','Alto','Siguen llamando por teléfono']]},
fin:['Al buscar alternativas aparece una buena que no estaba en la discusión inicial. No arregla la causa, pero ninguna persona cree tener una cita que no existe. Se lanza dos días después, se anota el fallo y se fija fecha para corregirlo.']},
codigo:[{t:'Medir el trato por grupos',p:['Datos inventados de un filtro automático de candidaturas en dos puestos.'],
src:String.raw`datos = {   # puesto: {grupo: (candidatos, elegidos)}
    "tecnico": {"A": (400, 160), "B": (100, 45)},
    "ventas": {"A": (100, 10), "B": (400, 48)},
}

def razon(tasas):
    return min(tasas.values()) / max(tasas.values())

total = {"A": [0, 0], "B": [0, 0]}
for puesto, grupos in datos.items():
    tasas = {}
    for g, (n, e) in grupos.items():
        tasas[g] = e / n
        total[g][0] += n
        total[g][1] += e
    print(f"{puesto:8s} A {100 * tasas['A']:.0f} %  B {100 * tasas['B']:.0f} %  razon {razon(tasas):.2f}")

globales = {g: e / n for g, (n, e) in total.items()}
print(f"{'total':8s} A {100 * globales['A']:.0f} %  B {100 * globales['B']:.0f} %  razon {razon(globales):.2f}")`,
observa:['En cada puesto el grupo B sale algo mejor. En el total sale mucho peor, porque B se presenta sobre todo al puesto con menos plazas. Es la paradoja de Simpson. El número avisa, pero hay que mirar por qué ocurre antes de concluir.']}],
ejercicios:[
{p:'Eligen a 30 de 120 personas del grupo A y a 18 de 100 del B. ¿Cuál es la razón de impacto?',r:.72,tol:.001,u:'',pista:'Calcula las dos tasas y divide la menor entre la mayor.',sol:'0,25 y 0,18. 0,18/0,25 = 0,72, por debajo de 0,8: hay que investigar.',py:'print((18/100)/(30/120))'},
{p:'Un fallo ocurre en 1 de cada 8.000 operaciones y hay 60.000 al mes. ¿Cuántas personas afectadas esperas en un año?',r:90,u:'personas',pista:'60.000 × 12 / 8.000.',sol:'7,5 al mes, 90 al año. «Casi nunca» son 90 personas.',py:'print(60000*12/8000)'},
{p:'Darse de alta exige 2 pasos y darse de baja 9. ¿Cuántas veces más pasos tiene la baja?',r:4.5,u:'veces',pista:'9/2.',sol:'4,5 veces. Una diferencia así es difícil de defender ante un usuario.',py:'print(9/2)'}],
reto:{t:'Vigilar todos los grupos',p:['Completa `alertas(grupos, umbral)`. `grupos` asocia cada nombre con `(candidatos, elegidos)`. Devuelve, en orden alfabético, los grupos cuya tasa dividida entre la mayor tasa sea menor que `umbral`.','Ignora los grupos sin candidatos. Si la mayor tasa es 0, devuelve la lista vacía.'],
plantilla:String.raw`def alertas(grupos, umbral):
    # Calcula tasas y compara con la mayor
    return None`,
solucion:String.raw`def alertas(grupos, umbral):
    tasas = {g: e / n for g, (n, e) in grupos.items() if n > 0}
    if not tasas or max(tasas.values()) == 0:
        return []
    mayor = max(tasas.values())
    return sorted(g for g, t in tasas.items() if t / mayor < umbral)`,
casos:[['alertas({"A": (120, 30), "B": (100, 18)}, 0.8)',"['B']"],['alertas({"A": (100, 50), "B": (100, 45)}, 0.8)','[]'],['alertas({"A": (0, 0), "B": (10, 5), "C": (10, 1)}, 0.8)',"['C']"],['alertas({"A": (10, 0)}, 0.8)','[]'],['alertas({"z": (10, 1), "b": (10, 2), "m": (10, 9)}, 0.8)',"['b', 'z']"]],
comentario:'Con grupos pequeños la tasa baila mucho por azar. Un 0 de 3 no demuestra nada, pero sí invita a recoger más datos.'},
practica:['Añade dos preguntas a la revisión de diseño: quién puede salir perjudicado y cómo nos enteraríamos. Cinco minutos bastan casi siempre.','Prueba tu producto con quien peor lo tiene: conexión lenta, lector de pantalla, poco idioma, prisa y miedo.','Si te equivocas, dilo pronto. Informar de un fallo propio con la solución en marcha genera más confianza que ocultarlo.'],
errores:[
['«Yo solo programo»','Quien construye es quien mejor ve algunos riesgos, y a veces el único.'],
['Confundir legal con aceptable','La ley es el suelo, no el objetivo.'],
['Creer que el algoritmo es neutral','Repite lo que hay en los datos y en el objetivo que elegiste.'],
['Convertirlo en un ataque personal','Discute la decisión y sus consecuencias. Acusar cierra la conversación.']],
test:[
['¿Qué alternativa suele faltar en un dilema?',['Una intermedia que nadie ha propuesto','Hacer lo que pide el responsable','Negarse y asumir lo que pase'],0,'Obligarte a buscar tres rompe el falso «sí o no».'],
['Quitas la columna de sexo de los datos. ¿Se acaba el sesgo?',['No, otras variables pueden sustituirla','Sí, porque el modelo ya no conoce el dato','Sí, si hay datos suficientes'],0,'Hay que medir el resultado por grupos.'],
['Una razón de impacto de 0,7 indica que',['hay que investigar la diferencia','queda probada la discriminación','el 70 % de los casos son correctos'],0,'Es una alarma, no un veredicto.'],
['¿Qué es un patrón oscuro?',['Un diseño que empuja a lo que no querías','Un diseño que nadie ha probado antes','Un anuncio dentro de la página'],0,'Suele jugar con la prisa o el cansancio.'],
['¿Cuál es el mejor primer paso para objetar?',['Entender el objetivo y proponer otra vía','Negarse por escrito y esperar','Hacerlo y objetar al terminar'],0,'Muchas veces el objetivo se puede lograr de otra forma.']],
fuentes:[['ACM · Code of Ethics and Professional Conduct (inglés)','https://www.acm.org/code-of-ethics'],['BOE · Ley 2/2023, de protección de las personas que informen sobre infracciones','https://boe.es/boe/dias/2023/02/21/pdfs/BOE-A-2023-4513.pdf'],['Autoridad de Protección del Informante · Preguntas frecuentes sobre el canal interno','https://www.proteccioninformante.gob.es/content/dam/aipi/documentos/FAQ_RSII.pdf'],['Comisión Europea · Reglamento de IA, usos prohibidos y de alto riesgo (inglés)','https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai']]
})

ampliar('29.06',{
minutos:60,
clave:'Gestionar un producto es decidir qué construir y, sobre todo, qué no. Se parte de un resultado que se quiere cambiar, se comparan opciones con criterios visibles y se aprende con la versión más pequeña que pueda darte una respuesta.',
objetivos:['Distinguir resultado de entrega.','Comparar propuestas con RICE.','Definir un producto mínimo viable honesto.','Mantener una lista de trabajo que sirva para decidir.'],
requiere:['19.02','28.02','28.10'],
abre:['29.07','29.09'],
desarrollo:[
{t:'La fábrica de funciones',p:[
'Un equipo entrega 40 funciones en un año. Todas a tiempo. Las reservas de la biblioteca siguen igual, y la mitad de las funciones no las usa nadie. Han producido mucho y no han cambiado nada.',
'Una **entrega** es lo que construyes: un filtro nuevo. Un **resultado** es lo que cambia para alguien: encontrar un libro en un minuto en vez de cuatro. El trabajo de producto se mide por lo segundo.']},
{t:'Del objetivo a la oportunidad',p:[
'Empieza por un objetivo con número y fecha: «que el 60 % de las búsquedas acabe en reserva en junio; hoy es el 42 %». Debajo cuelgan los problemas que lo impiden, sacados de la investigación. Y debajo de cada problema, varias soluciones posibles.',
'Este árbol evita saltar de una ocurrencia al código. Si alguien propone un chat con IA, la pregunta es a qué problema del árbol responde. También enseña dónde no tenéis datos: un problema sin pruebas colgando debajo es una tarea de investigación, no de programación.',
{figura:'<svg viewBox="0 0 560 218" role="img" aria-label="Árbol con un objetivo, dos problemas y dos soluciones posibles para cada problema"><rect x="115" y="16" width="330" height="32" rx="7" fill="#103b34"/><text x="280" y="37" text-anchor="middle" fill="#ffffff">El 60 % de búsquedas acaba en reserva</text><path d="M280 48L141 88" stroke="#8fa8a0" stroke-width="2" fill="none"/><path d="M280 48L419 88" stroke="#8fa8a0" stroke-width="2" fill="none"/><path d="M141 120L72 158" stroke="#8fa8a0" stroke-width="2" fill="none"/><path d="M141 120L210 158" stroke="#8fa8a0" stroke-width="2" fill="none"/><path d="M419 120L350 158" stroke="#8fa8a0" stroke-width="2" fill="none"/><path d="M419 120L488 158" stroke="#8fa8a0" stroke-width="2" fill="none"/><rect x="41" y="88" width="200" height="32" rx="7" fill="#f6ddcf"/><text x="141" y="109" text-anchor="middle" fill="#10312b">No encuentra el libro</text><rect x="319" y="88" width="200" height="32" rx="7" fill="#f6ddcf"/><text x="419" y="109" text-anchor="middle" fill="#10312b">No sabe si está libre</text><rect x="12" y="158" width="120" height="50" rx="7" fill="#b4edcf"/><text x="72" y="179" text-anchor="middle" fill="#10312b">Buscar sin</text><text x="72" y="197" text-anchor="middle" fill="#10312b">acentos</text><rect x="150" y="158" width="120" height="50" rx="7" fill="#b4edcf"/><text x="210" y="179" text-anchor="middle" fill="#10312b">Sugerir</text><text x="210" y="197" text-anchor="middle" fill="#10312b">títulos</text><rect x="290" y="158" width="120" height="50" rx="7" fill="#b4edcf"/><text x="350" y="179" text-anchor="middle" fill="#10312b">Avisar al</text><text x="350" y="197" text-anchor="middle" fill="#10312b">estar listo</text><rect x="428" y="158" width="120" height="50" rx="7" fill="#b4edcf"/><text x="488" y="179" text-anchor="middle" fill="#10312b">Mostrar</text><text x="488" y="197" text-anchor="middle" fill="#10312b">ejemplares</text></svg>',pie:'Arriba el objetivo, en medio los problemas y abajo las ideas. Una idea que no cuelga de ningún problema no tiene todavía motivo.'}]},
{t:'Comparar con criterios visibles',p:[
'**RICE** es un método popularizado por la empresa Intercom. Da una puntuación con cuatro factores.',
{lista:['**Alcance:** personas afectadas en un periodo.','**Impacto** en cada una: 3 masivo, 2 alto, 1 medio, 0,5 bajo y 0,25 mínimo.','**Confianza:** 100 % con datos, 80 % media y 50 % baja.','**Esfuerzo:** meses de trabajo de una persona.']},
'El número no decide. Sirve para que las suposiciones estén a la vista. Si alguien no está de acuerdo, puede decir qué factor cambiaría, en lugar de quién manda más.']},
{t:'El producto mínimo viable',p:[
'Un **producto mínimo viable**, MVP, es la versión más pequeña que permite comprobar la hipótesis más arriesgada con usuarios reales. No es una primera versión mala. Puede incluso no tener código: atender a diez personas a mano y ver si vuelven.',
'Decide antes qué resultado te haría seguir, cambiar o parar. Si no, cualquier dato parecerá una buena noticia.']},
{t:'La lista y el mapa',p:[
'El **backlog** es la lista ordenada de lo que se necesita para mejorar el producto. En Scrum la ordena una sola persona, no un comité. Lo de arriba está detallado y lo de abajo es apenas una idea. Lo que lleva un año abajo se borra: si importa, volverá.',
'El **mapa de ruta** cuenta hacia dónde vais. Funciona mejor con «ahora, después, más tarde» y problemas que resolver que con funciones y fechas a doce meses vista, que nadie puede cumplir.']}
],
formal:[
{n:'RICE',f:'(alcance × impacto × confianza) / esfuerzo',d:'Solo compara propuestas estimadas con las mismas unidades y el mismo periodo.'},
{n:'Hipótesis',f:'creemos que X hará Y para Z; lo sabremos si M ≥ umbral',d:'El umbral se escribe antes de probar.'},
{n:'Coste de retraso',f:'valor perdido por semana de espera',d:'Dividido entre la duración, ordena bien lo urgente y corto.'},
{n:'Retención',f:'siguen en el periodo t / empezaron en el periodo 0',d:'Si cae hasta cero, crecer solo llena un cubo agujereado.'}],
ejemplo:{t:'Tres ideas para la biblioteca',p:['Alcance en personas al trimestre y esfuerzo en meses de una persona.'],
traza:{cab:['Idea','Alcance','Impacto','Confianza','Esfuerzo','RICE'],filas:[['Avisar cuando el libro esté listo','4.000','1','80 %','1','3.200'],['Buscar sin acentos ni errores','9.000','1','100 %','2','4.500'],['Asistente con IA','9.000','2','50 %','6','1.500']]},
fin:['El buscador va primero y el aviso después. El asistente no se descarta: su punto débil es la confianza. Una semana de prueba con respuestas escritas a mano puede subirla o ahorrar seis meses. Reducir la duda también es trabajo de producto.']},
codigo:[{t:'¿Cuánto depende el orden de las estimaciones?',p:['Recalcula el orden variando la estimación más dudosa, el esfuerzo de cada idea, de la mitad al doble.'],
src:String.raw`ideas = {
    "aviso": (4000, 1, 0.8, 1),
    "buscador": (9000, 1, 1.0, 2),
    "asistente": (9000, 2, 0.5, 6),
}

def rice(a, i, c, e):
    return a * i * c / e

def orden(tabla):
    return sorted(tabla, key=lambda n: -rice(*tabla[n]))

print("Base:", [(n, round(rice(*ideas[n]))) for n in orden(ideas)])
for nombre in ideas:
    for factor in (0.5, 2):
        prueba = dict(ideas)
        a, i, c, e = ideas[nombre]
        prueba[nombre] = (a, i, c, e * factor)
        cambio = "" if orden(prueba) == orden(ideas) else "  <- cambia"
        print(f"{nombre:9s} x{factor}: {' > '.join(orden(prueba))}{cambio}")`,
observa:['Los dos primeros se intercambian con errores de estimación muy normales. En cambio, el asistente sigue último en todos los casos. Eso es lo que puedes afirmar con seguridad: discutir decimales entre los dos primeros no merece la pena.']}],
ejercicios:[
{p:'Una idea alcanza a 2.500 personas, impacto 2, confianza 80 % y esfuerzo 4. ¿Cuál es su RICE?',r:1000,u:'',pista:'Multiplica los tres primeros y divide.',sol:'2.500 × 2 × 0,8 / 4 = 1.000.',py:'print(2500*2*0.8/4)'},
{p:'De 800 personas que se registraron en enero, 176 siguen activas en marzo. ¿Qué retención hay, en %?',r:22,u:'%',pista:'176/800.',sol:'0,22, el 22 %.',py:'print(100*176/800)'},
{p:'Un equipo entregó 40 funciones y 14 superan el uso mínimo que se fijó. ¿Qué porcentaje no lo alcanza?',r:65,u:'%',pista:'26 de 40.',sol:'26/40 = 65 %. Cada una hay que mantenerla igualmente.',py:'print(100*26/40)'}],
reto:{t:'Llenar el trimestre',p:['Completa `elegir(ideas, capacidad)`. Cada idea es `(nombre, alcance, impacto, confianza, esfuerzo)`. Ordena por RICE de mayor a menor, con desempate por nombre, y ve cogiendo las que quepan en la capacidad que queda.','Si una no cabe, sáltala y sigue con la siguiente. Devuelve los nombres elegidos en ese orden.'],
plantilla:String.raw`def elegir(ideas, capacidad):
    # Ordena y llena
    return None`,
solucion:String.raw`def elegir(ideas, capacidad):
    orden = sorted(ideas, key=lambda x: (-x[1] * x[2] * x[3] / x[4], x[0]))
    elegidas = []
    for nombre, a, i, c, esfuerzo in orden:
        if esfuerzo <= capacidad:
            elegidas.append(nombre)
            capacidad -= esfuerzo
    return elegidas`,
casos:[['elegir([("aviso",4000,1,0.8,1),("buscador",9000,1,1,2),("ia",9000,2,0.5,6)], 3)',"['buscador', 'aviso']"],['elegir([("aviso",4000,1,0.8,1),("ia",9000,2,0.5,6)], 6)',"['aviso']"],['elegir([("b",100,1,1,1),("a",100,1,1,1)], 1)',"['a']"],['elegir([], 5)','[]'],['elegir([("x",1000,1,1,5),("y",100,1,1,1)], 3)',"['y']"]],
comentario:'Es un algoritmo voraz para el problema de la mochila, así que no siempre da la mejor combinación. Aquí importa poco, porque los datos son estimaciones.'},
practica:['Escribe en cada propuesta el problema, la prueba de que existe, la métrica y qué dejaríais de hacer. Si no cabe en una página, aún no está clara.','Explica los «no» con respeto y con el criterio. La mayoría acepta un orden que entiende, aunque no le guste.','Revisa cada función importante al mes de publicarla. ¿Cambió la métrica? Si no, mejora o retira. Borrar código también es entregar valor.','Reserva siempre una parte del tiempo para lo que nadie pide: actualizar dependencias, arreglar pruebas y pagar deuda técnica. Si no aparece en la lista, desaparece, y a los seis meses todo cuesta el doble.'],
errores:[
['Medir el éxito en funciones entregadas','Mide lo que cambia para quien lo usa.'],
['Llamar MVP a una versión recortada sin pregunta','Si no sabes qué quieres aprender, solo es un producto incompleto.'],
['Hacer lo que pide el cliente más ruidoso','Averigua cuánta gente tiene el mismo problema.'],
['Prometer fechas exactas a un año','La precisión falsa se paga en confianza.']],
test:[
['¿Cuál es un resultado y no una entrega?',['Las búsquedas que acaban en reserva pasan del 42 al 60 %','El filtro por autor está publicado y probado en móviles','Se han cerrado 30 tareas del trimestre'],0,'Describe un cambio para las personas.'],
['Una idea tiene gran impacto y confianza del 50 %. ¿Qué conviene?',['Hacer una prueba barata para reducir la duda','Construirla entera por su gran impacto','Descartarla hasta estar seguros'],0,'Aumentar la confianza cambia la decisión.'],
['¿Qué comprueba un MVP?',['La hipótesis más arriesgada','Que el código compila','Que el diseño es definitivo'],0,'Se construye lo mínimo para aprenderlo.'],
['En Scrum, ¿quién ordena el backlog?',['Una persona, el Product Owner','El equipo, por votación','El Scrum Master al empezar'],0,'Puede delegar trabajo, pero responde del orden.'],
['¿Qué aporta sobre todo RICE?',['Hace visibles las suposiciones','Calcula el valor real de cada una','Elimina la opinión del equipo'],0,'Permite discutir sobre factores concretos.']],
fuentes:[['Intercom · RICE: Simple prioritization for product managers (inglés)','https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers'],['Schwaber y Sutherland · La Guía de Scrum 2020, en español','https://www.Scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-Spanish-European.pdf']]
})

ampliar('29.07',{
minutos:65,
clave:'Una estimación es un rango con una probabilidad, no una promesa. Se afina con datos propios y se comunica con sus supuestos. El precio es otra decisión: debe cubrir las horas que no facturas y reflejar el valor y el riesgo.',
objetivos:['Estimar con tres valores.','Pronosticar plazos con datos de ritmo pasado.','Calcular una tarifa que cubra costes.','Elegir entre precio cerrado y por tiempo.'],
requiere:['04.07','19.02','29.06'],
abre:['29.08'],
desarrollo:[
{t:'«¿Para cuándo?»',p:[
'Te piden una fecha. Piensas en lo que tardarías si todo sale bien y dices «dos semanas». Nadie ha contado la reunión, el fallo del proveedor ni que el diseño cambiará. Esa cifra era el mejor caso y ya está en el calendario del cliente.',
'Hay tres cosas distintas: la **estimación**, lo que crees que pasará; el **objetivo**, lo que se desea; y el **compromiso**, lo que se promete. Confundirlas causa más retrasos que programar despacio.']},
{t:'Tres valores en lugar de uno',p:[
'Para cada tarea piensa en un caso optimista, uno probable y uno pesimista. Los retrasos suelen ser mayores que los adelantos: algo de 3 días puede acabar en 8, pero no en menos de cero. Por eso la media está por encima del valor probable.',
'Al sumar tareas independientes, los errores se compensan en parte. Si no lo son, por ejemplo porque todas dependen del mismo proveedor, no se compensan y el riesgo es mayor que el de la fórmula.',
{figura:'<svg viewBox="0 0 560 212" role="img" aria-label="Reparto de la duración de una tarea entre 3 y 13 días, con el máximo en 5 y la media en 6"><path d="M40 180L530 180" stroke="#8fa8a0" stroke-width="2" fill="none"/><path d="M88 180L91.8 156.6L95.6 140.6L99.4 127.2L103.2 115.7L107 105.7L110.8 96.9L114.6 89.1L118.4 82.3L122.2 76.4L126 71.2L129.8 66.7L133.6 62.8L137.4 59.5L141.2 56.8L145 54.6L148.8 52.9L152.6 51.6L156.4 50.7L160.2 50.2L164 50L167.8 50.2L171.6 50.6L175.4 51.4L179.2 52.4L183 53.6L186.8 55L190.6 56.7L194.4 58.5L198.2 60.6L202 62.7L205.8 65L209.6 67.4L213.4 70L217.2 72.6L221 75.3L224.8 78.1L228.6 81L232.4 83.9L236.2 86.9L240 89.9L243.8 92.9L247.6 95.9L251.4 98.9L255.2 102L259 105L262.8 108L266.6 111L270.4 114L274.2 117L278 119.9L281.8 122.7L285.6 125.5L289.4 128.3L293.2 131L297 133.7L300.8 136.3L304.6 138.8L308.4 141.2L312.2 143.6L316 145.9L319.8 148.2L323.6 150.3L327.4 152.4L331.2 154.4L335 156.3L338.8 158.1L342.6 159.9L346.4 161.6L350.2 163.1L354 164.7L357.8 166.1L361.6 167.4L365.4 168.7L369.2 169.8L373 170.9L376.8 172L380.6 172.9L384.4 173.8L388.2 174.6L392 175.3L395.8 176L399.6 176.6L403.4 177.1L407.2 177.6L411 178L414.8 178.4L418.6 178.7L422.4 179L426.2 179.2L430 179.4L433.8 179.6L437.6 179.7L441.4 179.8L445.2 179.9L449 179.9L452.8 180L456.6 180L460.4 180L464.2 180L468 180Z" fill="#b4edcf" fill-opacity=".6" stroke="#0e6e62" stroke-width="3"/><path d="M164 180L164 50" stroke="#103b34" stroke-width="2" fill="none"/><path d="M202 180L202 30" stroke="#aa491d" stroke-width="2" stroke-dasharray="5 5" fill="none"/><text x="158" y="36" text-anchor="end" fill="#10312b">probable: 5</text><text x="209" y="36" fill="#aa491d">media: 6</text><text x="88" y="201" text-anchor="middle" fill="#10312b">3</text><text x="164" y="201" text-anchor="middle" fill="#10312b">5</text><text x="202" y="201" text-anchor="middle" fill="#aa491d">6</text><text x="468" y="201" text-anchor="middle" fill="#10312b">13 días</text></svg>',pie:'Una tarea con O = 3, M = 5 y P = 13. La cola larga de la derecha arrastra la media: (3 + 4 · 5 + 13) / 6 = 6.'}]},
{t:'Mejor aún: tus propios datos',p:[
'Si llevas semanas terminando tareas de tamaño parecido, mira cuántas cierras por semana. Una **simulación de Montecarlo** coge semanas al azar de tu historial, las suma hasta acabar el trabajo y repite miles de veces. El resultado es un reparto de fechas.',
'Así puedes decir «hay un 85 % de posibilidades de acabar en 11 semanas o menos». Es más honesto y más útil que un día concreto.']},
{t:'Lo que cuesta tu hora',p:[
'Si trabajas por tu cuenta, no facturas todas las horas. Buscas clientes, haces presupuestos, estudias, administras y te pones enfermo. Facturar el 60 % del tiempo ya es un buen dato para empezar.',
'Suma lo que quieres ganar antes de impuestos, tus gastos y tus cuotas. Divide entre las horas **facturables**. Esa es la tarifa por debajo de la cual pierdes.']},
{t:'Cómo cobrar',p:[
{tabla:{cab:['Modelo','Quién asume el riesgo','Va bien si'],filas:[['Precio cerrado','Quien desarrolla','El alcance está muy claro'],['Por tiempo y materiales','Quien paga','El alcance va a cambiar'],['Por fases','Se reparte','Hay dudas y confianza por construir'],['Cuota mensual','Se reparte','Hay mantenimiento continuo']]}},
'Con precio cerrado, escribe qué incluye, qué no y cómo se tramitan los cambios. Añade un margen por el riesgo y dilo como tal. Un presupuesto muy bajo atrae trabajo que no podrás terminar bien.']}
],
formal:[
{n:'Media de tres valores',f:'E = (O + 4M + P) / 6',d:'O optimista, M más probable y P pesimista. Es la fórmula PERT.'},
{n:'Desviación',f:'σ = (P − O) / 6',d:'Para sumar tareas independientes, se suman los cuadrados y se hace la raíz.'},
{n:'Fecha con un 80 %',f:'E_{total} + 0,84 · σ_{total}',d:'Aproximación normal. Razonable con muchas tareas.'},
{n:'Tarifa mínima',f:'(ingresos deseados + gastos) / horas facturables',d:'Todo en el mismo periodo.'},
{n:'Punto de equilibrio',f:'costes fijos / (precio − coste variable)',d:'Unidades que hay que vender para no perder.'}],
ejemplo:{t:'Estimar la reserva de libros',p:['Cuatro tareas, en días de trabajo.'],
traza:{cab:['Tarea','O','M','P','Media','σ'],filas:[['Buscador','2','3','8','3,67','1,00'],['Ficha','1','2','3','2,00','0,33'],['Reserva','3','5','13','6,00','1,67'],['Avisos','4','6','14','7,00','1,67'],['Total','10','16','38','18,67','2,58']],pie:'La σ total es √(1,00² + 0,33² + 1,67² + 1,67²).'},
fin:['Sumar los valores probables da 16 días, y es fácil que no se cumpla. La media es 18,7. Para tener un 80 % de probabilidad, unos 21. Y no están contadas las vacaciones ni las otras tareas del equipo: esos son días de trabajo, no de calendario.']},
codigo:[{t:'Pronosticar con el ritmo real',p:['Ocho semanas de historial y 30 tareas pendientes. El generador propio hace que el resultado se repita.'],
src:String.raw`historial = [3, 5, 2, 6, 4, 0, 5, 3]   # tareas cerradas por semana
pendientes = 30
semilla = 7
def azar(n):
    global semilla
    semilla = semilla * 48271 % 2147483647
    return semilla % n

def simular():
    hechas = semanas = 0
    while hechas < pendientes:
        hechas += historial[azar(len(historial))]
        semanas += 1
    return semanas

resultados = sorted(simular() for _ in range(2000))
media = sum(historial) / len(historial)
print(f"Con la media: {pendientes / media:.1f} semanas")
for p in (50, 85, 95):
    print(f"Con un {p} % de confianza: {resultados[len(resultados) * p // 100]} semanas")
acum = 0
for s in range(resultados[0], 14):
    n = resultados.count(s)
    acum += n
    print(f"{s:2d} {'#' * (n // 20)} {100 * acum / len(resultados):.0f} %")`,
observa:['La división por la media da una fecha que se incumple muchas veces. La semana con cero tareas forma parte del historial y cuenta: volverá a haber semanas así. Quítala y verás una fecha más bonita y menos cierta.']}],
ejercicios:[
{p:'Una tarea tiene O = 2, M = 4 y P = 12 días. ¿Cuál es la media PERT?',r:5,u:'días',pista:'(2 + 16 + 12)/6.',sol:'30/6 = 5 días, uno más que el valor probable.',py:'print((2+4*4+12)/6)'},
{p:'Quieres ganar 30.000 € al año antes de impuestos, tienes 6.000 € de gastos y cuotas, y trabajas 1.600 horas de las que facturas el 60 %. ¿Tarifa mínima por hora?',r:37.5,u:'€/h',pista:'36.000 entre 960.',sol:'1.600 × 0,6 = 960 horas. 36.000/960 = 37,50 €.',py:'print((30000+6000)/(1600*0.6))'},
{p:'Una aplicación tiene 4.800 € de costes fijos al año. Cobra 5 € al mes y cada cliente cuesta 1 € al mes. ¿Cuántos clientes durante todo el año cubren los costes?',r:100,u:'clientes',pista:'Cada uno deja 48 € al año.',sol:'4.800/48 = 100 clientes.',py:'print(4800/((5-1)*12))'}],
reto:{t:'Presupuesto con tres valores',p:['Completa `presupuesto(tareas, tarifa_dia, z)`. Cada tarea es `(O, M, P)` en días. Calcula la media total, la desviación total y los días `media + z * desviacion`.','Redondea los días hacia arriba y devuelve `(dias, importe)`, con el importe igual a los días por la tarifa. Sin tareas devuelve `(0, 0)`.'],
plantilla:String.raw`import math

def presupuesto(tareas, tarifa_dia, z):
    # Suma medias y varianzas
    return (0, 1)`,
solucion:String.raw`import math

def presupuesto(tareas, tarifa_dia, z):
    media = sum((o + 4 * m + p) / 6 for o, m, p in tareas)
    varianza = sum(((p - o) / 6) ** 2 for o, m, p in tareas)
    dias = math.ceil(media + z * math.sqrt(varianza) - 0.000001)
    return (int(dias), int(dias) * tarifa_dia)`,
casos:[['presupuesto([(2, 3, 8), (1, 2, 3), (3, 5, 13), (4, 6, 14)], 300, 0.84)','(21, 6300)'],['presupuesto([(2, 3, 8), (1, 2, 3), (3, 5, 13), (4, 6, 14)], 300, 0)','(19, 5700)'],['presupuesto([(3, 3, 3)], 250, 2)','(3, 750)'],['presupuesto([], 300, 1)','(0, 0)']],
comentario:'Se resta una millonésima antes de redondear para que un 3 calculado como 3,0000000001 no se convierta en 4. Son los decimales binarios de siempre.'},
practica:['Da un rango, los supuestos y cuándo lo revisarás: «entre 19 y 24 días, si el diseño está cerrado el lunes. Lo confirmo al acabar el buscador».','Anota lo estimado y lo real de cada tarea. En dos meses sabrás si sueles quedarte corto y en cuánto.','Si la fecha es fija, negocia el alcance. Ofrece una versión útil para ese día y el resto después. No aceptes una fecha imposible en silencio.'],
errores:[
['Dar una cifra en el pasillo','Se recordará como compromiso. Di cuándo darás una respuesta.'],
['Bajar la estimación porque no gusta','El trabajo no encoge. Cambia el alcance o los medios.'],
['Olvidar pruebas, despliegue y correcciones','Son parte de la tarea, no un extra.'],
['Comparar tu tarifa con un salario por hora','El salario incluye vacaciones, cotizaciones y tiempo sin clientes.']],
test:[
['¿Por qué la media PERT suele superar al valor probable?',['Los retrasos posibles son mayores que los adelantos','La fórmula añade siempre un margen fijo de seguridad','El valor probable ya incluye los adelantos'],0,'La distribución tiene una cola larga hacia el retraso.'],
['¿Qué necesita una simulación de Montecarlo de plazos?',['El historial de tareas terminadas','Una fecha límite acordada','Un diagrama de Gantt al día'],0,'Extrae semanas al azar del pasado.'],
['El alcance va a cambiar mucho. ¿Qué modelo conviene?',['Por tiempo o por fases','Precio cerrado','Pago único por adelantado'],0,'Con precio cerrado cada cambio sería una disputa.'],
['¿Qué horas dividen los costes al calcular la tarifa?',['Las facturables','Las de un contrato fijo','Las de reunión'],0,'Son las únicas que alguien paga.'],
['Te imponen una fecha imposible. ¿Qué haces?',['Proponer qué parte cabe en esa fecha','Decir que sí y ya se verá','Trabajar los fines de semana sin avisar'],0,'El alcance es la palanca más sana.']],
fuentes:[['Scrum.org · Monte Carlo forecasting in Scrum (inglés)','https://www.scrum.org/resources/blog/monte-carlo-forecasting-scrum'],['Agile Alliance · Estimation and Forecasting (inglés)','https://agilealliance.org/estimation-and-forecasting']]
})

ampliar('29.08',{
revisada:'2026-12-30',
minutos:65,
clave:'Un empleo y un trabajo por cuenta propia reparten de forma distinta la seguridad, la libertad y los costes. Antes de firmar conviene saber leer un contrato y una factura, y comprobar los datos del año, porque las cuotas y las normas cambian.',
objetivos:['Leer las cláusulas clave de un contrato laboral.','Calcular una factura con IVA y retención.','Comparar un salario con ingresos por cuenta propia.','Reconocer a un falso autónomo.'],
requiere:['29.01','29.07'],
abre:['29.10'],
desarrollo:[
{t:'Dos ofertas sobre la mesa',p:[
'Una empresa te ofrece 27.000 € al año con contrato. Otra, 2.400 € al mes facturando como autónomo. La segunda suena mejor hasta que cuentas las cuotas, los gastos, las vacaciones sin cobrar y el mes en que no hay encargo.',
'Los datos de esta ficha son de España a 30 de diciembre de 2026, con las cifras ya publicadas para 2027. Comprueba siempre la versión vigente y consulta a una asesoría para tu caso.']},
{t:'El contrato de trabajo',p:[
{lista:['**Puesto y funciones,** grupo profesional y convenio. El convenio fija mínimos y mucha gente no lo lee.','**Salario bruto anual** y en cuántas pagas. El mínimo para 2027 es de 1.286 € al mes en 14 pagas a jornada completa.','**Jornada,** horario, teletrabajo y guardias.','**Periodo de prueba:** desde noviembre de 2026, como máximo 6 meses para técnicos titulados y 2 para el resto, o 3 en empresas de menos de 25 personas, salvo excepciones justificadas en convenio.','**Exclusividad, no competencia y propiedad intelectual.**']},
'Un pacto de **no competencia** para después de irte exige un interés real de la empresa y pagarte por ello. Y en general no pueden prohibirte tener otro trabajo, salvo causas objetivas o un pacto de plena dedicación compensado.']},
{t:'Lo que puedes preguntar',p:[
'La reforma de noviembre de 2026 pide que la oferta indique la retribución inicial y prohíbe preguntar cuánto ganas ahora. Además, deben informarte por escrito de las condiciones esenciales antes de empezar. Esa reforma extendió la obligación a todos los contratos, también a los de menos de cuatro semanas.']},
{t:'Trabajar por cuenta propia',p:[
'Tienes que darte de alta en Hacienda y en la Seguridad Social, emitir facturas, presentar impuestos cada trimestre y pagar una **cuota mensual** que depende de lo que ganas. Para 2027 las mínimas van de unos 207 a 609 € al mes. Quien empieza puede pedir la cuota reducida de 80 €, más una pequeña cotización adicional, durante 12 meses.',
'En la factura **sumas IVA**, el 21 % en general, que no es tuyo: lo cobras para Hacienda. Y a empresas y profesionales les **restas la retención** de IRPF: el 15 %, o el 7 % el año en que empiezas y los dos siguientes. Es un adelanto de tu impuesto.']},
{t:'El falso autónomo',p:[
'Si trabajas con el horario, los medios y las órdenes de una sola empresa, no asumes riesgo y no puedes mandar a otra persona, probablemente hay una relación laboral aunque emitas facturas. No importa cómo se llame el papel sino lo que ocurre. Si dudas, consulta a un sindicato, a un abogado o a la Inspección de Trabajo.']}
],
formal:[
{n:'Total de una factura',f:'base + base · IVA − base · retención',d:'Los dos porcentajes se aplican sobre la misma base.'},
{n:'IVA del trimestre',f:'IVA cobrado − IVA pagado en gastos deducibles',d:'La diferencia se ingresa. No la cuentes como ganancia.'},
{n:'Rendimiento neto',f:'ingresos sin IVA − gastos deducibles',d:'De aquí salen el impuesto y el tramo de cuota.'},
{n:'Salario comparable',f:'(facturación − gastos − cuotas) para el mismo tiempo trabajado',d:'Compara bruto con bruto y descuenta el tiempo sin encargos.'}],
ejemplo:{t:'Una factura de 1.000 €',p:['Trabajo para una empresa española. Se compara el primer año con el régimen general.'],
traza:{cab:['Concepto','Primer año','General'],filas:[['Base','1.000 €','1.000 €'],['IVA 21 %','+ 210 €','+ 210 €'],['Retención','− 70 €','− 150 €'],['Total que cobras','1.140 €','1.060 €'],['Para Hacienda después','210 € de IVA','210 € de IVA']]},
fin:['En la cuenta entran 1.140 €, pero 210 no son tuyos. De los 930 restantes saldrán la cuota, los gastos y lo que falte de IRPF en la declaración. La retención menor no es una rebaja: solo cambia cuándo pagas.']},
codigo:[{t:'¿Aguantas un año irregular?',p:['Ingresos por mes de alguien que empieza, sin IVA. Se apartan un 20 % para IRPF, una cuota de 90 € y 160 € de gastos, y se gastan 1.150 € al mes en vivir. Cifras de ejemplo.'],
src:String.raw`ingresos = [0, 900, 1800, 2600, 2400, 2100, 2500, 0, 1700, 2800, 2600, 1200]
colchon = 2500
cuota, gastos, vivir = 90, 160, 1150

saldo, minimo, mes_minimo = colchon, colchon, 0
for mes, entra in enumerate(ingresos, 1):
    apartado = 20 * max(0, entra - cuota - gastos) // 100
    saldo += entra - cuota - gastos - apartado - vivir
    if saldo < minimo:
        minimo, mes_minimo = saldo, mes
    print(f"mes {mes:2d}: entra {entra:5d}, aparta {apartado:4d}, saldo {saldo:5d}")

print(f"Facturado {sum(ingresos)}, punto mas bajo {minimo} en el mes {mes_minimo}")
print(f"Sin colchon habrias necesitado {colchon - minimo}")`,
observa:['El año entero sale bien y aun así los primeros meses casi agotan el dinero. El problema de empezar no suele ser cuánto se gana sino cuándo se cobra. Prueba a retrasar cada ingreso un mes, algo muy habitual.']}],
ejercicios:[
{p:'Facturas 1.500 € de base con IVA del 21 % y retención del 15 %. ¿Cuánto cobras?',r:1590,u:'€',pista:'+315 y −225.',sol:'1.500 + 315 − 225 = 1.590 €.',py:'print(round(1500*(1+0.21-0.15),2))'},
{p:'En el trimestre cobras 2.100 € de IVA y pagas 315 € en gastos deducibles. ¿Cuánto ingresas en Hacienda?',r:1785,u:'€',pista:'Resta.',sol:'2.100 − 315 = 1.785 €.',py:'print(2100-315)'},
{p:'Una oferta como autónomo es de 2.400 € al mes durante 11 meses. Tienes 1.800 € de gastos anuales y 300 € de cuota los 12 meses. ¿Qué rendimiento anual queda antes de impuestos?',r:21000,u:'€',pista:'26.400 − 1.800 − 3.600.',sol:'21.000 €. El contrato de 27.000 € del principio sale mejor, y además incluye paro y vacaciones.',py:'print(2400*11-1800-300*12)'}],
reto:{t:'Calcular una factura en céntimos',p:['Completa `factura(lineas, iva, retencion)`. Cada línea es `(cantidad, precio_en_centimos)`. Los porcentajes son enteros.','Devuelve `(base, iva, retencion, total)` en céntimos. Redondea cada impuesto al céntimo más cercano, con el medio hacia arriba, usando solo enteros.'],
plantilla:String.raw`def factura(lineas, iva, retencion):
    base = sum(c * p for c, p in lineas)
    # Calcula los impuestos sin decimales
    return (base, 0, 0, 0)`,
solucion:String.raw`def factura(lineas, iva, retencion):
    base = sum(c * p for c, p in lineas)
    cuota = (base * iva + 50) // 100
    ret = (base * retencion + 50) // 100
    return (base, cuota, ret, base + cuota - ret)`,
casos:[['factura([(1, 100000)], 21, 15)','(100000, 21000, 15000, 106000)'],['factura([(2, 3750), (1, 1999)], 21, 7)','(9499, 1995, 665, 10829)'],['factura([(1, 50)], 21, 0)','(50, 11, 0, 61)'],['factura([(3, 100000)], 0, 0)','(300000, 0, 0, 300000)']],
comentario:'Con dinero se trabaja en céntimos enteros. Los decimales binarios acaban dando facturas que no cuadran por un céntimo.'},
practica:['Pide la oferta por escrito y con tiempo para leerla. Pregunta por el convenio, la revisión salarial, las guardias y qué pasa con tus proyectos personales.','Si facturas, abre una cuenta aparte y mueve allí el IVA y el IRPF en cuanto cobres. Es la costumbre que más disgustos evita.','Escribe siempre un encargo, aunque sea pequeño: alcance, precio, plazos de pago, propiedad y qué ocurre si se cancela. Pide un anticipo.'],
errores:[
['Comparar un salario con una facturación','Falta quitar cuotas, gastos, vacaciones y meses flojos.'],
['Gastarse el IVA','Llega el trimestre y hay que devolverlo.'],
['Firmar una no competencia sin mirar','Comprueba duración, ámbito y compensación.'],
['Fiarse de tablas de años anteriores','Las cuotas, el salario mínimo y los límites cambian. Mira la fecha de la fuente.']],
test:[
['¿De quién es el IVA que cobras?',['De Hacienda, tú lo recaudas','Tuyo, es parte del precio','Del cliente, se le devuelve'],0,'Lo ingresas, descontado el que pagaste en gastos.'],
['¿Qué es la retención de IRPF?',['Un adelanto de tu impuesto','Un impuesto que se suma al IRPF','La cuota mensual de autónomos'],0,'Se descuenta después en la declaración.'],
['¿Qué indica un falso autónomo?',['Horario, medios y órdenes de una sola empresa','Trabajar en casa con tu ordenador','Tener un solo cliente en verano'],0,'Cuenta cómo se trabaja de verdad.'],
['En una entrevista de enero de 2027, ¿pueden pedirte tu salario actual?',['No, está prohibido desde noviembre de 2026','Sí, para calcular la oferta que te harán','Sí, si lo piden por escrito'],0,'La oferta debe indicar la retribución inicial.'],
['¿Cuál es el periodo de prueba máximo general para un técnico titulado?',['6 meses','2 meses','12 meses'],0,'Los convenios solo pueden superarlo de forma justificada.']],
fuentes:[['BOE · Estatuto de los Trabajadores, texto consolidado','https://www.boe.es/buscar/pdf/2015/BOE-A-2015-11430-consolidado.pdf'],['BOE · Real Decreto-ley 39/2026, ofertas de empleo, periodo de prueba y pluriempleo','https://www.boe.es/boe/dias/2026/11/18/pdfs/BOE-A-2026-24121.pdf'],['BOE · Real Decreto 1013/2026, salario mínimo para 2027','https://www.boe.es/boe/dias/2026/11/19/pdfs/BOE-A-2026-24189.pdf'],['Agencia Tributaria · Tipos de retención de IRPF en 2027','https://sede.agenciatributaria.gob.es/static_files/Sede/Programas_ayuda/Retenciones/2027/CUADRO_TIPOS_RETENCION_IRPF_2027.pdf'],['Seguridad Social · Guía de trabajo autónomo y cuota reducida','https://portal.seg-social.gob.es/wps/portal/importass/importass/Colectivos/Trabajo+Autonomo/guia'],['Wolters Kluwer · Cuotas de autónomos 2027','https://www.wolterskluwer.com/es-es/expert-insights/cuotas-autonomos-2027']]
})

ampliar('29.09',{
minutos:55,
clave:'Mucho trabajo técnico fracasa porque nadie lo entendió a tiempo. Comunicar bien es decir primero lo importante, dejar las decisiones por escrito y revisar el trabajo ajeno para mejorarlo. Se practica igual que programar.',
objetivos:['Escribir un mensaje que se pueda responder.','Registrar una decisión técnica.','Revisar código de forma útil y amable.','Elegir entre reunión y texto.'],
requiere:['18.02','19.02','29.05'],
abre:['29.10'],
desarrollo:[
{t:'«Hola, una duda»',p:[
'Escribes «hola, ¿estás?» y esperas. La otra persona responde a la hora. Cuentas el problema a medias, te pide detalles, y al final del día no habéis avanzado. Un solo mensaje bien escrito lo habría resuelto.',
'Escribe para alguien que no tiene tu contexto y que va con prisa. Lo primero es lo que necesita saber o hacer. Después, los detalles para quien quiera seguir.']},
{t:'Pedir ayuda bien',p:[
{pasos:[['Qué intentas','El objetivo, no solo el paso que falla.'],['Qué pasa','El mensaje de error copiado, no una foto borrosa.'],['Qué esperabas','Parece obvio y casi nunca lo es.'],['Qué has probado','Evita que te lo repitan.'],['Cómo reproducirlo','El ejemplo más pequeño que falla.']]},
'Muchas veces, al prepararlo, encuentras tú la solución.']},
{t:'Escribir las decisiones',p:[
'Dentro de un año alguien preguntará por qué usáis esa base de datos. Un **registro de decisión**, o ADR, lo cuenta en una página: contexto, opciones, decisión y consecuencias, también las malas. Se guarda junto al código y no se borra: si cambia, se escribe otro que lo sustituye.',
'Para documentar, separa cuatro necesidades: aprender con un tutorial, resolver una tarea con una guía, consultar un dato en la referencia y entender un porqué en una explicación. Mezclarlas en una sola página no sirve a nadie.']},
{t:'Revisar código',p:[
'La guía pública de Google propone un criterio sensato: aprobar un cambio en cuanto mejora claramente el conjunto, aunque no sea perfecto. Lo que es solo un gusto se marca como tal, con «Nit:», para que se pueda ignorar.',
'Habla del código y no de la persona. «¿Qué pasa si la lista viene vacía?» funciona mejor que «no has pensado en la lista vacía». Explica el motivo y reconoce lo bueno. Quien envía el cambio ayuda haciéndolo **pequeño** y explicando para qué sirve.']},
{t:'Reunirse o escribir',p:[
'Cuanta más gente, más parejas que coordinar: con 4 personas hay 6 y con 12 hay 66. Por eso los equipos grandes van más lentos si todo pasa por reuniones.',
'Escribe para informar y para decidir con calma. Reúnete para desacuerdos, temas delicados o ideas que cambian rápido. Una reunión necesita un objetivo, las personas justas y, al terminar, quién hace qué y para cuándo.']}
],
formal:[
{n:'Parejas en un equipo',f:'n(n − 1) / 2',d:'Crece con el cuadrado del número de personas.'},
{n:'Coste de una reunión',f:'personas × horas × coste por hora',d:'Suma además el tiempo de volver a concentrarse.'},
{n:'Petición clara',f:'contexto + petición + responsable + fecha',d:'Si falta el responsable, todos creen que es otro.'},
{n:'Registro de decisión',f:'contexto · opciones · decisión · consecuencias',d:'Una decisión por documento, con fecha y estado.'}],
ejemplo:{t:'Reescribir un aviso de incidencia',p:['Primera versión: «Hola a todos, os comento que esta mañana hemos estado viendo unos temas con el servidor y parece que podría haber afectado a algunas cosas de reservas, seguimos mirando». Esta es la misma información ordenada.'],
traza:{cab:['Parte','Texto nuevo'],filas:[['Qué pasa','Desde las 9:10 no se pueden confirmar reservas'],['A quién afecta','A toda la web. Las búsquedas funcionan'],['Qué hacemos','Estamos volviendo a la versión de ayer'],['Qué necesito de ti','Mostrador: apuntad las reservas en papel'],['Próximo aviso','A las 10:00, o antes si se arregla']]},
fin:['El primero ocupa lo mismo y no dice nada que permita actuar. El segundo da hechos, reconoce lo que falta por saber sin especular y fija cuándo habrá noticias, así nadie tiene que preguntar cada cinco minutos.']},
codigo:[{t:'¿Reunión o documento?',p:['Compara el coste de una reunión semanal con el de un resumen escrito que cada uno lee. Las cifras son de ejemplo.'],
src:String.raw`def reunion(personas, minutos, coste_hora, reenfoque=15):
    return personas * (minutos + reenfoque) / 60 * coste_hora

def escrito(personas, redactar, leer, coste_hora):
    return (redactar + personas * leer) / 60 * coste_hora

coste = 30
print("personas  parejas  reunion  escrito")
for n in [2, 4, 8, 12]:
    r = reunion(n, 45, coste)
    e = escrito(n, 60, 6, coste)
    mejor = "escribir" if e < r else "reunirse"
    print(f"{n:8d} {n * (n - 1) // 2:8d} {r:8.0f} {e:8.0f}  {mejor}")

anual = 46 * (reunion(12, 45, coste) - escrito(12, 60, 6, coste))
print(f"Con 12 personas, el texto ahorra {anual:.0f} euros en 46 semanas")`,
observa:['El coste de reunirse crece con cada persona y el de escribir apenas se mueve. Con doce, el texto gana de largo, siempre que alguien lo lea. La cuenta no incluye el valor de una conversación difícil cara a cara, que a veces es lo único que funciona.']}],
ejercicios:[
{p:'Un equipo pasa de 5 a 9 personas. ¿Cuántas parejas nuevas aparecen?',r:26,u:'parejas',pista:'36 menos 10.',sol:'9 × 8/2 = 36 y 5 × 4/2 = 10. Son 26 más.',py:'print(9*8//2-5*4//2)'},
{p:'Una reunión diaria de 15 minutos con 8 personas, 220 días al año. ¿Cuántas horas de trabajo suma?',r:440,u:'h',pista:'0,25 × 8 × 220.',sol:'2 horas al día por 220 días: 440 horas.',py:'print(0.25*8*220)'},
{p:'Un cambio de 600 líneas se revisa a 300 líneas por hora. ¿Cuántos minutos lleva cada parte si lo divides en 4 iguales?',r:30,u:'min',pista:'150 líneas por parte.',sol:'150/300 de hora = 30 minutos, un rato en el que se puede mantener la atención.',py:'print(600/4/300*60)'}],
reto:{t:'Lista de tareas de un acta',p:['Completa `tareas(acta)`. El acta es una lista de textos. Las tareas empiezan por `"@"`, con la forma `"@persona: tarea (fecha)"`. Devuelve una lista de tuplas `(persona, tarea, fecha)`.','Si no hay paréntesis, la fecha es `None`. Ignora las demás líneas.'],
plantilla:String.raw`def tareas(acta):
    lista = []
    # Busca las que empiezan por @
    return lista + ["?"]`,
solucion:String.raw`def tareas(acta):
    lista = []
    for linea in acta:
        if not linea.startswith("@"):
            continue
        persona, resto = linea[1:].split(":", 1)
        fecha = None
        if resto.endswith(")") and "(" in resto:
            corte = resto.rfind("(")
            fecha = resto[corte + 1:-1]
            resto = resto[:corte]
        lista.append((persona.strip(), resto.strip(), fecha))
    return lista`,
casos:[['tareas(["Hablamos de fechas", "@ana: cerrar el buscador (viernes)"])',"[('ana', 'cerrar el buscador', 'viernes')]"],['tareas(["@leo: avisar a soporte"])',"[('leo', 'avisar a soporte', None)]"],['tareas(["Nada decidido"])','[]'],['tareas(["@eva: probar f(x) (lunes)"])',"[('eva', 'probar f(x)', 'lunes')]"]],
comentario:'Un acta útil es casi solo esto: decisiones y tareas con nombre y fecha. Las que salen con `None` son las que se olvidan.'},
practica:['Pon la conclusión en la primera línea y en el asunto. Relee y quita la mitad de las palabras.','Antes de discutir una propuesta, explica la del otro hasta que diga «eso es». Muchas discusiones desaparecen ahí.','Da las gracias en público y corrige en privado. Y pregunta lo que no entiendes: casi siempre había alguien más con la misma duda.','Avisa pronto de las malas noticias. «Creo que no llego al viernes» dicho el martes permite reorganizarse. El mismo mensaje el viernes por la tarde solo permite enfadarse.'],
errores:[
['Escribir para parecer listo','Las siglas y los rodeos dejan fuera a la gente. Usa la palabra sencilla.'],
['Decidir en una charla y no apuntarlo','A la semana hay tres versiones de lo que se acordó.'],
['Enviar un cambio de 2.000 líneas','Nadie lo revisa de verdad. Divídelo.'],
['Responder en caliente','Escríbelo, espera y vuelve a leerlo. Los textos suenan más duros de lo que crees.']],
test:[
['¿Qué va primero en un mensaje?',['Lo que la otra persona debe saber o hacer','El contexto, en el orden en que ocurrió','Un saludo y el motivo del retraso'],0,'Quien tenga prisa se queda con lo importante.'],
['¿Qué contiene un registro de decisión?',['Contexto, opciones, decisión y consecuencias','Asistentes, orden del día y duración','Solo la decisión y su fecha'],0,'Explica el porqué a quien llegue después.'],
['Un cambio mejora el código, pero cambiarías un nombre por gusto. ¿Qué haces?',['Aprobar y dejar la nota como opcional','Bloquearlo hasta que cambie ese nombre','Aprobar y cambiarlo tú después'],0,'No hace falta que sea perfecto.'],
['¿Cuándo es mejor reunirse?',['Con un desacuerdo que no avanza por escrito','Para que cada uno cuente en qué ha trabajado','Con una duda que se responde en una línea'],0,'La conversación resuelve malentendidos.'],
['¿Qué ayuda más a quien revisa tu cambio?',['Que sea pequeño y explique su motivo','Que lleve muchos comentarios en cada línea','Que lo envíes el viernes por la tarde'],0,'Se entiende y se revisa de verdad.']],
fuentes:[['Google · The Standard of Code Review (inglés)','https://github.com/google/eng-practices/blob/master/review/reviewer/standard.md'],['Google · Documentation Best Practices (inglés)','https://google.github.io/styleguide/docguide/best_practices.html']]
})

ampliar('29.10',{
minutos:65,
clave:'Un porfolio demuestra en minutos lo que un currículo solo afirma. Dos o tres proyectos terminados, explicados y que funcionan valen más que veinte a medias. La entrevista mide cómo piensas en voz alta, y eso se entrena.',
objetivos:['Elegir y presentar proyectos.','Escribir un README que se lea.','Contar una experiencia con estructura.','Resolver un ejercicio técnico en voz alta.'],
requiere:['18.02','29.02','29.09'],
abre:['24.10','12.01'],
desarrollo:[
{t:'Cinco minutos de atención',p:[
'Quien mira tu perfil tiene decenas más y poco tiempo. Entra en tu primer proyecto: no hay explicación, no arranca y el último cambio dice «cosas». Pasa al siguiente. No ha visto que por dentro era excelente.',
'Tu trabajo es que en cinco minutos entienda qué problema resolviste, lo vea funcionando y encuentre una decisión tuya bien razonada.']},
{t:'Qué proyectos enseñar',p:[
{lista:['**Pocos y terminados.** Tres bastan.','**Con un usuario real,** aunque sea tu club o tu familia. Las quejas reales enseñan más que un tutorial.','**Que muestren cosas distintas:** una web, un análisis de datos, una herramienta.','**Tuyos.** Di qué hiciste tú, qué hizo otra persona y dónde ayudó una IA. Te preguntarán.']},
'La copia de un tutorial famoso dice poco. Si partes de uno, cámbialo hasta que tengas que tomar decisiones propias.',
'¿Y si no tienes experiencia? Una contribución pequeña a un proyecto abierto cuenta mucho: corregir documentación, reproducir un error o añadir una prueba. Enseña que sabes leer código ajeno, seguir normas y aceptar una revisión, que es lo que harás cada día.']},
{t:'El README es la portada',p:[
'Tiene que responder a cinco preguntas: qué hace, para quién, cómo se ve, cómo se prueba y qué decidiste. Empieza con una frase y una captura o un enlace que funcione. Pon la licencia, como viste en [[29.02]].',
'Añade un apartado breve de **decisiones y límites**: «usé SQLite porque hay un solo usuario; con más cambiaría esto y esto». Es la parte que más distingue a alguien que piensa.',
'En tu perfil, fija entre tres y cinco proyectos y escribe una o dos frases sobre qué haces y qué buscas. Pon primero los que se parezcan al puesto. Revisa también lo que no se ve a la primera: que las instrucciones funcionen en un ordenador limpio y que las pruebas pasen.']},
{t:'Contar lo que has hecho',p:[
'Para preguntas como «cuéntame un problema difícil», usa el método **STAR**: situación, tarea, acción y resultado. Dedica la mayor parte a la acción y di «yo» cuando fuiste tú. Termina con un número o con lo que aprendiste.',
'Prepara cinco o seis historias: un error tuyo, un desacuerdo, algo que aprendiste rápido, algo de lo que estás orgulloso. Sirven para casi todas las preguntas.']},
{t:'El ejercicio técnico',p:[
{pasos:[['Entiende','Repite el problema y pregunta por casos límite y tamaños.'],['Ejemplo','Resuelve uno a mano, en voz alta.'],['Plan','Di primero la solución sencilla y su coste.'],['Programa','Con nombres claros, contando lo que haces.'],['Comprueba','Pasa tu ejemplo, un caso vacío y uno raro.']]},
'Si te atascas, dilo y explica qué estás pensando. Callar cinco minutos es lo que peor funciona. Aceptar una pista con naturalidad suma.']}
],
formal:[
{n:'STAR',f:'situación 10 % · tarea 10 % · acción 60 % · resultado 20 %',d:'Reparto orientativo del tiempo, unos dos minutos en total.'},
{n:'Probabilidad de al menos una oferta',f:'1 − (1 − p)^n',d:'p es la probabilidad por proceso y n los procesos, si son independientes.'},
{n:'Embudo',f:'solicitudes → entrevista → prueba → oferta',d:'Mide cada paso para saber cuál mejorar.'},
{n:'Coste de la solución',f:'tiempo O(…) y espacio O(…)',d:'Dilo antes de programar y otra vez al final.'}],
ejemplo:{t:'Un mismo logro, antes y después',p:['Pregunta: «¿Has mejorado alguna vez el rendimiento de algo?».'],
traza:{cab:['Parte','Respuesta floja','Respuesta con STAR'],filas:[['Situación','Teníamos una web lenta','El buscador del club tardaba 8 segundos'],['Tarea','Había que mejorarla','Me ofrecí a bajarlo de 1 segundo'],['Acción','La optimizamos','Medí, vi 300 consultas por página y las junté en 2'],['Resultado','Quedó mejor','0,4 segundos. Aprendí a medir antes de tocar']]},
fin:['La segunda dura un minuto y abre buenas preguntas: ¿cómo lo mediste?, ¿por qué dos consultas? Son preguntas que sabes contestar, porque lo hiciste tú. Elige historias que quieras que te pregunten.']},
codigo:[{t:'Dónde se pierde tu búsqueda',p:['Un registro sencillo de candidaturas. Muestra qué paso conviene mejorar y qué cambiaría.'],
src:String.raw`etapas = ["solicitud", "entrevista", "prueba", "oferta"]
cuantas = [40, 6, 4, 1]

print("Paso                     conversion")
for a, b, x, y in zip(etapas, etapas[1:], cuantas, cuantas[1:]):
    print(f"{a + ' -> ' + b:24s} {100 * y / x:5.0f} %")

p = cuantas[-1] / cuantas[0]
for n in [40, 80]:
    print(f"Con {n} solicitudes iguales: {100 * (1 - (1 - p) ** n):.0f} % de alguna oferta")

# Mejor porfolio: el doble de entrevistas por solicitud
p2 = 2 * p
print(f"Con 40 y el doble de entrevistas: {100 * (1 - (1 - p2) ** 40):.0f} %")`,
observa:['Aquí el cuello de botella está al principio: solo el 15 % llega a entrevista. Mejorar el porfolio rinde casi lo mismo que enviar el doble de solicitudes, y cuesta menos. Con otros números, el paso flojo sería la prueba técnica.']}],
ejercicios:[
{p:'Cada proceso tiene un 5 % de acabar en oferta. ¿Qué probabilidad hay de conseguir al menos una con 20 procesos? En %, un decimal.',r:64.2,tol:.1,u:'%',pista:'1 − 0,95^{20}.',sol:'0,95^{20} = 0,3585. Queda un 64,2 %.',py:'print(round(100*(1-0.95**20),1))'},
{p:'Envías 50 solicitudes y consigues 8 entrevistas. ¿Qué conversión tienes, en %?',r:16,u:'%',pista:'8/50.',sol:'16 %.',py:'print(100*8/50)'},
{p:'Una respuesta STAR dura 2 minutos y dedicas el 60 % a la acción. ¿Cuántos segundos son?',r:72,u:'s',pista:'120 × 0,6.',sol:'72 segundos, unas 160 palabras.',py:'print(120*0.6)'}],
reto:{t:'Una pregunta clásica de entrevista',p:['Completa `sin_repetir(texto)`. Devuelve el primer carácter que aparece una sola vez, o `None` si no hay ninguno.','Resuélvelo como en una entrevista: di antes un ejemplo, la solución sencilla y su coste. ¿Puedes hacerlo con dos recorridos?'],
plantilla:String.raw`def sin_repetir(texto):
    # Primero cuenta, despues busca
    return texto[:1]`,
solucion:String.raw`def sin_repetir(texto):
    veces = {}
    for c in texto:
        veces[c] = veces.get(c, 0) + 1
    for c in texto:
        if veces[c] == 1:
            return c
    return None`,
casos:[['sin_repetir("reserva")',"'s'"],['sin_repetir("aabb")','None'],['sin_repetir("")','None'],['sin_repetir("z")',"'z'"],['sin_repetir("programa")',"'p'"]],
comentario:'La versión ingenua cuenta de nuevo cada letra y cuesta O(n²). Con un diccionario son dos recorridos, O(n). Comenta también si distingues mayúsculas: es una de las preguntas que esperan que hagas.'},
practica:['Pide a alguien que abra tu mejor proyecto sin ayuda y cronométralo. Donde se pare, falta una línea en el README.','Haz entrevistas de prueba en voz alta con un compañero, con reloj. Resolver en silencio en casa es otra habilidad.','Prepara preguntas para ellos: cómo se despliega, qué hicieron tras el último fallo grave, cómo sería tu primer mes. Tú también estás eligiendo.'],
errores:[
['Subir claves o datos de clientes','Revisa también el historial. Si una clave salió, cámbiala: borrarla no basta.'],
['Inflar el currículo','Todo lo que pongas es una pregunta posible. Pon el nivel real.'],
['Empezar a programar sin preguntar','Resolver el problema equivocado muy rápido no puntúa.'],
['Tomarse un no como un veredicto','Influyen el puesto, el momento y otros candidatos. Pide comentarios, apunta y sigue.']],
test:[
['¿Qué porfolio funciona mejor?',['Tres proyectos terminados y explicados','Veinte repositorios sin explicación','Un gran proyecto a medias'],0,'Lo que se puede ver y probar convence.'],
['¿A qué dedicas más tiempo en STAR?',['A la acción','A la situación','A la despedida'],0,'Es donde se ve qué hiciste tú.'],
['En un ejercicio técnico, ¿qué va primero?',['Aclarar el problema y los casos límite','Escribir la primera solución que veas','Elegir el lenguaje y las bibliotecas'],0,'Las preguntas también se evalúan.'],
['¿Qué aporta un apartado de decisiones y límites?',['Muestra cómo razonas','Justifica tareas sin acabar','Explica cómo se instala'],0,'Reconocer límites es señal de criterio.'],
['Descubres una contraseña en un repositorio público tuyo. ¿Qué haces primero?',['Cambiar la contraseña','Borrar el archivo en otro commit','Cambiar el nombre del repositorio'],0,'Hay que darla por conocida, porque sigue en el historial.']],
fuentes:[['GitHub Docs · Using your GitHub profile to enhance your resume (inglés)','https://docs.github.com/en/account-and-profile/tutorials/using-your-github-profile-to-enhance-your-resume'],['GitHub Docs · About the repository README file (inglés)','https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes']]
})
