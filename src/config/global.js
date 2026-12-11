export default {
  global: {
    Name: 'Procesamiento, validación y mejora del levantamiento topográfico de terrenos agrícolas',
    Description:
      'El componente formativo aborda el procesamiento de los datos de campo, los cálculos topográficos y el uso de <em>software</em> para elaborar e interpretar mapas y planos. Desarrolla la validación de los resultados mediante el análisis de errores, precisión y exactitud, e incorpora el replanteo, la elaboración del informe altimétrico y la implementación de acciones de mejora.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.png',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.png',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Datos, registros y procesamiento',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Datos: concepto y tipos',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Cartera de campo y formatos de recolección',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Formatos digitales, datos crudos y portales de datos',
            hash: 't_1_3',
          },
          {
            numero: '1.4',
            titulo: 'Registros de datos: concepto, finalidad, tipos y usos',
            hash: 't_1_4',
          },
          {
            numero: '1.5',
            titulo: 'Procesamiento de datos: concepto, objetivo y técnicas',
            hash: 't_1_5',
          },
          {
            numero: '1.6',
            titulo: 'Aplicaciones, usos y cálculos del procesamiento',
            hash: 't_1_6',
          },
          {
            numero: '1.7',
            titulo: 'Control de calidad de los datos en campo',
            hash: 't_1_7',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Cálculos topográficos para terrenos agrícolas',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Cotas y ajustes de nivelación',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Curvas de nivel',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo: 'Centroide y pendientes',
            hash: 't_2_3',
          },
          {
            numero: '2.4',
            titulo: 'Cotas de diseño',
            hash: 't_2_4',
          },
          {
            numero: '2.5',
            titulo: 'Cortes, rellenos y ajustes',
            hash: 't_2_5',
          },
          {
            numero: '2.6',
            titulo: 'Perfiles',
            hash: 't_2_6',
          },
          {
            numero: '2.7',
            titulo:
              'Estimación del trabajo de nivelación a partir de los volúmenes',
            hash: 't_2_7',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Cartografía, planos e interpretación',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo:
              'Cartografía básica: concepto, tipos y elementos de un mapa',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Mapa temático',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo:
              'Planos altimétricos y planimétricos: concepto, tipos y usos',
            hash: 't_3_3',
          },
          {
            numero: '3.4',
            titulo: 'Escalas, simbología y convenciones',
            hash: 't_3_4',
          },
          {
            numero: '3.5',
            titulo: 'Rotulado y doblado de planos',
            hash: 't_3_5',
          },
          {
            numero: '3.6',
            titulo:
              'Interpretación de planos: concepto, finalidad, tipos y aplicaciones',
            hash: 't_3_6',
          },
          {
            numero: '3.7',
            titulo:
              'Modelos digitales del terreno y representación del relieve',
            hash: 't_3_7',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: '<em>software</em> para topografía y agricultura de precisión',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: '<em>software</em>: concepto, características y tipos',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Sistemas de información geográfica',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: '<em>software</em> CAD y de procesamiento topográfico',
            hash: 't_4_3',
          },
          {
            numero: '4.4',
            titulo: 'Computación en la nube, extensiones y aplicaciones',
            hash: 't_4_4',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo: 'Errores, precisión, exactitud, replanteo e informe',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo: 'Errores: concepto, origen y tipos',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo: 'Criterios técnicos, correcciones y procedimientos',
            hash: 't_5_2',
          },
          {
            numero: '5.3',
            titulo: 'Precisión: concepto, características, cálculo y finalidad',
            hash: 't_5_3',
          },
          {
            numero: '5.4',
            titulo: 'Exactitud: concepto, características y apreciación',
            hash: 't_5_4',
          },
          {
            numero: '5.5',
            titulo: 'Replanteo: concepto, características, tipos y métodos',
            hash: 't_5_5',
          },
          {
            numero: '5.6',
            titulo:
              'Informe del levantamiento altimétrico: concepto, normativa de presentación y uso',
            hash: 't_5_6',
          },
          {
            numero: '5.7',
            titulo: 'Acciones de mejora del levantamiento a partir del reporte',
            hash: 't_5_7',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/722105_CF11_CFA_DU.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Acción de mejora',
      significado:
        'medida que se aplica a partir de un hallazgo para corregir su causa o mejorar el procedimiento. Su efecto se verifica mediante un nuevo control.',
    },
    {
      termino: 'Altimetría',
      significado:
        'rama de la topografía que determina y representa las cotas y los desniveles del terreno.',
    },
    {
      termino: 'Banco de Nivel (BM)',
      significado:
        'punto estable de cota conocida o asignada que sirve de referencia para determinar las cotas de otros puntos.',
    },
    {
      termino: 'Cartera de campo',
      significado:
        'registro manual o digital de las observaciones, los puntos medidos y las anotaciones realizadas durante el levantamiento.',
    },
    {
      termino: 'Cota',
      significado:
        'altura de un punto respecto a un plano o superficie de referencia.',
    },
    {
      termino: 'Curva de nivel',
      significado: 'línea que une puntos del terreno que tienen la misma cota.',
    },
    {
      termino: 'Datos crudos',
      significado:
        'observaciones originales registradas en campo antes de los cálculos, ajustes o conversiones del procesamiento.',
    },
    {
      termino: 'Exactitud',
      significado:
        'cercanía de un valor medido al valor verdadero de la magnitud. En la práctica, se aprecia mediante la comparación con una referencia confiable.',
    },
    {
      termino: 'Informe altimétrico',
      significado:
        'documento técnico que presenta las cotas obtenidas, la referencia vertical, el método de trabajo, los controles realizados y los productos entregados.',
    },
    {
      termino: 'Modelo Digital del Terreno (MDT)',
      significado:
        'representación numérica de las cotas del suelo que excluye las alturas de la vegetación y las construcciones.',
    },
    {
      termino: 'Precisión',
      significado:
        'grado de concordancia entre mediciones repetidas de una misma magnitud en condiciones definidas.',
    },
    {
      termino: 'Replanteo',
      significado:
        'traslado al terreno de los puntos, ejes o cotas definidos en un diseño.',
    },
    {
      termino: 'Sistema de Información Geográfica (SIG)',
      significado:
        'herramienta que permite organizar, analizar y representar datos asociados a una ubicación, generalmente mediante capas.',
    },
    {
      termino: 'Tolerancia',
      significado:
        'límite admisible establecido para una diferencia o desviación en un control del levantamiento.',
    },
    {
      termino: 'Trazabilidad',
      significado:
        'posibilidad de seguir un resultado desde el plano o informe hasta la observación original y los cálculos, ajustes y controles que lo respaldan.',
    },
  ],
  referencias: [
    {
      referencia:
        'Casanova Matera, L. (2002). Topografía plana. Universidad de Los Andes.',
      link: '',
    },
    {
      referencia:
        'Instituto Geográfico Agustín Codazzi. (2020, 14 de mayo). Resolución 471 de 2020. Especificaciones técnicas mínimas de los productos de la cartografía básica oficial de Colombia.',
      link: '',
    },
    {
      referencia:
        'Instituto Geográfico Agustín Codazzi. (2021, 16 de junio). Resolución 370 de 2021. Sistema de proyección cartográfica oficial para Colombia.',
      link: '',
    },
    {
      referencia:
        'Instituto Geográfico Agustín Codazzi. (2022, 27 de enero). Resolución 197 de 2022. Modificación de las resoluciones 471 y 529 de 2020 sobre cartografía básica oficial.',
      link: '',
    },
    {
      referencia:
        'Instituto Geográfico Agustín Codazzi. (s. f.). Aplicaciones, herramientas y modelos. Red Geodésica Nacional.',
      link: '',
    },
    {
      referencia: 'International GNSS Service. (s. f.). Formats and standards.',
      link: '',
    },
    {
      referencia:
        'Joint Committee for Guides in Metrology. (2012). Vocabulario internacional de metrología. Conceptos fundamentales y generales, y términos asociados (VIM) (3.ª ed. en español, JCGM 200:2012). Centro Español de Metrología.',
      link: '',
    },
    {
      referencia:
        'QField. (s. f.). Guías de uso. Documentación del ecosistema QField.',
      link: '',
    },
    {
      referencia:
        'QGIS Project. (s. f.). Guía de usuario de QGIS (versión 3.44).',
      link: '',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Diana Rocío Possos Beltrán',
          cargo: 'Responsable de línea de producción',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Álvaro Puentes Molina',
          cargo: 'Instructor técnico',
          centro: 'Centro Agropecuario La Granja - Regional Tolima',
        },
        {
          nombre: 'Andrés Felipe Velandia Espitia',
          cargo: 'Evaluador instruccional',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'DISEÑADOR Y DESARROLLADOR DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'José Jaime Luis Tang Pinzón',
          cargo: 'Diseñador de contenidos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Manuel Felipe Echavarria Orozco',
          cargo: 'Desarrollador <em>full stack</em>',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Ernesto Navarro Jaimes',
          cargo: 'Animador y productor multimedia',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Jorge Eduardo Rueda Peña',
          cargo: 'Evaluador de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Javier Mauricio Oviedo',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
