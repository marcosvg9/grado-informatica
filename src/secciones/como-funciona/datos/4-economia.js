dato('pago-tarjeta',{grupo:'economia',orden:1,
titulo:'¿Qué pasa cuando pagas con tarjeta?',
corto:'En un par de segundos tu banco recibe la pregunta, comprueba que la tarjeta es auténtica y promete el dinero. El dinero se mueve después, cuando los bancos hacen cuentas entre ellos.',
actores:['Tarjeta','Tienda','Red','Tu banco'],
pasos:[
[1,0,'Son 24,90 €','El datáfono alimenta el chip por contacto o por ondas y le manda el importe, la fecha y un número al azar.'],
[0,1,'Firma de un solo uso','El chip calcula un código con una clave secreta que nunca sale de él, el importe y un contador que sube en cada compra. Ese código se llama **criptograma**.'],
[1,2,'¿Se puede cobrar?','El datáfono envía los datos al banco de la tienda y este, a la red de la tarjeta. Por los primeros números se sabe qué banco la emitió.'],
[2,3,'Pregunta a tu banco','La red reenvía la petición. Si pagas con el móvil, antes cambia el número sustituto del teléfono, el **token**, por el de la tarjeta.'],
[3,3,'Comprueba y decide','Tu banco repite el cálculo del criptograma, mira el saldo y valora el riesgo de fraude. Si acepta, aparta esos 24,90 €.'],
[3,1,'Aprobado','La respuesta deshace el camino hasta el datáfono. Ya puedes irte, aunque la tienda aún no ha cobrado.'],
[1,2,'Cierre del día','La tienda envía las operaciones aprobadas. La red calcula cuánto debe cada banco a los demás después de compensar unas con otras.'],
[3,1,'Llega el dinero','Los bancos liquidan y la tienda recibe el importe menos las comisiones, uno o varios días después.']],
porque:[
{t:'Copiar los datos ya no basta',p:['La banda magnética daba siempre los mismos datos, y quien los copiaba tenía una tarjeta idéntica. El código del chip solo vale para una compra. Repetirlo no sirve, porque el contador ya ha avanzado.']},
{t:'Quién cobra por el camino',p:['La tienda paga una comisión a su banco. Una parte, la **tasa de intercambio**, va al banco que emitió la tarjeta. En la Unión Europea está limitada al 0,2 % en tarjetas de débito de consumidores y al 0,3 % en las de crédito. El resto se lo reparten la red y el banco de la tienda.']}],
codigo:{t:'Un código que no se puede repetir',p:['El cálculo es de juguete. Los chips usan cifrado de verdad, pero la comprobación sigue esta idea.'],
src:String.raw`CLAVE = 918273            # la conocen el chip y el banco

def criptograma(centimos, azar, contador):
    n = CLAVE
    for dato in [centimos, azar, contador]:
        n = (n * 31 + dato) * 7919 % 1000003
    return n

saldo, ultimo = 5000, 0

def banco(centimos, azar, contador, codigo):
    global saldo, ultimo
    if codigo != criptograma(centimos, azar, contador):
        return "rechazado: el código no cuadra"
    if contador <= ultimo:
        return "rechazado: compra repetida"
    if centimos > saldo:
        return "rechazado: sin saldo"
    ultimo, saldo = contador, saldo - centimos
    return f"aprobado, quedan {saldo / 100:.2f} euros"

codigo = criptograma(2490, 771, 1)
print("Compra:", banco(2490, 771, 1, codigo))
print("La misma otra vez:", banco(2490, 771, 1, codigo))
print("Con otro importe:", banco(100, 771, 2, codigo))
print("Compra grande:", banco(4000, 35, 2, criptograma(4000, 35, 2)))
`,
observa:['Las comprobaciones van en orden. Primero se mira si la tarjeta es auténtica y solo después si hay saldo.']},
ejercicio:{p:'Pagas 50 € con una tarjeta de débito de consumidor en la Unión Europea. ¿Cuántos céntimos puede cobrar como máximo tu banco por la tasa de intercambio?',r:10,u:'céntimos',pista:'Es el 0,2 % del importe.',sol:['50 € × 0,002 = 0,10 €, es decir, 10 céntimos. La tienda paga algo más, porque hay otras comisiones.'],py:'print(round(5000*0.002))'},
test:[
['¿Cuándo recibe la tienda el dinero?',['Al aparecer «aprobado» en el datáfono','Al liquidar los bancos, después','Al salir el recibo'],1,'La autorización es una promesa. El dinero se mueve en la liquidación.'],
['Alguien graba los datos de una compra sin contacto y los repite. ¿Qué pasa?',['El banco ve un contador ya usado','Se cobra otra vez el mismo importe','La tarjeta se bloquea sola'],0,'El criptograma depende del contador y solo se acepta una vez.']],
practica:[['Simula permisos de acceso a una ruta','permisos']],
fichas:['26.08','19.05','15.07'],
fuentes:[['EMVCo · EMV Chip (en inglés)','https://emvco.com/wp-content/uploads/2023/06/EMV-Chip-FINAL.pdf'],['Banca d’Italia · Límites europeos a las tasas de intercambio (en inglés)','https://www.bancaditalia.it/media/notizia/european-regulation-on-interchange-fees-for-card-based-payment-transactions/'],['TechSpot · How Apple Pay works (en inglés)','https://www.techspot.com/article/3097-how-apple-pay-works/']]
})

dato('transferencia',{grupo:'economia',orden:2,
titulo:'¿Cómo llega una transferencia a otro banco?',
corto:'Ningún billete viaja. Tu banco resta, el otro suma y los dos ajustan cuentas en un sistema común. Si es inmediata, todo ocurre en 10 segundos como máximo, también de madrugada.',
actores:['Tú','Tu banco','Sistema','Su banco'],
pasos:[
[0,1,'Escribes el IBAN','Un IBAN español tiene 24 caracteres. Los dos dígitos que siguen a ES son de control y permiten detectar casi cualquier errata antes de enviar nada.'],
[1,3,'¿Se llama así?','Tu banco pregunta al otro si el nombre corresponde al titular de esa cuenta. Es obligatorio ofrecerlo en la zona euro desde octubre de 2025.'],
[3,1,'Coincide, casi o no','Recibes el resultado antes de confirmar. Si no coincide puedes seguir, pero ya estás avisado.'],
[0,1,'Confirmas','Te identificas con dos pruebas, por ejemplo el móvil y la huella. Tu banco comprueba el saldo y el riesgo, y reserva el dinero.'],
[1,2,'Orden de pago','El mensaje sigue un formato común a todos los bancos. Lleva un identificador único para que, si se repite por un fallo, no se pague dos veces.'],
[2,3,'¿Puedes aceptarla?','El banco de destino comprueba que la cuenta existe y contesta. En una transferencia inmediata tiene muy pocos segundos.'],
[2,2,'Mueve el dinero entre bancos','El sistema resta en la cuenta de tu banco y suma en la del otro. En TIPS, la plataforma del Eurosistema, es dinero del banco central.'],
[3,0,'Hecho','El destinatario ya puede gastarlo y tú recibes la confirmación.']],
porque:[
{t:'Todo o nada',p:['Lo peor sería restar en un lado y no sumar en el otro. Por eso el dinero primero se reserva y solo se mueve cuando los dos bancos han aceptado. Si alguien no contesta a tiempo, se cancela la reserva. Es la idea de transacción de [[15.07]], pero entre empresas distintas.']},
{t:'La rapidez también tiene un precio',p:['Una transferencia ordinaria se agrupa con muchas otras y se liquida por tandas en días laborables. La inmediata no puede costar más que la ordinaria equivalente.','Una vez enviada, solo se devuelve si quien la recibe acepta. Eso es muy útil para un estafador, y de ahí la comprobación del nombre.']}],
codigo:{t:'Comprueba un IBAN',p:['Las cuatro primeras posiciones pasan al final, las letras se cambian por números y el resto al dividir entre 97 tiene que ser 1. El IBAN es un ejemplo que se usa en documentación.'],
src:String.raw`def resto(iban):
    iban = iban.replace(" ", "")
    r = 0
    for c in iban[4:] + iban[:4]:
        n = int(c, 36)                 # A vale 10, B vale 11...
        r = (r * (100 if n > 9 else 10) + n) % 97
    return r

def correcto(iban):
    return resto(iban) == 1

bueno = "ES91 2100 0418 4502 0005 1332"
print("Original:", correcto(bueno))
print("Un dígito mal:", correcto("ES91 2100 0418 4502 0005 1333"))
print("Dos cambiados:", correcto("ES91 2100 0418 4502 0050 1332"))

sin_control = "ES00" + bueno[4:]
print("Dígitos de control:", 98 - resto(sin_control))
`,
observa:['Superar la prueba solo dice que el número está bien escrito. No dice que la cuenta exista ni de quién es. Para eso está la comprobación del nombre.']},
ejercicio:{p:'Con 00 como dígitos de control, el resto de dividir entre 97 es 23. ¿Qué dígitos de control le tocan al IBAN?',r:75,pista:'Los dígitos de control son 98 menos el resto.',sol:['98 − 23 = 75. Al ponerlos en su sitio, el resto pasa a ser 1.'],py:'print(98-23)'},
test:[
['El IBAN supera la prueba del 97. ¿Qué sabes?',['Que no parece tener erratas','Que la cuenta está abierta','Que el titular es correcto'],0,'Es una comprobación aritmética. No consulta a ningún banco.'],
['¿Para qué lleva la orden un identificador único?',['Para poder seguirla en el mapa','Para cifrar el importe','Para no pagarla dos veces'],2,'Si la red falla y se reenvía, el sistema reconoce que es la misma.']],
practica:[['Practica transacciones en SQL','sql'],['Proyecto: gestor de gastos','proyectos/gastos']],
fichas:['15.07','18.02','03.10'],
fuentes:[['SEPA España · Pagos inmediatos para el consumidor','https://www.sepaesp.es/f/websepa/SPA/Home/Noticias/Consumidor_pagos_inmediatos.pdf'],['Banco de España · ¿Qué se esconde tras los números de tu cuenta corriente?','https://clientebancario.bde.es/pcb/es/blog/que-se-esconde-tras-los-numeros-de-tu-cuenta-corriente-.html'],['Banco Central Europeo · TIPS (en inglés)','https://www.ecb.europa.eu/paym/target/tips/html/index.en.html']]
})

dato('orden-bolsa',{grupo:'economia',orden:3,
titulo:'¿Cómo se cruzan las órdenes en bolsa?',
corto:'La bolsa mantiene dos listas ordenadas por precio: quienes compran y quienes venden. Cuando alguien acepta el mejor precio del otro lado, se cruzan. Al mismo precio, va primero quien llegó antes.',
actores:['Tú','Bróker','Libro','Liquidación'],
pasos:[
[0,1,'Compra 150 acciones','Eliges el tipo de orden. **A mercado** acepta los precios que haya. **Limitada** fija el máximo que pagarías.'],
[1,2,'Comprueba y envía','El intermediario mira si tienes saldo y manda la orden al mercado. Cada una recibe una marca de tiempo muy precisa.'],
[2,2,'Busca el mejor precio','El **libro de órdenes** tiene las ventas de menor a mayor precio. Se empieza por la más barata y, si hay varias iguales, por la más antigua.'],
[2,2,'Cruza por partes','Si la primera venta ofrece solo 100 acciones, te las quedas y las otras 50 salen de la siguiente, quizá algo más cara. El precio lo pone la orden que ya esperaba.'],
[2,1,'Ejecutada a dos precios','Si era limitada y no quedan ventas dentro de tu precio, lo que falta se queda esperando en el libro.'],
[2,3,'Alguien garantiza','Una cámara suele ponerse en medio: compra al vendedor y te vende a ti. Así no dependes de que la otra parte cumpla.'],
[3,0,'Acciones por dinero','El intercambio se hace dos días hábiles después de la compra. La Unión Europea pasará a un solo día el 11 de octubre de 2027.']],
porque:[
{t:'Precio y luego tiempo',p:['La regla premia a quien mejora el precio y, a igualdad, a quien se arriesgó antes a publicar su oferta. Es fácil de comprobar y no depende de quién seas. También explica que algunas empresas gasten tanto en llegar una millonésima antes.']},
{t:'La apertura es distinta',p:['Antes de abrir se acumulan órdenes sin cruzarlas. Después se elige un precio único, el que permite intercambiar más acciones. Así una sola orden madrugadora no decide el precio del día.','La distancia entre la mejor compra y la mejor venta se llama **horquilla**. En valores poco negociados es ancha, y una orden a mercado puede salir cara.']}],
codigo:{t:'Un motor de cruces',p:['Cambia el tipo de orden o añade ventas al mismo precio.'],
src:String.raw`from heapq import heappush, heappop

ventas, llegada = [], 0

def vender(quien, cantidad, precio):
    global llegada
    llegada += 1
    heappush(ventas, (precio, llegada, quien, cantidad))    # precio y luego tiempo

def comprar(cantidad, limite=None):
    pagado, pedidas = 0, cantidad
    while cantidad and ventas and (limite is None or ventas[0][0] <= limite):
        precio, turno, quien, hay = heappop(ventas)
        n = min(hay, cantidad)
        print(f"  {n} de {quien} a {precio / 100:.2f}")
        pagado += n * precio
        cantidad -= n
        if hay > n:
            heappush(ventas, (precio, turno, quien, hay - n))
    print(f"  compradas {pedidas - cantidad}, sin cruzar {cantidad}, total {pagado / 100:.2f} euros")

vender("Marta", 100, 1002)       # precios en céntimos
vender("Luis", 60, 1000)
vender("Nora", 40, 1000)
vender("Iker", 500, 1015)
print("A mercado, 150:")
comprar(150)
print("Limitada a 10,05, 200:")
comprar(200, 1005)
`,
observa:['Luis y Nora piden lo mismo y Luis va primero por llegar antes. Los precios se guardan en céntimos enteros para no arrastrar errores de decimales.']},
ejercicio:{p:'Hay ventas de 100 acciones a 10,00 € y de 100 a 10,02 €. Compras 150 a mercado. ¿Cuántos euros pagas, sin comisiones?',r:1501,u:'€',pista:'Agota la primera venta antes de pasar a la segunda.',sol:['100 × 10,00 + 50 × 10,02 = 1.000 + 501 = 1.501 €. El precio medio es algo mayor que 10 €.'],py:'print(round(100*10+50*10.02))'},
test:[
['Dos ventas tienen el mismo precio. ¿Cuál se cruza primero?',['La de más acciones','La que llegó antes','La del intermediario mayor'],1,'Primero manda el precio y después el tiempo.'],
['Quieres comprar, pero no pagar más de 10 €. ¿Qué orden usas?',['Limitada a 10 €','A mercado','Cualquiera, si es rápida'],0,'La orden a mercado garantiza rapidez, no precio.']],
practica:[['Proyecto: simulador de mercados','proyectos/mercados'],['Caso real: Knight Capital y el octavo servidor','casos/knight-capital']],
fichas:['11.09','11.05','06.02'],
fuentes:[['Euronext · Trading Manual, 2022 (en inglés)','https://www.euronext.com/sites/default/files/2022-11/Notice%204-01%20Trading%20Manual%2028%20November.pdf'],['Euronext · Paso a la liquidación T+1 (en inglés)','https://www.euronext.com/en/regulation/t1-programme']]
})

dato('operar-algoritmo',{grupo:'economia',orden:4,
titulo:'¿Cómo opera en bolsa un programa?',
corto:'Lee precios, aplica unas reglas y manda órdenes sin que nadie pulse un botón. La parte más importante no es la que decide comprar, sino la que impide que un error compre sin parar.',
actores:['Datos','Estrategia','Controles','Mercado'],
pasos:[
[3,0,'Precio, volumen, hora','El mercado publica cada cambio. El programa lo recibe, descarta datos absurdos y lo ordena.'],
[0,1,'¿Se cumple la regla?','La estrategia compara lo que ve con lo que tiene escrito. Un ejemplo sencillo: comprar si el precio supera la media de los últimos días.'],
[1,2,'Quiero comprar 200','La decisión es solo una propuesta. Incluye valor, cantidad y precio máximo.'],
[2,2,'¿Es razonable?','Otro módulo mira límites que la estrategia no puede cambiar: tamaño, precio, dinero expuesto, órdenes por segundo. Lo que no cumple se bloquea.'],
[2,3,'Orden aceptada','Solo entonces sale al mercado y se cruza como cualquier otra.'],
[3,0,'Se han comprado 120','El programa apunta lo que tiene de verdad, no lo que pidió. Si las dos cuentas no cuadran, se detiene.'],
[2,1,'Botón de parada','Una persona vigila y puede cancelar todas las órdenes de golpe. También salta solo al superar una pérdida máxima.']],
porque:[
{t:'No siempre es ir muy rápido',p:['Muchos programas sirven para algo corriente: repartir una compra grande en trozos para no mover el precio. Los de alta frecuencia son un tipo concreto, con posiciones que duran muy poco y servidores pegados a los del mercado.','En la Unión Europea, las empresas que operan así tienen que aplicar controles previos a todas las órdenes, probar cada cambio importante y poder detener el sistema.']},
{t:'El pasado engaña',p:['Si pruebas cien reglas con los mismos datos antiguos, alguna habrá ganado por casualidad. Es el **sobreajuste** de [[21.03]]. Hay que reservar datos que no se miren hasta el final y descontar comisiones.','Este artículo explica cómo funciona el mecanismo. No es una recomendación de inversión.']}],
codigo:{t:'La regla y el freno',p:['Los precios son inventados. En el día 9 hay un dato erróneo: mira qué hace el control.'],
src:String.raw`precios = [100, 101, 102, 101, 103, 105, 106, 104, 1040, 103, 99, 97, 96]
VENTANA, MAX_SALTO, COMISION = 3, 0.10, 1.0

dinero, acciones, buenos = 1000.0, 0, [precios[0]]
for dia, precio in enumerate(precios, 1):
    if abs(precio / buenos[-1] - 1) > MAX_SALTO:
        print(f"día {dia:2}: {precio} bloqueado, salto imposible")
        continue
    ultimos = buenos[-VENTANA:]
    buenos.append(precio)
    if len(ultimos) < VENTANA:
        continue
    media = sum(ultimos) / len(ultimos)
    if precio > media and acciones == 0:
        acciones = int((dinero - COMISION) // precio)
        dinero -= acciones * precio + COMISION
        print(f"día {dia:2}: compra {acciones} a {precio}")
    elif precio < media and acciones:
        dinero += acciones * precio - COMISION
        print(f"día {dia:2}: vende {acciones} a {precio}")
        acciones = 0

print(f"Con la regla: {dinero + acciones * precios[-1]:.2f}")
print(f"Sin hacer nada: {1000:.2f}")
`,
observa:['Sin el control, el programa habría tomado 1.040 por bueno. La regla solo opera dos veces y las comisiones ya se llevan 2 de los 18 euros ganados. Cambia algún precio y verás que también puede perder.']},
ejercicio:{p:'Un programa hace 40 operaciones al mes de 1.000 € cada una y paga un 0,1 % en cada una. ¿Cuántos euros al mes se van en comisiones?',r:40,u:'€',pista:'Calcula primero la comisión de una operación.',sol:['1.000 × 0,001 = 1 € por operación, 40 € al mes. La estrategia tiene que ganar eso solo para quedarse como estaba.'],py:'print(round(40*1000*0.001))'},
test:[
['¿Por qué los límites van fuera de la estrategia?',['Para que un error en ella no los salte','Para que las órdenes salgan antes','Para gastar menos en comisiones'],0,'Si el mismo código que falla vigila, el fallo se lleva por delante la vigilancia.'],
['Tu regla ganó mucho con datos de 2020 a 2025. ¿Qué haces primero?',['Aumentar la cantidad invertida','Probarla con datos no usados','Buscar otra que gane más'],1,'Con los datos con los que la elegiste, el resultado sale mejor de lo que es.']],
practica:[['Proyecto: simulador de mercados','proyectos/mercados'],['Caso real: Knight Capital y el octavo servidor','casos/knight-capital']],
fichas:['20.06','21.03','18.02'],
fuentes:[['CMS · Resumen de la guía de ESMA sobre negociación algorítmica (en inglés)','https://cms.law/en/esp/legal-updates/esma-supervisory-briefing-on-algorithmic-trading-in-the-eu-key-points-and-practical-implications'],['CNMV · Desarrollos recientes en la microestructura de los mercados de acciones, 2011','https://www.cnmv.es/DocPortal/Publicaciones/MONOGRAFIAS/DT50_web.pdf']]
})

dato('detectar-fraude',{grupo:'economia',orden:5,
titulo:'¿Cómo detecta un banco un pago fraudulento?',
corto:'Compara cada pago con lo que sueles hacer y con fraudes conocidos, y le pone una nota de riesgo. Como el fraude es rarísimo, lo difícil no es encontrarlo, sino no molestar a miles de clientes honrados.',
actores:['Pago','Reglas','Modelo','Persona'],
pasos:[
[0,0,'Comprobaciones básicas','¿Es correcto el PIN? ¿Está activa la tarjeta? ¿Hay saldo? Se resuelve en milésimas y descarta lo evidente.'],
[0,1,'Pasa por las reglas','Son frases del tipo «si ocurre esto, se bloquea»: compras en dos países con diez minutos de diferencia, por ejemplo. También actúan antes de autorizar.'],
[1,2,'Calcula señales','Se añade contexto: cuánto gastas normalmente, cuántas compras llevas hoy, si ese comercio ha tenido problemas.'],
[2,2,'Pone una nota','Un modelo entrenado con pagos pasados estima la probabilidad de fraude. En el manual que seguimos actúa casi al momento, sobre pagos ya autorizados.'],
[2,3,'Los más sospechosos','Un equipo revisa las alertas empezando por la nota más alta. Solo puede mirar unas pocas al día.'],
[3,0,'¿Has sido tú?','Se llama al cliente o se le manda un mensaje. Si no lo reconoce, se bloquea la tarjeta.'],
[3,2,'La respuesta vuelve al modelo','Cada caso confirmado sirve para el siguiente entrenamiento. Es necesario, porque los métodos de fraude cambian.']],
porque:[
{t:'Acertar el 99,9 % puede no servir',p:['En 2024, el fraude en los pagos del Espacio Económico Europeo sumó 4.200 millones de euros, alrededor del 0,002 % del valor total. Un programa que dijera siempre «no es fraude» acertaría casi siempre y no serviría de nada.','Por eso se miran otras dos medidas. La **precisión** dice cuántas alertas eran fraude. La **exhaustividad**, cuántos fraudes se detectaron.']},
{t:'Reglas y modelo, juntos',p:['Una regla se entiende, se cambia en un minuto y se puede explicar al cliente. Un modelo descubre combinaciones que nadie habría escrito. Se usan los dos y una persona decide lo dudoso.']}],
codigo:{t:'Mover el umbral',p:['Son 1.000 pagos inventados: 10 fraudes con notas altas y 990 normales con notas repartidas. Se avisa a partir del umbral.'],
src:String.raw`fraudes = [95, 91, 88, 84, 79, 73, 66, 58, 45, 30]
normales = [n * n // 10890 for n in range(990)]        # casi todas bajas

print("umbral  alertas  fraudes  precisión  exhaustividad")
for umbral in [90, 70, 50, 25]:
    bien = len([n for n in fraudes if n >= umbral])
    mal = len([n for n in normales if n >= umbral])
    print(f"{umbral:6} {bien + mal:8} {bien:8} {100 * bien / (bien + mal):8.1f} % {100 * bien / len(fraudes):12.0f} %")
`,
observa:['Para pasar de 6 a 8 fraudes detectados hay que revisar más del doble de alertas. El umbral depende de cuántas pueda atender el equipo.']},
ejercicio:{p:'De 100.000 pagos, 100 son fraude. El sistema detecta 90 de ellos y también avisa en el 1 % de los 99.900 normales. ¿Qué porcentaje de las alertas es fraude? Da un decimal.',r:8.3,tol:0.05,u:'%',pista:'Calcula cuántas alertas falsas hay.',sol:['El 1 % de 99.900 son 999 falsas alarmas. 90 / (90 + 999) = 8,3 %. Más de 9 de cada 10 avisos molestan a alguien honrado. Es el teorema de [[04.03]].'],py:'print(100*90/(90+99900*0.01))'},
test:[
['Bajas el umbral para avisar más. ¿Qué ocurre?',['Detectas más fraudes y más falsas alarmas','Detectas más fraudes con mayor precisión','Reduces el trabajo del equipo'],0,'Las dos cosas suben juntas. Hay que elegir el equilibrio.'],
['¿Por qué no basta con medir los aciertos?',['Porque son difíciles de contar','Porque el fraude es muy raro','Porque cambian cada día'],1,'Decir siempre que no hay fraude ya da un porcentaje altísimo.']],
practica:[['Entrena una neurona lineal','neurona'],['Trabajos de fin de grado con experimentos','tfg']],
fichas:['04.03','21.03','21.01'],
fuentes:[['Le Borgne y otros · Fraud Detection Handbook (en inglés)','https://fraud-detection-handbook.github.io/fraud-detection-handbook/Chapter_2_Background/FDS.html'],['EBA y BCE · Informe conjunto sobre fraude en pagos, 2025 (en inglés)','https://www.eba.europa.eu/publications-and-media/press-releases/joint-eba-ecb-report-payment-fraud-strong-authentication-remains-effective-fraudsters-are-adapting']]
})

dato('certificado-digital',{grupo:'economia',orden:6,
titulo:'¿Cómo sabe el navegador que una web es la auténtica?',
corto:'La web enseña un certificado firmado por una autoridad. El navegador sigue las firmas hasta una que ya trae de fábrica y exige al servidor una prueba de que tiene la clave privada.',
actores:['Servidor','Autoridad','Navegador'],
pasos:[
[0,0,'Crea un par de claves','La privada no sale nunca del servidor. La pública se puede enseñar a cualquiera.'],
[0,1,'Quiero uno para ejemplo.es','El servidor envía su clave pública y el nombre para el que pide el certificado.'],
[1,0,'Demuestra que es tuyo','La autoridad le pide que publique un dato concreto en esa web o en su DNS. Solo puede hacerlo quien controla el nombre.'],
[1,0,'Certificado firmado','Comprobado el reto, firma un documento que une nombre, clave pública y fecha de caducidad.'],
[0,2,'Este es mi certificado','Cuando entras, el servidor lo envía junto con el de la autoridad intermedia que lo firmó.'],
[2,2,'Sigue la cadena de firmas','La web está firmada por la intermedia y la intermedia, por la **raíz**. El navegador o el sistema ya traen una lista de raíces de confianza.'],
[2,2,'Nombre, fecha y firma','Si el nombre no es el de la barra de direcciones, ha caducado o alguna firma falla, verás el aviso de conexión no segura.'],
[0,2,'Prueba que tiene la clave','Un certificado es público y cualquiera puede copiarlo. El servidor firma además los datos de esta conexión con su clave privada. Una copia no podría.']],
porque:[
{t:'Confiar en pocos para confiar en muchos',p:['Tu navegador no puede conocer millones de webs. Conoce unas cuantas raíces, y ellas responden de las demás. La raíz se guarda desconectada y casi no se usa. Firma a las intermedias, y si una tiene un problema se sustituye sin tocar la raíz.']},
{t:'Caducan cada vez antes',p:['Si roban una clave, el daño dura hasta que el certificado caduca o se revoca. Desde marzo de 2026 no pueden durar más de 200 días, desde marzo de 2027 serán 100 y desde marzo de 2029, 47. Con esos plazos hay que renovarlos de forma automática.','El candado dice que hablas con quien controla ese nombre y que nadie lee por el camino. No dice que sea honrado: una web de estafas también puede tener certificado.']}],
codigo:{t:'Sigue una cadena de firmas',p:['Las claves son de RSA con números diminutos, para que se vea el mecanismo. Cambia una letra del certificado y mira qué comprobación falla.'],
src:String.raw`def resumen(texto):
    n = 7
    for c in texto:
        n = (n * 31 + ord(c)) % 3000
    return n

def potencia(base, veces, modulo):
    r = 1
    for _ in range(veces):
        r = r * base % modulo
    return r

# (módulo, exponente público, exponente privado)
raiz, intermedia = (3233, 17, 2753), (3127, 3, 2011)

def firmar(texto, clave):
    return potencia(resumen(texto), clave[2], clave[0])

def valida(texto, firma, publica):
    return potencia(firma, publica[1], publica[0]) == resumen(texto)

cert_web = "ejemplo.es caduca=2027-03-01"
cert_int = "Intermedia módulo=3127 exponente=3"
firma_web, firma_int = firmar(cert_web, intermedia), firmar(cert_int, raiz)

def revisar(nombre, hoy, web):
    if not valida(cert_int, firma_int, raiz[:2]):
        return "la intermedia no es de fiar"
    if not valida(web, firma_web, intermedia[:2]):
        return "el certificado se ha modificado"
    if web.split()[0] != nombre:
        return "es de otra web"
    if hoy > web.split("=")[1]:
        return "ha caducado"
    return "conexión segura"

print(revisar("ejemplo.es", "2027-01-15", cert_web))
print(revisar("banco.es", "2027-01-15", cert_web))
print(revisar("ejemplo.es", "2027-06-01", cert_web))
print(revisar("ejemplo.es", "2027-06-01", cert_web.replace("03", "09")))
`,
observa:['En el último caso alguien ha cambiado la fecha para alargarlo. El texto ya no coincide con la firma y se detecta antes de mirar la caducidad.']},
ejercicio:{p:'Los certificados duran 47 días y los renuevas justo al caducar. ¿Cuántos necesitas para cubrir un año de 365 días?',r:8,pista:'Divide y redondea hacia arriba.',sol:['365 / 47 = 7,8, así que hacen falta 8. En la práctica se renuevan antes, por si algo falla.'],py:'import math\nprint(math.ceil(365/47))'},
test:[
['Alguien copia el certificado de tu banco en su servidor. ¿Le sirve?',['Sí, hasta que caduque','Sí, si copia también la web','No, le falta la clave privada'],2,'El certificado es público. Para usarlo hay que firmar con la clave que no se enseña.'],
['Una web tiene candado. ¿Qué garantiza?',['Que controla ese nombre','Que la empresa es honrada','Que no tiene virus'],0,'La autoridad comprueba el nombre, no las intenciones.']],
practica:[['Sigue una petición HTTPS simulada','red'],['Caso real: Debian y las 32.767 claves posibles','casos/debian-openssl']],
fichas:['19.06','26.09','08.08'],
fuentes:[['Let’s Encrypt · Cómo funciona','https://letsencrypt.org/es/how-it-works/'],['Let’s Encrypt · Cadena de confianza','https://letsencrypt.org/es/certificates/'],['DNSimple · Cambios en la validez de los certificados, 2026 a 2029 (en inglés)','https://support.dnsimple.com/articles/announcement-ssl-certificate-validity-changes/']]
})
