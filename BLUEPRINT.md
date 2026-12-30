# Blueprint — tiendaGuitarra

## Estado actual

- Demo de catálogo y carrito: aplicación estática en React, TypeScript y Vite, sin API, cuentas ni pagos.
- El catálogo vive en `src/data/db.ts`. `src/App.tsx` conecta el reducer con el catálogo y el encabezado, y persiste el carrito en `localStorage` con la clave `cart`.

## Archivos clave

- `src/reducers/cart-reducer.ts`: carga inicial del carrito, altas, cantidades, bajas y vaciado.
- `test/cart-reducer.test.mjs`: pruebas del reducer real, sin navegador ni dependencias extra.
- `package.json`: comandos de desarrollo (`npm run dev`), compilación (`npm run build`) y pruebas (`npm test`).

## Cambios recientes

- #38939: mapa del proyecto y primera suite unitaria del carrito.

## Decisiones

- `npm test` usa el runner nativo con Node.js 24 o posterior; no agrega dependencias ni modifica la lógica del carrito.
- El carrito admite de 1 a 5 unidades por modelo. Quitar un modelo o vaciar el carrito son acciones separadas.

## Pasos que fallaron

- Antes de #38939 no existía el comando `npm test`, así que no había una comprobación unitaria del carrito.

## Próximos pasos

- Al cambiar las reglas del carrito, actualizar la suite y correr `npm test` antes de entregar.