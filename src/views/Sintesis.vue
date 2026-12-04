<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    p(data-aos="fade-down")
      | El componente formativo parte de los registros de campo del levantamiento topográfico de terrenos agrícolas y explica cómo verificarlos y procesarlos para obtener coordenadas, cotas, pendientes, perfiles, curvas de nivel y volúmenes de corte y relleno. Estos resultados se representan mediante mapas temáticos y planos planimétricos y altimétricos, con apoyo de sistemas de información geográfica y programas de diseño asistido por computador. Para validar el levantamiento, se analizan los errores, se evalúan la precisión y la exactitud de las mediciones y se comparan los resultados con las tolerancias del proyecto. El replanteo permite trasladar al terreno los puntos, los ejes y las cotas del diseño. El informe altimétrico documenta las mediciones, los controles y los productos entregados. A partir de sus hallazgos, se definen acciones de mejora y se verifica su eficacia mediante nuevas comprobaciones.

    figure.mt-4(data-aos="fade-down")
      img(src="@/assets/curso/sintesis.svg" alt="Mapa conceptual que sintetiza el procesamiento, la validación y la mejora del levantamiento topográfico de terrenos agrícolas en cinco temas. Presenta la organización de los datos y registros de campo, el cálculo de cotas, pendientes y volúmenes de corte y relleno, la elaboración e interpretación de mapas y planos, el uso de software topográfico y los controles de calidad del levantamiento. Estos contenidos se relacionan para representar el relieve, verificar la precisión y la exactitud de las mediciones, trasladar el diseño al terreno mediante el replanteo y documentar los hallazgos y las acciones de mejora en el informe altimétrico.").w-100

    .row.justify-content-center.mt-5
      .col-auto
        a.anexo(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/bullets/icono-pdf.svg")
          .anexo__texto
            p Anexo. Síntesis

</template>

<script>
export default {
  name: 'Sintesis',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
