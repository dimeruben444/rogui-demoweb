# AGENTS.md — Instalaciones Rogi (Landing & Catálogo Técnico)

## 1. Contexto y Objetivo del Proyecto
- **Cliente:** Instalaciones Rogi (Madrid).
- **Naturaleza:** Landing page comercial + escaparate técnico sin pasarela de pago (MVP estático listo para migrar a Django 5.2 LTS si se requiere en fase 2).
- **Prioridad comercial #1:** Captar obras planificadas (aerotermia, calderas, reformas integrales, cambio de bajantes en comunidades, gas) y filtrar urgencias enviando fotos/vídeos por WhatsApp antes de desplazar técnicos.
- **Prioridad comercial #2:** Escaparate de repuestos técnicos profesionales (Giacomini, Greiner, Saunier Duval, reguladores de gas) con consulta directa de stock por WhatsApp/Email (sin carrito ni pagos online).

## 2. Datos Reales del Negocio (Consistencia NAP & SEO/GEO)
- **Nombre comercial:** Instalaciones Rogi (nunca cambiar el nombre de marca por keywords genéricas).
- **Dirección:** Calle Blasa Pérez 8, Local 3, Madrid.
- **Ámbito de servicio:** Comunidad de Madrid.
- **Teléfonos:** `91 471 21 37` (Fijo) | `610 36 78 12` (Móvil / WhatsApp: `https://wa.me/34610367812`).
- **Acreditaciones:** Instalador Autorizado (Gas Natural, Butano, Propano, Gasoil, Calefacción, Aerotermia).
- **SEO & Agentic Optimization:**
  - `<title>`: `Fontanero en Madrid | Instalaciones Rogi — Gas, Calefacción y Reformas`
  - `<h1>`: `Fontanero en Madrid e Instalaciones de Gas, Calefacción y Reformas`
  - Incluir Schema.org JSON-LD (`Plumber` / `HVACBusiness`) y sección FAQ orientada a motores generativos.

## 3. Stack Técnico y Arquitectura de Archivos
- **Frontend:** HTML5 semántico + Bootstrap 5.3 (por CDN) + Sass (`@use` / `@forward`, nunca `@import`) + Vanilla JS (ES6+).
- **Prohibido:** Vite, Webpack, Node bundlers, React/Vue, jQuery, GSAP/ScrollTrigger (usar Vanilla JS + `requestAnimationFrame` para el SVG).
- **Compilación CSS:** Editar únicamente archivos en `scss/`. Compilar hacia `css/main.css` (nunca editar `css/main.css` a mano).
- **Compatibilidad futura Django:** Mantener bloques semánticos limpios (`<header>`, `<main>`, `<footer>`), tarjetas repetitivas idénticas y rutas relativas preparadas para migrar a `{% static %}` y DTL.

## 4. Sistema de Diseño (Regla 60-30-10 y Grid de 8px)
- **60% Fondo principal:** `#F8FAFC` (blanco roto) y `#F1F5F9` (gris suave para diferenciar secciones).
- **30% Color estructural:** `#0F294A` (azul marino profundo del logo) + `#0284C7` (azul agua para el recorrido de tubería).
- **10% Acento y CTAs:** `#B91C1C` (rojo granate corporativo del rótulo).
- **Espaciados:** Múltiplos estrictos de `8px` (`8px`, `16px`, `24px`, `32px`, `48px`, `64px`).
- **Mobile First:** Breakpoints estándar de Bootstrap (`576px`, `768px`, `992px`, `1200px`). Área táctil mínima en botones y enlaces móviles: `44px` de alto.
- **Assets:** Todas las fotografías optimizadas en `.webp` dentro de `assets/images/`. Iconos y tubería en SVG limpio (`assets/svg/` o inline).

## 5. Reglas de Componentes e Interacción
- **Modales:** Prohibido usar `alert()`, `confirm()` o `prompt()` nativos del navegador. Usar siempre el modal HTML/CSS/JS propio (`scss/components/_modal.scss` y `js/modal.js`) con cierre por botón, clic fuera y tecla `Escape`.
- **Animación Tubería (`js/pipe-animation.js`):**
  - Ubicada exclusivamente en la sección **Roadmap de Presupuesto (4 pasos)**.
  - Escritorio (`>= 992px`): Recorrido SVG con codos redondeados de izquierda a derecha que se rellena mediante `stroke-dashoffset` sincronizado con el scroll.
  - Móvil (`< 992px`): Línea vertical continua en el margen izquierdo conectando los 4 pasos apilados.
- **Captación de Personal:** No mezclar ofertas de empleo en los bloques comerciales principales. Incluir únicamente un enlace discreto en el `<footer>` (*"Trabaja con nosotros"*) que abra el modal de candidatura para oficiales.

## 6. Convenciones de Código
- Idioma del contenido web y comentarios de negocio: **Español**.
- Nombres de clases CSS propias siguiendo BEM (`bloque__elemento--modificador`) para no colisionar con utilidades de Bootstrap.
- JavaScript modular sin variables globales sueltas, inicializado desde `js/main.js`.
