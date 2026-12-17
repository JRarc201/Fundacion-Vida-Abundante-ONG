# Fundación Vida Abundante (ONG)

Sitio web estático de la **Fundación para el Desarrollo Integral Vida Abundante**, una organización sin ánimo de lucro (ONG, pluralista e independiente) con sede en **Magangué, Bolívar (Colombia)**.

El proyecto presenta la identidad de la fundación, sus programas sociales, misión/visión, objetivos, principios/valores y canales de contacto, con una página de donaciones.

> Sitio pensado como landing informativa y punto de contacto para aliados, voluntarios y beneficiarios.

## Contenido del sitio

- **Inicio / Hero**: mensaje principal y llamado a la acción ("Quiero donar").
- **Carrusel principal**: galería de imágenes de actividades y programas (autoplay, controles, puntos, barra de progreso, soporte táctil/teclado).
- **Nuestros Programas**: tarjetas interactivas que abren un **modal** con detalle del programa y su galería de imágenes (sin salir de la página).
- **Misión y Visión**.
- **Nuestros Objetivos**: objetivo general y objetivos específicos.
- **Principios y Valores**.
- **Contacto y redes sociales**: teléfonos, correo y enlaces a redes.
- **Ubicación**: Barrio Pastrana, Calle 17 No. 25-14, Magangué, Bolívar.
- **Página de donaciones** (/donaciones/donaciones.html): medios para apoyar la fundación.

## Programas incluidos

1. **Bienestar Integral** – Atención médica, odontológica, pediátrica, nutrición, recreación e intervención psicológica.
2. **Programa de Atención Temprana** – Madres gestantes y lactantes, visitas domiciliarias.
3. **Forjando Principios** – Charlas educativas para la vida.
4. **Desarrollo de Capacidades y Habilidades** – Capacitaciones y cursos para el desarrollo laboral.
5. **Manos que Abrigan** – Ayudas médicas y educativas.
6. **Años que Brillan** – Trabajo con el adulto mayor.

## Tecnologías

- **HTML5** semántico
- **CSS3** (diseño responsive, grid/flex, animaciones)
- **JavaScript** (vanilla) para interacciones
- **Font Awesome** y **Bootstrap Icons** (iconografía)
- **Google Fonts** (Fraunces, Nunito Sans, Poppins, Montserrat, etc.)

No requiere build ni dependencias para ejecutarse: es un sitio estático.

## Estructura del proyecto

`	ext
.
├── index.html                 # Página principal
├── donaciones/
│   └── donaciones.html        # Página de donaciones
├── actividades/               # Páginas de detalle por programa
│   ├── Años que Brillan.html
│   ├── Bienertar Integral.html
│   ├── Desarrollo de Capacidades y Habilidades.html
│   ├── Forjando Principios.html
│   ├── Manos que Abrigan.html
│   └── Programa de atención temprana.html
├── css/                       # Estilos por sección/componente
│   ├── navbar.css
│   ├── header.css
│   ├── carrucel.css
│   ├── actividades.css
│   ├── misionVision.css
│   ├── Cabecera.css
│   ├── valores.css
│   ├── footer.css
│   ├── donaciones.css
│   └── programas.css
├── js/
│   ├── carrucel.js            # Carrusel principal (autoplay, progreso, swipe)
│   ├── navbar.js              # Menú responsive
│   ├── programas-modal.js     # Modal de programas (galería, autoplay, teclado)
│   └── copiar.js
└── images/                    # Recursos gráficos e imágenes (WebP)
`

## Funcionalidades destacadas

- **Carrusel principal** con reproducción automática, barra de progreso, navegación por flechas/puntos, swipe en móvil y soporte de teclado.
- **Modal de programas**: al hacer clic en una card se abre una ficha con galería (transición, autoplay, barra de progreso, miniaturas, flechas, contador). Se cierra con botón, clic fuera o Escape.
- **Diseño responsive** adaptado a escritorio y móvil.
- **Optimización de imágenes**: recursos convertidos a formato **WebP** para reducir peso y mejorar tiempos de carga.
- **Navegación por anclas** dentro de la página principal.

## Ejecución local

Al ser un sitio estático, puedes abrirlo directamente o servirlo con cualquier servidor local.

### Opción 1: abrir el archivo
Abre index.html en el navegador.

### Opción 2: servidor local (recomendado)
Con VS Code, usa la extensión **Live Server** sobre esta carpeta.

O con Node.js instalado:

`ash
npx serve .
`

## Contacto de la fundación

- **Ubicación:** Barrio Pastrana, Calle 17 No. 25-14, Magangué, Bolívar, Colombia
- **Teléfonos:** 322 572 3578 · 300 865 9014
- **Correo:** fvidaabundante7@gmail.com
- **Facebook:** https://www.facebook.com/profile.php?id=100055328342224
- **YouTube:** https://www.youtube.com/@fundacionvidaabundante1322
- **TikTok:** https://www.tiktok.com/@vidaabundante7

## Autor / Desarrollo web

Desarrollado por **Jose Guzman**.

- Portafolio: https://jrarc201.github.io/portfolioByJR/

## Licencia

Este repositorio contiene el sitio web de la Fundación Vida Abundante. El contenido (textos, imágenes, logos y material institucional) pertenece a la fundación y a sus respectivos autores; no se autoriza su reutilización comercial sin permiso.
