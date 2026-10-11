
"use strict";

/*
 * DEV REFERENCE
 * Temario de HTML y HTML5
 *
 * Cada apartado contiene explicaciones, listas y ejemplos.
 * Este archivo proporciona los datos a app.js.
 */

window.DEV_REFERENCE_TOPICS = window.DEV_REFERENCE_TOPICS || {};

window.DEV_REFERENCE_TOPICS.html = {
    id: "html",
    title: "HTML y HTML5",
    category: "DESARROLLO WEB",
    description:
        "Referencia de HTML: estructura de documentos, etiquetas, atributos, formularios, semántica, multimedia, accesibilidad y buenas prácticas.",

    sections: [

        // 1. Fundamentos

        {
            id: "html-fundamentos",
            title: "1. Fundamentos de HTML",

            paragraphs: [
                "HTML (HyperText Markup Language) es el lenguaje de marcado utilizado para definir la estructura y el contenido de las páginas web.",
                "HTML organiza el contenido mediante elementos. CSS controla su presentación visual y JavaScript permite añadir comportamiento e interactividad.",
                "HTML5 introdujo importantes mejoras en semántica, formularios y multimedia. Actualmente, HTML evoluciona como un estándar vivo, no como una versión aislada que deba sustituirse por HTML6."
            ],

            subsections: [
                {
                    title: "Documento HTML básico",

                    code: '<!DOCTYPE html>\n<html lang="es">\n<head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>Mi página</title>\n</head>\n<body>\n    <h1>Hola, mundo</h1>\n    <p>Mi primera página web.</p>\n</body>\n</html>',

                    paragraphs: [
                        "<!DOCTYPE html> indica que el documento utiliza HTML moderno.",
                        "<html lang=\"es\"> es el elemento raíz y declara el idioma principal.",
                        "<head> contiene metadatos, el título y referencias a recursos.",
                        "<body> contiene el contenido que forma parte de la página.",
                        "UTF-8 permite representar correctamente caracteres como ñ, tildes y otros símbolos."
                    ]
                },

                {
                    title: "Etiquetas, elementos y atributos",

                    code: '<p class="introduccion">Hola, mundo</p>\n<img src="imagenes/foto.jpg" alt="Descripción de la fotografía">',

                    paragraphs: [
                        "Una etiqueta es la marca escrita entre los signos < y >. Un elemento incluye la etiqueta de apertura, su contenido y, cuando corresponde, la etiqueta de cierre.",
                        "Los atributos proporcionan información adicional al elemento. En el ejemplo, class identifica una clase CSS y src indica la ubicación de la imagen.",
                        "Algunos elementos son vacíos y no tienen etiqueta de cierre, como img, br, hr, meta, link y input."
                    ]
                },

                {
                    title: "Comentarios y anidamiento",

                    code: '<!-- Este es un comentario -->\n<section>\n    <h2>Presentación</h2>\n    <p>Contenido de la sección.</p>\n</section>',

                    paragraphs: [
                        "Los comentarios permiten documentar el HTML y no se muestran como contenido normal de la página.",
                        "Los elementos deben anidarse correctamente: el último elemento abierto debe cerrarse primero cuando requiere cierre.",
                        "Escribir HTML ordenado facilita la lectura, la depuración y el mantenimiento."
                    ]
                }
            ]
        },


        // 2. Texto

        {
            id: "html-texto",
            title: "2. Texto y contenido",

            paragraphs: [
                "HTML dispone de elementos para organizar títulos, párrafos, citas, fragmentos de código y otros tipos de contenido textual."
            ],

            subsections: [
                {
                    title: "Títulos y párrafos",

                    code: '<h1>Título principal</h1>\n<h2>Sección</h2>\n<h3>Subsección</h3>\n<p>Este es un párrafo.</p>\n<br>\n<hr>',

                    paragraphs: [
                        "Los encabezados van de h1 a h6. Deben representar la jerarquía del contenido, no utilizarse únicamente para cambiar el tamaño de la letra.",
                        "p representa un párrafo, br introduce un salto de línea y hr representa una separación temática.",
                        "No conviene utilizar múltiples br para crear espacios visuales: para ello se utiliza CSS."
                    ]
                },

                {
                    title: "Énfasis y formato semántico",

                    code: '<strong>Importante</strong>\n<em>Énfasis</em>\n<mark>Texto resaltado</mark>\n<small>Texto secundario</small>\n<del>Texto eliminado</del>\n<ins>Texto añadido</ins>\n<sub>Subíndice</sub>\n<sup>Superíndice</sup>\n<code>console.log()</code>\n<pre>Texto preformateado</pre>',

                    paragraphs: [
                        "strong indica importancia; em aporta énfasis; mark resalta un fragmento relevante.",
                        "b e i pueden utilizarse cuando se necesita llamar la atención o representar una voz alternativa sin añadir necesariamente importancia o énfasis semántico.",
                        "u representa una anotación no textual; small, contenido secundario; del e ins, contenido eliminado o insertado.",
                        "sub y sup representan subíndices y superíndices. code identifica código y pre conserva los espacios y saltos de línea."
                    ]
                },

                {
                    title: "Citas, abreviaturas y fechas",

                    code: '<abbr title="HyperText Markup Language">HTML</abbr>\n<q>Una cita breve</q>\n<blockquote cite="https://example.com">\n    Una cita extensa.\n</blockquote>\n<cite>Nombre de la obra</cite>\n<time datetime="2026-10-11">11 de octubre de 2026</time>',

                    paragraphs: [
                        "abbr permite proporcionar el significado de una abreviatura mediante title.",
                        "q representa una cita breve y blockquote una cita extensa.",
                        "cite identifica el título de una obra citada.",
                        "time representa una fecha u hora; datetime proporciona su valor legible por máquinas."
                    ]
                },

                {
                    title: "Contenedores genéricos",

                    code: '<div class="tarjeta">\n    <h2>Tarjeta</h2>\n    <p>Contenido del bloque.</p>\n</div>\n\n<p>Texto con una <span class="destacado">palabra destacada</span>.</p>',

                    paragraphs: [
                        "div es un contenedor genérico de bloque y span es un contenedor genérico en línea.",
                        "Conviene utilizar elementos semánticos cuando describan mejor el contenido. No es recomendable construir toda una página únicamente con div."
                    ]
                }
            ]
        },


        // 3. Enlaces e imágenes

        {
            id: "html-enlaces-imagenes",
            title: "3. Enlaces, imágenes y rutas",

            subsections: [
                {
                    title: "Enlaces",

                    code: '<a href="https://example.com">Sitio externo</a>\n<a href="contacto.html">Página interna</a>\n<a href="#contacto">Ir a contacto</a>\n<a href="mailto:correo@example.com">Enviar correo</a>\n<a href="tel:+34123456789">Llamar</a>\n\n<a href="https://example.com" target="_blank" rel="noopener noreferrer">\n    Abrir en otra pestaña\n</a>',

                    paragraphs: [
                        "href especifica el destino del enlace.",
                        "Una URL absoluta incluye la dirección completa. Una ruta relativa se interpreta respecto a la ubicación del documento o a la base configurada.",
                        "Un fragmento como #contacto apunta a un elemento que tenga id=\"contacto\".",
                        "target=\"_blank\" abre normalmente una pestaña nueva. rel=\"noopener\" impide que la página abierta controle la ventana de origen; noreferrer también omite información de referencia.",
                        "Los enlaces deben tener un texto descriptivo que permita entender su destino."
                    ]
                },

                {
                    title: "Imágenes",

                    code: '<img\n    src="imagenes/paisaje.jpg"\n    alt="Montañas junto a un lago"\n    width="800"\n    height="500"\n    loading="lazy"\n>',

                    paragraphs: [
                        "src indica el archivo y alt proporciona una alternativa textual.",
                        "Si la imagen aporta información, alt debe describirla. Si es puramente decorativa y no aporta información, se utiliza alt=\"\".",
                        "Indicar width y height ayuda al navegador a reservar espacio y reducir cambios inesperados del diseño.",
                        "loading=\"lazy\" permite aplazar la carga de imágenes que no están cerca de la zona visible. No suele ser conveniente para la imagen principal visible al abrir la página."
                    ]
                },

                {
                    title: "Imágenes adaptables",

                    code: '<picture>\n    <source\n        media="(min-width: 800px)"\n        srcset="imagenes/paisaje-grande.jpg"\n    >\n    <img\n        src="imagenes/paisaje-pequeno.jpg"\n        alt="Paisaje de montaña"\n        width="800"\n        height="500"\n    >\n</picture>',

                    paragraphs: [
                        "picture permite ofrecer diferentes recursos según las condiciones del navegador o del dispositivo.",
                        "source define recursos alternativos. El elemento img es obligatorio como alternativa y aporta el texto alternativo.",
                        "srcset y sizes también permiten seleccionar imágenes según la resolución y el tamaño de visualización."
                    ]
                },

                {
                    title: "Rutas de archivos",

                    code: '<!-- Archivo en la misma carpeta -->\n<a href="contacto.html">Contacto</a>\n\n<!-- Dentro de una carpeta -->\n<img src="imagenes/logo.png" alt="Logotipo">\n\n<!-- Subir un nivel -->\n<a href="../index.html">Inicio</a>\n\n<!-- Desde la raíz del sitio -->\n<a href="/contacto.html">Contacto</a>',

                    paragraphs: [
                        "Una ruta relativa como imagenes/logo.png depende de la ubicación del documento.",
                        "../ sube un nivel de directorio. Una ruta que comienza por / parte de la raíz del sitio.",
                        "Las rutas deben respetar los nombres reales de los archivos y carpetas."
                    ]
                }
            ]
        },


        // 4. Listas y tablas

        {
            id: "html-listas-tablas",
            title: "4. Listas y tablas",

            subsections: [
                {
                    title: "Listas",

                    code: '<ul>\n    <li>HTML</li>\n    <li>CSS</li>\n</ul>\n\n<ol>\n    <li>Crear el archivo</li>\n    <li>Escribir el código</li>\n</ol>\n\n<dl>\n    <dt>HTML</dt>\n    <dd>Lenguaje de marcado.</dd>\n</dl>',

                    paragraphs: [
                        "ul representa una lista sin orden específico y ol una lista ordenada.",
                        "Cada elemento de una lista ul u ol se representa mediante li.",
                        "dl representa una lista de descripciones; dt identifica el término y dd su descripción."
                    ]
                },

                {
                    title: "Tablas",

                    code: '<table>\n    <caption>Calificaciones</caption>\n    <thead>\n        <tr>\n            <th scope="col">Asignatura</th>\n            <th scope="col">Nota</th>\n        </tr>\n    </thead>\n    <tbody>\n        <tr>\n            <td>HTML</td>\n            <td>9</td>\n        </tr>\n    </tbody>\n</table>',

                    paragraphs: [
                        "table representa datos tabulares; caption proporciona el título de la tabla.",
                        "thead, tbody y tfoot agrupan la cabecera, el cuerpo y el pie. tr representa una fila, th una celda de encabezado y td una celda de datos.",
                        "scope=\"col\" identifica un encabezado de columna y scope=\"row\" uno de fila.",
                        "colspan permite que una celda abarque varias columnas y rowspan varias filas.",
                        "Las tablas deben utilizarse para datos tabulares, no para maquetar toda la página."
                    ]
                }
            ]
        },


        // 5. Formularios

        {
            id: "html-formularios",
            title: "5. Formularios",

            paragraphs: [
                "Los formularios permiten recopilar información del usuario. HTML proporciona controles y validaciones básicas, pero el servidor debe comprobar los datos antes de utilizarlos."
            ],

            subsections: [
                {
                    title: "Estructura y etiquetas",

                    code: '<form action="/registro" method="post">\n    <label for="nombre">Nombre:</label>\n    <input\n        type="text"\n        id="nombre"\n        name="nombre"\n        required\n    >\n\n    <button type="submit">Enviar</button>\n</form>',

                    paragraphs: [
                        "form agrupa los controles. action indica el destino y method el método HTTP.",
                        "label asocia una etiqueta descriptiva a un control mediante for e id.",
                        "name es el nombre utilizado para identificar el dato enviado. id identifica el elemento en el documento.",
                        "required indica que el control debe tener un valor antes de enviar el formulario."
                    ]
                },

                {
                    title: "GET y POST",

                    code: '<form action="/buscar" method="get">\n    <input type="search" name="q">\n    <button type="submit">Buscar</button>\n</form>\n\n<form action="/registro" method="post">\n    <input type="text" name="usuario">\n    <button type="submit">Registrar</button>\n</form>',

                    paragraphs: [
                        "GET suele utilizarse para consultar recursos. Los datos se incorporan normalmente a la URL y pueden quedar en el historial o los registros.",
                        "POST envía los datos en el cuerpo de la petición. No proporciona cifrado por sí mismo: para proteger el tráfico se necesita HTTPS.",
                        "Para subir archivos se utiliza normalmente method=\"post\" y enctype=\"multipart/form-data\"."
                    ]
                },

                {
                    title: "Tipos de input",

                    code: '<input type="text" name="nombre">\n<input type="password" name="clave">\n<input type="email" name="correo">\n<input type="number" name="edad" min="0" max="120">\n<input type="tel" name="telefono">\n<input type="url" name="web">\n<input type="search" name="q">\n<input type="date" name="fecha">\n<input type="time" name="hora">\n<input type="datetime-local" name="fechaHora">\n<input type="month" name="mes">\n<input type="week" name="semana">\n<input type="checkbox" name="acepta">\n<input type="radio" name="opcion" value="a">\n<input type="file" name="archivo">\n<input type="color" name="color">\n<input type="range" name="nivel" min="0" max="100">\n<input type="hidden" name="referencia" value="123">',

                    paragraphs: [
                        "Cada type adapta el control al tipo de dato esperado. El comportamiento y la presentación pueden variar según el navegador.",
                        "Los campos radio que pertenecen al mismo grupo comparten el mismo atributo name.",
                        "checkbox permite seleccionar una opción independiente. file permite seleccionar archivos.",
                        "hidden contiene un valor no visible en el formulario, pero no es un mecanismo de seguridad: el usuario puede modificarlo."
                    ]
                },

                {
                    title: "Atributos de validación",

                    code: '<input type="text" required>\n<input type="text" minlength="3" maxlength="30">\n<input type="number" min="1" max="10" step="1">\n<input type="text" pattern="[A-Za-z]+">\n<input type="email" autocomplete="email">\n<input type="text" placeholder="Escribe tu nombre">\n<input type="text" readonly>\n<input type="text" disabled>',

                    paragraphs: [
                        "required exige un valor; minlength y maxlength establecen longitudes; min y max limitan valores; step establece incrementos permitidos.",
                        "pattern permite definir un patrón de validación mediante una expresión regular.",
                        "placeholder ofrece una indicación, pero no sustituye a label.",
                        "readonly impide editar un campo, pero su valor puede enviarse. disabled desactiva el control y normalmente no se envía.",
                        "La validación del navegador mejora la experiencia, pero nunca sustituye la validación del servidor."
                    ]
                },

                {
                    title: "Otros controles",

                    code: '<label for="pais">País:</label>\n<select id="pais" name="pais">\n    <option value="">Selecciona</option>\n    <option value="es">España</option>\n    <option value="fr">Francia</option>\n</select>\n\n<label for="mensaje">Mensaje:</label>\n<textarea id="mensaje" name="mensaje" rows="4"></textarea>\n\n<fieldset>\n    <legend>Datos de contacto</legend>\n    <input type="email" name="correo">\n</fieldset>',

                    paragraphs: [
                        "select permite elegir opciones; option define cada opción y optgroup agrupa opciones relacionadas.",
                        "textarea permite introducir texto de varias líneas.",
                        "fieldset agrupa controles relacionados y legend proporciona el título del grupo.",
                        "button permite crear botones. type=\"submit\" envía el formulario, type=\"reset\" restablece los controles y type=\"button\" no envía el formulario por defecto."
                    ]
                }
            ]
        },


        // 6. HTML semántico

        {
            id: "html-semantica",
            title: "6. HTML semántico",

            paragraphs: [
                "El HTML semántico utiliza elementos cuyo nombre expresa la función del contenido. Mejora la comprensión del documento, la accesibilidad y el mantenimiento."
            ],

            subsections: [
                {
                    title: "Estructura semántica",

                    code: '<header>\n    <h1>Mi sitio</h1>\n</header>\n\n<nav aria-label="Principal">\n    <a href="/">Inicio</a>\n</nav>\n\n<main>\n    <article>\n        <h2>Artículo</h2>\n        <p>Contenido principal.</p>\n    </article>\n\n    <aside>Información complementaria</aside>\n</main>\n\n<footer>Pie de página</footer>',

                    paragraphs: [
                        "header representa contenido introductorio; nav agrupa enlaces de navegación; main identifica el contenido principal.",
                        "article representa contenido autónomo que puede tener sentido por sí mismo.",
                        "section agrupa contenido relacionado y suele tener un encabezado.",
                        "aside representa contenido complementario y footer el pie de una página o sección.",
                        "figure agrupa contenido ilustrativo y figcaption proporciona su descripción o título. address representa información de contacto relacionada con su contexto."
                    ]
                },

                {
                    title: "Elegir el contenedor adecuado",

                    code: '<section>\n    <h2>Noticias</h2>\n    <article>\n        <h3>Noticia independiente</h3>\n        <p>Contenido de la noticia.</p>\n    </article>\n</section>\n\n<div class="contenedor-visual">\n    Contenedor sin significado semántico propio\n</div>',

                    paragraphs: [
                        "section agrupa contenido temáticamente relacionado.",
                        "article representa una unidad de contenido autónoma.",
                        "div se utiliza cuando no existe un elemento semántico más adecuado.",
                        "Estos elementos no son intercambiables en todos los contextos: debe elegirse el que mejor describa el contenido."
                    ]
                },

                {
                    title: "Elementos interactivos y auxiliares",

                    code: '<details>\n    <summary>Más información</summary>\n    <p>Contenido desplegable.</p>\n</details>\n\n<dialog id="ventana">\n    <p>Contenido del diálogo</p>\n    <button type="button" onclick="this.closest(\'dialog\').close()">Cerrar</button>\n</dialog>\n\n<template id="plantilla">\n    <p>Contenido que JavaScript puede reutilizar.</p>\n</template>\n\n<data value="123">Producto</data>\n<output name="resultado">0</output>',

                    paragraphs: [
                        "details y summary crean un bloque desplegable nativo.",
                        "dialog representa un cuadro de diálogo. JavaScript puede abrirlo mediante show() o showModal() y cerrarlo con close().",
                        "template contiene contenido que no se muestra como contenido normal hasta que se utiliza mediante JavaScript.",
                        "data asocia un valor legible por máquinas con un texto. output representa el resultado de un cálculo o una acción."
                    ]
                }
            ]
        },


        // 7. Multimedia y contenido embebido

        {
            id: "html-multimedia",
            title: "7. Multimedia y contenido embebido",

            subsections: [
                {
                    title: "Audio y vídeo",

                    code: '<audio controls preload="metadata">\n    <source src="media/audio.mp3" type="audio/mpeg">\n    Tu navegador no puede reproducir este audio.\n</audio>\n\n<video controls width="640" preload="metadata" poster="media/portada.jpg">\n    <source src="media/video.mp4" type="video/mp4">\n    <track src="media/subtitulos.vtt" kind="subtitles" srclang="es" label="Español">\n    Tu navegador no puede reproducir este vídeo.\n</video>',

                    paragraphs: [
                        "audio y video permiten incorporar contenido multimedia sin depender necesariamente de complementos externos.",
                        "controls muestra los controles del reproductor. preload indica una preferencia de precarga; metadata solicita principalmente metadatos.",
                        "autoplay solicita reproducción automática, pero los navegadores pueden bloquearla. muted inicia el contenido sin sonido y loop permite repetirlo.",
                        "poster especifica una imagen previa del vídeo. playsinline permite reproducción integrada en los navegadores que lo admiten.",
                        "track permite incorporar subtítulos u otras pistas de texto. Los archivos de subtítulos WebVTT suelen utilizar la extensión .vtt."
                    ]
                },

                {
                    title: "Contenido externo con iframe",

                    code: '<iframe\n    src="https://example.com"\n    title="Contenido externo"\n    width="600"\n    height="400"\n    loading="lazy"\n    sandbox\n></iframe>',

                    paragraphs: [
                        "iframe incorpora otro documento dentro de la página.",
                        "title debe describir el contenido incrustado para facilitar la navegación accesible.",
                        "sandbox restringe determinadas capacidades del documento incrustado. Los permisos adicionales deben habilitarse únicamente cuando sean necesarios.",
                        "No todos los sitios permiten ser incrustados. La política del servidor de destino puede impedirlo."
                    ]
                }
            ]
        },


        // 8. SVG y canvas

        {
            id: "html-svg-canvas",
            title: "8. SVG y canvas",

            subsections: [
                {
                    title: "SVG",

                    code: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="Cuadrado azul">\n    <rect x="10" y="10" width="80" height="80" fill="#4f83cc" />\n</svg>',

                    paragraphs: [
                        "SVG permite crear gráficos vectoriales que mantienen su nitidez al cambiar de tamaño.",
                        "Entre sus elementos habituales están svg, rect, circle, ellipse, line, polygon, path y text.",
                        "Los gráficos SVG pueden incorporarse como archivos externos o directamente en el documento HTML.",
                        "Los gráficos que transmiten información necesitan una alternativa accesible adecuada."
                    ]
                },

                {
                    title: "Canvas",

                    code: '<canvas id="lienzo" width="300" height="150">\n    Tu navegador no admite canvas.\n</canvas>\n\n<script>\n    const canvas = document.getElementById("lienzo");\n    const ctx = canvas.getContext("2d");\n\n    ctx.fillStyle = "#4f83cc";\n    ctx.fillRect(20, 20, 100, 60);\n</script>',

                    paragraphs: [
                        "canvas proporciona una superficie de dibujo que se controla mediante JavaScript.",
                        "getContext(\"2d\") obtiene el contexto de dibujo bidimensional.",
                        "A diferencia de SVG, los dibujos de canvas no se representan automáticamente como elementos individuales del DOM. Para contenido gráfico complejo es importante proporcionar alternativas accesibles."
                    ]
                }
            ]
        },


        // 9. Metadatos y recursos

        {
            id: "html-metadatos",
            title: "9. Metadatos y carga de recursos",

            subsections: [
                {
                    title: "Metadatos habituales",

                    code: '<head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <meta name="description" content="Descripción de la página">\n    <meta name="author" content="Autor">\n    <meta name="theme-color" content="#101216">\n    <title>Mi página</title>\n</head>',

                    paragraphs: [
                        "charset declara la codificación de caracteres.",
                        "viewport ayuda a adaptar el ancho del documento a la pantalla del dispositivo.",
                        "description proporciona una descripción de la página que puede utilizarse en resultados de búsqueda.",
                        "title define el título del documento mostrado normalmente en la pestaña del navegador.",
                        "theme-color sugiere un color para determinados elementos de la interfaz del navegador."
                    ]
                },

                {
                    title: "CSS, JavaScript y favicon",

                    code: '<link rel="icon" href="imagenes/favicon.ico">\n<link rel="stylesheet" href="css/styles.css">\n\n<style>\n    p { color: navy; }\n</style>\n\n<script src="js/app.js" defer></script>\n<script type="module" src="js/modulo.js"></script>',

                    paragraphs: [
                        "link permite relacionar el documento con recursos externos, como hojas CSS y favicons.",
                        "style contiene reglas CSS directamente en el documento.",
                        "script incorpora o define código JavaScript.",
                        "defer descarga el script externo y lo ejecuta después de analizar el documento HTML, conservando el orden entre scripts defer clásicos.",
                        "async ejecuta un script cuando está disponible, sin garantizar el orden respecto a otros scripts async.",
                        "type=\"module\" permite utilizar módulos JavaScript y tiene un comportamiento de carga diferida por defecto."
                    ]
                },

                {
                    title: "Open Graph y SEO básico",

                    code: '<meta property="og:title" content="Mi página">\n<meta property="og:description" content="Descripción de la página">\n<meta property="og:type" content="website">\n<meta property="og:url" content="https://example.com/">\n<meta property="og:image" content="https://example.com/imagen.jpg">',

                    paragraphs: [
                        "Open Graph permite proporcionar metadatos que algunos servicios utilizan al generar vistas previas al compartir enlaces.",
                        "Un título claro, una descripción útil, encabezados coherentes y enlaces descriptivos contribuyen a la calidad y comprensión de una página.",
                        "Ninguna etiqueta HTML garantiza por sí sola una posición concreta en los resultados de búsqueda."
                    ]
                }
            ]
        },


        // 10. Atributos globales

        {
            id: "html-atributos",
            title: "10. Atributos globales",

            subsections: [
                {
                    title: "Atributos comunes",

                    code: '<p id="introduccion" class="texto destacado">\n    Texto de ejemplo\n</p>\n\n<p lang="en" dir="ltr">Hello world</p>\n\n<div hidden>Contenido oculto</div>\n<div contenteditable="true">Texto editable</div>\n<div data-usuario-id="25">Usuario</div>\n<button type="button" title="Guardar">Guardar</button>',

                    paragraphs: [
                        "id identifica un elemento de forma única dentro del documento.",
                        "class permite asignar una o varias clases a un elemento.",
                        "style aplica CSS en línea; title proporciona información adicional.",
                        "lang declara el idioma y dir indica la dirección del texto.",
                        "hidden oculta contenido; contenteditable permite editarlo en el navegador.",
                        "data-* permite guardar datos personalizados en atributos HTML.",
                        "tabindex influye en la navegación mediante teclado. Conviene evitar valores positivos innecesarios.",
                        "spellcheck solicita comprobar la ortografía en los elementos compatibles.",
                        "draggable controla la posibilidad de arrastrar determinados elementos.",
                        "autofocus solicita que un control reciba el foco inicial. Debe usarse con criterio.",
                        "inert hace que una región no sea interactiva ni forme parte del orden normal de navegación y del árbol de accesibilidad."
                    ]
                },

                {
                    title: "Leer atributos data-* con JavaScript",

                    code: '<button id="boton" data-usuario-id="25">\n    Ver usuario\n</button>\n\n<script>\n    const boton = document.getElementById("boton");\n\n    console.log(boton.dataset.usuarioId);\n</script>',

                    paragraphs: [
                        "Los atributos data-* se pueden consultar mediante la propiedad dataset.",
                        "data-usuario-id se convierte en dataset.usuarioId.",
                        "Los valores de dataset son cadenas de texto. Si se necesita un número u otro tipo, debe convertirse explícitamente."
                    ]
                }
            ]
        },


        // 11. Entidades y caracteres

        {
            id: "html-entidades",
            title: "11. Entidades HTML",

            paragraphs: [
                "Las referencias de caracteres permiten representar determinados caracteres mediante nombres o códigos numéricos."
            ],

            subsections: [
                {
                    title: "Referencias habituales",

                    code: '&lt;       <!-- < -->\n&gt;       <!-- > -->\n&amp;      <!-- & -->\n&quot;     <!-- comillas dobles -->\n&apos;     <!-- apóstrofo -->\n&nbsp;     <!-- espacio no separable -->\n&copy;     <!-- © -->\n&reg;      <!-- ® -->\n&euro;     <!-- € -->\n&mdash;    <!-- — -->\n&hellip;   <!-- … -->',

                    paragraphs: [
                        "Las referencias con nombre comienzan por & y terminan normalmente en punto y coma.",
                        "También existen referencias numéricas decimales y hexadecimales.",
                        "En documentos correctamente codificados en UTF-8, muchos caracteres pueden escribirse directamente. Las referencias siguen siendo útiles cuando se necesita representar caracteres con significado especial en HTML."
                    ]
                }
            ]
        },


        // 12. Accesibilidad

        {
            id: "html-accesibilidad",
            title: "12. Accesibilidad web",

            paragraphs: [
                "La accesibilidad busca que las páginas puedan utilizarse por personas con distintas capacidades y mediante diferentes dispositivos de entrada."
            ],

            subsections: [
                {
                    title: "Buenas prácticas",

                    code: '<html lang="es">\n    <img src="grafico.png" alt="Ventas: 60 % en enero y 75 % en febrero">\n\n    <label for="correo">Correo electrónico</label>\n    <input id="correo" type="email" name="correo">\n\n    <button type="button" aria-expanded="false">\n        Mostrar detalles\n    </button>\n</html>',

                    paragraphs: [
                        "Declara el idioma principal del documento.",
                        "Utiliza encabezados con una jerarquía lógica y elementos semánticos adecuados.",
                        "Proporciona alternativas textuales útiles para las imágenes informativas.",
                        "Asocia etiquetas visibles con los campos de formulario.",
                        "Asegura que los controles puedan utilizarse con teclado y que el foco sea visible.",
                        "No transmitas información exclusivamente mediante colores.",
                        "Proporciona subtítulos para contenido audiovisual cuando corresponda.",
                        "Comprueba el contraste, los nombres accesibles y el comportamiento con lectores de pantalla."
                    ]
                },

                {
                    title: "Atributos ARIA",

                    code: '<button\n    type="button"\n    aria-label="Cerrar ventana"\n    aria-controls="panel"\n    aria-expanded="false"\n>\n    ×\n</button>\n\n<p id="ayuda">Introduce una dirección válida.</p>\n<input type="email" aria-describedby="ayuda">\n\n<div aria-live="polite" id="estado"></div>',

                    paragraphs: [
                        "aria-label proporciona un nombre accesible cuando no existe otro nombre adecuado.",
                        "aria-labelledby asocia el nombre accesible con otro elemento mediante su id.",
                        "aria-describedby asocia información descriptiva adicional.",
                        "aria-expanded comunica si una región controlada está expandida o contraída.",
                        "aria-controls identifica el elemento controlado.",
                        "aria-hidden controla la exposición de contenido al árbol de accesibilidad.",
                        "aria-live permite anunciar determinados cambios dinámicos.",
                        "ARIA no añade automáticamente comportamiento: los estados deben actualizarse y los controles deben seguir siendo funcionales.",
                        "Siempre que exista un elemento HTML nativo adecuado, suele ser preferible utilizarlo antes que recrear su función con ARIA."
                    ]
                }
            ]
        },


        // 13. Elementos obsoletos y malas prácticas

        {
            id: "html-buenas-practicas",
            title: "13. Buenas prácticas y elementos obsoletos",

            subsections: [
                {
                    title: "Alternativas modernas",

                    code: '<!-- Evitar -->\n<font color="blue">Texto azul</font>\n<center>Contenido centrado</center>\n<strike>Texto tachado</strike>\n\n<!-- Preferible -->\n<p class="texto-azul">Texto azul</p>\n<p class="centrado">Contenido centrado</p>\n<del>Contenido eliminado</del>',

                    paragraphs: [
                        "font, center, strike, big y tt pertenecen a prácticas antiguas y no deben utilizarse en código nuevo.",
                        "frameset y frame han quedado obsoletos. marquee tampoco es adecuado para páginas modernas.",
                        "Para el diseño visual utiliza CSS; para el contenido eliminado utiliza del cuando ese significado sea apropiado.",
                        "No utilices tablas para organizar la estructura visual general ni encabezados únicamente para obtener un tamaño de letra determinado."
                    ]
                },

                {
                    title: "Lista de comprobación",

                    paragraphs: [
                        "Antes de publicar una página, revisa los siguientes aspectos:"
                    ],

                    items: [
                        "El documento incluye DOCTYPE, idioma, codificación y viewport.",
                        "Los elementos están correctamente anidados.",
                        "Los encabezados reflejan la estructura del contenido.",
                        "Las imágenes informativas tienen alternativas textuales adecuadas.",
                        "Los formularios tienen etiquetas y validación apropiadas.",
                        "Los enlaces describen su destino.",
                        "Los recursos utilizan rutas correctas.",
                        "El contenido funciona en pantallas pequeñas.",
                        "Los controles se pueden utilizar con teclado.",
                        "Los datos enviados se validan también en el servidor."
                    ]
                }
            ]
        },


        // 14. APIs relacionadas

        {
            id: "html-apis",
            title: "14. APIs web relacionadas con HTML",

            paragraphs: [
                "HTML define la estructura del documento. Muchas funcionalidades atribuidas informalmente a HTML5 son en realidad APIs del navegador que se utilizan mediante JavaScript."
            ],

            subsections: [
                {
                    title: "Almacenamiento web",

                    code: '// Guardar un dato\nlocalStorage.setItem("tema", "oscuro");\n\n// Leer un dato\nconst tema = localStorage.getItem("tema");\n\n// Eliminar un dato\nlocalStorage.removeItem("tema");\n\n// Almacenamiento de sesión\nsessionStorage.setItem("paso", "1");',

                    paragraphs: [
                        "localStorage conserva datos entre sesiones del navegador para un mismo origen.",
                        "sessionStorage conserva datos durante la sesión de la pestaña correspondiente.",
                        "No deben guardarse contraseñas ni secretos sensibles en estos almacenamientos."
                    ]
                },

                {
                    title: "Otras APIs",

                    code: '// Geolocalización: requiere permiso del usuario.\nif (navigator.geolocation) {\n    navigator.geolocation.getCurrentPosition(\n        position => {\n            console.log(position.coords.latitude);\n            console.log(position.coords.longitude);\n        },\n        error => {\n            console.error(error.message);\n        }\n    );\n}\n\n// Historial del navegador\nhistory.back();',

                    paragraphs: [
                        "Geolocation permite solicitar la posición del usuario con su permiso y normalmente en un contexto seguro.",
                        "Web Workers permiten ejecutar determinadas tareas en segundo plano sin bloquear el hilo principal.",
                        "La API History permite trabajar con el historial de navegación.",
                        "Drag and Drop ofrece mecanismos para arrastrar y soltar contenido.",
                        "Estas APIs se utilizan desde JavaScript y su disponibilidad depende del navegador y del contexto."
                    ]
                }
            ]
        }

    ]
};

console.info("Temario HTML cargado correctamente.");
