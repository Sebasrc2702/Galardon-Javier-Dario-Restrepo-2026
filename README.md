# Galardón de Periodismo Javier Darío Restrepo 2026 — La Constelación Ética

Sitio web institucional y periodístico desarrollado con **Astro** y **Tailwind CSS** para el **Galardón de Periodismo Javier Darío Restrepo 2026 — La Constelación Ética** (conmemoración del **3 de diciembre**), inspirado en la línea informativa y ciudadana de **Sociedad Para Todos** y organizado junto a **DISNNET Agencia de Prensa — Prensa Social**.

> **Lema Oficial:** *«Por información periodística de calidad: El legado se vive, y se cultiva.»*

## Tecnologías

- [Astro 4](https://astro.build/)
- [Tailwind CSS 3](https://tailwindcss.com/) (`@astrojs/tailwind`)
- TypeScript

## Estructura del Proyecto

```text
Galardon-Javier-Dario-Restrepo-2026/
├── public/
│   └── images/
│       ├── galardon-javier-dario-restrepo-2026.jpg      # Gráfica oficial del Galardón 2026 ("El legado se vive, y se cultiva.")
│       ├── archivo-premiacion-javier-dario-restrepo.png # Fotografía histórica del evento de premiación con el maestro Javier Darío Restrepo
│       ├── logo-sociedad-para-todos.jpg                 # Logotipo institucional de Sociedad Para Todos
│       └── logo-concurso-sociedad-para-todos.png        # Logotipo del Concurso de Periodismo y Comunicación Sociedad Para Todos
├── src/
│   ├── components/
│   │   ├── Header.astro                   # Barra institucional superior, logotipos de Sociedad Para Todos y DISNNET, y menú móvil
│   │   ├── HeroBanner.astro               # Cabecera editorial, gráfica oficial protagónica, visor ampliado y lema oficial
│   │   ├── FeaturedReflectionSection.astro # Reflexión destacada del 3 de diciembre de 2026: "Javier Darío Restrepo: la ética como fundamento del periodismo"
│   │   ├── PillarsSection.astro           # Los Tres Pilares del Galardón ("Integridad Periodística")
│   │   ├── GallerySection.astro           # Sección histórica/homenaje con la fotografía de archivo y reseña sobre ética periodística
│   │   ├── EditorialDecalogoSection.astro # Sección conmemorativa "Pasión por la excelencia y periodismo como servicio" y Decálogo del buen periodista
│   │   ├── LegacySection.astro            # Filosofía del reconocimiento, Tribuna Reflexiva y Organizadores/Aliados
│   │   └── Footer.astro                   # Pie de página institucional con logotipos de Sociedad Para Todos y DISNNET
│   ├── layouts/
│   │   └── Layout.astro                   # Plantilla base HTML5, metadatos SEO/OpenGraph y fuentes tipográficas
│   ├── pages/
│   │   └── index.astro                    # Página principal que ensambla todas las secciones modulares
│   └── env.d.ts                           # Definiciones de tipos de entorno de Astro
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
└── package.json
```

## Instalación y Comandos

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Iniciar servidor de desarrollo:**
   ```bash
   npm run dev
   ```

3. **Generar versión de producción (`dist/`):**
   ```bash
   npm run build
   ```

4. **Previsualizar compilación de producción:**
   ```bash
   npm run preview
   ```

## Despliegue

El proyecto genera un sitio estático en `dist/` mediante `npm run build`, listo para desplegarse en plataformas como **Vercel**.
