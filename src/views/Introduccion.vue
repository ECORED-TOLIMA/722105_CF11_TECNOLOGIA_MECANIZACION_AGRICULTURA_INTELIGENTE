<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5

    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span
          i.fas.fa-info
      h1 Introducción

    .row.mt-4(data-aos="fade-down")
      .col-lg-4.mb-4.mb-lg-0
        figure
          img(src="@/assets/curso/temas/intro/1.png").w-100
      .col-lg-8
        p Después de medir un lote para nivelar un cultivo de arroz, levantar el perfil de una acequia o estudiar el drenaje de una ladera, es necesario comprobar que las observaciones permitan representar el terreno. Una cota asociada al punto equivocado, una lectura sin registrar o una diferencia en la referencia de altura pueden cambiar la interpretación del relieve y afectar las decisiones sobre la obra.
        .cajon.color-secundario.p-4.mt-4
          p.mb-0 En este componente formativo se estudiará cómo organizar la cartera de campo y los archivos digitales, calcular cotas, pendientes y volúmenes de corte y relleno, y representar el terreno mediante perfiles y curvas de nivel. También se abordará el uso de herramientas cartográficas y de #[em software] topográfico para elaborar e interpretar planos altimétricos y planimétricos.
        p.mt-4.mb-0 Para validar el levantamiento, se revisarán los errores, la precisión y la exactitud de los resultados frente a los requerimientos técnicos y la normativa aplicable. También se estudiará el replanteo para trasladar al terreno los puntos, las líneas y las cotas de un diseño. Finalmente, se elaborará el informe altimétrico y se utilizarán sus hallazgos para implementar acciones de mejora y comprobar su efecto en la calidad del levantamiento.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.r-18.px-4.py-1.text-center
          p.mb-0 Para complementar la comprensión de los temas abordados, se recomienda consultar el video que acompaña este componente:

    figure.mt-4(data-aos="fade-down")
      .video
        iframe(width="560" height="315" src="https://www.youtube.com/embed/onvqNH2Bq6Y?si=64UGhle0gPo4ler8" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)

</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
