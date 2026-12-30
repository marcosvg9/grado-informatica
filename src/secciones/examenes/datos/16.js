dato('16',{
test:[
['16.01','Una página usa `<h1>`, `<h4>` y `<h2>` según el tamaño de letra que se quería. ¿A quién perjudica más?',['A quien navega por encabezados con un lector de pantalla','A quien visita la página desde un móvil','A quien tiene JavaScript desactivado','A quien usa un navegador antiguo'],'Los niveles describen la estructura. El tamaño se elige con CSS.'],
['16.01','¿Qué problema tiene usar `<a href="#">` con un clic en JavaScript para borrar un elemento?',['Un enlace lleva a un sitio y esto es una acción','El navegador no permite usar JavaScript en los enlaces','El enlace no se puede enfocar con teclado','Los enlaces no admiten estilos'],'Para acciones está `<button>`. El enlace promete abrir en otra pestaña o copiar una dirección que aquí no existe.'],
['16.02',['¿Cuántas columnas caben en un contenedor de 700 px con esta regla?',{codigo:'grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));\ngap: 20px;'}],['3','2','4','7'],'Tres columnas y dos huecos ocupan 640 px. Con cuatro harían falta 860.'],
['16.02','Un título tiene `font-size: clamp(1.5rem, 4vw, 3rem)` y 1rem son 16 px. ¿Cuánto mide en una pantalla de 1.000 px?',['40 px','24 px','48 px','64 px'],'4vw son 40 px, que está entre 24 y 48.'],
['16.03','Un icono de papelera es un botón sin texto. ¿Qué necesita?',['Un nombre accesible, como `aria-label="Borrar"`','Un `title` con el nombre del archivo del icono','Un color más intenso al pasar el ratón por encima','`role="img"` en el botón'],'Sin nombre, un lector de pantalla dice solo «botón». `title` no llega a todos los usuarios.'],
['16.03','Quitas el contorno de foco con `outline: none` porque queda feo. ¿Qué consecuencia tiene?',['Quien usa teclado no sabe dónde está','El elemento deja de recibir el foco','Los lectores de pantalla dejan de leerlo','Ninguna si hay un efecto con el ratón'],'Se puede cambiar por otro indicador visible, por ejemplo con `:focus-visible`.'],
['16.04',['¿En qué orden se muestran?',{codigo:'console.log("A")\nsetTimeout(() => console.log("B"), 0)\nPromise.resolve().then(() => console.log("C"))\nconsole.log("D")'}],['A, D, C, B','A, B, C, D','A, D, B, C','A, C, D, B'],'Primero acaba el código actual, después las promesas y al final los temporizadores, aunque la espera sea 0.'],
['16.04','Un buscador lanza una petición por tecla y a veces muestra resultados de una consulta anterior. ¿Qué lo corrige?',['Cancelar la petición anterior o ignorar su respuesta','Esperar siempre un segundo','Usar `innerHTML` en vez de `textContent`','Aumentar el tiempo límite del servidor'],'Las respuestas pueden llegar desordenadas. Una espera reduce peticiones y no garantiza el orden.'],
['16.05',['¿Qué dice TypeScript de la última línea?',{codigo:'type P = { nombre: string, edad?: number }\nfunction f(p: P) {\n  return p.edad + 1\n}'}],['Que `p.edad` puede ser `undefined`','Que falta el tipo de retorno de `f`','Que `nombre` no se usa','Nada, es correcta'],'El campo es opcional. Con la comprobación estricta hay que tratar ese caso antes de sumar.'],
['16.05','Añades la variante `reembolsado` a una unión de estados y quieres que el compilador señale los sitios sin actualizar. ¿Qué técnica usas?',['Asignar el caso restante a una variable de tipo `never`','Declarar el estado como `any` y comprobarlo todo al ejecutar','Convertir el estado con `as string`','Poner un `default` que no haga nada'],'Si queda una variante sin tratar, no se puede asignar a `never` y aparece un error. Un `default` vacío lo escondería.'],
['16.06','Un componente guarda en el estado `precio`, `cantidad` y `total`, y a veces el total no cuadra. ¿Qué cambias?',['Calcular el total al dibujar','Actualizar el total en un efecto','Guardar el total en el padre','Redondear el total'],'Es un dato derivado. Si no se guarda, no puede quedar desfasado.'],
['16.06',['El componente se actualiza sin parar. ¿Por qué?',{codigo:'useEffect(() => {\n  setDatos([...datos, 1])\n}, [datos])'}],['El efecto cambia aquello de lo que depende','Falta la lista de dependencias','`setDatos` no se puede usar en un efecto','El componente no devuelve nada'],'Cada cambio crea una lista nueva, que vuelve a disparar el efecto.'],
['16.07','El usuario pulsa «Pagar» dos veces muy seguidas. ¿Qué protección no puede faltar?',['Que el servidor reconozca la petición repetida','Desactivar el botón tras el primer clic','Un aviso que pida no pulsar dos veces','Una animación mientras se envía'],'Desactivar el botón ayuda y no cubre un reintento de red. El identificador de la operación sí.'],
['16.07','Un formulario largo pierde lo escrito al recargar. ¿Qué solución respeta mejor al usuario?',['Guardar un borrador y avisar al recuperarlo','Impedir que se recargue la página con un aviso','Dividirlo en páginas sin guardar','Enviar los datos en cada tecla'],'El borrador local evita repetir trabajo. No debe guardar datos sensibles como tarjetas.'],
['16.08','¿Qué diseño de dirección encaja mejor con REST para cancelar el pedido 7?',['`POST /pedidos/7/cancelacion`','`GET /cancelarPedido?id=7`','`GET /pedidos/7/borrar`','`POST /api?accion=cancelar`'],'La dirección nombra un recurso y el método expresa la acción. Con GET, un rastreador podría cancelar pedidos.'],
['16.08','Dos personas editan el mismo artículo y la segunda pisa a la primera sin saberlo. ¿Qué mecanismo HTTP lo evita?',['`ETag` con `If-Match`','`Cache-Control: no-store`','`Accept` con otra versión','`Retry-After`'],'El servidor rechaza la escritura con 412 si la versión que se leyó ya no es la actual.'],
['16.09','Un servidor guarda las sesiones en memoria y pasas a tener dos copias. ¿Qué observan los usuarios?',['Que a ratos aparecen desconectados','Que todo va el doble de rápido','Que las contraseñas dejan de valer','Que ven la sesión de otra persona'],'La copia que no creó la sesión no la conoce. Se guarda en un almacén compartido o en una cookie firmada.'],
['16.09','Una web acepta un formulario enviado desde otra web usando la cookie del usuario. ¿Qué ataque es y qué lo frena?',['CSRF, con `SameSite` o un código por formulario','XSS, escapando el HTML','Inyección SQL, con parámetros','Fuerza bruta, limitando intentos'],'El navegador añade la cookie por su cuenta. Hace falta comprobar que la petición sale de tu página.'],
['16.10','Una aplicación sin conexión crea registros. ¿Cómo evitas que dos móviles usen el mismo identificador?',['Generando identificadores aleatorios largos en el móvil','Usando un contador que empieza en 1','Pidiendo el identificador al servidor antes de cada registro','Usando la hora en segundos'],'Un UUID no necesita coordinación. El contador y la hora pueden coincidir, y el servidor no está disponible.'],
['16.10','El sistema cierra tu aplicación en segundo plano para liberar memoria. ¿Qué espera el usuario al volver?',['Encontrarla donde la dejó','Que empiece de nuevo en la portada','Un aviso de error','Que no se haya cerrado nunca'],'El sistema puede cerrarla en cualquier momento, así que hay que guardar el estado de la pantalla al pasar a segundo plano.']
],
problemas:[
{f:'16.02',p:'Una caja tiene `width: 300px`, `padding: 20px` y `border: 5px` con `box-sizing: content-box`. ¿Qué ancho total ocupa, en píxeles?',r:350,u:'px',sol:'300 + 2 · 20 + 2 · 5 = 350.',py:'print(300+40+10)'},
{f:'16.02',p:'Tres elementos flexibles con `flex-grow` 1, 2 y 3 y base 100 px se reparten 900 px. ¿Cuánto mide el segundo?',r:300,u:'px',sol:'Sobran 600 px y le tocan 2/6, que son 200. Con su base llega a 300.',py:'print(100+600*2/6)'},
{f:'16.08',p:'Un listado tiene 237 elementos y páginas de 25. ¿Cuántas páginas hay?',r:10,u:'páginas',sol:'237 / 25 = 9,48, que obliga a 10 páginas.',py:'print(-(-237//25))'},
{f:'16.09',p:'Una página muestra 30 pedidos y, por cada uno, consulta el cliente y las líneas por separado. ¿Cuántas consultas hace en total contando la del listado?',r:61,u:'consultas',sol:'1 + 30 · 2 = 61. Con dos consultas agrupadas bastarían 3.',py:'print(1+30*2)'},
{f:'16.04',p:['¿Qué número muestra este código JavaScript?',{codigo:'let n = 0\nfor (const x of [3, 8, 5, 10]) {\n  if (x % 2 === 0) continue\n  n += x\n}\nconsole.log(n * 2)'}],r:16,sol:'Solo suman los impares: 3 + 5 = 8, y se duplica.',py:'print(2*sum(x for x in [3,8,5,10] if x%2))'},
{f:'16.03',p:'La luminancia relativa del fondo es 0,95 y la del texto 0,15. ¿Cuál es el contraste? Usa (L1 + 0,05) / (L2 + 0,05).',r:5,tol:0.01,sol:'1,00 / 0,20 = 5. Supera el 4,5 que pide AA para texto normal.',py:'print((.95+.05)/(.15+.05))'}
],
programas:[
{ficha:'16.09',t:'Un encaminador de peticiones',p:['Un servidor tiene rutas como `"/rutas/:id/fotos"`, donde las partes que empiezan por dos puntos aceptan cualquier texto no vacío.','Escribe `encaminar(patrones, camino)`, que devuelve la tupla (patrón, diccionario de parámetros) del primer patrón que encaja, o `None`.'],plantilla:String.raw`def encaminar(patrones, camino):
    return None

R = ["/rutas", "/rutas/nueva", "/rutas/:id", "/rutas/:id/fotos/:foto"]
`,solucion:String.raw`def encaminar(patrones, camino):
    partes = camino.split("/")
    for patron in patrones:
        trozos = patron.split("/")
        if len(trozos) != len(partes):
            continue
        datos = {}
        encaja = True
        for t, p in zip(trozos, partes):
            if t.startswith(":") and p != "":
                datos[t[1:]] = p
            elif t != p:
                encaja = False
        if encaja:
            return (patron, datos)
    return None

R = ["/rutas", "/rutas/nueva", "/rutas/:id", "/rutas/:id/fotos/:foto"]
`,casos:[['encaminar(R, "/rutas/7")','("/rutas/:id", {"id": "7"})'],['encaminar(R, "/rutas/nueva")','("/rutas/nueva", {})'],['encaminar(R, "/rutas/7/fotos/2")','("/rutas/:id/fotos/:foto", {"id": "7", "foto": "2"})'],['encaminar(R, "/rutas/")','None'],['encaminar(R, "/otra")','None'],['encaminar(R, "/rutas")','("/rutas", {})']],comentario:'El orden importa: la ruta fija `/rutas/nueva` va antes que `/rutas/:id`. Los parámetros llegan como texto y todavía hay que validarlos.'},
{ficha:'16.07',t:'Un reductor de estado',p:['Un formulario pasa por las fases `"editando"`, `"enviando"`, `"enviado"` y `"error"`. Escribe `siguiente(estado, accion)`, donde `estado` es un diccionario con `fase` e `intentos`.','`"enviar"` solo vale desde editando o error, pasa a enviando y suma 1 a `intentos`. `"ok"` y `"fallo"` solo valen desde enviando y llevan a enviado y error. `"editar"` solo vale desde error y vuelve a editando. Una acción que no vale devuelve el mismo estado. No modifiques el diccionario recibido.'],plantilla:String.raw`def siguiente(estado, accion):
    return estado

def recorrer(acciones):
    e = {"fase": "editando", "intentos": 0}
    for a in acciones:
        e = siguiente(e, a)
    return (e["fase"], e["intentos"])
`,solucion:String.raw`def siguiente(estado, accion):
    tabla = {
        ("editando", "enviar"): "enviando",
        ("error", "enviar"): "enviando",
        ("enviando", "ok"): "enviado",
        ("enviando", "fallo"): "error",
        ("error", "editar"): "editando",
    }
    par = (estado["fase"], accion)
    if par not in tabla:
        return estado
    suma = 1 if accion == "enviar" else 0
    return {"fase": tabla[par], "intentos": estado["intentos"] + suma}

def recorrer(acciones):
    e = {"fase": "editando", "intentos": 0}
    for a in acciones:
        e = siguiente(e, a)
    return (e["fase"], e["intentos"])
`,casos:[['recorrer(["enviar", "fallo", "enviar", "ok"])','("enviado", 2)'],['recorrer(["enviar", "enviar", "enviar"])','("enviando", 1)'],['recorrer(["ok"])','("editando", 0)'],['recorrer(["enviar", "fallo", "editar"])','("editando", 1)'],['recorrer(["enviar", "ok", "enviar"])','("enviado", 1)'],['recorrer([])','("editando", 0)']],comentario:'La tabla deja a la vista todo lo que puede ocurrir. Un doble clic en «Enviar» no hace nada, porque desde `enviando` esa acción no existe.'}
]})
