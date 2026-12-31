<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 4
      h1
        em Software
        |  para topografía y agricultura de precisión

    .row.g-0.mt-4(data-aos="fade-down")
      .col-lg-7
        .bg-2.p-4.h-100
          p En un levantamiento agrícola, el #[em software] permite convertir las observaciones de campo en información que puede revisarse y utilizarse para tomar decisiones. Por ejemplo, los puntos medidos en un lote pueden servir para representar el relieve, calcular la pendiente de un terreno o preparar un plano de nivelación. Cada producto requiere herramientas distintas y comprobaciones acordes con el trabajo.
          .row.align-items-center.mt-4
            .col-auto
              figure
                img(src="@/assets/curso/temas/t4/icono-1.svg" style="width: 80px")
            .col
              p.mb-0 La elección del programa depende de lo que se necesita obtener y de cómo se van a utilizar los datos. Importar puntos, ajustar una nivelación, diseñar un canal y publicar un mapa son tareas diferentes. En un mismo proyecto pueden intervenir varias herramientas, siempre que sea posible conservar las unidades, las referencias y los registros originales al pasar de una a otra.
      .col-lg-5
        figure.h-100.mb-0
          img(src="@/assets/curso/temas/t4/foto-1.png").w-100.h-100.object-fit-cover

    separador

    #t_4_1.titulo-segundo.color-acento-contenido
      h2
        | 4.1.&nbsp;
        em Software
        | : concepto, características y tipos

    p.mt-4(data-aos="fade-down") El #[em software] reúne los programas que se utilizan para capturar, procesar, analizar y representar los datos de un levantamiento. Algunas herramientas acompañan a la cuadrilla en campo. Otras se utilizan en oficina para calcular cotas, generar superficies, dibujar planos o preparar archivos para el replanteo.

    p(data-aos="fade-down") Antes de seleccionar un programa, conviene revisar cómo se integrará al trabajo. Los siguientes criterios ayudan a determinar si la herramienta puede utilizarse desde la captura hasta la entrega:

    .bg-9.p-4.mt-4(data-aos="fade-down")
      SlyderD.slyder-d--cf11(:datos="datosSlyder1")

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.r-18.px-4.py-1.text-center
          p.mb-0 La tabla 7 relaciona los tipos de #[em software] con las tareas que apoyan. Un programa puede reunir varias de estas funciones:

    .titulo-sexto.color-acento-contenido.mt-4(data-aos="fade-down")
      h5 Tabla 7.
      span Tipos de #[em software] y aplicaciones en topografía agrícola

    .tabla-a.tabla--cf11.tabla--3col-d.color-acento-contenido(data-aos="fade-down")
      table
        thead
          tr
            th Tipo de #[em software]
            th Función principal
            th Aplicación en un lote agrícola
        tbody
          tr
            td Sistema de información geográfica (SIG).
            td Integrar, analizar y representar información por capas.
            td Elaborar un mapa de pendientes y compararlo con los linderos y los drenajes.
          tr
            td Diseño asistido por computador (CAD).
            td Dibujar y editar geometrías con dimensiones definidas.
            td Preparar el plano y los detalles constructivos de un canal.
          tr
            td Procesamiento topográfico y geodésico.
            td Calcular o ajustar resultados a partir de observaciones.
            td Revisar el cierre de una nivelación o generar un perfil con cotas comprobadas.
          tr
            td Fotogrametría.
            td Procesar imágenes superpuestas para obtener productos georreferenciados.
            td Generar una ortofoto del lote o un modelo de superficie que, con el tratamiento adecuado, apoye la representación del terreno.
          tr
            td Aplicación de campo.
            td Capturar observaciones, consultar capas o registrar puntos para el replanteo.
            td Levantar un inventario de compuertas y asociar una fotografía a cada registro.

    separador

    #t_4_2.titulo-segundo.color-acento-contenido
      h2 4.2. Sistemas de información geográfica

    p.mt-4(data-aos="fade-down") Un sistema de información geográfica (SIG) permite organizar, analizar y representar datos asociados a una ubicación. La información se distribuye en capas que pueden consultarse por separado o superponerse para entender cómo se relacionan los elementos de un mismo terreno. Por lo anterior, se muestran las tres capas de un lote agrícola, cada una con una función distinta:

    //- Las tres capas del 4.2: `crd_hover_txt` (T13 · Tarj1). El XD dibuja la foto de
    //- 396x303 con una barra de 396x66 (#E8D5D5) encima de su borde inferior, el icono
    //- de 32x32 (#982C03) y el rótulo en negrilla; el párrafo NO está dibujado en el
    //- artboard —sale al pasar el cursor— y su texto viene del `_DI.docx`.
    .row.justify-content-center.cursor-pointer.mt-4(data-aos="fade-down")
      .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
        .crd_hover_txt(@mouseover="mostrarIndicador = false")
          .indicador--hover(v-if="mostrarIndicador")
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/temas/t4/capa-1.png")
          .crd_hover_txt--body
            .row.align-items-center.g-0
              .col-auto.pe-3
                .crd_hover_txt--icono
                  i.fas.fa-chevron-up
              .col
                p.mb-0
                  b Límite del lote
            p.mt-3.mb-0 Es una capa vectorial de tipo polígono. Delimita el terreno y permite identificar el área que se va a analizar.
      .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
        .crd_hover_txt
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/temas/t4/capa-2.png")
          .crd_hover_txt--body
            .row.align-items-center.g-0
              .col-auto.pe-3
                .crd_hover_txt--icono
                  i.fas.fa-chevron-up
              .col
                p.mb-0
                  b Puntos del levantamiento
            p.mt-3.mb-0 Es una capa vectorial que ubica los lugares donde se hicieron las mediciones. Cada punto puede incluir su código, sus coordenadas y la cota medida.
      .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
        .crd_hover_txt
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/temas/t4/capa-3.png")
          .crd_hover_txt--body
            .row.align-items-center.g-0
              .col-auto.pe-3
                .crd_hover_txt--icono
                  i.fas.fa-chevron-up
              .col
                p.mb-0
                  b Modelo de elevación
            p.mt-3.mb-0 Es una capa ráster formada por celdas con valores de cota. En este caso, los valores se estiman a partir de los puntos medidos y se representan con colores para mostrar cómo varía la altura dentro del lote.

    p.mt-4(data-aos="fade-down") El modelo de elevación muestra cómo varía la altura del terreno. A partir de él se puede calcular un mapa de pendientes para reconocer dónde cambia la altura con mayor rapidez. El siguiente procedimiento relaciona cómo hacerlo en QGIS a partir de un archivo CSV con 600 puntos levantados con GNSS RTK en un lote de 24 ha. El proceso comienza con la importación y comprobación de los puntos y termina con la preparación del mapa para orientar una visita de campo:

    .row.align-items-start.mt-4(data-aos="fade-down")
      .col-lg-8.mb-4.mb-lg-0
        LineaTiempoD.linea-tiempo-d--cf11
          .row(numero="1" titulo="Importar y ubicar los puntos")
            .col-12
              p.mb-0 Se identifican los campos de coordenadas, cota y código. Se asigna a la capa el sistema en el que se registraron las coordenadas y se comprueba la posición de puntos conocidos. Si la entrega requiere otro sistema, se reproyecta una vez identificado el de origen. Por ejemplo, MAGNA-SIRGAS / Origen-Nacional corresponde al código EPSG:9377.
          .row(numero="2" titulo="Construir el modelo de elevación")
            .col-12
              p.mb-0 Se utiliza el campo de cotas para estimar valores entre los puntos levantados. Antes de aceptar el modelo, se revisa dónde están distribuidas las observaciones y si representan zanjas, bordos y cambios de pendiente. La cantidad total de puntos, por sí sola, no indica cuánto detalle hay en cada sector.
          .row(numero="3" titulo="Generar el mapa de pendientes y las curvas de nivel")
            .col-12
              p.mb-0 Se calcula la pendiente a partir del modelo y se comprueba si el resultado está en grados o en porcentaje antes de aplicar rangos. Si se generan curvas, la equidistancia se elige de acuerdo con el propósito del plano y el detalle que permiten los datos.
          .row(numero="4" titulo="Preparar y comprobar la entrega")
            .col-12
              p.mb-0 Se incorporan el límite del lote, la escala, la orientación, la leyenda y las unidades. Después de exportar el mapa, se abre el PDF para verificar que los textos, los símbolos y las clases de pendiente puedan leerse al tamaño previsto.
      .col-lg-4
        figure
          img(src="@/assets/curso/temas/t4/ilustracion-1.png").w-100

    .row.justify-content-center.g-0.mt-4(data-aos="fade-down")
      .col-lg-4
        figure.h-100.mb-0
          img(src="@/assets/curso/temas/t4/ilustracion-2.png").w-100.h-100.object-fit-cover
      .col-lg-6
        .bg-3.p-4.h-100
          .bg-5.px-3.py-1.mb-3
            p.mb-0
              b Ejemplo sobre puntos fuera del lote
          p.mb-0 Al importar el CSV, la cuadrilla establece que todos los puntos aparecen desplazados con respecto al lindero. Antes de editar sus posiciones, revisa el orden de las columnas y el sistema de referencia de la exportación. Encuentra que se asignó a la capa un sistema distinto del utilizado en campo. Corrige la asignación y comprueba la ubicación de dos puntos conocidos antes de generar el modelo.

    separador

    #t_4_3.titulo-segundo.color-acento-contenido
      h2
        | 4.3.&nbsp;
        em Software
        |  CAD y de procesamiento topográfico

    p.mt-4(data-aos="fade-down") El #[em software] CAD y los programas de procesamiento topográfico suelen utilizarse en un mismo proyecto. Para comprender cómo se complementan, puede tomarse como ejemplo el diseño de un canal agrícola, desde la revisión de las observaciones hasta la preparación del plano que utilizará la cuadrilla.

    .titulo-tercer-nivel.mt-4(data-aos="fade-right")
      .titulo-tercer-nivel__icono
        img(src="@/assets/curso/temas/t4/icono-2.svg")
      .titulo-tercer-nivel__texto
        h3 Procesamiento topográfico

    .row.align-items-start(data-aos="fade-down")
      .col-lg-5.mb-4.mb-lg-0
        figure
          img(src="@/assets/curso/temas/t4/foto-marco-1.png").w-100
      .col-lg-7
        p Los programas de procesamiento permiten revisar observaciones, calcular coordenadas y cotas, comprobar cierres y construir modelos del terreno. Para un canal, los puntos levantados se pueden utilizar para generar el perfil del terreno natural y las secciones transversales. Antes de usar esos resultados para el diseño, se verifica que los puntos representen el eje, los cambios de relieve y las estructuras que condicionan la obra.
        .cajon.color-secundario.p-4.mt-4
          p.mb-0 Por ejemplo, si dos secciones quedan a ambos lados de un bordo sin que se haya medido su altura, el modelo puede suavizar ese cambio. En ese caso, la cuadrilla registra la falta de información, incorpora cotas adicionales y comprueba el perfil actualizado.

    .titulo-tercer-nivel.mt-5(data-aos="fade-right")
      .titulo-tercer-nivel__icono
        img(src="@/assets/curso/temas/t4/icono-3.svg")
      .titulo-tercer-nivel__texto
        h3 Diseño asistido por computador (CAD)

    .row.align-items-start(data-aos="fade-down")
      .col-lg-8
        p El CAD permite dibujar ejes, perfiles, secciones y detalles con sus dimensiones. En el plano de un canal, se utiliza para indicar el ancho del fondo, rotular las cotas y diferenciar la geometría existente de la proyectada. Según el programa, algunas herramientas de cálculo topográfico también pueden estar integradas al entorno de dibujo.
        .cajon.color-primario.p-4.mt-4
          p.mb-0 Al pasar los resultados de un programa a otro, se comprueban las unidades, la ubicación y las cotas. Por ejemplo, se puede contrastar la distancia entre dos puntos de control y revisar la cota de una sección conocida antes de continuar con el plano. Si los archivos se intercambian para el replanteo, también se verifica que correspondan a la revisión aprobada.
        p.mt-4.mb-0 Una vez comprobadas las cotas del levantamiento, el plano CAD permite comparar el terreno natural con la geometría proyectada del canal. En la figura 6, el terreno se encuentra a 101,00 m en el eje y el fondo se proyecta a 100,00 m. La diferencia indica una profundidad de excavación de 1,00 m en ese punto. El plano también señala el ancho del fondo, medido entre los pies de los taludes; a continuación, se detalla:
      .col-lg-4.mt-4.mt-lg-0
        figure
          img(src="@/assets/curso/temas/t4/foto-marco-2.png").w-100

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Figura 6.
          span Sección transversal de un canal agrícola
        figure
          img(src="@/assets/curso/temas/t4/figura-6.svg" alt="Figura 6 que compara el terreno natural con la sección trapezoidal proyectada de un canal agrícola. El eje se indica con una línea vertical discontinua. En ese punto, el terreno natural está a 101,00 m y el fondo a 100,00 m. El fondo tiene 1,50 m de ancho y la zona sombreada representa el área de excavación.").w-100


    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-6
        a.anexo.mb-4(:href="obtenerLink('/downloads/Anexo_05_Seccion_transversal.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/template/icono-pdf.svg")
          .anexo__texto
            p Anexo_05_Seccion_transversal

    separador

    #t_4_4.titulo-segundo.color-acento-contenido
      h2 4.4. Computación en la nube, extensiones y aplicaciones

    p.mt-4(data-aos="fade-down") El trabajo en campo combina herramientas que cumplen funciones distintas. Una plataforma en la nube puede facilitar el intercambio de archivos con la oficina. Una extensión puede agregar una función al programa de escritorio. Una aplicación móvil puede ayudar a consultar el lote, registrar observaciones y recuperar los cambios después de una visita.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.r-18.px-4.py-1.text-center
          p.mb-0 Las siguientes opciones muestran cómo se incorpora cada herramienta al trabajo de la cuadrilla:

    .bg-full-width.bg-banda-3.mt-4.p-5(data-aos="fade-down")
      .tarjeta.tarjeta--blanca.p-4.p-md-5
        SlyderA.slyder--cf11(tipo="b")
          .row.align-items-center
            .col-lg-6.mb-4.mb-lg-0
              p.mb-2
                b Computación en la nube
              p.mb-0 Permite almacenar, compartir o procesar archivos en servicios remotos. Por ejemplo, el equipo de oficina puede revisar las observaciones que la cuadrilla transfiere al terminar la jornada. Antes de adoptar el servicio, conviene definir quién puede editar los datos, cómo se identifican las versiones y qué copia se conserva para recuperar el proyecto.
            .col-lg-6
              figure
                img(src="@/assets/curso/temas/t4/foto-sl2-1.png").w-100
          .row.align-items-center
            .col-lg-6.mb-4.mb-lg-0
              p.mb-2
                b Extensiones o complementos
              p.mb-0 Añaden funciones a un programa para adaptarlo a las tareas del proyecto. QFieldSync, por ejemplo, permite preparar un proyecto de QGIS para utilizarlo en un dispositivo móvil. Con este complemento, la cuadrilla puede seleccionar las capas que se editarán sin conexión e incorporar al proyecto de escritorio los cambios registrados durante la jornada de campo.
            .col-lg-6
              figure
                img(src="@/assets/curso/temas/t4/foto-sl2-2.png").w-100
          .row.align-items-center
            .col-lg-6.mb-4.mb-lg-0
              p.mb-2
                b Aplicaciones móviles
              p.mb-0 Permiten consultar mapas y registrar puntos, formularios o fotografías durante una visita. Para inventariar compuertas puede ser suficiente una ubicación aproximada. Si se deben levantar cotas o replantear puntos con una tolerancia definida, se comprueba que el receptor y el método de observación cumplan la precisión exigida. Algunas aplicaciones, como QField, admiten receptores GNSS externos compatibles.
            .col-lg-6
              figure
                img(src="@/assets/curso/temas/t4/foto-sl2-3.png").w-100

    p.mt-4(data-aos="fade-down") La tabla 8 reúne situaciones en las que compartir información en la nube puede facilitar el trabajo y las condiciones que conviene revisar antes de depender del servicio:

    .titulo-sexto.color-acento-contenido.mt-4(data-aos="fade-down")
      h5 Tabla 8.
      span Uso de la nube en proyectos de topografía agrícola

    .tabla-a.tabla--cf11.tabla--3col-d.color-acento-contenido(data-aos="fade-down")
      table
        thead
          tr
            th Situación de trabajo
            th Aporte de la nube
            th Condición que se debe comprobar
        tbody
          tr
            td Campo y oficina necesitan consultar el mismo proyecto.
            td Facilita el acceso a una copia compartida.
            td Permisos de acceso, responsables de edición y revisión vigente.
          tr
            td La cuadrilla trabaja en un sector sin señal.
            td Permite transferir los cambios más tarde, si existe un modo de trabajo sin conexión.
            td Disponibilidad del proyecto y de los mapas en el dispositivo antes de salir.
          tr
            td Se procesan muchas fotografías aéreas.
            td Permite utilizar equipos remotos para ejecutar el procesamiento.
            td Tiempo de carga, costos y posibilidad de descargar los archivos y resultados.
          tr
            td Se necesita conservar el proyecto para futuras visitas.
            td Puede facilitar el acceso al historial si el servicio lo ofrece.
            td Posibilidad de recuperar una versión y mantener una copia local de los archivos necesarios.

    .row.justify-content-center.g-0.mt-4(data-aos="fade-down")
      .col-lg-6
        .bg-4.p-4.h-100
          .bg-6.px-3.py-1.mb-3
            p.mb-0
              b Ejemplo sobre dos registros para la misma compuerta
          p Dos integrantes de la cuadrilla trabajan sin conexión y registran la misma compuerta con códigos distintos. Al reunir las observaciones en oficina, comparan la ubicación, las fotografías y las notas. Confirman que ambos registros corresponden al mismo elemento, conservan la información complementaria con un solo identificador y documentan el ajuste.

      .col-lg-4
        figure.h-100.mb-0
          img(src="@/assets/curso/temas/t4/ilustracion-3.png").w-100.h-100.object-fit-cover

    .row.align-items-start.mt-4(data-aos="fade-down")
      .col-lg-3.mb-4.mb-lg-0
        figure
          img(src="@/assets/curso/temas/t4/foto-marco-3.png").w-100
      .col-lg-9
        p Antes de salir a un sector con señal intermitente, conviene hacer una prueba con el dispositivo que utilizará la cuadrilla. Las siguientes comprobaciones permiten verificar que el proyecto pueda consultarse y que las observaciones se puedan recuperar al regresar a la oficina:
        ol.lista-ol--cuadro.lista-ol--separador.mb-0
          li
            .lista-ol--cuadro__vineta
              span 1
            | Abrir el proyecto sin conexión y comprobar que el mapa base, los linderos y los puntos de referencia estén disponibles.
          li
            .lista-ol--cuadro__vineta
              span 2
            | Crear un registro de prueba y revisar que sea posible guardar su código, ubicación y fotografía en el dispositivo.
          li
            .lista-ol--cuadro__vineta
              span 3
            | Cerrar y volver a abrir la aplicación para comprobar que el registro permanezca guardado.
          li
            .lista-ol--cuadro__vineta
              span 4
            | Transferir el registro de prueba al proyecto de oficina y confirmar que se conserve la ubicación y la información asociada.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-5.bloque-reflexion
          .bloque-reflexion__icono
            figure
              img(src="@/assets/curso/temas/t4/icono-4.svg" style="width: 65px")
          .bloque-reflexion__texto.p-4
            p
              b Para reflexionar
            p.mb-0 Conviene preguntarse qué pasaría con los proyectos de la finca si el proveedor de una plataforma en la nube cerrara el servicio. Mantener copias locales en formatos abiertos protege la información.

</template>

<script>
import sl1 from '@/assets/curso/temas/t4/foto-sl1-1.png'
import sl2 from '@/assets/curso/temas/t4/foto-sl1-2.png'
import sl3 from '@/assets/curso/temas/t4/foto-sl1-3.png'
import sl4 from '@/assets/curso/temas/t4/foto-sl1-4.png'

export default {
  name: 'Tema4',
  data: () => ({
    mostrarIndicador: true,
    datosSlyder1: [
      {
        imagen: sl1,
        titulo: 'Compatibilidad de archivos',
        texto:
          'Se comprueba que el programa pueda importar los archivos que entrega el equipo de campo y exportar los resultados en los formatos requeridos. Durante el intercambio se verifica que las coordenadas, las cotas, los códigos y las unidades se conserven y se interpreten correctamente.',
      },
      {
        imagen: sl2,
        titulo: 'Capacidad del equipo',
        texto:
          'Se revisa que el computador cuente con la memoria, el espacio de almacenamiento y la capacidad de procesamiento que requiere el programa. También se comprueba su desempeño con archivos del tamaño y la complejidad previstos, tanto al abrirlos como al procesarlos y guardar los resultados.',
      },
      {
        imagen: sl3,
        titulo: 'Licencia y acceso',
        texto:
          'Se revisan las condiciones de uso e instalación del programa, los costos de la licencia y su disponibilidad en los equipos de trabajo. También se verifica si el acceso depende de una cuenta, una suscripción o una conexión a internet durante las tareas previstas.',
      },
      {
        imagen: sl4,
        titulo: 'Trazabilidad del procesamiento',
        texto:
          'Se conservan los archivos originales, los parámetros aplicados y las versiones de los resultados. Este registro permite identificar qué datos se utilizaron, qué operaciones se realizaron y qué cambios se incorporaron en cada revisión. Así se puede reconstruir el procesamiento y comprobar el origen de los resultados.',
      },
    ],
  }),
}
</script>

<style lang="sass"></style>
