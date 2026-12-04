<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    #Actividad
    ActividadController(:cuestionario="cuestionario")

</template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'El terreno en datos: decisiones para el trabajo agrícola.',
      titulo: 'Cuestionario',
      introduccion:
        '<b>Objetivo:</b> validar los resultados de un levantamiento topográfico de terrenos agrícolas mediante el contraste de los datos procesados con los requerimientos técnicos y la normativa aplicable, como base para las acciones de mejora.',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVE A INTENTARLO',
      mensaje_final_aprobado:
        'Ha superado la actividad y demuestra sólidos conocimientos sobre el componente formativo.',
      mensaje_final_reprobado:
        'No ha superado la actividad. Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
      preguntas: [
        {
          id: 1,
          texto:
            'Una cuadrilla consulta una ortoimagen de una campaña anterior para identificar los accesos al lote. ¿Cómo se clasifica esa información en el levantamiento actual?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Dato primario de medición directa.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Registro de control del instrumento.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Dato secundario de una fuente existente.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Resultado del ajuste de coordenadas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los criterios técnicos que permiten interpretar los datos del levantamiento topográfico agrícola, comprobar la calidad de sus resultados y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 2,
          texto:
            'Un técnico necesita compartir observaciones satelitales para que otra persona pueda reprocesar una sesión GNSS. ¿Qué formato corresponde a ese propósito?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'RINEX.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'DXF.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'GeoTIFF.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'GeoPackage.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los criterios técnicos que permiten interpretar los datos del levantamiento topográfico agrícola, comprobar la calidad de sus resultados y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 3,
          texto:
            'Durante la revisión de un archivo de puntos, se confirma que dos códigos se intercambiaron. ¿Qué acción conserva la trazabilidad del cambio?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Se corrigen los códigos en el archivo original y se guarda una nueva exportación.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Se cambian los códigos en el plano y se conserva la lista de puntos sin corregir.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Se eliminan los puntos dudosos y se genera el plano con los registros restantes.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Se conserva el original y se documenta la corrección en una copia de trabajo.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los criterios técnicos que permiten interpretar los datos del levantamiento topográfico agrícola, comprobar la calidad de sus resultados y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 4,
          texto:
            'En una nivelación, el punto de cambio PC-1 se observa desde dos estaciones consecutivas. ¿Cómo se registran esas observaciones?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Se toma una vista atrás desde la primera estación y una vista adelante desde la segunda.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Se toma una vista adelante desde la primera estación y una vista atrás desde la segunda.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Se toma una vista intermedia desde la primera estación y una vista adelante desde la segunda.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Se toman dos vistas intermedias, una desde cada estación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los criterios técnicos que permiten interpretar los datos del levantamiento topográfico agrícola, comprobar la calidad de sus resultados y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 5,
          texto:
            'La cota de un canal baja de 100,42 m en el punto A a 100,12 m en el punto B. La distancia horizontal es de 30 m. ¿Cuál es la pendiente en el sentido de A hacia B?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'A. +1,00 %',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'B. −1,00 %',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'C. −0,10 %',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'D. +0,10 %',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los criterios técnicos que permiten interpretar los datos del levantamiento topográfico agrícola, comprobar la calidad de sus resultados y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 6,
          texto:
            'Dos puntos están separados 20 m en horizontal. La cota de A es 99,60 m y la de B es 100,40 m. Según una interpolación lineal, ¿a qué distancia de A se ubica la cota de 99,80 m?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'A. A 10 m',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'B. A 15 m',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'C. A 20 m',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'D. A 5 m',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los criterios técnicos que permiten interpretar los datos del levantamiento topográfico agrícola, comprobar la calidad de sus resultados y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 7,
          texto:
            'La cota de diseño en el centroide de un lote es 100,00 m. La superficie proyectada desciende 0,10 % hacia el sur. ¿Qué cota corresponde a un punto ubicado 40 m al sur del centroide?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'A. 99,96 m',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'B. 100,04 m',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'C. 99,60 m',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'D. 100,40 m',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los criterios técnicos que permiten interpretar los datos del levantamiento topográfico agrícola, comprobar la calidad de sus resultados y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 8,
          texto:
            'En una celda de 400 m², el terreno natural está en promedio 0,15 m por encima de la superficie de diseño y toda la celda corresponde a corte. ¿Cuál es el volumen estimado?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '60 m³ de relleno.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '6 m³ de corte.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: '60 m³ de corte.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: '6 m³ de relleno.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los criterios técnicos que permiten interpretar los datos del levantamiento topográfico agrícola, comprobar la calidad de sus resultados y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 9,
          texto:
            'El equipo necesita distinguir en un lote los sectores con pendientes menores de 3 %, de 3 % a menos de 7 % y de 7 % o más. ¿Qué producto representa directamente esa información?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Un plano planimétrico de linderos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Un inventario de puntos de control.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Un perfil longitudinal del drenaje.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Un mapa temático de pendientes.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los criterios técnicos que permiten interpretar los datos del levantamiento topográfico agrícola, comprobar la calidad de sus resultados y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 10,
          texto:
            'Se reduce proporcionalmente una copia impresa de un plano junto con su barra de escala. ¿Qué elemento permite medir una distancia en la copia reducida?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La escala numérica de la impresión original.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La equidistancia entre las curvas de nivel.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La escala gráfica de la copia reducida.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'La flecha que indica la orientación del norte.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los criterios técnicos que permiten interpretar los datos del levantamiento topográfico agrícola, comprobar la calidad de sus resultados y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 11,
          texto:
            'Dos copias del mismo plano muestran trazados distintos para un drenaje. ¿Qué debe comprobar la cuadrilla en el rótulo y en el registro de entrega antes del replanteo?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El tamaño del papel y la escala de impresión.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'El número de hoja y la revisión aprobada.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'La fecha de impresión y el tipo de archivo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La orientación del dibujo y la longitud del eje.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los criterios técnicos que permiten interpretar los datos del levantamiento topográfico agrícola, comprobar la calidad de sus resultados y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 12,
          texto:
            'Para analizar el escurrimiento sobre el suelo de un lote con árboles y construcciones, ¿qué representación permite examinar el relieve del terreno sin incorporar la altura de esos elementos?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El modelo digital del terreno.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'El modelo digital de superficie.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La ortoimagen del sector.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El plano de cobertura vegetal.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los criterios técnicos que permiten interpretar los datos del levantamiento topográfico agrícola, comprobar la calidad de sus resultados y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 13,
          texto:
            'Una vez comprobadas las cotas, un técnico necesita dibujar el eje y las secciones de un canal con sus dimensiones de diseño. ¿Qué tipo de software corresponde principalmente a esa tarea?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Diseño asistido por computador.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Captura móvil de observaciones.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Posprocesamiento de observaciones GNSS.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Procesamiento fotogramétrico de imágenes.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los criterios técnicos que permiten interpretar los datos del levantamiento topográfico agrícola, comprobar la calidad de sus resultados y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 14,
          texto:
            'Al importar un CSV en un sistema de información geográfica, los puntos aparecen desplazados con respecto al lindero. ¿Qué se debe comprobar primero?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La escala de impresión y el tamaño de la hoja.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La resolución del modelo y el intervalo de curvas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'El orden de las columnas y el sistema de coordenadas de origen.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'El estilo de los puntos y el orden de las capas en la pantalla.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los criterios técnicos que permiten interpretar los datos del levantamiento topográfico agrícola, comprobar la calidad de sus resultados y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 15,
          texto:
            'Un programa genera un mapa de pendientes en grados y el proyecto clasifica las pendientes en porcentaje. ¿Qué acción permite aplicar correctamente los rangos del proyecto?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Se cambian las etiquetas de la leyenda a porcentaje.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Se convierten los valores de pendiente a porcentaje.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Se reproyecta el mapa a un sistema en metros.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Se ajusta la resolución de las celdas del modelo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los criterios técnicos que permiten interpretar los datos del levantamiento topográfico agrícola, comprobar la calidad de sus resultados y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 16,
          texto:
            'Una cuadrilla debe registrar observaciones en un lote con señal intermitente. ¿Cómo se prepara el proyecto para que la captura pueda continuar en campo?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Se comparte un enlace y se mantienen los mapas en el servidor.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Se exporta un PDF y se conserva el formulario en línea.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Se cargan los mapas en la nube y se activa la sincronización.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Se descargan el proyecto y los mapas para trabajar sin conexión.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los criterios técnicos que permiten interpretar los datos del levantamiento topográfico agrícola, comprobar la calidad de sus resultados y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 17,
          texto:
            'Se comprueba que una cinta tiene una longitud efectiva mayor que la indicada. En condiciones comparables, esa diferencia afecta las distancias medidas en un mismo sentido. ¿Qué tipo de error se identifica?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Error aleatorio de observación.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Equivocación en la transcripción.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Error sistemático de origen instrumental.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Equivocación en la identificación del punto.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los criterios técnicos que permiten interpretar los datos del levantamiento topográfico agrícola, comprobar la calidad de sus resultados y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 18,
          texto:
            'Tres mediciones de una cota están muy próximas entre sí, pero todas quedan alrededor de 30 mm por encima de la referencia conocida. ¿Qué indica la serie?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Alta dispersión y diferencias pequeñas frente a la referencia.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Alta dispersión y diferencias en ambos sentidos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Baja dispersión y coincidencia con la cota de referencia.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Baja dispersión y desplazamiento respecto a la referencia.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los criterios técnicos que permiten interpretar los datos del levantamiento topográfico agrícola, comprobar la calidad de sus resultados y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 19,
          texto:
            'En la instalación de una alcantarilla, la cuadrilla debe ubicar el eje en planta y marcar las cotas del fondo en la entrada y en la salida. ¿Qué tipo de replanteo corresponde?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Replanteo combinado.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Replanteo planimétrico.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Replanteo altimétrico.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Replanteo por alineación horizontal.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los criterios técnicos que permiten interpretar los datos del levantamiento topográfico agrícola, comprobar la calidad de sus resultados y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 20,
          texto:
            'El informe registra un cierre fuera de tolerancia. La cuadrilla identifica la causa y aplica una acción correctiva. ¿Qué evidencia permite cerrar el hallazgo?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La actualización del informe con la fecha de la intervención.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La comprobación de que el nuevo cierre cumple la tolerancia.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'La confirmación de que se utilizó el mismo equipo de campo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'El registro del responsable y de las horas de trabajo adicional.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los criterios técnicos que permiten interpretar los datos del levantamiento topográfico agrícola, comprobar la calidad de sus resultados y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
      ],
    },
  }),
}
</script>

<style lang="sass"></style>
