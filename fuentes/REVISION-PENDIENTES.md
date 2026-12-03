# Revisión — pendientes y decisiones

Lo que no se pudo resolver desde el `.xd`, el PDF y los DOCX, y las decisiones que tomé con su
motivo para que puedan revertirse.

---

## 1. El video de la Introducción no tiene URL

El artboard `Introduccion` dibuja el marcador azul de 1228x580 con el rótulo **«Espacio para
video»**, y el DI remite a dos guiones que sí están en `fuentes/`:

- `722105_CF11_Guion_VIdeo_1.docx`
- `722105_CF11_Guion_VIdeo_2.docx`

Los dos son el **guion**, no el enlace.

**Qué hice:** dejar el `iframe` que trae el andamio del cliente.
**Qué falta:** el identificador de YouTube del video del componente, y saber dónde va el
segundo guion (el DI sólo menciona un video, en la Introducción).

---

## 2. `722105_CF11_CFA_DU.pdf` no está en las fuentes

«Descargar PDF» del menú apunta a `downloads/722105_CF11_CFA_DU.pdf`, que es el componente
formativo en PDF que entrega el cliente. No viene en `fuentes/` ni en `public/downloads/`.

**Qué falta:** el archivo, con ese nombre, en `public/downloads/`.

---

## 3. Las referencias bibliográficas no traen enlace

El `_DI.docx` no tiene ni un solo hipervínculo (comprobado sobre
`word/_rels/document.xml.rels`: cero `Target="http…"`), así que las nueve referencias van con
`link: ''` y el componente no pinta el ancla.

Tres de ellas traen además una nota del instruccional que no forma parte de la cita y que **no
transcribí**: «Ficha bibliográfica» (Casanova Matera), «Consultar las especificaciones RINEX»
(International GNSS Service) y «Consultar documentación en español» (QField).

---

## 4. El `soft-light` del fondo del hero no se aplica

En el artboard `Portada`, la foto del cultivo (`Imagen 44`) lleva `blendMode: soft-light` y
`opacity: 0.41` sobre el verde `#A0E57E`. **El PDF no aplica ese blend**: midiendo las bandas
de cielo y de campo, el píxel del PDF coincide con el render sin el blend
(cielo 185,9/226,4/166,3 contra 187,4/228,4/167,4; campo 125,3/165,9/105,3 contra
125,5/166,5/105,5) y no con el render que sí lo aplica (campo 150,1/225,1/115,5).

**Qué hice:** exportar `fondo-banner-principal.png` sin el blend, que es lo que dibuja el PDF.
