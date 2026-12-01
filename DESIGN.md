# Diana · sistema visual

## Dirección
Cremería contemporánea. Referencia física: rótulo rojo de tienda de barrio y fotografía de ingredientes sobre una mesa. Voz cercana, cotidiana, apetecible. Identidad provisional basada en la propuesta del usuario.

## Color
Cinco valores con un rol cada uno (tokens en `src/styles/global.css`, `:root`):
- Rojo rótulo `oklch(0.465 0.157 16)`: marca y acciones (hover `oklch(0.36 0.124 16)`).
- Leche `oklch(0.99 0.006 15)`: fondo, blanco con un toque rosado.
- Jamón `oklch(0.93 0.04 15)`: segundo color, fondos suaves, círculo del hero y secciones.
- Vino `oklch(0.24 0.045 12)`: tinta, franja superior, banda de categorías y pie.
- Mostaza `oklch(0.84 0.12 88)`: único acento, solo en sello, banda, hovers y destello del mensaje.

Las categorías se distinguen por luminosidad, no por tono: jamones rosa claro, cremas blanco con borde, embutidos rosa fuerte. No se usan tomate, verde ni crema amarillento.

## Tipografía
Bricolage Grotesque para titulares, Nunito Sans para lectura y Lobster Two exclusivamente en la marca provisional. Escala fluida, cuerpo de 16–17 px y títulos de hasta 96 px.

## Composición
Portada asimétrica con fotografía en arco, banda de categorías, tres fichas visuales, sección de marca, direcciones explícitas, consulta local y FAQ. Máximo de contenido: 1240 px. Adaptaciones a 1100, 800 y 560 px.

## Interacciones
Enlaces a secciones, menú móvil, detalles nativos, modal nativo con selección de categoría y sucursal, vista previa de mensaje, envío por WhatsApp y copia al portapapeles. Llamada disponible solo para la ubicación con teléfono publicado. Foco visible.

## Movimiento
Entrada escalonada del hero, sello flotante, estrellas que giran o titilan, banda de categorías en marquee, aparición de secciones con `animation-timeline: view()` (sin JS; sin soporte se ven estáticas), elevación en hover de tarjetas. Todo se desactiva con `prefers-reduced-motion`.
