<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 5
      h1 Errores, precisión, exactitud, replanteo e informe

    .bloque-texto-g.bloque-texto-g--oscuro.p-4.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t5/foto-1.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 Después de procesar los datos y preparar los planos, se revisa si los resultados cumplen los requisitos del trabajo. Esa comprobación permite reconocer errores, valorar la precisión de las mediciones y fundamentar las decisiones de replanteo y las acciones de mejora.
        p.mb-0 La calidad de un levantamiento topográfico se comprueba antes de utilizar sus resultados para diseñar un canal, nivelar un lote o ubicar una obra en el terreno. Una cota desplazada puede cambiar la pendiente prevista de un drenaje, y una coordenada mal identificada puede llevar a marcar un punto fuera del trazado aprobado. Las mediciones repetidas, los cierres y las comparaciones con puntos de control permiten detectar estas diferencias y decidir si corresponde corregir un registro, repetir una observación o revisar el procedimiento.
 
    p.mt-4(data-aos="fade-down") Una vez verificados los resultados, el replanteo permite trasladar al terreno las posiciones y las alturas definidas en el plano. El informe altimétrico documenta las referencias empleadas, los controles realizados y las decisiones tomadas. Si se detecta una falla, ese registro permite identificar qué parte del trabajo se vio afectada, comprobar la corrección y ajustar el procedimiento para evitar que el problema se repita.

    separador

    #t_5_1.titulo-segundo.color-acento-contenido
      h2 5.1. Errores: concepto, origen y tipos

    p.mt-4(data-aos="fade-down") El error de medición es la diferencia entre un valor medido y un valor de referencia. En topografía, esa diferencia se puede examinar al volver a medir un punto conocido, comparar observaciones o revisar el cierre de una nivelación. Un cierre fuera de tolerancia indica que el recorrido debe revisarse. Para localizar la causa se necesitan los registros de campo y, cuando corresponda, observaciones adicionales.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-8
        .bg-1.r-18.px-4.py-1.text-center
          p.mb-0 Para orientar la revisión, conviene distinguir tres posibles orígenes:

    .row.mt-4(data-aos="fade-down")
      .col-lg-4.mb-4.mb-lg-0
        .tarjeta--boton.tarjeta--boton-cf11.r-20.p-4.h-100
          .row.justify-content-center.mb-3
            .col-auto
              figure.tarjeta--boton-cf11__iconos
                img.tarjeta--boton-cf11__icono(src="@/assets/curso/temas/t5/icono-c1.svg")
                img.tarjeta--boton-cf11__icono.tarjeta--boton-cf11__icono--hover(src="@/assets/curso/temas/t5/icono-c1-hover.svg")
          h3.text-center Instrumental
          p.text-center.mb-0 Se relaciona con el equipo, su ajuste o su estado. Si el instrumento recibió un golpe o presenta diferencias al comprobarlo, se revisa su funcionamiento y se identifica qué observaciones pudieron verse afectadas.
      .col-lg-4.mb-4.mb-lg-0
        .tarjeta--boton.tarjeta--boton-cf11.r-20.p-4.h-100
          .row.justify-content-center.mb-3
            .col-auto
              figure.tarjeta--boton-cf11__iconos
                img.tarjeta--boton-cf11__icono(src="@/assets/curso/temas/t5/icono-c2.svg")
                img.tarjeta--boton-cf11__icono.tarjeta--boton-cf11__icono--hover(src="@/assets/curso/temas/t5/icono-c2-hover.svg")
          h3.text-center Operativo
          p.text-center.mb-0 Se origina en la forma de observar, identificar o registrar un dato. Puede ocurrir al anotar una lectura, medir sobre una marca equivocada o ingresar mal la altura de la antena.
      .col-lg-4
        .tarjeta--boton.tarjeta--boton-cf11.r-20.p-4.h-100
          .row.justify-content-center.mb-3
            .col-auto
              figure.tarjeta--boton-cf11__iconos
                img.tarjeta--boton-cf11__icono(src="@/assets/curso/temas/t5/icono-c3.svg")
                img.tarjeta--boton-cf11__icono.tarjeta--boton-cf11__icono--hover(src="@/assets/curso/temas/t5/icono-c3-hover.svg")
          h3.text-center Ambiental
          p.text-center.mb-0 Se asocia con las condiciones del lugar y del momento de la medición. El viento puede dificultar que la mira permanezca vertical y la vegetación puede afectar la recepción de señales satelitales.

    p.mt-4(data-aos="fade-down") También se puede distinguir el problema por su comportamiento. La tabla 9 relaciona cada tipo con una forma de reconocerlo y con el tratamiento que corresponde:

    .titulo-sexto.color-acento-contenido.mt-4(data-aos="fade-down")
      h5 Tabla 9.
      span Tipos de errores y tratamiento en un levantamiento topográfico

    .tabla-a.tabla--cf11.tabla--3col-e.color-acento-contenido(data-aos="fade-down")
      table
        thead
          tr
            th Tipo
            th Cómo se reconoce
            th Tratamiento
        tbody
          tr
            td Equivocación o error grosero.
            td Se identifica una lectura, un punto o un dato de registro incorrecto.
            td Contrastar la anotación con la fuente original. Si el valor correcto no puede recuperarse con evidencia, repetir la observación.
          tr
            td Sistemático.
            td Las diferencias presentan un desplazamiento constante o siguen un patrón bajo condiciones comparables.
            td Identificar la causa, comprobar el equipo o el método y aplicar una corrección sustentada cuando corresponda.
          tr
            td Aleatorio.
            td Las mediciones repetidas presentan variaciones que cambian de magnitud o de signo.
            td Repetir las observaciones en condiciones definidas, evaluar su dispersión y aplicar el método de ajuste previsto.

    separador

    #t_5_2.titulo-segundo.color-acento-contenido
      h2 5.2. Criterios técnicos, correcciones y procedimientos

    .row.g-0.mt-4(data-aos="fade-down")
      .col-lg-7
        .bg-2.p-4.h-100
          p Una tolerancia es el límite establecido para aceptar una diferencia en un control determinado. Puede aplicarse al cierre de una nivelación, a la discrepancia con un punto conocido o a la posición de un punto replanteado. Antes de decidir si un resultado se acepta, se identifica qué tolerancia corresponde, en qué unidades se expresa y qué procedimiento debe seguirse cuando se supera.
          .row.align-items-center.mt-4
            .col-auto
              figure
                img(src="@/assets/curso/temas/t5/icono-1.svg" style="width: 80px")
            .col
              p.mb-0 La revisión se apoya en observaciones de control, como repetir una lectura, cerrar un recorrido o medir un punto de cota conocida. Estas observaciones aportan información adicional para comprobar el trabajo y ayudan a acotar la búsqueda cuando aparece una diferencia.
      .col-lg-5
        figure.h-100.mb-0
          img(src="@/assets/curso/temas/t5/foto-2.png").w-100.h-100.object-fit-cover

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.r-18.px-4.py-1.text-center
          p.mb-0 Si un control presenta una discrepancia, las siguientes comprobaciones permiten decidir qué hacer antes de incorporar el dato al plano:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-11
        ol.lista-ol--cuadro.lista-ol--separador.mb-0
          li
            .lista-ol--cuadro__vineta
              span 1
            | Revisar que el identificador del punto, las unidades y la referencia coincidan con los consignados en el proyecto.
          li
            .lista-ol--cuadro__vineta
              span 2
            | Contrastar el valor con la cartera o el archivo original y verificar si hubo un error de lectura, transcripción o configuración.
          li
            .lista-ol--cuadro__vineta
              span 3
            | Comparar la diferencia con la tolerancia aplicable y determinar si corresponde corregir el registro, ajustar el recorrido o repetir la observación.
          li
            .lista-ol--cuadro__vineta
              span 4
            | Conservar el dato original y documentar el resultado de la verificación posterior.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .cajon.color-secundario.p-4
          p.mb-0 La tolerancia establece el límite admisible para un control del levantamiento. La corrección busca compensar un efecto identificado y cuantificado en la medición. Después de aplicarla, se verifican los resultados con los controles previstos para el trabajo. El registro debe conservar el valor original, la corrección aplicada y el resultado de la comprobación.

    .row.justify-content-center.g-0.mt-4(data-aos="fade-down")
      .col-lg-4
        figure.h-100.mb-0
          img(src="@/assets/curso/temas/t5/ilustracion-2.png").w-100.h-100.object-fit-cover
      .col-lg-6
        .bg-3.p-4.h-100
          .bg-5.px-3.py-1.mb-3
            p.mb-0
              b Ejemplo de corrección por longitud de una cinta
          p.mb-0 Una cinta de 30,00 m tiene una longitud comprobada de 30,015 m. Con ella se registra una distancia de 245,60 m. Como la longitud efectiva de la cinta es mayor que la indicada, la distancia corregida por este efecto se calcula multiplicando 245,60 × (30,015 ÷ 30,00). El resultado es 245,72 m, redondeado al centímetro. La corrección es de aproximadamente +0,12 m y corresponde a la diferencia de longitud de la cinta.

    separador

    #t_5_3.titulo-segundo.color-acento-contenido
      h2 5.3. Precisión: concepto, características, cálculo y finalidad

    p.mt-4(data-aos="fade-down") La precisión expresa qué tan próximas están entre sí varias mediciones de una misma magnitud realizadas en condiciones definidas. Para evaluarla se observa la dispersión de los resultados. Una dispersión pequeña indica que el método, el equipo y las condiciones de observación produjeron valores similares en esa serie. Una medida habitual de esa dispersión es la desviación estándar.

    .row.align-items-start.mt-4(data-aos="fade-down")
      .col-lg-5.mb-4.mb-lg-0
        figure
          img(src="@/assets/curso/temas/t5/foto-marco-1.png").w-100
      .col-lg-7
        .cajon.color-secundario.p-4
          p.mb-0 Por ejemplo, una cuadrilla mide cuatro veces la distancia entre dos estacas y obtiene 125,42 m, 125,38 m, 125,45 m y 125,39 m. El promedio es 125,41 m. Para hallar la desviación estándar muestral, se resta el promedio a cada medición, se elevan al cuadrado las diferencias, se suman y se divide el resultado entre tres, que es el número de observaciones menos uno. Al extraer la raíz cuadrada se obtiene 0,032 m, aproximadamente 3,2 cm. Ese valor describe la dispersión observada en la serie.
        p.mt-4.mb-0 En una poligonal también puede expresarse el cierre relativo, que relaciona la magnitud del error lineal de cierre con la longitud total recorrida. Por ejemplo, una longitud de 300 m y un error de cierre de 0,06 m dan una relación de 1:5.000. La desviación estándar se utiliza en el primer ejemplo para describir la dispersión de mediciones repetidas. La relación de cierre permite evaluar el recorrido completo según la especificación aplicable.

    p.mt-4(data-aos="fade-down") Una vez calculada la dispersión de las mediciones o el cierre relativo de una poligonal, conviene revisar qué observaciones respaldan el resultado y en qué condiciones se obtuvieron. Los siguientes criterios ayudan a interpretar y documentar esa comprobación:

    .tarjeta--container.row.mt-5(data-aos="fade-down")
      .col-md.tarjeta.bg-2.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t5/icono-a1.svg" style="width: 150px")
        p.text-center.mb-3(style="font-size: 1.125em")
          b Condiciones de las mediciones
        p.mb-0 Antes de comparar observaciones repetidas, se verifica que correspondan a la misma magnitud y a los mismos puntos de referencia. También se registra el equipo, el método y cualquier cambio de condiciones que pueda explicar diferencias entre las lecturas.
      .col-md.tarjeta.bg-7.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t5/icono-a2.svg" style="width: 150px")
        p.text-center.mb-3(style="font-size: 1.125em")
          b Revisión de lecturas discrepantes
        p.mb-0 Cuando una observación se aparta de las demás, se consulta la cartera de campo para comprobar si hubo un error de anotación, un cambio en el punto de apoyo o una modificación en la forma de medir. Si el registro deja dudas, se repite la observación y se documenta el resultado de la comprobación.
      .col-md.tarjeta.bg-1.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t5/icono-a3.svg" style="width: 150px")
        p.text-center.mb-3(style="font-size: 1.125em")
          b Registro del resultado
        p.mb-0 Al consignar una medida de dispersión, se indica qué observaciones se utilizaron, cuántas se realizaron y en qué unidad se expresa el resultado. Si el proyecto establece un límite para ese control, también se deja constancia del criterio aplicado y de la decisión de aceptar la serie o repetir las mediciones.

    separador

    #t_5_4.titulo-segundo.color-acento-contenido
      h2 5.4. Exactitud: concepto, características y apreciación

    .bloque-texto-g.bloque-texto-g--inverso.bloque-texto-g--oscuro.p-4.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t5/foto-3.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 La exactitud se refiere a la cercanía de un resultado de medición al valor de la magnitud que se quiere conocer. En campo se aprecia comparando los resultados con una referencia confiable y compatible con el levantamiento. Para comprobar cotas, se utiliza un punto de control con altura conocida y se verifica que las observaciones estén expresadas en la misma referencia vertical.

    p.mt-4(data-aos="fade-down") La figura 7 muestra dos series didácticas. En la serie A, las mediciones están agrupadas alrededor de +30 mm respecto a la cota de referencia. Su dispersión es pequeña y el desplazamiento indica que conviene revisar si existe una causa sistemática. En la serie B, el promedio coincide con la referencia y las mediciones individuales están más dispersas. Por eso, al revisar una serie interesa observar tanto la separación entre las mediciones como su diferencia respecto a la referencia:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Figura 7.
          span Comparación entre dispersión y cercanía a una cota de referencia
        figure
          img(src="@/assets/curso/temas/t5/figura-7.svg" alt="Figura 7 que compara dos series de mediciones respecto a una cota de referencia marcada con una línea discontinua en 0 mm. La serie A tiene tres mediciones agrupadas alrededor de +30 mm. La serie B tiene cuatro mediciones más dispersas y distribuidas a ambos lados de la referencia.").w-100

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-6
        a.anexo.mb-4(:href="obtenerLink('/downloads/Anexo_06_Comparacion_entre_dispersion_y_cercania.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/template/icono-pdf.svg")
          .anexo__texto
            p Anexo. Comparación entre dispersión y cercanía a una cota de referencia

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        p.mb-0 Para comprobar la exactitud de las cotas del levantamiento, conviene utilizar puntos de verificación con altura conocida que no hayan intervenido en el ajuste. En cada punto, se resta la cota de referencia de la cota obtenida. El signo indica si el resultado quedó por encima o por debajo de la referencia, y la magnitud de la diferencia se compara con la tolerancia aplicable. Si varios puntos presentan diferencias en el mismo sentido, se revisa la referencia vertical y el procedimiento de medición antes de aceptar las cotas del sector.

    separador

    #t_5_5.titulo-segundo.color-acento-contenido
      h2 5.5. Replanteo: concepto, características, tipos y métodos

    .row.g-0.mt-4(data-aos="fade-down")
      .col-12
        figure
          img(src="@/assets/curso/temas/t5/banner-1.png").w-100
      .col-12
        .bg-2.p-4
          p.mb-0 El replanteo consiste en trasladar al terreno la posición y las alturas definidas en un diseño. En un proyecto agrícola permite marcar el eje de un canal, ubicar una estructura o indicar cuánto material se debe retirar o colocar. Antes de comenzar, se comprueban la revisión del plano, las coordenadas, la referencia vertical y la disponibilidad de los puntos de control.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-8
        .bg-1.r-18.px-4.py-1.text-center
          p.mb-0 Según lo que se necesite materializar, se distinguen tres tipos de replanteo:

    .row.align-items-start.mt-4(data-aos="fade-down")
      .col-lg-8.mb-4.mb-lg-0
        AcordionA.acordion--cf11(tipo="b" clase-tarjeta="tarjeta")
          .row(titulo="Planimétrico")
            .col-12
              p.mb-0 Traslada al terreno la posición horizontal de los puntos, ejes o límites definidos en el plano. Para marcar el recorrido de un canal, por ejemplo, se ubican su inicio, sus cambios de dirección y su salida. Una vez instaladas las estacas, se comprueba que las marcas coincidan con las coordenadas o las distancias indicadas en el diseño.
          .row(titulo="Altimétrico")
            .col-12
              p.mb-0 Traslada al terreno las cotas del diseño a partir de un punto de control con altura conocida. En la nivelación de un lote, se compara la cota del terreno natural con la proyectada y se marca cuánto material debe retirarse o agregarse en cada punto. Después de ejecutar el corte o el relleno, se vuelve a medir para comprobar si la superficie alcanzó la cota prevista.
          .row(titulo="Combinado")
            .col-12
              p.mb-0 Integra la ubicación horizontal y la altura de un mismo elemento. Al replantear una alcantarilla, se marcan en planta el eje, la entrada y la salida. Luego se comprueban las cotas del fondo en ambos extremos. Así se verifica que la estructura quede en el trazado previsto y que la diferencia de altura entre la entrada y la salida corresponda a la pendiente del diseño.
      .col-lg-4
        figure
          img(src="@/assets/curso/temas/t5/ilustracion-1.png").w-100

    .row.align-items-start.mt-4(data-aos="fade-down")
      .col-lg-5.mb-4.mb-lg-0
        figure
          img(src="@/assets/curso/temas/t5/foto-marco-2.png").w-100
      .col-lg-7
        .cajon.color-primario.p-4
          p.mb-0 La selección del método depende de la tolerancia, la extensión del trabajo y las condiciones del terreno. Para ubicar puntos por coordenadas se puede utilizar una estación total o un receptor GNSS RTK, según la visibilidad y las condiciones de observación. Para trasladar cotas se puede emplear un nivel óptico o láser. En trazados sencillos, la cinta y la escuadra pueden servir si permiten cumplir la tolerancia prevista.
        p.mt-4.mb-0 Durante la excavación de un canal, una marca de replanteo puede perderse o quedar cubierta. En el siguiente video se muestra cómo utilizar una estaca auxiliar y un croquis de campo para recuperar la posición de la marca y comprobarla antes de continuar con la obra:


    .tarjeta.bg-descarga.p-4.mt-4
      .row.justify-content-around.align-items-center
        .col-auto
          img(src="@/assets/curso/temas/t5/1.svg", style="width: 65px")
        .col
          .row.justify-content-between.align-items-center
            .col.mb-3.mb-sm-0
              h4.mb-1(style="color: #000000 !important") Cómo recuperar una marca de replanteo en campo
              p.text-small.mb-0 Durante la excavación de un canal, una marca de replanteo puede perderse o quedar cubierta. En el siguiente documento se muestra cómo utilizar una estaca auxiliar y un croquis de campo para recuperar la posición de la marca y comprobarla antes de continuar con la obra.
    
            .col-sm-auto
              a.boton.color-acento-botones(:href="obtenerLink('/downloads/Anexo_Como_recuperar_una_marca_de_replanteo_en_campo.pdf')" target="_blank")
                span.text-black Descargar
                i.fas.fa-file-download.text-black

    p.mt-4(data-aos="fade-down") Como complemento, la figura 8 muestra cómo se obtienen las indicaciones de corte y relleno para dos puntos de un lote. En el punto A, el terreno está 0,15 m por encima del diseño y se requiere un corte. En el punto B, el terreno está 0,08 m por debajo y se requiere un relleno. Cada indicación se vincula al punto y a la referencia desde la cual se calculó la diferencia:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Figura 8.
          span Comparación de cotas para marcar el corte y el relleno
        figure
          img(src="@/assets/curso/temas/t5/figura-8.svg" alt="Figura 8 que compara las cotas del terreno natural y del diseño en dos puntos de un lote. En el punto A, el terreno está a 100,21 m y el diseño a 100,06 m, por lo que se requiere un corte de 0,15 m. En el punto B, el terreno está a 99,88 m y el diseño a 99,96 m, por lo que se requiere un relleno de 0,08 m.").w-100

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-6
        a.anexo.mb-4(:href="obtenerLink('/downloads/Anexo_07_Comparacion_de_cotas.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/template/icono-pdf.svg")
          .anexo__texto
            p Anexo. Comparación de cotas para marcar el corte y el relleno

    separador

    #t_5_6.titulo-segundo.color-acento-contenido
      h2 5.6. Informe del levantamiento altimétrico: concepto, normativa de presentación y uso

    p.mt-4(data-aos="fade-down") El informe del levantamiento altimétrico reúne la información necesaria para entender cómo se obtuvieron las cotas, qué controles se aplicaron y qué productos se entregan. Su finalidad es que otra persona pueda revisar los resultados, relacionarlos con los registros de campo y determinar para qué trabajo pueden utilizarse.

    .bloque-texto-g.bloque-texto-g--inverso.bloque-texto-g--oscuro.p-4.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t5/foto-4.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 La presentación depende de la finalidad del levantamiento y de las especificaciones de la entidad que recibe el producto. En Colombia, cuando el trabajo corresponde a cartografía básica oficial, se consultan las especificaciones técnicas aplicables del IGAC. Para la entrega de un levantamiento agrícola también se revisan los requisitos propios del proyecto, como la tolerancia, los formatos de archivo, las unidades y los anexos que deben acompañar el informe.

    p.mt-4(data-aos="fade-down") La tabla 10 organiza las secciones del informe, indica qué documentos o registros las respaldan y señala qué conviene verificar antes de entregar el levantamiento:

    .titulo-sexto.color-acento-contenido.mt-4(data-aos="fade-down")
      h5 Tabla 10.
      span Contenido del informe de levantamiento altimétrico

    .tabla-a.tabla--cf11.tabla--4col.color-acento-contenido(data-aos="fade-down")
      table
        thead
          tr
            th Sección del informe
            th Información que se registra
            th Soporte o anexo
            th Qué se verifica
        tbody
          tr
            td Identificación y alcance.
            td Proyecto, ubicación, fechas, responsables, objetivo, área cubierta y uso previsto.
            td Orden de trabajo y croquis de cobertura.
            td Que los sectores levantados y los productos previstos coincidan con el alcance.
          tr
            td Referencias y puntos de control.
            td Sistema de coordenadas, referencia vertical, identificación y cotas de los puntos de control.
            td Fichas de puntos de control y registros de enlace.
            td Que planos, perfiles y archivos utilicen referencias compatibles.
          tr
            td Equipos y comprobaciones.
            td Instrumentos empleados, identificación del equipo y comprobaciones realizadas.
            td Registro de equipos y constancias de verificación, cuando correspondan.
            td Que el equipo indicado en el informe corresponda al que se utilizó.
          tr
            td Metodología de campo y de oficina.
            td Método de observación, cobertura de los recorridos y operaciones de cálculo o ajuste.
            td Carteras, croquis, archivos crudos y hojas de cálculo.
            td Que sea posible rastrear una cota del plano hasta su observación de origen.
          tr
            td Control de calidad.
            td Cierres, diferencias con puntos de control, tolerancias y resultado de cada comprobación.
            td Hojas de control y registros de las verificaciones.
            td Que cada resultado se compare con el criterio y las unidades que le corresponden.
          tr
            td Productos y anexos.
            td Planos, perfiles, modelos, listados de puntos, archivos editables y versiones de entrega.
            td Inventario de archivos y anexos del levantamiento.
            td Que los archivos abran y correspondan al sector y a la revisión indicados.
          tr
            td Hallazgos, acciones y limitaciones.
            td Datos o sectores afectados, acciones realizadas, comprobaciones posteriores y restricciones de uso.
            td Reporte de hallazgos y registros de la nueva comprobación.
            td Que se distingan los hallazgos cerrados de los asuntos pendientes y se indique el alcance de cada limitación.

    p.mt-4(data-aos="fade-down") Antes de distribuir el informe, se abre la versión de entrega y se comprueba que las referencias a planos, perfiles y anexos coincidan con los archivos incluidos. Si se actualizó una cota o un producto, el cambio se refleja en los documentos que dependen de ese dato. Cuando un sector queda fuera del alcance comprobado, se identifica por separado para que quien consulte el informe sepa hasta dónde puede aplicar los resultados.

    .row.justify-content-center.g-0.mt-4(data-aos="fade-down")
      .col-lg-4
        figure.h-100.mb-0
          img(src="@/assets/curso/temas/t5/ilustracion-3.png").w-100.h-100.object-fit-cover
      .col-lg-6
        .bg-4.p-4.h-100
          .bg-6.px-3.py-1.mb-3
            p.mb-0
              b Ejemplo sobre un perfil sin referencia de altura
          p.mb-0 El diseñador recibe un perfil con las cotas del canal, pero en el plano no se identifica el punto de control del que proceden. Al revisar el informe, encuentra que se utilizó un banco de nivel local con una cota asignada. Antes de relacionar el perfil con las cotas de una obra existente, solicita una comprobación que vincule ambas referencias.

    separador

    #t_5_7.titulo-segundo.color-acento-contenido
      h2 5.7. Acciones de mejora del levantamiento a partir del reporte

    p.mt-4(data-aos="fade-down") El reporte permite reconocer qué controles se cumplieron, dónde aparecieron discrepancias y qué parte del levantamiento quedó afectada. A partir de esa evidencia, la cuadrilla puede corregir los resultados comprometidos y revisar el procedimiento que originó el problema. La mejora se confirma cuando una nueva comprobación muestra que la acción tuvo el efecto previsto.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.r-18.px-4.py-1.text-center
          p.mb-0 Para pasar del hallazgo documentado a una mejora comprobada, se puede seguir este procedimiento:

    .row.align-items-start.mt-4(data-aos="fade-down")
      .col-lg-8.mb-4.mb-lg-0
        LineaTiempoD.linea-tiempo-d--cf11
          .row(numero="1" titulo="Identificar el hallazgo")
            .col-12
              p.mb-0 Registrar qué control presentó la diferencia, cuál fue el criterio de aceptación y qué puntos, archivos o sectores quedaron afectados.
          .row(numero="2" titulo="Establecer la causa")
            .col-12
              p.mb-0 Revisar la cartera, la configuración del equipo, los puntos de control y los registros de procesamiento. La evidencia permite decidir si la causa se originó en campo o durante el tratamiento de los datos.
          .row(numero="3" titulo="Definir y aplicar la acción")
            .col-12
              p.mb-0 Especificar qué se corregirá, quién lo hará, en qué plazo y con qué registros se dejará constancia. Si se requiere volver al terreno, se delimitan las observaciones que deben repetirse.
          .row(numero="4" titulo="Verificar el resultado")
            .col-12
              p.mb-0 Repetir el control aplicable y comparar el nuevo resultado con la tolerancia o el criterio establecido. Registrar la medición anterior, la medición de comprobación y la decisión tomada.
          .row(numero="5" titulo="Cerrar el hallazgo y actualizar el procedimiento")
            .col-12
              p.mb-0 Incorporar los resultados comprobados a la versión de entrega. Si la acción ayuda a evitar que el problema se repita, integrarla a la guía de campo o al procedimiento de revisión.
      .col-lg-4
        figure
          img(src="@/assets/curso/temas/t5/ilustracion-4.png").w-100

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        p.mb-0 El informe final cierra el ciclo del levantamiento topográfico al documentar cómo se obtuvieron y procesaron las mediciones, qué controles se aplicaron y qué cambios se verificaron. Estos registros permiten recuperar los antecedentes cuando se amplía el levantamiento, se retoma una obra agrícola o se revisan decisiones de diseño y replanteo. Además, las acciones de mejora cuya eficacia se comprobó pueden incorporarse a los procedimientos de campo y de oficina, de modo que los hallazgos de un levantamiento sirvan para mejorar la calidad de los siguientes.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-5.bloque-reflexion
          .bloque-reflexion__icono
            figure
              img(src="@/assets/curso/temas/t5/icono-2.svg" style="width: 57px")
          .bloque-reflexion__texto.p-4
            p
              b Para reflexionar
            p.mb-0 Conviene preguntarse si un levantamiento sin informe de control de calidad puede usarse con confianza para diseñar una obra de riego. El informe es la garantía de que los datos cumplen lo que se requiere.

</template>

<script>
export default {
  name: 'Tema5',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
