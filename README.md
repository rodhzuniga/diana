# Cremería Diana

Sitio de presentación y consulta para Cremería Diana, Huatusco, Veracruz. Construido con Astro, TypeScript y CSS moderno. La salida es estática: no necesita un servidor de aplicaciones ni envía datos de clientes.

## Desarrollo

```sh
npm install
npm run dev
```

## Validación y producción

```sh
npm run build
npm run preview
```

La compilación valida TypeScript y genera `dist/` para cualquier hosting estático.

## Contenido

- `src/data/business.ts`: categorías y ubicaciones de referencia.
- `src/pages/index.astro`: contenido, consulta por categoría y sucursal, menú móvil y preguntas frecuentes.
- `src/styles/global.css`: estilos adaptables, tipografía, estados de foco y movimiento reducido.
- `public/images/`: fotografías ilustrativas; no representan productos reales de la empresa.

La nota de investigación proporcionada por el usuario es la fuente. No se incorporan al repositorio sus notas privadas. Las tres direcciones y el teléfono publicado deben validarse con el negocio. No hay horarios, WhatsApp, precios, marcas, servicios ni existencias confirmados. Los botones de Maps realizan búsquedas de las direcciones, no representan pines verificados. El formulario prepara y copia una consulta localmente; no confirma ni transmite pedidos.

Antes de convertir el demo en sitio oficial: sustituir identidad y fotografías por recursos autorizados, confirmar datos por sucursal y retirar `noindex` cuando corresponda.
