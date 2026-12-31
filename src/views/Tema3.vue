<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 3
      h1 Cartografía, planos e interpretación

    .row.align-items-start.mt-4(data-aos="fade-down")
      .col-lg-5.mb-4.mb-lg-0
        figure
          img(src="@/assets/curso/temas/t3/foto-marco-1.png").w-100
      .col-lg-7
        .cajon.color-secundario.p-4
          p.mb-0 Los mapas y planos permiten representar el terreno y comunicar los resultados de un levantamiento topográfico. En una finca, ayudan a ubicar los linderos y los accesos, reconocer las zonas altas y bajas y distinguir las obras existentes de las proyectadas. Esa información sirve para planear labores como el trazado de un canal, la nivelación de un lote o la adecuación de un camino.
        .row.align-items-center.mt-4
          .col-auto
            figure
              img(src="@/assets/curso/temas/t3/icono-1.svg" style="width: 84px")
          .col
            p.mb-0 La utilidad de cada representación depende de la información que se necesita consultar. Un mapa temático puede mostrar dónde se concentran las pendientes más fuertes, mientras que un plano altimétrico permite comparar las cotas de distintos puntos. Antes de utilizar estos productos en campo, conviene revisar la escala, la orientación, la simbología y los datos de identificación para interpretar correctamente lo que se representa.

    separador

    #t_3_1.titulo-segundo.color-acento-contenido
      h2 3.1. Cartografía básica: concepto, tipos y elementos de un mapa

    .row.align-items-start.mt-4(data-aos="fade-down")
      .col-lg-8
        p La cartografía básica representa elementos del territorio que sirven como referencia para ubicar otra información. Incluye rasgos naturales, como el relieve y la red hídrica, y elementos construidos, como vías y edificaciones. En un proyecto agrícola, esta base permite situar el lote, reconocer cómo se llega a él y establecer su relación con los drenajes y caminos cercanos. En Colombia, el Instituto Geográfico Agustín Codazzi (IGAC) establece especificaciones técnicas para los productos de cartografía básica oficial.
        p El contenido de un mapa depende de su propósito. Un mapa topográfico permite reconocer el relieve y los elementos del terreno. Otros mapas tienen propósitos distintos:
        .row.mt-5
          .col-md-6.mb-4.mb-md-0
            .tarjeta-avatar
              img(src="@/assets/curso/temas/t3/icono-2.svg").m-auto
              .tarjeta.bg-2.r-20
                .p-4
                  p.text-center.mb-2(style="font-size: 1.125em")
                    b Un mapa temático
                  p.text-center.mb-0 Presenta la distribución de una variable, como la pendiente o el rendimiento de un cultivo.
          .col-md-6
            .tarjeta-avatar
              img(src="@/assets/curso/temas/t3/icono-3.svg").m-auto
              .tarjeta.bg-2.r-20
                .p-4
                  p.text-center.mb-2(style="font-size: 1.125em")
                    b Un mapa catastral
                  p.text-center.mb-0 Se centra en la identificación y representación de los predios.
      .col-lg-4.mt-4.mt-lg-0
        figure
          img(src="@/assets/curso/temas/t3/foto-marco-2.png").w-100

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .cajon.color-primario.p-4
          p.mb-0 Así, para estudiar el drenaje de un lote puede utilizarse una base topográfica y, sobre ella, una capa temática de pendientes.

    p.mt-4(data-aos="fade-down") La figura 4 muestra un mapa base simplificado. El título indica qué se representa, la flecha del norte orienta la lectura y la leyenda distingue el límite del lote, el camino y el drenaje. La escala gráfica permite estimar distancias y la cuadrícula ayuda a localizar los elementos en coordenadas locales. La fuente indica el origen de la información. En un producto de trabajo también conviene identificar la fecha, el responsable y, cuando corresponda, el sistema de referencia completo:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Figura 4.
          span Elementos de un mapa base de un lote agrícola
        figure
          img(src="@/assets/curso/temas/t3/figura-4.svg" alt="Figura 4 que presenta un mapa base de un lote agrícola en coordenadas locales. El límite del lote está trazado en verde, el camino pasa al norte y el drenaje se ubica al este. La figura incluye una flecha del norte, una escala gráfica de 0 a 50 m, una leyenda y la fuente de los datos.").w-100

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-6
        a.anexo.mb-4(:href="obtenerLink('/downloads/Anexo_03_elementos_de_un_mapa.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/template/icono-pdf.svg")
          .anexo__texto
            p Anexo. Elementos de un mapa base de un lote agrícola

    separador

    #t_3_2.titulo-segundo.color-acento-contenido
      h2 3.2. Mapa temático

    .row.g-0.mt-4(data-aos="fade-down")
      .col-12
        figure
          img(src="@/assets/curso/temas/t3/banner-1.png").w-100
      .col-12
        .bg-2.p-4
          p.mb-0 Un mapa temático muestra cómo se distribuye una variable en el espacio. En un lote agrícola, permite identificar en qué sectores se concentra una condición y compararla con la ubicación de caminos, drenajes o divisiones internas. Por ejemplo, un mapa de rendimiento permite localizar las áreas donde la producción fue menor durante una cosecha.

    p.mt-4(data-aos="fade-down") La forma de representar la información depende de la variable. Los tipos de suelo se pueden diferenciar con colores o tramas por categoría. Para representar pendientes o rendimientos se pueden utilizar intervalos numéricos con tonos graduados. Si se preparan mapas de dos temporadas para compararlos, conviene utilizar las mismas unidades y los mismos intervalos.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.r-18.px-4.py-1.text-center
          p.mb-0 La siguiente tabla relaciona cinco mapas temáticos con la información que presentan y con una aplicación en el trabajo agrícola:

    .titulo-sexto.color-acento-contenido.mt-4(data-aos="fade-down")
      h5 Tabla 5.
      span Mapas temáticos y aplicaciones agrícolas

    .tabla-a.tabla--cf11.tabla--3col-c.color-acento-contenido(data-aos="fade-down")
      table
        thead
          tr
            th Mapa temático
            th Variable representada
            th Aplicación agrícola
        tbody
          tr
            td Pendientes.
            td Inclinación del terreno, generalmente en porcentaje.
            td Identificar sectores que requieren revisar las condiciones de tránsito de la maquinaria o la ubicación de un drenaje.
          tr
            td Cortes y rellenos.
            td Diferencia entre la cota del terreno y la cota de diseño.
            td Localizar los sectores donde se debe retirar o colocar material.
          tr
            td Rendimiento.
            td Producción por unidad de superficie.
            td Identificar zonas de baja producción y priorizar su revisión en campo.
          tr
            td Suelos.
            td Unidades o características del suelo delimitadas en el área.
            td Orientar el muestreo y la evaluación de prácticas de labranza.
          tr
            td Índice de vegetación.
            td Variación de un indicador calculado con imágenes del cultivo.
            td Localizar sectores que presentan diferencias y requieren inspección.

    .row.justify-content-center.g-0.mt-4(data-aos="fade-down")
      .col-lg-4
        figure.h-100.mb-0
          img(src="@/assets/curso/temas/t3/ilustracion-1.png").w-100.h-100.object-fit-cover
      .col-lg-6
        .bg-4.p-4.h-100
          .bg-6.px-3.py-1.mb-3
            p.mb-0
              b Ejemplo sobre un sector con rendimiento bajo
          p.mb-0 El mapa de cosecha muestra un sector de bajo rendimiento junto al drenaje. La cuadrilla compara ese mapa con el plano de cotas y observa que el sector coincide con una depresión. Esa coincidencia orienta la visita de campo. Allí se comprueba si se acumula agua y se revisan otras condiciones del cultivo antes de atribuir la pérdida de rendimiento al drenaje.

    separador

    #t_3_3.titulo-segundo.color-acento-contenido
      h2 3.3. Planos altimétricos y planimétricos: concepto, tipos y usos

    p.mt-4(data-aos="fade-down") Un plano topográfico representa con detalle un área de trabajo, como un lote, un canal o un tramo de vía. Su contenido se selecciona según la decisión que debe tomar quien lo consulta. Para comprobar por dónde se puede ingresar con maquinaria se necesita información sobre la ubicación de caminos y obstáculos. Para proyectar una nivelación se requieren, además, cotas que permitan interpretar el relieve.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.r-18.px-4.py-1.text-center
          p.mb-0 La siguiente tabla muestra qué aporta cada tipo de plano y en qué parte del trabajo agrícola puede utilizarse:

    .titulo-sexto.color-acento-contenido.mt-4(data-aos="fade-down")
      h5 Tabla 6.
      span Tipos de planos topográficos y su uso en el terreno

    .tabla-a.tabla--cf11.tabla--3col-c.color-acento-contenido(data-aos="fade-down")
      table
        thead
          tr
            th Tipo de plano
            th Información que presenta
            th Uso agrícola
        tbody
          tr
            td Planimétrico.
            td Posición horizontal de linderos, caminos, cercas, canales y construcciones.
            td Ubicar elementos del lote y medir distancias o áreas en planta.
          tr
            td Altimétrico.
            td Cotas puntuales, curvas de nivel y cambios del relieve.
            td Reconocer zonas altas y bajas y evaluar el trazado de drenajes o la adecuación del terreno.
          tr
            td De perfil.
            td Cotas del terreno y, cuando existe un diseño, la rasante a lo largo de un eje.
            td Comprobar alturas de entrada y salida y estimar la profundidad de excavación en puntos del eje.
          tr
            td De cortes y rellenos.
            td Diferencias entre el terreno natural y la superficie de diseño, expresadas por puntos o zonas.
            td Localizar dónde retirar o colocar material durante la nivelación.

    .bloque-texto-g.bloque-texto-g--oscuro.p-4.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t3/foto-1.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 Un plano planialtimétrico combina la ubicación horizontal de los elementos con las alturas del terreno. Por ejemplo, en una misma hoja pueden aparecer el lindero, el acceso, las cotas del lote y el eje de un drenaje proyectado. La leyenda debe distinguir con claridad el drenaje existente del que se va a construir, ya que esa diferencia orienta el trabajo de campo.

    separador

    #t_3_4.titulo-segundo.color-acento-contenido
      h2 3.4. Escalas, simbología y convenciones

    p.mt-4(data-aos="fade-down") Al consultar un plano topográfico, se necesita saber qué distancia representa una medida y cómo identificar los elementos dibujados. En un lote agrícola, estas dos lecturas permiten estimar la longitud de un canal, localizar un mojón o distinguir un camino existente de uno proyectado. Para interpretar el plano, se revisa lo siguiente:

    AcordionA.acordion--cf11-b.mt-4(tipo="a" clase-tarjeta="tarjeta")
      .row.align-items-center(titulo="Escala numérica")
        .col-lg-6.mb-4.mb-lg-0
          p La escala numérica expresa la relación entre una distancia en el plano y su equivalente horizontal en el terreno. Se escribe como una razón, por ejemplo, 1:2.000, que indica que una unidad en el plano representa 2.000 unidades de la misma clase en el terreno. A escala 1:500, un mismo tramo se dibuja cuatro veces más largo que a escala 1:2.000. Esto deja más espacio para mostrar detalles, siempre que el levantamiento los haya registrado.
          p.mb-0 Por ejemplo, en un plano a escala 1:2.000, un lote rectangular mide 8,5 cm de largo y 6,0 cm de ancho. Como cada centímetro representa 20 m, el lote mide 170 m por 120 m en el terreno. Al multiplicar ambas dimensiones se obtiene un área de 20.400 m², equivalente a 2,04 ha.
        .col-lg-6
          figure
            img(src="@/assets/curso/temas/t3/foto-2.png").w-100
      .row.align-items-center(titulo="Escala gráfica")
        .col-lg-6.mb-4.mb-lg-0
          p La escala gráfica es una barra dividida en segmentos que representan distancias en el terreno. Para usarla, se toma con una regla o una tira de papel la separación entre dos puntos del plano y se compara con la barra. Si el dibujo y la barra se amplían o reducen juntos de manera proporcional, la relación entre ambos se conserva y la barra sigue sirviendo para medir.
          p.mb-0 Por ejemplo, la cuadrilla recibe una copia reducida del plano en la que todavía aparece impresa la escala 1:2.000. Para estimar la distancia entre el acceso y una compuerta, compara la separación entre ambos puntos con la barra gráfica. Si esa separación coincide con el tramo de 0 a 50 m de la barra, la distancia horizontal es de 50 m.
        .col-lg-6
          figure
            img(src="@/assets/curso/temas/t3/foto-4.png").w-100
      .row.align-items-center(titulo="Simbología")
        .col-lg-6.mb-4.mb-lg-0
          p La simbología reúne los signos que representan los elementos del terreno. Los puntos suelen identificar ubicaciones precisas, las líneas muestran recorridos y las tramas distinguen zonas con una característica común. La leyenda permite saber qué significa cada signo en el plano que se está consultando.
          p.mb-0 Por ejemplo, en un plano de nivelación, un círculo puede identificar un mojón, una línea puede marcar el eje de un drenaje y una trama diagonal puede señalar una zona de relleno. Si la cuadrilla necesita verificar la cota del mojón, consulta la leyenda para identificar su símbolo y luego busca el código que lo distingue de los demás puntos de control.
        .col-lg-6
          figure
            img(src="@/assets/curso/temas/t3/foto-5.png").w-100
      .row.align-items-center(titulo="Convenciones")
        .col-lg-6.mb-4.mb-lg-0
          p Las convenciones establecen cómo se utilizan los símbolos, los trazos y los rótulos en las distintas hojas de un proyecto. Su aplicación uniforme permite reconocer un elemento, aunque aparezca en planos diferentes, como el plano general del lote y el detalle de una obra. La leyenda deja explícito el significado asignado a cada trazo.
          p.mb-0 Por ejemplo, un proyecto puede establecer que una línea continua representa un canal existente y una línea discontinua representa uno proyectado. Si ambas se conservan en el plano general y en las hojas de detalle, la cuadrilla puede identificar qué tramo debe localizar en campo y cuál debe replantear. La diferencia de trazo también se mantiene visible en una impresión en blanco y negro.
        .col-lg-6
          figure
            img(src="@/assets/curso/temas/t3/foto-6.png").w-100

    separador

    #t_3_5.titulo-segundo.color-acento-contenido
      h2 3.5. Rotulado y doblado de planos

    p.mt-4(data-aos="fade-down")
      | El rótulo, también llamado cajetín, identifica la hoja y permite relacionarla con el proyecto. Suele ubicarse en la esquina inferior derecha e incluye el nombre del proyecto, el título del plano, la ubicación, la escala, el sistema de referencia, la fecha, el número de hoja, la revisión y el responsable. El título&nbsp;
      b Plano altimétrico del lote 3
      |  indica el contenido, mientras que la identificación&nbsp;
      b Hoja 2 de 3, revisión 02
      |  permite ubicar la hoja dentro del conjunto y reconocer la versión que se está consultando.

    .row.align-items-start.mt-4(data-aos="fade-down")
      .col-lg-5.mb-4.mb-lg-0
        figure
          img(src="@/assets/curso/temas/t3/foto-marco-3.png").w-100
      .col-lg-7
        .cajon.color-primario.p-4
          p.mb-0 Cuando se entrega un plano impreso, el doblado se ajusta al formato de archivo definido para el proyecto. La hoja se pliega de modo que el cajetín quede visible en la cara exterior y pueda leerse sin desplegar el plano por completo. En la versión digital, el rótulo también se incluye en la hoja del PDF. Un nombre de archivo que indique el lote, el número de hoja y la revisión facilita localizar la versión que corresponde al trabajo.
        p.mt-4.mb-0 Si el plano se consultará en campo, conviene comprobar que el doblado permita desplegar con facilidad el sector que se usará con mayor frecuencia. Por ejemplo, si la cuadrilla necesita localizar el acceso al lote, se verifica que pueda abrir la parte del plano donde aparece el camino y que los pliegues permitan leer los rótulos de ese sector. Después de la consulta, el plano se vuelve a plegar con el cajetín visible para facilitar su identificación al guardarlo.

    .row.justify-content-center.g-0.mt-4(data-aos="fade-down")
      .col-lg-6
        .bg-4.p-4.h-100
          .bg-6.px-3.py-1.mb-3
            p.mb-0
              b Ejemplo sobre dos copias del mismo plano
          p.mb-0 La cuadrilla recibe dos planos del lote 3 con trazados diferentes para el drenaje. Al comparar los rótulos, identifica que una copia corresponde a la revisión 01 y la otra, a la revisión 02. Antes de marcar el eje en campo, confirma con el responsable cuál es la revisión aprobada y registra el número de hoja que utilizará en el replanteo.
      .col-lg-4
        figure.h-100.mb-0
          img(src="@/assets/curso/temas/t3/ilustracion-2.png").w-100.h-100.object-fit-cover

    separador

    #t_3_6.titulo-segundo.color-acento-contenido
      h2 3.6. Interpretación de planos: concepto, finalidad, tipos y aplicaciones

    p.mt-4(data-aos="fade-down") Interpretar un plano consiste en relacionar la información dibujada con una pregunta de trabajo. La lectura planimétrica permite ubicar elementos y medir distancias o áreas. La lectura altimétrica ayuda a reconocer desniveles, pendientes y formas del relieve. La lectura temática permite identificar sectores que comparten una condición, como zonas de corte o de relleno.

    p(data-aos="fade-down") El siguiente procedimiento muestra cómo estimar la pendiente media entre dos curvas de nivel en un plano a escala 1:1.000 con una equidistancia de 0,50 m:

    .tarjeta--container.row.mt-4(data-aos="fade-down")
      .col-md.tarjeta.bg-2.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t3/icono-r1.svg" style="width: 98px")
        p.text-center(style="font-size: 1.125em")
          b 1. Identificar la información del plano
        p.mb-0 Revisar el rótulo y la leyenda para confirmar la escala, la equidistancia y las unidades. En el tramo del ejemplo, las curvas extremas corresponden a las cotas 100,00 m y 98,00 m.
      .col-md.tarjeta.bg-7.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t3/icono-r2.svg" style="width: 98px")
        p.text-center(style="font-size: 1.125em")
          b 2. Medir la distancia en el sentido analizado
        p.mb-0 Para aproximar la dirección de mayor descenso local, se traza un segmento aproximadamente perpendicular a las curvas en el sector. Si mide 3,2 cm en el plano, la distancia horizontal equivalente es de 32 m.
      .col-md.tarjeta.bg-1.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t3/icono-r3.svg" style="width: 98px")
        p.text-center(style="font-size: 1.125em")
          b 3. Calcular e interpretar la pendiente
        p.mb-0 Entre las dos cotas hay un desnivel de 2,00 m. Al dividirlo entre 32 m y multiplicar por 100, se obtiene una pendiente media de 6,25 %. En el sentido que va de la cota 100,00 m a la cota 98,00 m, el terreno desciende.
      .col-md.tarjeta.bg-8.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t3/icono-r4.svg" style="width: 98px")
        p.text-center(style="font-size: 1.125em")
          b 4. Comprobar la lectura en el sector de trabajo
        p.mb-0 Si se estudia un drenaje, se revisa si el trayecto tiene bordos, zanjas o cambios locales que alteren el recorrido del agua. Cuando el plano carece de detalle en un punto decisivo, se toman cotas adicionales antes de definir el trazado.

    separador

    #t_3_7.titulo-segundo.color-acento-contenido
      h2 3.7. Modelos digitales del terreno y representación del relieve

    .row.align-items-start.mt-4(data-aos="fade-down")
      .col-lg-7
        p Un modelo digital del terreno (MDT) representa las cotas del suelo. Puede organizarse como una cuadrícula de celdas con valores de altura o como una red de triángulos construida a partir de puntos medidos. El modelo digital de superficie (MDS) representa la superficie visible e incorpora, donde están presentes, elementos como la vegetación y las construcciones. Esta distinción importa cuando se quiere estudiar el recorrido del agua sobre el suelo.
        .cajon.color-secundario.p-4.mt-4
          p.mb-0 La figura 5 compara ambos modelos a lo largo de un mismo perfil. Las líneas coinciden en los sectores despejados. En el tramo con vegetación y en el ocupado por una construcción, el MDS muestra alturas por encima de las que representa el MDT.
      .col-lg-5.mt-4.mt-lg-0
        figure
          img(src="@/assets/curso/temas/t3/foto-marco-4.png").w-100

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Figura 5.
          span Diferencia entre el modelo digital del terreno y el modelo digital de superficie
        figure
          img(src="@/assets/curso/temas/t3/figura-5.svg" alt="Figura 5 que compara el modelo digital del terreno con el modelo digital de superficie a lo largo de un perfil de 100 m. La línea discontinua representa las cotas del suelo. La línea continua se eleva sobre el suelo en el sector con vegetación y en el sector ocupado por una construcción.").w-100

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-6
        a.anexo.mb-4(:href="obtenerLink('/downloads/Anexo_04_Diferencia_entre_modelo_digital_de_terreno_y_superficie.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/template/icono-pdf.svg")
          .anexo__texto
            p Anexo. Diferencia entre el modelo digital del terreno y el modelo digital de superficie

    p.mt-4(data-aos="fade-down") A partir del MDT se pueden generar curvas de nivel para leer cotas, mapas de pendientes para diferenciar sectores por inclinación y mapas de sombras para reconocer las formas del relieve. También se pueden usar colores por intervalos de altura para distinguir zonas altas y bajas. La densidad de las mediciones, su exactitud y la forma en que se incorporan zanjas, bordos y taludes influyen en el detalle que realmente puede interpretarse.

    .bloque-texto-g.bloque-texto-g--oscuro.p-4.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t3/foto-3.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 Para revisar si el modelo conserva un cambio importante del relieve, se puede extraer un perfil que cruce la zona de interés y compararlo con las cotas verificadas en campo. Si una zanja o un bordo aparece suavizado, se revisa la distribución de los puntos y, cuando haga falta, se incorporan observaciones en el fondo, en los bordes o en los cambios de pendiente. Después se vuelve a generar la superficie y se comprueba el perfil resultante antes de utilizarlo para definir un drenaje.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-5.bloque-reflexion
          .bloque-reflexion__icono
            figure
              img(src="@/assets/curso/temas/t3/icono-4.svg" style="width: 60px")
          .bloque-reflexion__texto.p-4
            p
              b Para reflexionar
            p.mb-0 Conviene preguntarse si el operador de la niveladora sabe leer el plano de cortes y rellenos que se le entrega. Un plano correcto mal interpretado produce una nivelación incorrecta.

</template>

<script>
export default {
  name: 'Tema3',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
