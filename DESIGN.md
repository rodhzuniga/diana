# Diana · sistema visual

## Dirección
Cremería contemporánea. Referencia física: rótulo rojo de tienda de barrio y fotografía de ingredientes sobre una mesa. Voz cercana, cotidiana, apetecible. Identidad provisional basada en la propuesta del usuario.

## Color
Rojo profundo `oklch(0.465 0.157 16)` para marca y acciones (hover `oklch(0.36 0.124 16)`), tinta `oklch(0.25 0.024 27)` y papel crema cálido `oklch(0.975 0.016 85)`. Rosa pálido `oklch(0.945 0.032 22)` para fondos suaves.

Acentos de mesa: mantequilla `oklch(0.93 0.08 92)` (círculo del hero, degradado de "Somos Diana", marquee y marca del pie), tomate `oklch(0.6 0.18 33)` (subrayado, estrellas, 2.ª sucursal) y albahaca `oklch(0.42 0.08 150)` (3.ª sucursal). Amarillo `oklch(0.88 0.11 87)` reservado al sello y a hovers.

Tintes por categoría: jamones rosa `oklch(0.93 0.05 20)`, cremas mantequilla `oklch(0.95 0.07 92)`, embutidos salmón `oklch(0.91 0.06 42)`. Pie de página en tinta con texto crema. Los tokens viven en `src/styles/global.css` (`:root` y capa `theme`).

## Tipografía
Bricolage Grotesque para titulares, Nunito Sans para lectura y Lobster Two exclusivamente en la marca provisional. Escala fluida, cuerpo de 16–17 px y títulos de hasta 96 px.

## Composición
Portada asimétrica con fotografía en arco, banda de categorías, tres fichas visuales, sección de marca, direcciones explícitas, consulta local y FAQ. Máximo de contenido: 1240 px. Adaptaciones a 1100, 800 y 560 px.

## Interacciones
Enlaces a secciones, menú móvil, detalles nativos, modal nativo con selección de categoría y sucursal, vista previa de mensaje, envío por WhatsApp y copia al portapapeles. Llamada disponible solo para la ubicación con teléfono publicado. Foco visible.

## Movimiento
Entrada escalonada del hero, sello flotante, estrellas que giran o titilan, banda de categorías en marquee, aparición de secciones con `animation-timeline: view()` (sin JS; sin soporte se ven estáticas), elevación en hover de tarjetas. Todo se desactiva con `prefers-reduced-motion`.
