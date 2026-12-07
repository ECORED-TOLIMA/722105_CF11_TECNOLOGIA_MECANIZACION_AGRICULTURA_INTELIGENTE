<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 1
      h1 Datos, registros y procesamiento

    .bloque-texto-g.bloque-texto-g--oscuro.p-4.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t1/foto-1.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 Al finalizar el levantamiento de un terreno agrícola, la cuadrilla reúne lecturas de instrumentos, archivos digitales, croquis y observaciones. Para utilizar esa información, es necesario saber qué se midió, dónde se hizo la medición y con qué referencia se obtuvo el resultado. Por ejemplo, para calcular la pendiente de una acequia se necesitan cotas referidas a una misma base vertical y la distancia horizontal entre los puntos. También se requiere identificar si cada lectura corresponde al fondo, al borde o a una estructura del canal.

    p.mt-4(data-aos="fade-down") El procesamiento convierte las observaciones en información útil para elaborar un perfil, calcular una superficie o representar el relieve. Durante este trabajo se revisan los registros y se comprueba si las mediciones cumplen los requerimientos del proyecto. Si aparece una inconsistencia, la cartera, los archivos originales y el croquis permiten identificar su origen, decidir qué acción aplicar y verificar el resultado de la corrección.

    separador

    #t_1_1.titulo-segundo.color-acento-contenido
      h2 1.1. Datos: concepto y tipos

    .row.g-0.mt-4(data-aos="fade-down")
      .col-12
        figure
          img(src="@/assets/curso/temas/t1/banner-1.png").w-100
      .col-12
        .bg-2.p-4
          p.mb-0 Un dato topográfico es un valor o una descripción que informa sobre la posición, la altura o las características de un punto del terreno. En un levantamiento para estudiar el drenaje de un lote, una lectura de mira aporta información para calcular una cota, mientras que el código del punto indica si esa cota corresponde al terreno natural o al fondo del canal. Ambas piezas de información son necesarias para interpretar el resultado.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-8
        .bg-1.r-18.px-4.py-1.text-center
          p.mb-0 Según su función en el levantamiento, los datos se pueden organizar en tres grupos:

    .row.align-items-start.mt-4(data-aos="fade-down")
      .col-lg-8.mb-4.mb-lg-0
        AcordionA.acordion--cf11(tipo="b" clase-tarjeta="tarjeta")
          .row(titulo="Datos de medición")
            .col-12
              p.mb-0 Son las observaciones o los valores obtenidos con los instrumentos, como ángulos, distancias, lecturas de mira o posiciones GNSS. Se utilizan para determinar coordenadas, cotas y pendientes. Su registro debe incluir las unidades y las referencias necesarias para interpretarlos. Por ejemplo, en el levantamiento de una acequia, las lecturas de mira permiten calcular las cotas del fondo respecto a un banco de nivel. Una vez obtenidas las cotas, se calcula el desnivel entre dos puntos y se utiliza la distancia horizontal que los separa para determinar la pendiente del tramo.
          .row(titulo="Datos descriptivos")
            .col-12
              p.mb-0 Identifican qué elemento se observó y en qué condiciones se encontraba al momento del levantamiento. Se registran mediante códigos, notas de campo o croquis asociados al identificador de cada punto. Por ejemplo, dos puntos cercanos pueden representar el borde y el fondo de una acequia. Un código distinto para cada elemento permite seleccionar las cotas del fondo al elaborar el perfil longitudinal. Las notas también pueden indicar si el punto se tomó junto a una compuerta o en un cambio de pendiente, lo que facilita localizarlo y verificar su identificación durante una nueva visita.
          .row(titulo="Datos de control")
            .col-12
              p.mb-0 Ayudan a reconstruir la medición y comprobar si se realizó en las condiciones previstas. Según el método, incluyen la estación ocupada, la altura del instrumento o de la antena, la hora de observación y los indicadores de calidad. Por ejemplo, si las cotas obtenidas con GNSS presentan una diferencia al compararlas con la de un punto de control conocido, se revisa si la altura de la antena se midió e ingresó correctamente y si se utilizó la referencia vertical del proyecto. Si la diferencia supera la tolerancia aplicable, se documenta el hallazgo y se repite la comprobación antes de aceptar las cotas.
      .col-lg-4
        figure
          img(src="@/assets/curso/temas/t1/ilustracion-1.png").w-100

    p.mt-4(data-aos="fade-down") Según su origen, los datos pueden ser primarios, cuando se obtienen para el levantamiento en curso, o secundarios, cuando proceden de fuentes existentes, como un plano anterior, una ortoimagen o un modelo de elevación.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .cajon.color-primario.p-4
          p.mb-0 Una ortoimagen puede ayudar a reconocer caminos y accesos antes de la visita. Su uso para delimitar un elemento depende de la fecha de captura, la resolución y la exactitud requeridas. Las observaciones nuevas también se someten a control antes de incorporarlas al producto final.

    separador

    #t_1_2.titulo-segundo.color-acento-contenido
      h2 1.2. Cartera de campo y formatos de recolección

    p.mt-4(data-aos="fade-down") Los campos de la cartera de campo varían según el método de levantamiento. A continuación, se presentan dos tipos de cartera y los datos que se registran en cada una:

    .tarjeta--container.row.mt-4(data-aos="fade-down")
      .col-md.tarjeta.bg-2.p-5
        .row.justify-content-center.mb-3
          .col-6
            figure
              img(src="@/assets/curso/temas/t1/icono-1.png").w-100
        p.text-center(style="font-size: 1.125em")
          b Cartera de nivelación
        p.mb-0 Registra las lecturas de mira y las cotas calculadas. Permite seguir el traslado de la referencia vertical entre estaciones.
      .col-md.tarjeta.bg-7.p-5
        .row.justify-content-center.mb-3
          .col-6
            figure
              img(src="@/assets/curso/temas/t1/icono-2.png").w-100
        p.text-center(style="font-size: 1.125em")
          b Cartera de poligonal
        p.mb-0 Relaciona la estación ocupada con el punto visado. Registra los ángulos, la distancia y la descripción del punto para calcular coordenadas y comprobar el cierre cuando corresponda.

    .row.align-items-start.mt-4(data-aos="fade-down")
      .col-lg-5.mb-4.mb-lg-0
        figure
          img(src="@/assets/curso/temas/t1/foto-marco-1.png").w-100
      .col-lg-7
        .cajon.color-secundario.p-4
          p.mb-0 El encabezado permite reconocer a qué trabajo pertenece cada registro. Conviene consignar el proyecto, el sector, la fecha, la cuadrilla, el equipo y la referencia utilizada. Las anotaciones se hacen durante la medición. Por ejemplo, en una cartera manual, una corrección debe dejar legible el valor anterior; mientras que, en un archivo digital, se conserva la exportación original y se documenta el cambio en una copia de trabajo.
        .row.align-items-center.mt-4
          .col-auto
            figure
              img(src="@/assets/curso/temas/t1/icono-3.svg" style="width: 84px")
          .col
            p.mb-0 La siguiente cartera representada en una tabla, muestra cómo se trasladó la referencia vertical entre dos estaciones. El punto de cambio PC-1 recibe una vista adelante desde la primera estación y una vista atrás desde la segunda. Su cota se mantiene porque ambas lecturas se apoyan en la misma marca:

    .titulo-sexto.color-acento-contenido.mt-4(data-aos="fade-down")
      h5 Tabla 1.
      span Ejemplo de cartera de nivelación en dos estaciones

    .tabla-a.tabla--cf11.tabla--8col.color-acento-contenido(data-aos="fade-down")
      table
        thead
          tr
            th Estación
            th Punto
            th Vista atrás (m)
            th Altura de colimación (m)
            th Vista intermedia (m)
            th Vista adelante (m)
            th Cota (m)
            th Observación
        tbody
          tr
            td E1
            td BM-1
            td 1,520
            td 101,520
            td —
            td —
            td 100,000
            td Banco de nivel inicial.
          tr
            td E1
            td P1
            td —
            td —
            td 1,745
            td —
            td 99,775
            td Punto de detalle.
          tr
            td E1
            td P2
            td —
            td —
            td 1,980
            td —
            td 99,540
            td Punto de detalle.
          tr
            td E1
            td PC-1
            td —
            td —
            td —
            td 1,180
            td 100,340
            td Punto de cambio.
          tr
            td E2
            td PC-1
            td 1,310
            td 101,650
            td —
            td —
            td 100,340
            td Se conserva la misma marca de apoyo.
          tr
            td E2
            td P3
            td —
            td —
            td 2,105
            td —
            td 99,545
            td Punto de detalle.

    p.mt-4(data-aos="fade-down") La cota de PC-1 se obtiene restando 1,180 m de 101,520 m. En la segunda estación se suma la vista atrás de 1,310 m a la cota de PC-1 para obtener la nueva altura de colimación, 101,650 m. Para comprobar el cierre de la nivelación, el recorrido debe continuar hasta un punto de cota conocida o regresar al banco de nivel inicial.

    separador

    #t_1_3.titulo-segundo.color-acento-contenido
      h2 1.3. Formatos digitales, datos crudos y portales de datos

    .bloque-texto-g.bloque-texto-g--inverso.bloque-texto-g--oscuro.p-4.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t1/foto-4.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 Al descargar un equipo, es importante identificar qué contiene cada archivo. Una estación total puede guardar los ángulos y las distancias observados y exportar, además, una lista de coordenadas calculadas. Si posteriormente se detecta un error en la orientación de una estación, las observaciones originales permiten revisar el cálculo, siempre que también se conserven los datos de la estación y de la referencia empleada.

    p.mt-4(data-aos="fade-down") La siguiente tabla relaciona los formatos frecuentes con la información que contienen y las comprobaciones que conviene realizar antes de utilizarlos:

    .titulo-sexto.color-acento-contenido.mt-4(data-aos="fade-down")
      h5 Tabla 2.
      span Formatos digitales y comprobaciones antes de utilizarlos

    .tabla-a.tabla--cf11.tabla--3col-a.color-acento-contenido(data-aos="fade-down")
      table
        thead
          tr
            th Formato
            th Información que puede contener
            th Qué se comprueba
        tbody
          tr
            td
              b CSV.
            td Lista de puntos con coordenadas, cotas y códigos.
            td Orden de las columnas, separadores, unidades y sistema de referencia consignado en el proyecto.
          tr
            td
              b DXF.
            td Elementos de dibujo, como puntos, ejes y contornos.
            td Unidades y correspondencia de la ubicación con puntos conocidos.
          tr
            td
              b #[em Shapefile] o GeoPackage.
            td Capas geográficas con elementos y atributos.
            td Sistema de referencia, geometrías y atributos. En el caso del #[em shapefile], disponibilidad de sus archivos asociados.
          tr
            td
              b GeoTIFF.
            td Imágenes georreferenciadas o modelos de elevación.
            td Cobertura, resolución, sistema de referencia y tipo de información representada.
          tr
            td
              b RINEX.
            td Archivos de intercambio GNSS, entre ellos los de observaciones satelitales.
            td Tipo y versión del archivo, identificación de la estación y coincidencia de los periodos de observación cuando se trabaja con base y móvil.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .cajon.color-primario.p-4
          p.mb-0 Los datos crudos son las observaciones que se conservan para revisar o reprocesar el levantamiento. Conviene guardarlos junto con los archivos de configuración y los datos de referencia necesarios para interpretarlos. Una lista de coordenadas exportada es un producto derivado y puede resultar insuficiente para reconstruir el cálculo original.

    .titulo-tercer-nivel.mt-5(data-aos="fade-right")
      .titulo-tercer-nivel__icono
        img(src="@/assets/curso/temas/t1/icono-4.svg")
      .titulo-tercer-nivel__texto
        h3 Evolución del formato RINEX para el intercambio de datos GNSS

    p(data-aos="fade-down") Entre los formatos de la tabla previa, se toma RINEX como ejemplo porque permite intercambiar observaciones GNSS que pueden utilizarse para revisar o reprocesar un levantamiento. Por ello, la siguiente línea de tiempo presenta cuatro hitos de su evolución y ayuda a comprender por qué, al recuperar archivos de campañas anteriores, conviene identificar su versión y comprobar que el programa de procesamiento pueda leer los datos que se necesitan:

    PasosA.color-primario.mt-4(tipo="n")
      .row.align-items-center
        .col-md-8.mb-4.mb-md-0
          p.mb-2
            b 2018 — Publicación de RINEX 3.04
          p.mb-0 Esta versión sirve como referencia para identificar archivos históricos de la serie 3. Si una cuadrilla recibe observaciones de una campaña anterior, puede consultar la versión en el encabezado antes de importarlas al programa de procesamiento.
        .col-md-auto
          figure
            img(src="@/assets/curso/temas/t1/icono-t3.svg" style="width: 129px")
      .row.align-items-center
        .col-md-auto.mb-4.mb-md-0
          figure
            img(src="@/assets/curso/temas/t1/icono-t1.svg" style="width: 129px")
        .col-md-8
          p.mb-2
            b 2020 — Publicación de RINEX 3.05
          p.mb-0 La revisión incorporó cambios en la descripción de señales y observaciones, entre ellas las de BeiDou y GLONASS. Al recuperar datos de un equipo que observó varias constelaciones, interesa comprobar qué señales se registraron y cuáles puede leer el programa.
      .row.align-items-center
        .col-md-8.mb-4.mb-md-0
          p.mb-2
            b 2021 — Paso a RINEX 4.00
          p.mb-0 Esta versión reorganizó los archivos de navegación para admitir nuevos tipos de mensajes de las constelaciones GNSS. En un posprocesamiento, distinguir los archivos de observación de los de navegación ayuda a reunir los insumos que necesita el programa.
        .col-md-auto
          figure
            img(src="@/assets/curso/temas/t1/icono-t4.svg" style="width: 129px")
      .row.align-items-center
        .col-md-auto.mb-4.mb-md-0
          figure
            img(src="@/assets/curso/temas/t1/icono-t2.svg" style="width: 129px")
        .col-md-8
          p.mb-2
            b 2024 — Publicación inicial de RINEX 4.02
          p.mb-0 La actualización incorporó nuevos mensajes de navegación y amplió de forma opcional la resolución con que se registra el tiempo de las observaciones. Antes de trabajar con estos archivos, se verifica que el programa admita la versión y los tipos de datos necesarios.

    .row.g-0.mt-5(data-aos="fade-down")
      .col-lg-5
        figure.h-100.mb-0
          img(src="@/assets/curso/temas/t1/foto-5.png").w-100.h-100.object-fit-cover
      .col-lg-7
        .bg-2.p-4.h-100
          figure.mb-3
            img(src="@/assets/curso/temas/t1/icono-5.svg" style="width: 80px")
          p.mb-0 Los portales de datos complementan los registros obtenidos en campo. El Instituto Geográfico Agustín Codazzi (IGAC) ofrece productos geográficos a través del portal Colombia en Mapas y recursos de referencia mediante la Red Geodésica Nacional. Por ejemplo, antes de usar una capa cartográfica para ubicar los accesos de una finca, conviene revisar su fecha, cobertura, escala o resolución y sistema de referencia. Con estos datos se puede determinar si la capa ofrece el nivel de detalle necesario para el trabajo.

    separador

    #t_1_4.titulo-segundo.color-acento-contenido
      h2 1.4. Registros de datos: concepto, finalidad, tipos y usos

    .row.align-items-start.mt-4(data-aos="fade-down")
      .col-lg-7
        p Un registro de datos topográficos es el conjunto organizado de evidencias que documenta cómo se obtuvo, se procesó y se verificó la información de un levantamiento. Incluye las observaciones tomadas en campo, los documentos que ayudan a identificar los puntos y los archivos que muestran cómo se calcularon las coordenadas y las cotas. Para que estas evidencias puedan consultarse en conjunto, conviene mantener los mismos identificadores de punto y consignar la fecha, el sector y la referencia utilizada.
        .cajon.color-secundario.p-4.mt-4
          p.mb-0 La finalidad principal de estos registros es garantizar la trazabilidad. Esto significa que una coordenada o una cota presentada en un plano puede relacionarse con la observación que le dio origen y con las operaciones realizadas para obtenerla. Esta relación permite revisar un resultado dudoso, comprobar si una medición debe repetirse y establecer qué datos se utilizaron en la versión final del producto.
      .col-lg-5.mt-4.mt-lg-0
        figure
          img(src="@/assets/curso/temas/t1/foto-marco-2.png").w-100

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.r-18.px-4.py-1.text-center
          p.mb-0 Según la información que se necesita conservar, en un levantamiento agrícola se utilizan los siguientes tipos de registros:

    .tarjeta--container.row.mt-4(data-aos="fade-down")
      .col-md.tarjeta.bg-2.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t1/icono-r1.svg" style="width: 98px")
        p.text-center(style="font-size: 1.125em")
          b Registros de medición
        p.mb-0 Comprenden las carteras manuales y electrónicas, así como los archivos originales del equipo. Conservan lecturas de mira, ángulos, distancias u observaciones GNSS, según el método. Si aparece una diferencia entre dos cotas, permiten recuperar las lecturas y revisar su cálculo.
      .col-md.tarjeta.bg-7.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t1/icono-r2.svg" style="width: 98px")
        p.text-center(style="font-size: 1.125em")
          b Registros de identificación y localización
        p.mb-0 Incluyen croquis, fotografías y fichas de puntos de control. Ayudan a reconocer el elemento medido, ubicarlo respecto a referencias del terreno y localizarlo en una visita posterior. Por ejemplo, la ficha de un mojón puede indicar que la cota corresponde a la parte superior de su marca metálica.
      .col-md.tarjeta.bg-1.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t1/icono-r3.svg" style="width: 98px")
        p.text-center(style="font-size: 1.125em")
          b Registros de procesamiento
        p.mb-0 Reúnen las hojas de cálculo, los archivos del programa topográfico y las versiones de los productos generados. Permiten identificar qué observaciones se utilizaron para elaborar un perfil, qué operaciones se aplicaron y qué versión se entregó.
      .col-md.tarjeta.bg-8.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t1/icono-r4.svg" style="width: 98px")
        p.text-center(style="font-size: 1.125em")
          b Registros de revisión y corrección
        p.mb-0 Documentan los hallazgos, las acciones realizadas y la comprobación posterior. Si se corrige el código de un punto o se sustituye una lectura, se registra el dato original, el cambio efectuado y la evidencia que lo respalda.

    p.mt-4(data-aos="fade-down") Por ejemplo, al elaborar el perfil longitudinal de una acequia, aparece una cota que sobresale respecto a las de los puntos vecinos. Ante esa diferencia, se consulta el identificador del punto en la cartera y se contrasta con el croquis. Los códigos FCA para el fondo del canal y BCA para el borde permiten verificar si se incorporó la cota del elemento correcto. Si el croquis confirma que se incluyó un punto del borde, se corrige la selección en el perfil, se deja constancia del cambio y se comprueba que la nueva versión utilice únicamente los puntos del fondo. Si los registros disponibles no permiten identificar el elemento con certeza, se verifica el punto en campo.

    separador

    #t_1_5.titulo-segundo.color-acento-contenido
      h2 1.5. Procesamiento de datos: concepto, objetivo y técnicas

    p.mt-4(data-aos="fade-down") Procesar consiste en transformar las observaciones de campo en coordenadas, cotas y productos útiles para el proyecto. El objetivo es obtener resultados que puedan verificarse y estén expresados en las unidades y referencias requeridas. Para comprender dónde interviene cada comprobación, la figura 1 muestra la secuencia desde la medición hasta la generación de superficies, curvas de nivel y planos:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Figura 1.
          span Del dato de campo a la información procesada
        //- La version movil de la figura (396x1222, en vertical) esta en el pasteboard
        //- del XD, al lado derecho del artboard Tema-1.
        figure.d-none.d-md-block
          img(src="@/assets/curso/temas/t1/figura-1.svg" alt="Figura 1 que relaciona cinco etapas del levantamiento topográfico: medir en campo, registrar las observaciones en la cartera y el croquis, descargar y revisar los datos crudos, calcular coordenadas y cotas y ajustar los cierres cuando corresponda, y generar superficies, curvas de nivel y planos. Los productos finales pueden rastrearse hasta la medición original.").w-100
        figure.d-md-none
          img(src="@/assets/curso/temas/t1/figura-1-movil.svg" alt="Figura 1 que relaciona cinco etapas del levantamiento topográfico: medir en campo, registrar las observaciones en la cartera y el croquis, descargar y revisar los datos crudos, calcular coordenadas y cotas y ajustar los cierres cuando corresponda, y generar superficies, curvas de nivel y planos. Los productos finales pueden rastrearse hasta la medición original.").w-100

    .row.align-items-start.mt-4(data-aos="fade-down")
      .col-lg-5.mb-4.mb-lg-0
        figure
          img(src="@/assets/curso/temas/t1/foto-marco-3.png").w-100
      .col-lg-7
        .cajon.color-primario.p-4
          p.mb-0 El procesamiento comienza con la descarga y revisión de los registros. Se comprueba que estén completos, que los puntos tengan identificadores y que las unidades y referencias coincidan con las del proyecto. Después se calculan las coordenadas o las cotas y se revisan los cierres que correspondan al método. Si el cierre cumple la tolerancia, puede aplicarse el ajuste previsto en el procedimiento. Si la supera, se revisan los datos, la configuración y las observaciones para decidir si es necesario volver a medir.
        p.mt-4.mb-0 Una cartera breve de nivelación puede revisarse manualmente o en una hoja de cálculo para seguir el origen de cada cota. Para cientos de puntos distribuidos en un lote, un programa topográfico facilita la organización de los registros y la generación de superficies. En un levantamiento GNSS con correcciones en tiempo real, las posiciones se calculan durante la observación. En el posprocesamiento, se calculan después a partir de las observaciones almacenadas y de los datos de referencia correspondientes. En ambos casos, la aceptación de los resultados depende de las comprobaciones del proyecto.

    separador

    #t_1_6.titulo-segundo.color-acento-contenido
      h2 1.6. Aplicaciones, usos y cálculos del procesamiento

    .bloque-texto-g.bloque-texto-g--inverso.bloque-texto-g--oscuro.p-4.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t1/foto-8.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 El procesamiento de un levantamiento topográfico permite obtener la información que se necesita para tomar decisiones sobre un terreno agrícola. Los cálculos se eligen según el producto esperado. Para determinar el área disponible para la siembra se requiere ubicar el contorno del lote. Para estudiar un drenaje se necesitan cotas y distancias horizontales. Para preparar una nivelación se debe comparar el terreno natural con la superficie de diseño.

    p.mt-4(data-aos="fade-down") Los siguientes ítems explican qué datos se utilizan en cada cálculo, cómo se aplican los resultados y qué conviene comprobar antes de incorporarlos a un plano o utilizarlos en campo:

    AcordionA.acordion--cf11-b.mt-4(tipo="a" clase-tarjeta="tarjeta")
      .row.align-items-center(titulo="Ubicación de puntos mediante coordenadas")
        .col-lg-6.mb-4.mb-lg-0
          p Las coordenadas permiten ubicar en el plano los puntos observados durante el levantamiento. Cuando se conocen las coordenadas del punto de partida, la distancia horizontal y el azimut de una visual, se pueden calcular los desplazamientos hacia el norte y hacia el este. Al sumar estos desplazamientos a las coordenadas iniciales, se obtiene la posición del punto observado.
          p.mb-0 Este cálculo permite representar un vértice del lindero, un cambio de dirección de un camino o un punto del borde de un canal. Antes de dibujarlo, se comprueba que los signos de los desplazamientos correspondan al cuadrante de la visual y que el código del punto coincida con el registrado en la cartera y el croquis.
        .col-lg-6
          figure
            img(src="@/assets/curso/temas/t1/foto-10.png").w-100
      .row.align-items-center(titulo="Cálculo de superficies a partir de los linderos")
        .col-lg-6.mb-4.mb-lg-0
          p Para calcular la superficie de un lote se utilizan las coordenadas de los puntos que forman su contorno. Los vértices se organizan en el orden en que se recorre el lindero y se verifica que el polígono esté cerrado. Si el lote tiene una forma irregular, este procedimiento permite incluir los cambios de dirección que delimitan el área.
          p.mb-0 La superficie obtenida puede utilizarse para planear la siembra o distribuir las labores de campo. Si dentro del lote hay caminos, canales u otras zonas que el proyecto define como no cultivables, se delimitan y se descuentan para estimar el área disponible. Así se puede explicar de dónde proviene la diferencia entre el área total y la superficie destinada a la siembra.
        .col-lg-6
          figure
            img(src="@/assets/curso/temas/t1/foto-11.png").w-100
      .row.align-items-center(titulo="Cálculo de pendientes y elaboración de perfiles")
        .col-lg-6.mb-4.mb-lg-0
          p La pendiente se calcula a partir del desnivel entre dos puntos y de la distancia horizontal que los separa. Cuando se dispone de varias cotas a lo largo de un eje, se puede elaborar un perfil longitudinal. En este se representan las cotas en función de la distancia acumulada para observar cómo cambia la altura del terreno a lo largo del recorrido.
          p.mb-0 En una acequia, el perfil permite revisar si el fondo desciende hacia la salida o si hay un tramo con contrapendiente. Si aparece un cambio abrupto, se comprueba que las cotas correspondan al fondo y estén expresadas respecto a la misma referencia vertical. Cuando el registro deja dudas, se revisa el croquis o se verifica el punto en campo.
        .col-lg-6
          figure
            img(src="@/assets/curso/temas/t1/foto-12.png").w-100
      .row.align-items-center(titulo="Estimación de volúmenes de corte y relleno")
        .col-lg-6.mb-4.mb-lg-0
          p Para estimar el movimiento de tierra se compara la cota del terreno natural con la cota de diseño en los puntos o las secciones del área de trabajo. Donde el terreno está por encima de la superficie proyectada se requiere un corte. Donde queda por debajo se requiere un relleno. Estas diferencias se combinan con las áreas o las secciones correspondientes para estimar los volúmenes.
          p.mb-0 Los volúmenes de corte y relleno se calculan por separado, pues cada uno representa una labor distinta. Con esos resultados se puede estimar cuánto material debe retirarse o colocarse y comparar alternativas de nivelación. Antes de utilizar las cantidades para programar el trabajo, se comprueba que las superficies correspondan al mismo sector y a la versión de diseño aprobada.
        .col-lg-6
          figure
            img(src="@/assets/curso/temas/t1/foto-13.png").w-100

    .row.g-0.mt-4(data-aos="fade-down")
      .col-lg-4
        figure.h-100.mb-0
          img(src="@/assets/curso/temas/t1/panel-1.svg").w-100.h-100.object-fit-cover
      .col-lg-8
        .bg-3.p-4.h-100
          .bg-5.px-3.py-1.mb-3
            p.mb-0
              b Ejemplo de cálculo de coordenadas a partir de una distancia y un azimut
          p Desde el punto A, cuyas coordenadas locales son N = 1.000,00 m y E = 1.000,00 m, se observa un punto B del borde de un canal. La distancia horizontal es de 150,00 m y el azimut es de 60°, medido en sentido horario desde el norte de referencia.
          .tarjeta.tarjeta--blanca.r-20.p-3.mb-3.p-4
            .row.align-items-center
              .col-auto
                figure
                  img(src="@/assets/curso/temas/t1/icono-6.svg" style="width: 84px")
              .col
                ul.lista-ul.lista-ul--compacta.mb-0
                  li
                    img.vineta-img(src="@/assets/curso/temas/t1/vineta.svg")
                    | Cambio hacia el norte. 150,00 m × cos 60° = +75,00 m.
                  li
                    img.vineta-img(src="@/assets/curso/temas/t1/vineta.svg")
                    | Cambio hacia el este. 150,00 m × sen 60° ≈ +129,90 m.
                  li
                    img.vineta-img(src="@/assets/curso/temas/t1/vineta.svg")
                    | Coordenadas de B. N = 1.075,00 m y E = 1.129,90 m.
          p.mb-0 Como el azimut de 60° ubica el punto en el cuadrante noreste, ambos incrementos son positivos. Esta comprobación permite detectar un posible error de signo o de interpretación del azimut antes de incorporar el punto al plano.

    separador

    #t_1_7.titulo-segundo.color-acento-contenido
      h2 1.7. Control de calidad de los datos en campo

    p.mt-4(data-aos="fade-down") El control de calidad empieza mientras la cuadrilla tiene acceso a los puntos y puede repetir una observación. Antes de medir, se verifican la configuración del equipo y las referencias. Durante el recorrido, se revisan las observaciones y los códigos. Antes de retirar el equipo, se comprueba que se cubrieron los sectores previstos y se realizan los controles que exige el método.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-8
        .bg-1.r-18.px-4.py-1.text-center
          p.mb-0 La siguiente tabla indica cuándo realizar cada control y qué acción tomar si se detecta una diferencia:

    .titulo-sexto.color-acento-contenido.mt-4(data-aos="fade-down")
      h5 Tabla 3.
      span Controles de calidad de los datos en campo

    .tabla-a.tabla--cf11.tabla--3col-b.color-acento-contenido(data-aos="fade-down")
      table
        thead
          tr
            th Control
            th Cuándo se realiza
            th Qué hacer ante un hallazgo
        tbody
          tr
            td
              b Comprobar un punto de control conocido.
            td Al iniciar y cerrar la jornada, y después de cambios de configuración que puedan afectar las mediciones.
            td Revisar la identificación del punto, la referencia y la configuración. Repetir la comprobación antes de aceptar las observaciones afectadas.
          tr
            td
              b Comprobar el cierre de una nivelación o poligonal.
            td Al completar el recorrido de control, antes de retirar el equipo.
            td Comparar el cierre con la tolerancia aplicable. Si la supera, revisar el recorrido y repetir las mediciones que correspondan según el procedimiento.
          tr
            td
              b Revisar la calidad de las observaciones GNSS.
            td Durante la captura y al restablecer las correcciones.
            td Identificar los puntos que incumplen los criterios de observación y volver a medirlos en condiciones adecuadas o con un método compatible.
          tr
            td
              b Contrastar puntos, códigos y croquis.
            td Al terminar cada sector.
            td Completar los puntos faltantes y confirmar en terreno la identificación de los elementos dudosos.
          tr
            td
              b Descargar y respaldar los archivos.
            td Al finalizar la jornada.
            td Verificar que la copia pueda abrirse y que contenga los registros previstos. Repetir la exportación si faltan datos.

    .row.justify-content-center.g-0.mt-4(data-aos="fade-down")
      .col-lg-4
        figure.h-100.mb-0
          img(src="@/assets/curso/temas/t1/foto-9.png").w-100.h-100.object-fit-cover
      .col-lg-6
        .bg-4.p-4.h-100
          .bg-6.px-3.py-1.mb-3
            p.mb-0
              b Ejemplo de caso de aplicación
          p.mb-0 Durante el levantamiento de un drenaje, el croquis indica que se midieron la entrada, dos cambios de pendiente y la salida. Al revisar el archivo, la cuadrilla encuentra que uno de los cambios de pendiente quedó sin registro. El hallazgo se consigna en el reporte de campo. Luego se vuelve al sitio y se mide el punto con la misma referencia vertical. Con la nueva medición se actualizan la cartera y el croquis, y se comprueba que el perfil preliminar incluya el punto en la posición correcta. El reporte deja constancia del hallazgo, de la acción tomada y de la verificación posterior.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-5.bloque-reflexion
          .bloque-reflexion__icono
            figure
              img(src="@/assets/curso/temas/t1/icono-7.svg" style="width: 85px")
          .bloque-reflexion__texto.p-4
            p
              b Para reflexionar
            p.mb-0 Conviene preguntarse qué ocurriría si se borraran los datos crudos del levantamiento y se conservaran solo las coordenadas finales. Ante cualquier duda, no habría forma de revisar ni corregir el trabajo.

</template>

<script>
export default {
  name: 'Tema1',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
