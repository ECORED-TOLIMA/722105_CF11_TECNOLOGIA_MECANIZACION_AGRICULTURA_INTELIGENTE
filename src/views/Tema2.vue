<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 2
      h1 Cálculos topográficos para terrenos agrícolas

    .row.g-0.mt-4(data-aos="fade-down")
      .col-12
        figure
          img(src="@/assets/curso/temas/t2/banner-1.png").w-100
      .col-12
        .bg-2.p-4
          p.mb-0 Después de organizar y revisar los registros de campo, el siguiente paso es calcular las cotas, las pendientes y los volúmenes que servirán de base para representar el terreno y diseñar una obra agrícola. Por ejemplo, para proyectar un canal se necesita conocer cómo cambia la altura a lo largo de su eje, qué pendiente tendrá el fondo y cuánto material se deberá excavar.

    p.mt-4(data-aos="fade-down") En este tema se parte de la comprobación de las cotas y se avanza hacia la interpretación del relieve, la definición de las cotas de diseño y el cálculo de cortes y rellenos. Los ejemplos muestran cómo comprobar un resultado, decidir si corresponde ajustar el cálculo o volver a medir y estimar el trabajo necesario para ejecutar una nivelación.

    separador

    #t_2_1.titulo-segundo.color-acento-contenido
      h2 2.1. Cotas y ajustes de nivelación

    .row.align-items-start.mt-4(data-aos="fade-down")
      .col-lg-7
        .cajon.color-secundario.p-4
          p.mb-0 En una nivelación geométrica, la cota de un punto se obtiene a partir de una referencia vertical conocida. Primero se suma la lectura de vista atrás a la cota del punto de referencia para calcular la altura de colimación. Luego se resta de esa altura la lectura de mira tomada sobre el punto cuya cota se desea determinar. Cuando se cambia de estación, el punto de cambio permite trasladar la referencia vertical y continuar el cálculo.
        p.mt-4.mb-0 Al finalizar el recorrido, se compara la cota calculada de llegada con la cota conocida de ese mismo punto. La diferencia se denomina error de cierre. El siguiente procedimiento muestra qué hacer con esa diferencia en una nivelación que parte del banco BM-1, de cota 100,000 m, y regresa a él después de recorrer 1,2 km en seis estaciones:
      .col-lg-5.mt-4.mt-lg-0
        figure
          img(src="@/assets/curso/temas/t2/foto-marco-1.png").w-100

    .bg-full-width.bg-banda-1.mt-5.p-5(data-aos="fade-down")
      .tarjeta.tarjeta--blanca.p-4.p-md-5
        PasosB.color-acento-botones.pasos-b--cf11
          .row.align-items-center(titulo="Calcular el error de cierre")
            .col-lg-6.mb-4.mb-lg-0
              figure
                img(src="@/assets/curso/temas/t2/foto-pasos.png").w-100
            .col-lg-6
              p.mb-2
                b Calcular el error de cierre
              p.mb-0 Si la cota calculada al regresar a BM-1 es de 100,009 m, se obtiene un error de +0,009 m, equivalente a +9 mm. El signo positivo indica que la cota calculada quedó por encima de la conocida.
          .row.align-items-center(titulo="Comparar el error con la tolerancia")
            .col-lg-6.mb-4.mb-lg-0
              figure
                img(src="@/assets/curso/temas/t2/foto-pasos-2.png").w-100
            .col-lg-6
              p.mb-2
                b Comparar el error con la tolerancia
              p.mb-0 Si la especificación del ejercicio establece una tolerancia de 12√K mm, donde K es la longitud recorrida en kilómetros, el límite es de 13,1 mm. Como el error absoluto es de 9 mm, el cierre cumple el criterio del ejercicio. Con un error de 18 mm, correspondería revisar la cartera y, si la diferencia persiste, repetir la medición según el procedimiento.
          .row.align-items-center(titulo="Distribuir la corrección")
            .col-lg-6.mb-4.mb-lg-0
              figure
                img(src="@/assets/curso/temas/t2/foto-pasos-3.png").w-100
            .col-lg-6
              p.mb-2
                b Distribuir la corrección
              p.mb-0 Si el procedimiento permite compensar por número de estaciones y las visuales fueron comparables, se divide la corrección total de −9 mm entre las seis estaciones. La corrección acumulada es de −1,5 mm al término de la primera estación, −3,0 mm al término de la segunda, y así sucesivamente hasta llegar a −9 mm en el cierre. Si el procedimiento exige ponderar por distancia, se utiliza la longitud acumulada.
          .row.align-items-center(titulo="Comprobar y registrar el resultado")
            .col-lg-6.mb-4.mb-lg-0
              figure
                img(src="@/assets/curso/temas/t2/foto-pasos-4.png").w-100
            .col-lg-6
              p.mb-2
                b Comprobar y registrar el resultado
              p.mb-0 Al aplicar los −9 mm, la cota ajustada de llegada vuelve a 100,000 m. En la cartera se conservan las cotas originales y ajustadas, la tolerancia utilizada y el criterio de reparto. La coincidencia final confirma que se aplicó correctamente la compensación.

    separador

    #t_2_2.titulo-segundo.color-acento-contenido
      h2 2.2. Curvas de nivel

    .bloque-texto-g.bloque-texto-g--inverso.bloque-texto-g--oscuro.p-4.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t2/foto-1.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 Las curvas de nivel unen puntos de igual cota y permiten interpretar el relieve en un plano. La diferencia vertical entre dos curvas consecutivas se llama equidistancia. Con una misma equidistancia, las curvas cercanas indican un tramo de mayor pendiente y las más separadas indican un tramo más suave. En un lote agrícola, esta lectura ayuda a reconocer zonas bajas, lomas y cambios de pendiente que pueden influir en el drenaje.

    p.mt-4(data-aos="fade-down") Cuando la cota buscada está entre las cotas de dos puntos medidos, se puede estimar dónde pasa la curva mediante interpolación lineal. Este cálculo supone que la cota cambia de manera uniforme entre ambos puntos. En el ejemplo de la figura 2, el punto A tiene una cota de 99,62 m y el punto B, de 100,38 m. Los separan 20 m en horizontal. La curva de 100,00 m queda 0,38 m por encima de A, frente a un desnivel total de 0,76 m. Por lo tanto, se sitúa a 20 × 0,38 ÷ 0,76 = 10 m de A:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Figura 2.
          span Interpolación de una cota entre dos puntos medidos
        figure
          img(src="@/assets/curso/temas/t2/figura-2.svg" alt="Figura 2 que relaciona las cotas de A y B, de 99,62 m y 100,38 m, con la distancia horizontal de 20 m que los separa. La cota interpolada de 100,00 m se ubica a 10 m de A, en el punto medio del tramo.").w-100

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-6
        a.anexo.mb-4(:href="obtenerLink('/downloads/Anexo_01_Interpolacion_de_una_cota.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/template/icono-pdf.svg")
          .anexo__texto
            p Anexo. Interpolación de una cota entre dos puntos medidos 

    .row.justify-content-center(data-aos="fade-down")
      .col-lg-10
        p.mt-4.mb-0 El cálculo ubica un punto por el que pasa la curva. Para trazarla en el plano, se necesitan otros puntos de la misma cota. Si entre A y B hay una zanja, un talud o un cambio brusco del relieve, conviene incorporar mediciones que representen ese cambio antes de generar las curvas.

    

    .row.justify-content-center.g-0.mt-4(data-aos="fade-down")
      .col-lg-4
        figure.h-100.mb-0
          img(src="@/assets/curso/temas/t2/ilustracion-1.png").w-100.h-100.object-fit-cover
      .col-lg-6
        .bg-4.p-4.h-100
          .bg-6.px-3.py-1.mb-3
            p.mb-0
              b Ejemplo: ¿Hacia dónde baja el terreno?
          p.mb-0 En un lote rectangular se toma el centroide como referencia. Su cota es de 100,00 m. A 30 m hacia el este, la cota baja a 99,55 m. Entre ambos puntos, la pendiente es de −1,5 % hacia el este. Este resultado orienta la revisión de una posible salida de drenaje en ese sector. Antes de definirla, se comprueban las cotas del recorrido hasta el punto de descarga.

    separador

    #t_2_3.titulo-segundo.color-acento-contenido
      h2 2.3. Centroide y pendientes

    p.mt-4(data-aos="fade-down") Para definir cómo se inclinará una superficie de diseño, conviene distinguir el punto que servirá de referencia y la dirección en la que cambiarán las cotas:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-3.p-4
          ImagenInfografica.color-acento-botones.d-none.d-md-block
            template(v-slot:imagen)
              figure
                img(src="@/assets/curso/temas/t2/infografia-1.png").w-100
            .tarjeta.color-primario.p-3(x="37%" y="46.2%" numero="+")
              .h5.mb-2 Centroide
              p.mb-0 Es el centro geométrico del área del lote. En un terreno rectangular coincide con la intersección de sus diagonales. En un lote de contorno irregular, se calcula a partir de la geometría del polígono. El promedio de las coordenadas de los puntos medidos puede dar un resultado distinto si las observaciones se concentran en un sector. El centroide puede tomarse como origen para calcular las cotas de diseño hacia distintos lados del lote.
            .tarjeta.color-primario.p-3(x="67.6%" y="55.2%" numero="+")
              .h5.mb-2 Pendiente
              p.mb-0 Expresa cuánto sube o baja el terreno con respecto a una distancia horizontal. Para calcularla en porcentaje, se divide el desnivel entre la distancia horizontal y se multiplica por 100. Por ejemplo, si al avanzar 60 m hacia el sur la cota disminuye 0,60 m, la pendiente en ese sentido es de −1 %. El signo negativo indica descenso en el sentido del recorrido.
          //- En movil el XD no usa la imagen interactiva: pone la foto con los dos
          //- marcadores dibujados y el texto debajo (pasteboard, al lado del artboard Tema-1).
          figure.d-md-none
            img(src="@/assets/curso/temas/t2/infografia-1-movil.png").w-100
          .d-md-none.mt-4
            p.mb-2
              b 1. Centroide
            p Es el centro geométrico del área del lote. En un terreno rectangular coincide con la intersección de sus diagonales. En un lote de contorno irregular, se calcula a partir de la geometría del polígono. El promedio de las coordenadas de los puntos medidos puede dar un resultado distinto si las observaciones se concentran en un sector. El centroide puede tomarse como origen para calcular las cotas de diseño hacia distintos lados del lote.
            p.mb-2
              b 2. Pendiente
            p.mb-0 Expresa cuánto sube o baja el terreno con respecto a una distancia horizontal. Para calcularla en porcentaje, se divide el desnivel entre la distancia horizontal y se multiplica por 100. Por ejemplo, si al avanzar 60 m hacia el sur la cota disminuye 0,60 m, la pendiente en ese sentido es de −1 %. El signo negativo indica descenso en el sentido del recorrido.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .row.align-items-center
          .col-auto
            figure
              img(src="@/assets/curso/temas/t2/icono-1.svg" style="width: 84px")
          .col
            p.mb-0 En un terreno agrícola, conocer la dirección de la pendiente ayuda a prever hacia dónde tenderá a escurrir el agua. Para decidir dónde ubicar un drenaje o qué inclinación dar a un lote de riego, también se revisan los cambios de relieve, las cotas de salida y las condiciones del suelo.

    separador

    #t_2_4.titulo-segundo.color-acento-contenido
      h2 2.4. Cotas de diseño

    .row.align-items-start.mt-4(data-aos="fade-down")
      .col-lg-7
        p Las cotas de diseño indican la altura que se espera obtener después de una intervención. En la nivelación de un lote, se puede definir una superficie con pendiente en una sola dirección o en dos. Para calcular la cota de cada punto se parte de una cota de referencia y se aplica la variación que corresponde a su distancia y a su posición respecto a esa referencia.
        .cajon.color-primario.p-4.mt-4
          p.mb-0 Si se asigna al centroide una cota de diseño de 100,00 m y la superficie debe descender 0,10 % hacia el sur, con pendiente transversal de 0 %, la cota disminuye 0,001 m por cada metro. Esto equivale a una disminución de 0,001 m por cada metro recorrido hacia el sur. Un punto situado 60 m al norte queda 0,06 m por encima de la referencia y su cota de diseño es 100,06 m. En cambio, un punto ubicado 40 m al sur queda 0,04 m por debajo y su cota de diseño es 99,96 m.
      .col-lg-5.mt-4.mt-lg-0
        figure
          img(src="@/assets/curso/temas/t2/foto-marco-2.png").w-100

    .bloque-texto-g.bloque-texto-g--oscuro.p-4.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t2/foto-2.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 Las cotas de diseño calculadas se comparan con las del terreno natural. Si el punto del norte tiene una cota medida de 100,21 m, se requiere un corte de 0,15 m. Si el punto del sur tiene una cota medida de 99,88 m, se requiere un relleno de 0,08 m. Estas diferencias expresan profundidades en puntos específicos. Para estimar volúmenes, se necesita conocer el área a la que se aplica cada diferencia.

    p.mt-4(data-aos="fade-down") Antes de utilizar las cotas de diseño para estimar el movimiento de tierra, conviene comprobar que la superficie proyectada responda a la pendiente prevista y pueda compararse con las mediciones del terreno. Para ello, se revisa lo siguiente:

    .bg-full-width.bg-banda-2.mt-4.p-5(data-aos="fade-down")
      .row.align-items-center
        .col-lg-5.mb-4.mb-lg-0
          figure
            img(src="@/assets/curso/temas/t2/foto-marco-3.png").w-100
        .col-lg-7
          ul.lista-ul.mb-0
            li
              img.vineta-img(src="@/assets/curso/temas/t2/vineta.svg")
              | Las cotas del terreno natural y las del diseño se expresan en la misma referencia vertical, de modo que sus diferencias representen el corte o el relleno requerido.
            li
              img.vineta-img(src="@/assets/curso/temas/t2/vineta.svg")
              | Las cotas de diseño disminuyen en el sentido previsto para el escurrimiento. Si la pendiente transversal es de 0 %, los puntos de una misma sección perpendicular a ese sentido tienen la misma cota de diseño.
            li
              img.vineta-img(src="@/assets/curso/temas/t2/vineta.svg")
              | Las cotas de entrada y salida son compatibles con las estructuras, los canales o los drenajes con los que se conectará el lote.
            li.mb-0
              img.vineta-img(src="@/assets/curso/temas/t2/vineta.svg")
              | Cada cota de diseño se compara con la cota del terreno natural en la misma posición. Así se evita asignar un corte o un relleno a un punto distinto del que se está evaluando.

    separador

    #t_2_5.titulo-segundo.color-acento-contenido
      h2 2.5. Cortes, rellenos y ajustes

    .row.g-0.mt-4(data-aos="fade-down")
      .col-12
        figure
          img(src="@/assets/curso/temas/t2/banner-2.png").w-100
      .col-12
        .bg-2.p-4
          p.mb-0 El corte corresponde al material que se retira donde el terreno natural está por encima de la superficie de diseño. El relleno corresponde al material que se coloca donde el terreno natural queda por debajo. Los volúmenes se calculan por separado para conocer cuánto se debe excavar y cuánto se debe colocar.

    p.mt-4(data-aos="fade-down") En una cuadrícula, el volumen de cada celda se puede aproximar multiplicando su área por la diferencia media entre las dos superficies, cuando predomina una sola condición en toda la celda. La siguiente tabla aplica ese cálculo a cinco celdas de 20 m × 20 m, cada una con 400 m². Las cotas de la tabla son valores medios de cada celda para este ejemplo:

    .titulo-sexto.color-acento-contenido.mt-4(data-aos="fade-down")
      h5 Tabla 4.
      span Estimación de cortes y rellenos en una cuadrícula

    .tabla-a.tabla--cf11.tabla--6col.color-acento-contenido(data-aos="fade-down")
      table
        thead
          tr
            th Celda
            th Cota media del terreno (m)
            th Cota media de diseño (m)
            th Diferencia (m)
            th Volumen de corte (m³)
            th Volumen de relleno (m³)
        tbody
          tr
            td 1
            td 100,21
            td 100,06
            td +0,15
            td 60
            td —
          tr
            td 2
            td 100,10
            td 100,04
            td +0,06
            td 24
            td —
          tr
            td 3
            td 99,95
            td 100,02
            td −0,07
            td —
            td 28
          tr
            td 4
            td 99,98
            td 100,00
            td −0,02
            td —
            td 8
          tr
            td 5
            td 99,88
            td 99,96
            td −0,08
            td —
            td 32
          tr
            td
              b Total
            td —
            td —
            td —
            td
              b 84
            td
              b 68

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .cajon.color-secundario.p-4
          p.mb-0 Si en una misma celda hay zonas de corte y de relleno, se delimitan ambas y se estiman sus volúmenes por separado. Un promedio único podría compensar las diferencias y ocultar parte del material que debe moverse. En una obra lineal, como un canal, también se puede estimar el volumen de un tramo promediando las áreas de dos secciones transversales consecutivas y multiplicando ese promedio por la distancia horizontal que las separa.

    p.mt-4(data-aos="fade-down") Los 84 m³ de corte y los 68 m³ de relleno describen dos cantidades geométricas. Para saber si el material excavado alcanza para formar el relleno, se comprueba qué parte es aprovechable y cuánto volumen ocupará después de compactarse. Si el movimiento de tierra resulta excesivo, se puede evaluar un cambio en la altura del plano de diseño y recalcular ambos volúmenes. Después del ajuste se comprueba que las pendientes y las cotas de entrada y salida sigan cumpliendo los requisitos de la obra.

    .row.justify-content-center.g-0.mt-4(data-aos="fade-down")
      .col-lg-4
        figure.h-100.mb-0
          img(src="@/assets/curso/temas/t2/ilustracion-2.png").w-100.h-100.object-fit-cover
      .col-lg-6
        .bg-3.p-4.h-100
          .bg-5.px-3.py-1.mb-3
            p.mb-0
              b Ejemplo de una celda con dos condiciones
          p.mb-0 En una misma celda de la cuadrícula, el extremo norte queda por encima de la cota de diseño y el extremo sur, por debajo. Al promediar ambas diferencias, el resultado se acerca a cero y oculta parte del trabajo. La cuadrilla delimita dónde se pasa de corte a relleno y calcula ambos volúmenes por separado.

    separador

    #t_2_6.titulo-segundo.color-acento-contenido
      h2 2.6. Perfiles

    .row.align-items-start.mt-4(data-aos="fade-down")
      .col-lg-8
        .cajon.color-primario.p-4
          p.mb-0 Un perfil topográfico representa cómo varía la cota del terreno a lo largo de una línea. En el eje horizontal se indica la distancia acumulada y en el eje vertical, la cota. Al seguir el eje de un canal, el perfil longitudinal permite comparar el terreno natural con la rasante, que en este caso corresponde a la línea proyectada para el fondo. Los perfiles transversales, tomados de lado a lado, complementan esa lectura al mostrar el ancho y la forma de la excavación.
        p.mt-4.mb-0 La figura 3 muestra el perfil longitudinal de un canal de 400 m. El fondo proyectado parte de la cota 101,20 m y desciende con una pendiente de 0,15 %, equivalente a 0,15 m por cada 100 m de recorrido. A los 200 m ha descendido 0,30 m, por lo que su cota es 100,90 m. Como el terreno natural en ese punto está a 101,35 m, la profundidad de excavación en el eje es de 0,45 m:
      .col-lg-4.mt-4.mt-lg-0
        figure
          img(src="@/assets/curso/temas/t2/foto-marco-4.png").w-100

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Figura 3.
          span Perfil longitudinal del terreno y del fondo proyectado de un canal
        figure
          img(src="@/assets/curso/temas/t2/figura-3.svg" alt="Figura 3 que compara el terreno natural con el fondo proyectado de un canal de 400 m. El fondo desciende de la cota 101,20 m a la cota 100,60 m. A los 200 m, la diferencia entre las dos líneas indica una profundidad de excavación de 0,45 m.").w-100

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-6
        a.anexo.mb-4(:href="obtenerLink('/downloads/Anexo_02_Perfil_longitudinal_del_terreno.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/template/icono-pdf.svg")
          .anexo__texto
            p Anexo. Perfil longitudinal del terreno y del fondo proyectado de un canal

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .row.align-items-center
          .col-auto
            figure
              img(src="@/assets/curso/temas/t2/icono-2.svg" style="width: 84px")
          .col
            p.mb-0 En la salida, la cota proyectada es 100,60 m. Para interpretar correctamente el dibujo, se leen las cotas y las distancias en sus ejes. La diferencia de escala entre ambos puede hacer que la inclinación parezca mayor en el gráfico. Antes de ejecutar la obra, se comprueba que la cota de salida sea compatible con la estructura o el drenaje que recibirá el agua.

    separador

    #t_2_7.titulo-segundo.color-acento-contenido
      h2 2.7. Estimación del trabajo de nivelación a partir de los volúmenes

    p.mt-4(data-aos="fade-down") Los volúmenes de corte y relleno permiten estimar cuánto trabajo se requiere para nivelar un lote. Para convertir esos volúmenes en horas de operación se utiliza un rendimiento compatible con el equipo, el tipo y la humedad del suelo, la distancia de acarreo y las condiciones de maniobra. El volumen y el rendimiento deben expresarse sobre la misma base. Por ejemplo, si el volumen se calculó con el suelo en su posición original, se utiliza un rendimiento expresado en metros cúbicos de suelo en esa misma condición por hora.

    .bloque-texto-g.bloque-texto-g--oscuro.p-4.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t2/foto-3.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 En un ejemplo didáctico, la nivelación de un lote de 12 ha requiere mover 3.600 m³ de corte. Si el conjunto de tractor y niveladora alcanza 90 m³ por hora en las condiciones del lote, el movimiento principal requiere 40 horas. Si se prevén 10 horas adicionales para el afinado de la superficie, el tiempo total estimado es de 50 horas. Con un costo de operación de $180.000 COP por hora, el costo estimado del equipo es de $9.000.000 COP, equivalente a $750.000 COP por hectárea.

    p.mt-4(data-aos="fade-down") Durante la ejecución, las primeras pasadas desplazan la mayor parte del material y el afinado permite acercar la superficie a las cotas de diseño. Al terminar un sector, se toman cotas de comprobación y se comparan con las proyectadas. Si el control identifica un relleno insuficiente o un punto que quedó por encima de la tolerancia, se registra el hallazgo, se corrige el sector y se repite la medición para verificar la mejora.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-5.bloque-reflexion
          .bloque-reflexion__icono
            figure
              img(src="@/assets/curso/temas/t2/icono-3.svg" style="width: 85px")
          .bloque-reflexion__texto.p-4
            p
              b Para reflexionar
            p.mb-0 Conviene preguntarse por qué una diferencia de pocos centímetros en la cota de diseño puede hacer que el agua de riego no llegue al final de un lote arrocero. En terrenos planos, cada centímetro cuenta.

</template>

<script>
export default {
  name: 'Tema2',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
