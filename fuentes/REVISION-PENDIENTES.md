# Revisión — pendientes y decisiones

Lo que no se pudo resolver desde el `.xd`, el PDF y los DOCX, y las decisiones que tomé con su
motivo para que puedan revertirse.

---

## 1. Los dos videos no tienen URL

El artboard `Introduccion` dibuja el marcador azul de 1228x580 con el rótulo **«Espacio para
video»**, y el 5.5 trae otro igual. El DI remite a dos guiones, los dos en `fuentes/`:

- `722105_CF11_Guion_VIdeo_1.docx` — el de la Introducción.
- `722105_CF11_Guion_VIdeo_2.docx` — el del 5.5, «Cómo recuperar una marca de replanteo en campo».

Los dos son el **guion**, no el enlace.

**Qué hice:** dejar en los dos sitios el `iframe` que trae el andamio del cliente.
**Qué falta:** los dos identificadores de YouTube.

> Efecto colateral: `verificar_colores.py` marca `SOBRA #FFA698` en la Introducción y en el
> Tema 5. Son los ~7.700 px² de la miniatura del video del andamio; desaparecen al poner el
> video del curso.

---

## 2. `722105_CF11_CFA_DU.pdf` no está en las fuentes

«Descargar PDF» del menú apunta a `downloads/722105_CF11_CFA_DU.pdf`, que es el componente
formativo en PDF que entrega el cliente. No viene en `fuentes/` ni en `public/downloads/`.

**Qué falta:** el archivo, con ese nombre, en `public/downloads/`.

---

## 3. Las referencias bibliográficas no traen enlace

El `_DI.docx` no tiene ni un solo hipervínculo (comprobado sobre `word/_rels/document.xml.rels`:
cero `Target="http…"`), así que las nueve referencias van con `link: ''` y el componente no
pinta el ancla.

Tres de ellas traen además una nota del instruccional que no forma parte de la cita y que **no
transcribí**: «Ficha bibliográfica» (Casanova Matera), «Consultar las especificaciones RINEX»
(International GNSS Service) y «Consultar documentación en español» (QField).

---

## 4. El `soft-light` del fondo del hero no se aplica

En el artboard `Portada`, la foto del cultivo (`Imagen 44`) lleva `blendMode: soft-light` y
`opacity: 0.41` sobre el verde `#A0E57E`. **El PDF no aplica ese blend**: midiendo las bandas
de cielo y de campo, el píxel del PDF coincide con el render sin el blend
(cielo 185,9/226,4/166,3 contra 187,4/228,4/167,4; campo 125,3/165,9/105,3 contra
125,5/166,5/105,5) y no con el que sí lo aplica (campo 150,1/225,1/115,5).

**Qué hice:** exportar `fondo-banner-principal.png` sin el blend, que es lo que dibuja el PDF.

---

## 5. Marcas de edición y de maquetación en el texto de las fuentes

El DI trae tres restos de edición que **no transcribí literalmente** porque no son contenido:

| Dónde | En el DI | Qué puse |
|---|---|---|
| 2.2 | `se sitúa a \(20 \times 0,38 \div 0,76 = 10\) m de A` | `se sitúa a 20 × 0,38 ÷ 0,76 = 10 m de A` |
| 2.1, paso 2 | `una tolerancia de \(12\sqrt{K}\) mm, donde \(K\) es…` | `una tolerancia de 12√K mm, donde K es…` |
| 4.4 | `registrar observaciones[AFVE26.1] y recuperar` | `registrar observaciones y recuperar` |

Los dos primeros son marcado LaTeX sin convertir; el tercero es la marca de un comentario de
Word. Si el instruccional quiere la fórmula compuesta, hay que decidir cómo se escribe.

---

## 6. Dos componentes que el DI pide y el XD dibuja de otra forma — manda el XD

`docx_comments.py` saca del `_DI.docx` el componente que pide el instruccional para cada
subtema. En dos sitios el artboard dibuja otra cosa y se maquetó **lo que dibuja el XD**:

| Subtema | DI | XD (lo maquetado) |
|---|---|---|
| 1.1 Datos: concepto y tipos | Pestañas | Acordeón de tres ítems con el chevron |
| 1.4 Registros de datos | Slider | Cuatro tarjetas pegadas |
| 4.4 Computación en la nube | Pestañas | Carrusel de tres diapositivas |

---

## 7. Las tres capas del 4.2 llevan un botón que el diseño no define

En el 4.2 el XD dibuja tres tarjetas (imagen + barra `#E8D5D5` con un círculo `#982C03` y el
chevron hacia arriba) y **no dibuja el texto** de cada capa, que sí está en el DI.

**Qué hice:** maquetar las tres tarjetas tal como las dibuja el XD y poner el texto del DI
**debajo de cada una**, visible. El chevron queda como lo pinta el diseño.
**Qué falta decidir:** si esas tarjetas deben ser desplegables (y entonces el texto va dentro),
o si el diseño olvidó dibujar el texto.

---

## 8. Figuras sin variante móvil en el `.xd`

El pasteboard **no trae** versiones móviles de las ocho figuras: lo que hay ahí son los
bocadillos rosas con los textos alternativos y los estados ocultos de los acordeones, los pasos
y los dos carruseles (todos recuperados y usados). Las figuras se entregan en **SVG**, que
escala sin pixelar, y el anexo descargable cubre la lectura en pantalla pequeña.

---

## 9. Dos párrafos rompen más anchos que su columna del XD

`verificar_parrafos.py` deja dos, los dos por geometría de un componente del kit y por debajo
de los 80 px:

- Tema 1, lista del ejemplo del 1.6: el XD la escribe a 396 y en la tarjeta del kit rompe a 628.
- Tema 5, primer ítem de `LineaTiempoD`: el XD lo escribe a 584 y la barra del kit da 712.

---

## 10. Lo que SÍ quedó comprobado con número

- **Cajones:** 5/5, 4/4, 4/4, 2/2 y 3/3 pestañas del XD contra `.cajon` maquetados.
- **Colores:** `comparar_elementos.py` no encuentra **ningún** color del render que no esté en
  el `.xd`, en las cinco pantallas.
- **Fotos:** `verificar_fotos.py` empareja las 63 máscaras de las cinco pantallas con su asset; ninguna foto
  está en el hueco de otra.
- **Iconos:** `verificar_iconos.py` acierta los 31 huecos porta-iconos con 0,86–0,99 de
  correlación y **0 iconos que ganen en más de un hueco**.
- **Móvil 360:** 0 elementos desbordados en las once rutas; 0 bloques `[data-aos]` sin animar.
- **Pegados:** 0 filas que el XD pega y la vista no (`.g-0`).
