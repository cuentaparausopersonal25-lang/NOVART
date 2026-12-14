# NOVART — Digital Studio

Sitio institucional de NOVART, desarrollado como **Static Site** con HTML, CSS y JavaScript puro. No requiere Flask, servidor persistente, base de datos ni proceso de build.

## Estructura

```
NOVART/
├── index.html
├── assets/
│   ├── css/styles.css
│   ├── js/main.js
│   └── img/novart-mark.svg
└── README.md
```

## Publicar en Render (gratis)

1. En Render, seleccioná **New + → Static Site**.
2. Conectá este repositorio de GitHub.
3. Branch: `main`.
4. Root Directory: dejar vacío.
5. Build Command: dejar vacío.
6. Publish Directory: `.`.
7. Creá el Static Site.

Cada actualización que subas a la rama `main` se publicará automáticamente. Los Static Sites no se suspenden por inactividad como los servicios web gratuitos.

## Configurar el contacto

Abrí `assets/js/main.js` y completá uno de estos datos:

- `whatsappNumber`: número internacional sin +, espacios ni guiones. Ejemplo: `5491112345678`.
- `email`: correo real de contacto.

No publiques datos de contacto de otra persona sin su autorización.

## Imágenes

Las fotografías de muestra se cargan desde Unsplash mediante URLs externas, por lo que el visitante necesita conexión a Internet para verlas. Los nombres y proyectos del portfolio son conceptos ilustrativos, no clientes reales.

## Antes de ofrecer el sitio a clientes

- Sustituir los datos de contacto.
- Reemplazar los proyectos conceptuales por trabajos reales o mantenerlos claramente identificados como demos.
- Confirmar derechos y licencias de imágenes.
- Verificar el dominio y la disponibilidad de la marca NOVART.
