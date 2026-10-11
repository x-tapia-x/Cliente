
"use strict";

/*
 * DEV REFERENCE
 * Temario de CSS y CSS moderno
 */

window.DEV_REFERENCE_TOPICS = window.DEV_REFERENCE_TOPICS || {};

window.DEV_REFERENCE_TOPICS.css = {
    id: "css",
    title: "CSS y CSS moderno",
    category: "DESARROLLO WEB",
    description:
        "Referencia de CSS: selectores, cascada, especificidad, modelo de caja, tipografía, Flexbox, Grid, diseño adaptable, efectos, accesibilidad y buenas prácticas.",

    sections: [

        // 1. Fundamentos

        {
            id: "css-fundamentos",
            title: "1. Fundamentos de CSS",

            paragraphs: [
                "CSS (Cascading Style Sheets) es el lenguaje utilizado para definir la presentación visual de documentos HTML.",
                "Permite controlar colores, tipografías, espacios, tamaños, distribución, adaptación a pantallas y efectos visuales.",
                "Las reglas CSS se componen de un selector y un bloque de declaraciones. Cada declaración incluye una propiedad y un valor."
            ],

            subsections: [
                {
                    title: "Sintaxis básica",

                    code: 'p {\n    color: #edf0f6;\n    font-size: 16px;\n    margin-bottom: 12px;\n}',

                    paragraphs: [
                        "p es el selector: determina a qué elementos se aplica la regla.",
                        "color y font-size son propiedades. #edf0f6 y 16px son sus valores.",
                        "Las declaraciones terminan normalmente con punto y coma. Las llaves delimitan el bloque de reglas."
                    ]
                },

                {
                    title: "Formas de aplicar CSS",

                    code: '<!-- 1. Hoja externa -->\n<link rel="stylesheet" href="css/styles.css">\n\n<!-- 2. Estilos internos -->\n<style>\n    p { color: navy; }\n</style>\n\n<!-- 3. Estilo en línea -->\n<p style="color: navy;">Texto</p>',

                    paragraphs: [
                        "La hoja externa se recomienda para organizar proyectos y reutilizar estilos.",
                        "El elemento style permite definir reglas dentro del documento HTML.",
                        "El atributo style aplica declaraciones directamente a un elemento. Es útil en casos puntuales, pero abusar de él dificulta el mantenimiento."
                    ]
                },

                {
                    title: "Comentarios y organización",

                    code: '/* Estilos generales */\nbody {\n    margin: 0;\n}\n\n/* Componentes */\n.card {\n    padding: 16px;\n}',

                    paragraphs: [
                        "Los comentarios comienzan con /* y terminan con */.",
                        "Organiza las reglas por componentes, secciones o responsabilidades.",
                        "Evita duplicar reglas innecesariamente y utiliza nombres de clases que describan su función."
                    ]
                }
            ]
        },


        // 2. Selectores

        {
            id: "css-selectores",
            title: "2. Selectores CSS",

            paragraphs: [
                "Los selectores permiten identificar los elementos HTML a los que se aplicarán las declaraciones CSS."
            ],

            subsections: [
                {
                    title: "Selectores básicos",

                    code: '/* Elemento */\np { color: white; }\n\n/* Clase */\n.destacado { color: blue; }\n\n/* ID */\n#principal { padding: 20px; }\n\n/* Universal */\n* { box-sizing: border-box; }\n\n/* Agrupación */\nh1, h2, h3 { font-weight: 600; }',

                    paragraphs: [
                        "El selector de tipo selecciona elementos por su nombre HTML.",
                        "El selector de clase comienza por punto y puede reutilizarse en muchos elementos.",
                        "El selector de ID comienza por # y selecciona el elemento con ese identificador.",
                        "El selector universal * selecciona todos los elementos.",
                        "La coma permite aplicar las mismas reglas a varios selectores."
                    ]
                },

                {
                    title: "Combinadores",

                    code: '/* Descendientes */\n.card p { color: gray; }\n\n/* Hijos directos */\n.card > p { margin: 0; }\n\n/* Hermano adyacente */\nh2 + p { margin-top: 0; }\n\n/* Hermanos posteriores */\nh2 ~ p { color: gray; }',

                    paragraphs: [
                        "El espacio selecciona los descendientes que coinciden con el selector.",
                        "> selecciona hijos directos.",
                        "+ selecciona el hermano inmediato que coincide con el selector.",
                        "~ selecciona los hermanos posteriores que coinciden y comparten progenitor."
                    ]
                },

                {
                    title: "Selectores de atributos",

                    code: '[required] { border-color: orange; }\n\ninput[type="email"] { color: white; }\n\n[href^="https"] { text-decoration: underline; }\n\n[href$=".pdf"] { font-weight: bold; }\n\n[class*="card"] { padding: 12px; }',

                    paragraphs: [
                        "[required] selecciona elementos que tienen ese atributo.",
                        "[type=\"email\"] busca un atributo con un valor exacto.",
                        "^= selecciona valores que empiezan por una cadena.",
                        "$= selecciona valores que terminan con una cadena.",
                        "*= selecciona valores que contienen una cadena."
                    ]
                },

                {
                    title: "Pseudoclases",

                    code: 'a:hover { color: blue; }\nbutton:focus-visible { outline: 2px solid blue; }\ninput:checked { accent-color: blue; }\ninput:disabled { opacity: 0.5; }\nli:first-child { font-weight: bold; }\nli:last-child { margin-bottom: 0; }\nli:nth-child(2n) { background: #eee; }\n.card:not(.selected) { opacity: 0.8; }\n:is(h1, h2, h3) { line-height: 1.2; }\narticle:has(img) { padding-top: 12px; }',

                    paragraphs: [
                        "Las pseudoclases seleccionan elementos según su estado, posición o relación con otros elementos.",
                        ":hover corresponde al estado de puntero situado sobre el elemento; :focus-visible identifica el foco cuando debe mostrarse de forma visible.",
                        ":checked selecciona controles marcados y :disabled controles deshabilitados.",
                        ":first-child y :last-child seleccionan el primer y último hijo. :nth-child() permite seleccionar posiciones mediante fórmulas.",
                        ":not() excluye elementos que coinciden con un selector.",
                        ":is() agrupa selectores. :has() permite seleccionar un elemento según sus descendientes u otros elementos relacionados.",
                        "No dependas exclusivamente de hover: los dispositivos táctiles pueden no disponer de ese estado."
                    ]
                },

                {
                    title: "Pseudoelementos",

                    code: 'p::first-letter {\n    font-size: 2em;\n}\n\np::first-line {\n    font-weight: bold;\n}\n\n.card::before {\n    content: "Nota: ";\n}\n\n.card::after {\n    content: "";\n    display: block;\n}',

                    paragraphs: [
                        "Los pseudoelementos representan partes de un elemento o generan contenido decorativo.",
                        "::before y ::after requieren normalmente la propiedad content.",
                        "::first-letter y ::first-line permiten aplicar estilos a la primera letra o primera línea.",
                        "No utilices contenido generado como único lugar para almacenar información esencial."
                    ]
                }
            ]
        },


        // 3. Cascada y especificidad

        {
            id: "css-cascada",
            title: "3. Cascada, herencia y especificidad",

            paragraphs: [
                "Cuando varias reglas afectan a una misma propiedad, CSS determina el resultado mediante la cascada. Intervienen el origen de la regla, su importancia, la capa de cascada, la especificidad y el orden cuando los demás criterios son equivalentes."
            ],

            subsections: [
                {
                    title: "Especificidad",

                    code: 'p { color: white; }\n.texto { color: blue; }\n#mensaje { color: orange; }\n\n/* El ID tiene mayor especificidad que la clase y el tipo. */',

                    paragraphs: [
                        "Como referencia práctica, la especificidad se representa mediante tres componentes: ID, clases/atributos/pseudoclases y elementos/pseudoelementos.",
                        "Un selector de tipo tiene menos especificidad que uno de clase; uno de clase tiene menos que uno de ID.",
                        "Los estilos en línea tienen prioridad frente a reglas normales de autor. Las declaraciones !important alteran la cascada y deben reservarse para casos justificados.",
                        ":where() aporta especificidad cero a sus argumentos. :is(), :not() y :has() toman la especificidad correspondiente a sus argumentos."
                    ]
                },

                {
                    title: "Orden de las reglas",

                    code: 'p { color: white; }\np { color: lightblue; }\n\n/* Si ambas declaraciones tienen la misma prioridad,\n   especificidad y origen, gana la última. */',

                    paragraphs: [
                        "El orden de aparición importa cuando las declaraciones compiten en las mismas condiciones de cascada.",
                        "No siempre gana la regla que aparece al final: una regla con mayor prioridad o especificidad puede imponerse.",
                        "Las capas de cascada creadas con @layer permiten organizar grupos de reglas y gestionar su prioridad."
                    ]
                },

                {
                    title: "Herencia",

                    code: 'body {\n    color: #edf0f6;\n    font-family: Arial, sans-serif;\n}\n\nbutton {\n    font: inherit;\n    color: inherit;\n}',

                    paragraphs: [
                        "Algunas propiedades, como color y font-family, suelen heredarse.",
                        "Otras, como margin, padding y border, normalmente no se heredan.",
                        "inherit fuerza el uso del valor heredado; initial establece el valor inicial definido por CSS; unset actúa como inherit o initial según corresponda.",
                        "revert y revert-layer permiten volver a valores de una cascada anterior."
                    ]
                },

                {
                    title: "La palabra !important",

                    code: '.mensaje {\n    color: blue !important;\n}',

                    paragraphs: [
                        "!important da a una declaración prioridad dentro de las reglas de cascada aplicables, aunque no significa que gane absolutamente frente a cualquier otra declaración.",
                        "Abusar de !important dificulta sobrescribir estilos y mantener el proyecto.",
                        "Antes de utilizarlo, revisa el selector, la cascada y la organización de las hojas de estilo."
                    ]
                }
            ]
        },


        // 4. Unidades y colores

        {
            id: "css-unidades-colores",
            title: "4. Unidades y colores",

            subsections: [
                {
                    title: "Unidades absolutas y relativas",

                    code: '.caja {\n    width: 300px;\n    padding: 1rem;\n    margin-bottom: 2em;\n    width: 80%;\n    max-width: 60rem;\n}\n\n.titulo {\n    font-size: clamp(1.8rem, 4vw, 3rem);\n}',

                    paragraphs: [
                        "px es una unidad CSS absoluta de referencia, aunque no equivale necesariamente a un píxel físico de la pantalla.",
                        "rem se basa en el tamaño de fuente del elemento raíz; em depende del tamaño de fuente del contexto correspondiente.",
                        "% representa un porcentaje cuyo significado depende de la propiedad.",
                        "vw y vh representan porcentajes del ancho y alto del viewport. También existen unidades modernas como svh, lvh y dvh para distintas interpretaciones de la altura visible.",
                        "ch se relaciona con el ancho del carácter cero de la fuente utilizada.",
                        "clamp() permite establecer un valor mínimo, preferido y máximo."
                    ]
                },

                {
                    title: "Colores",

                    code: '.caja {\n    color: #ffffff;\n    background-color: rgb(20 30 45);\n    border-color: rgba(100, 150, 255, 0.5);\n}\n\n.destacado {\n    color: hsl(220 80% 65%);\n}\n\n.transparente {\n    background: transparent;\n}',

                    paragraphs: [
                        "CSS admite nombres de colores, hexadecimal, rgb(), rgba(), hsl(), hwb() y otras funciones de color.",
                        "El canal alfa permite expresar transparencia.",
                        "opacity afecta al elemento completo y a sus descendientes; una transparencia aplicada solo al fondo puede evitar ese efecto.",
                        "Comprueba el contraste entre texto y fondo para mejorar la legibilidad."
                    ]
                },

                {
                    title: "Funciones matemáticas",

                    code: '.contenedor {\n    width: calc(100% - 40px);\n    max-width: min(100%, 70rem);\n}\n\n.grid {\n    grid-template-columns: repeat(\n        auto-fit,\n        minmax(min(100%, 220px), 1fr)\n    );\n}\n\n.titulo {\n    font-size: clamp(24px, 4vw, 42px);\n}',

                    paragraphs: [
                        "calc() combina valores y unidades en una expresión.",
                        "min() devuelve el menor valor de sus argumentos y max() el mayor.",
                        "clamp() limita un valor entre un mínimo y un máximo.",
                        "Las unidades deben ser compatibles con las operaciones realizadas."
                    ]
                }
            ]
        },


        // 5. Modelo de caja

        {
            id: "css-box-model",
            title: "5. Modelo de caja",

            subsections: [
                {
                    title: "Contenido, padding, borde y margen",

                    code: '.caja {\n    width: 300px;\n    padding: 20px;\n    border: 2px solid #6c9dff;\n    margin: 16px;\n}',

                    paragraphs: [
                        "El modelo de caja se compone del contenido, el padding, el borde y el margen.",
                        "width y height definen normalmente las dimensiones de la caja de contenido cuando se utiliza content-box.",
                        "padding añade espacio interior; border rodea la caja y margin separa el elemento de otros elementos.",
                        "Los márgenes verticales de determinados elementos de bloque pueden colapsar en ciertas circunstancias."
                    ]
                },

                {
                    title: "box-sizing",

                    code: '*,\n*::before,\n*::after {\n    box-sizing: border-box;\n}',

                    paragraphs: [
                        "content-box hace que width y height midan el contenido, sin incluir padding ni borde.",
                        "border-box incluye contenido, padding y borde dentro de las dimensiones especificadas.",
                        "border-box suele facilitar la creación de diseños predecibles."
                    ]
                },

                {
                    title: "Dimensiones y desbordamiento",

                    code: '.panel {\n    width: 100%;\n    min-width: 0;\n    max-width: 800px;\n    min-height: 200px;\n    max-height: 500px;\n    overflow: auto;\n}',

                    paragraphs: [
                        "min-width, max-width, min-height y max-height limitan las dimensiones.",
                        "overflow controla el contenido que excede la caja: visible, hidden, clip, scroll o auto, según el caso.",
                        "overflow-x y overflow-y permiten controlar cada eje.",
                        "En elementos flexibles o de Grid, min-width: 0 puede evitar que contenido largo fuerce un ancho excesivo."
                    ]
                }
            ]
        },


        // 6. Tipografía y texto

        {
            id: "css-tipografia",
            title: "6. Tipografía y texto",

            subsections: [
                {
                    title: "Propiedades tipográficas",

                    code: 'body {\n    font-family: "Segoe UI", Arial, sans-serif;\n    font-size: 16px;\n    font-weight: 400;\n    line-height: 1.6;\n}\n\nh1 {\n    font-size: 2rem;\n    font-weight: 700;\n    letter-spacing: -0.5px;\n}',

                    paragraphs: [
                        "font-family establece la familia tipográfica y permite definir alternativas.",
                        "font-size determina el tamaño; font-weight controla el grosor y font-style puede aplicar cursiva.",
                        "line-height establece la altura de línea. Los valores sin unidad suelen ser flexibles y se multiplican por el tamaño de fuente.",
                        "letter-spacing controla el espaciado entre caracteres y word-spacing el espacio entre palabras."
                    ]
                },

                {
                    title: "Alineación y tratamiento del texto",

                    code: '.texto {\n    text-align: left;\n    text-decoration: none;\n    text-transform: none;\n    white-space: normal;\n    overflow-wrap: anywhere;\n    hyphens: auto;\n}\n\n.truncado {\n    overflow: hidden;\n    white-space: nowrap;\n    text-overflow: ellipsis;\n}',

                    paragraphs: [
                        "text-align permite alinear el texto; text-decoration controla subrayados y otras decoraciones.",
                        "text-transform transforma la presentación de las letras.",
                        "white-space controla cómo se gestionan espacios y saltos de línea.",
                        "overflow-wrap ayuda a evitar desbordamientos con palabras largas.",
                        "text-overflow: ellipsis puede mostrar puntos suspensivos cuando el contenido se recorta, normalmente junto a overflow: hidden y white-space: nowrap."
                    ]
                },

                {
                    title: "Fuentes externas y locales",

                    code: '@font-face {\n    font-family: "MiFuente";\n    src: url("../fonts/mi-fuente.woff2") format("woff2");\n    font-display: swap;\n}\n\nbody {\n    font-family: "MiFuente", sans-serif;\n}',

                    paragraphs: [
                        "@font-face permite registrar fuentes que se cargan desde archivos.",
                        "woff2 es un formato habitual para fuentes web.",
                        "font-display: swap permite mostrar una fuente alternativa mientras se carga la fuente principal.",
                        "Debes respetar las licencias de las tipografías que incorpores."
                    ]
                }
            ]
        },


        // 7. Display y flujo

        {
            id: "css-display",
            title: "7. Display y flujo del documento",

            subsections: [
                {
                    title: "Tipos de visualización",

                    code: '.bloque { display: block; }\n.en-linea { display: inline; }\n.en-linea-bloque { display: inline-block; }\n.oculto { display: none; }\n.flexible { display: flex; }\n.cuadricula { display: grid; }',

                    paragraphs: [
                        "block suele iniciar una nueva línea y permite controlar sus dimensiones.",
                        "inline participa en el flujo del texto y no se comporta como un bloque convencional.",
                        "inline-block permite dimensiones de caja conservando un comportamiento en línea.",
                        "none elimina el elemento del diseño visual y del flujo normal.",
                        "flex y grid activan los sistemas de distribución Flexbox y Grid."
                    ]
                },

                {
                    title: "Visibilidad y opacidad",

                    code: '.oculto {\n    visibility: hidden;\n}\n\n.transparente {\n    opacity: 0;\n}\n\n.no-interactivo {\n    pointer-events: none;\n}',

                    paragraphs: [
                        "visibility: hidden oculta visualmente el elemento, pero conserva su espacio en el diseño.",
                        "opacity: 0 hace transparente el elemento completo, pero no lo elimina automáticamente del flujo ni de la interacción.",
                        "pointer-events: none evita determinados eventos de puntero, pero no sustituye una gestión correcta del foco y la accesibilidad.",
                        "Para ocultar contenido interactivo hay que considerar también el teclado y las tecnologías de asistencia."
                    ]
                }
            ]
        },


        // 8. Position y z-index

        {
            id: "css-position",
            title: "8. Position y z-index",

            subsections: [
                {
                    title: "Tipos de posicionamiento",

                    code: '.relativo {\n    position: relative;\n    top: 5px;\n}\n\n.absoluto {\n    position: absolute;\n    top: 0;\n    right: 0;\n}\n\n.fijo {\n    position: fixed;\n    bottom: 20px;\n    right: 20px;\n}\n\n.pegajoso {\n    position: sticky;\n    top: 0;\n}',

                    paragraphs: [
                        "static es el posicionamiento normal por defecto.",
                        "relative mantiene el elemento en el flujo y permite desplazarlo respecto a su posición original.",
                        "absolute saca normalmente el elemento del flujo y lo posiciona respecto a su bloque contenedor de referencia.",
                        "fixed suele posicionarse respecto al viewport, aunque ciertos ancestros pueden modificar su referencia.",
                        "sticky se comporta inicialmente como un elemento normal y se mantiene pegado dentro de los límites de su contenedor cuando se cumplen sus condiciones."
                    ]
                },

                {
                    title: "z-index y contextos de apilamiento",

                    code: '.contenedor {\n    position: relative;\n    z-index: 1;\n}\n\n.modal {\n    position: fixed;\n    z-index: 100;\n}',

                    paragraphs: [
                        "z-index controla el orden de apilamiento en los contextos donde se aplica.",
                        "Un z-index muy alto no garantiza que un elemento se sitúe por encima de cualquier otro: los contextos de apilamiento pueden aislar sus descendientes.",
                        "position, transform, opacity inferior a 1 y otras propiedades pueden crear contextos de apilamiento en determinadas condiciones.",
                        "Antes de aumentar z-index, comprueba los contextos de apilamiento y los elementos antecesores."
                    ]
                }
            ]
        },


        // 9. Flexbox

        {
            id: "css-flexbox",
            title: "9. Flexbox",

            paragraphs: [
                "Flexbox es un sistema de diseño unidimensional. Resulta especialmente útil para distribuir elementos en una fila o columna, alinear contenidos y gestionar espacios disponibles."
            ],

            subsections: [
                {
                    title: "Activar Flexbox",

                    code: '.contenedor {\n    display: flex;\n    flex-direction: row;\n    justify-content: space-between;\n    align-items: center;\n    gap: 16px;\n}',

                    paragraphs: [
                        "display: flex activa el contexto flexible.",
                        "flex-direction establece el eje principal: row, row-reverse, column o column-reverse.",
                        "justify-content distribuye los elementos sobre el eje principal.",
                        "align-items alinea los elementos sobre el eje transversal.",
                        "gap establece la separación entre elementos sin necesidad de márgenes individuales."
                    ]
                },

                {
                    title: "Distribución y ajuste",

                    code: '.contenedor {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 12px;\n}\n\n.elemento {\n    flex: 1 1 200px;\n    min-width: 0;\n}',

                    paragraphs: [
                        "flex-wrap: wrap permite que los elementos pasen a otra línea cuando no hay espacio suficiente.",
                        "flex: 1 1 200px combina flex-grow, flex-shrink y flex-basis.",
                        "flex-grow controla el crecimiento, flex-shrink la reducción y flex-basis la base inicial.",
                        "align-content distribuye las líneas flexibles cuando hay espacio disponible en el eje transversal.",
                        "align-self permite modificar la alineación transversal de un elemento concreto."
                    ]
                },

                {
                    title: "Centrar contenido",

                    code: '.centrado {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    min-height: 200px;\n}',

                    paragraphs: [
                        "Para centrar un elemento en ambos ejes, puedes utilizar justify-content y align-items.",
                        "El eje principal depende de flex-direction: si es column, justify-content actúa verticalmente en el flujo habitual."
                    ]
                }
            ]
        },


        // 10. CSS Grid

        {
            id: "css-grid",
            title: "10. CSS Grid",

            paragraphs: [
                "CSS Grid es un sistema de diseño bidimensional que permite controlar filas y columnas. Es especialmente útil para distribuciones de página y cuadrículas de tarjetas."
            ],

            subsections: [
                {
                    title: "Crear una cuadrícula",

                    code: '.grid {\n    display: grid;\n    grid-template-columns: 200px 1fr 1fr;\n    gap: 16px;\n}',

                    paragraphs: [
                        "display: grid activa el sistema de cuadrícula.",
                        "grid-template-columns define las columnas y grid-template-rows define las filas.",
                        "fr representa una fracción del espacio disponible de la cuadrícula.",
                        "gap define el espacio entre filas y columnas; row-gap y column-gap permiten controlarlos por separado."
                    ]
                },

                {
                    title: "repeat() y minmax()",

                    code: '.grid {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 16px;\n}\n\n.grid-adaptable {\n    display: grid;\n    grid-template-columns: repeat(\n        auto-fit,\n        minmax(min(100%, 220px), 1fr)\n    );\n    gap: 16px;\n}',

                    paragraphs: [
                        "repeat() permite repetir una definición de pistas.",
                        "minmax() establece límites mínimo y máximo para una pista.",
                        "auto-fit y auto-fill permiten crear cuadrículas que se adaptan al espacio disponible.",
                        "minmax(0, 1fr) puede ayudar a evitar que el contenido mínimo de una columna fuerce el desbordamiento."
                    ]
                },

                {
                    title: "Posicionar elementos",

                    code: '.elemento-destacado {\n    grid-column: 1 / 3;\n    grid-row: 1 / 2;\n}\n\n.plantilla {\n    display: grid;\n    grid-template-areas:\n        "header header"\n        "sidebar main"\n        "footer footer";\n    grid-template-columns: 240px 1fr;\n}\n\n.header { grid-area: header; }\n.sidebar { grid-area: sidebar; }\n.main { grid-area: main; }\n.footer { grid-area: footer; }',

                    paragraphs: [
                        "grid-column y grid-row permiten definir las líneas que ocupa un elemento.",
                        "grid-area asigna un nombre a un área o permite especificar su posición mediante líneas.",
                        "grid-template-areas proporciona una representación visual de la distribución de la cuadrícula."
                    ]
                },

                {
                    title: "Flexbox o Grid",

                    paragraphs: [
                        "Utiliza Flexbox cuando el problema principal sea distribuir y alinear elementos en una dimensión.",
                        "Utiliza Grid cuando necesites controlar conjuntamente filas y columnas.",
                        "Ambos sistemas pueden combinarse dentro de la misma página."
                    ]
                }
            ]
        },


        // 11. Diseño adaptable

        {
            id: "css-responsive",
            title: "11. Diseño responsive",

            paragraphs: [
                "El diseño responsive adapta la presentación a diferentes anchos de pantalla, orientaciones, densidades y capacidades de los dispositivos."
            ],

            subsections: [
                {
                    title: "Media queries",

                    code: '.contenedor {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 16px;\n}\n\n@media (max-width: 900px) {\n    .contenedor {\n        grid-template-columns: repeat(2, 1fr);\n    }\n}\n\n@media (max-width: 600px) {\n    .contenedor {\n        grid-template-columns: 1fr;\n    }\n}',

                    paragraphs: [
                        "@media permite aplicar reglas cuando se cumple una condición del entorno, como un ancho de viewport.",
                        "max-width aplica las reglas hasta un límite; min-width las aplica a partir de un límite.",
                        "Los puntos de ruptura deben elegirse según el contenido y el diseño, no solo según modelos concretos de dispositivos."
                    ]
                },

                {
                    title: "Enfoque mobile-first",

                    code: '/* Base: pantallas pequeñas */\n.layout {\n    display: flex;\n    flex-direction: column;\n}\n\n/* Pantallas mayores */\n@media (min-width: 768px) {\n    .layout {\n        flex-direction: row;\n    }\n}',

                    paragraphs: [
                        "Mobile-first consiste en definir primero un diseño funcional para pantallas pequeñas y añadir mejoras para pantallas mayores mediante min-width.",
                        "No es obligatorio en todos los proyectos, pero suele facilitar la construcción de diseños sencillos y adaptables."
                    ]
                },

                {
                    title: "Imágenes adaptables",

                    code: 'img,\npicture,\nvideo {\n    max-width: 100%;\n}\n\nimg {\n    height: auto;\n}\n\n.portada {\n    width: 100%;\n    aspect-ratio: 16 / 9;\n    object-fit: cover;\n}',

                    paragraphs: [
                        "max-width: 100% evita que las imágenes excedan el ancho disponible.",
                        "height: auto conserva la proporción natural de una imagen cuando cambia su anchura.",
                        "aspect-ratio establece una proporción preferida para la caja.",
                        "object-fit controla cómo se ajusta el contenido de un elemento reemplazado dentro de su caja."
                    ]
                },

                {
                    title: "Container queries",

                    code: '.tarjeta-contenedor {\n    container-type: inline-size;\n}\n\n@container (min-width: 500px) {\n    .tarjeta {\n        display: grid;\n        grid-template-columns: 180px 1fr;\n        gap: 16px;\n    }\n}',

                    paragraphs: [
                        "Las container queries permiten adaptar un componente al tamaño de su contenedor, en lugar de depender exclusivamente del viewport.",
                        "container-type establece el tipo de contención necesario para determinadas consultas.",
                        "Son útiles para crear componentes reutilizables que se muestran en diferentes partes de una aplicación."
                    ]
                }
            ]
        },


        // 12. Fondos, bordes y sombras

        {
            id: "css-decoracion",
            title: "12. Fondos, bordes y sombras",

            subsections: [
                {
                    title: "Fondos",

                    code: '.panel {\n    background-color: #171a21;\n    background-image: url("../img/fondo.jpg");\n    background-repeat: no-repeat;\n    background-position: center;\n    background-size: cover;\n}',

                    paragraphs: [
                        "background-color establece el color de fondo.",
                        "background-image incorpora una imagen o un degradado.",
                        "background-repeat, background-position y background-size controlan la repetición, posición y tamaño del fondo.",
                        "cover cubre toda la caja, aunque puede recortar partes de la imagen; contain mantiene la imagen completa, pudiendo dejar espacio libre."
                    ]
                },

                {
                    title: "Bordes y esquinas",

                    code: '.tarjeta {\n    border: 1px solid #292e38;\n    border-radius: 12px;\n}\n\n.circulo {\n    width: 80px;\n    aspect-ratio: 1;\n    border-radius: 50%;\n}',

                    paragraphs: [
                        "border combina grosor, estilo y color.",
                        "border-radius redondea las esquinas. Un valor del 50% puede producir un círculo si la caja es cuadrada.",
                        "border-style, border-width y border-color permiten controlar los componentes por separado."
                    ]
                },

                {
                    title: "Sombras",

                    code: '.tarjeta {\n    box-shadow: 0 8px 24px rgb(0 0 0 / 20%);\n}\n\n.texto {\n    text-shadow: 0 1px 2px rgb(0 0 0 / 20%);\n}',

                    paragraphs: [
                        "box-shadow crea sombras alrededor de la caja.",
                        "text-shadow crea sombras sobre el texto.",
                        "Las sombras deben utilizarse con moderación para conservar el contraste y la legibilidad."
                    ]
                },

                {
                    title: "Filtros y apariencia",

                    code: '.imagen {\n    filter: grayscale(100%);\n}\n\n.boton {\n    appearance: none;\n}\n\n.contenedor {\n    overflow: hidden;\n}',

                    paragraphs: [
                        "filter aplica efectos gráficos como desenfoque, escala de grises o cambios de brillo.",
                        "appearance permite controlar determinados estilos nativos del navegador, aunque los controles personalizados necesitan conservar la accesibilidad.",
                        "overflow recorta o permite mostrar contenido que excede los límites de la caja según el valor establecido."
                    ]
                }
            ]
        },


        // 13. Transformaciones, transiciones y animaciones

        {
            id: "css-animaciones",
            title: "13. Transformaciones y animaciones",

            subsections: [
                {
                    title: "Transformaciones",

                    code: '.tarjeta:hover {\n    transform: translateY(-3px);\n}\n\n.rotada {\n    transform: rotate(10deg);\n}\n\n.ampliada {\n    transform: scale(1.1);\n}',

                    paragraphs: [
                        "transform permite trasladar, rotar, escalar o inclinar un elemento.",
                        "translate(), rotate(), scale() y skew() permiten definir transformaciones.",
                        "transform-origin establece el punto desde el que se realiza la transformación.",
                        "Las transformaciones visuales no cambian necesariamente el espacio que el elemento ocupa en el flujo del documento."
                    ]
                },

                {
                    title: "Transiciones",

                    code: '.boton {\n    background-color: #202631;\n    transition: background-color 0.2s ease;\n}\n\n.boton:hover {\n    background-color: #30415c;\n}',

                    paragraphs: [
                        "transition permite interpolar cambios entre valores compatibles.",
                        "Las propiedades principales son transition-property, transition-duration, transition-timing-function y transition-delay.",
                        "Conviene animar propiedades concretas en vez de recurrir indiscriminadamente a transition: all."
                    ]
                },

                {
                    title: "Animaciones con @keyframes",

                    code: '@keyframes aparecer {\n    from {\n        opacity: 0;\n        transform: translateY(8px);\n    }\n\n    to {\n        opacity: 1;\n        transform: translateY(0);\n    }\n}\n\n.elemento {\n    animation: aparecer 0.3s ease both;\n}',

                    paragraphs: [
                        "@keyframes define los pasos de una animación.",
                        "animation permite establecer su nombre, duración, curva temporal, retraso, número de repeticiones y dirección.",
                        "Las animaciones deben tener una finalidad clara y no dificultar la lectura o la interacción."
                    ]
                },

                {
                    title: "Reducir el movimiento",

                    code: '@media (prefers-reduced-motion: reduce) {\n    *,\n    *::before,\n    *::after {\n        scroll-behavior: auto;\n        animation-duration: 0.01ms;\n        animation-iteration-count: 1;\n        transition-duration: 0.01ms;\n    }\n}',

                    paragraphs: [
                        "prefers-reduced-motion detecta una preferencia del sistema operativo para reducir el movimiento.",
                        "Respeta esta preferencia cuando las animaciones puedan causar molestias o dificultar el uso.",
                        "Las animaciones esenciales para comprender el estado de una interfaz requieren un tratamiento cuidadoso."
                    ]
                }
            ]
        },


        // 14. Variables y funciones CSS

        {
            id: "css-variables",
            title: "14. Propiedades personalizadas y funciones CSS",

            subsections: [
                {
                    title: "Propiedades personalizadas",

                    code: ':root {\n    --color-fondo: #101216;\n    --color-texto: #edf0f6;\n    --espacio: 16px;\n}\n\nbody {\n    background: var(--color-fondo);\n    color: var(--color-texto);\n}\n\n.tarjeta {\n    padding: var(--espacio, 12px);\n}',

                    paragraphs: [
                        "Las propiedades personalizadas comienzan con dos guiones.",
                        ":root permite declarar propiedades disponibles en gran parte del documento.",
                        "var() consulta una propiedad personalizada y puede incluir un valor alternativo.",
                        "Las propiedades personalizadas pueden heredarse y cambiar en distintos ámbitos para crear temas o variantes."
                    ]
                },

                {
                    title: "Funciones habituales",

                    code: '.caja {\n    width: calc(100% - 2rem);\n    font-size: clamp(1rem, 2vw, 1.5rem);\n    color: rgb(100 150 255 / 80%);\n}\n\n.fondo {\n    background: linear-gradient(to right, #182131, #101216);\n}',

                    paragraphs: [
                        "var() obtiene propiedades personalizadas.",
                        "calc() realiza cálculos con valores CSS.",
                        "min(), max() y clamp() permiten limitar dimensiones y otros valores.",
                        "rgb(), hsl() y otras funciones expresan colores.",
                        "linear-gradient() y radial-gradient() crean fondos degradados.",
                        "Las funciones deben utilizarse según las unidades y tipos de valor admitidos por cada propiedad."
                    ]
                }
            ]
        },


        // 15. Formularios y controles

        {
            id: "css-formularios",
            title: "15. Formularios y controles",

            subsections: [
                {
                    title: "Estilizar controles",

                    code: 'input,\nselect,\ntextarea,\nbutton {\n    font: inherit;\n}\n\ninput,\ntextarea,\nselect {\n    width: 100%;\n    padding: 10px 12px;\n    border: 1px solid #383f4d;\n    border-radius: 6px;\n    background: #171a21;\n    color: #edf0f6;\n}',

                    paragraphs: [
                        "Los controles de formulario pueden tener estilos nativos diferentes según el navegador y el sistema operativo.",
                        "font: inherit ayuda a que los controles utilicen la misma tipografía que el resto de la interfaz.",
                        "Los estilos deben conservar contraste, foco visible y dimensiones cómodas para la interacción."
                    ]
                },

                {
                    title: "Estados y validación visual",

                    code: 'input:focus-visible {\n    outline: 2px solid #6c9dff;\n    outline-offset: 2px;\n}\n\ninput:invalid {\n    border-color: #d47777;\n}\n\ninput:disabled {\n    opacity: 0.6;\n    cursor: not-allowed;\n}\n\ninput[type="checkbox"] {\n    accent-color: #6c9dff;\n}',

                    paragraphs: [
                        ":focus-visible permite destacar el foco en los casos apropiados.",
                        ":valid e :invalid reflejan estados de validación del control, pero no sustituyen la validación del servidor.",
                        ":disabled permite diferenciar controles deshabilitados.",
                        "accent-color modifica el color de acento de determinados controles nativos.",
                        "No comuniques errores únicamente mediante el color: proporciona también mensajes descriptivos."
                    ]
                }
            ]
        },


        // 16. Tablas y listas

        {
            id: "css-tablas-listas",
            title: "16. Tablas y listas",

            subsections: [
                {
                    title: "Tablas",

                    code: 'table {\n    width: 100%;\n    border-collapse: collapse;\n}\n\nth,\ntd {\n    padding: 10px;\n    border-bottom: 1px solid #292e38;\n    text-align: left;\n}\n\ncaption {\n    text-align: left;\n    font-weight: bold;\n}',

                    paragraphs: [
                        "border-collapse: collapse combina los bordes adyacentes de una tabla.",
                        "border-spacing controla el espacio entre celdas cuando se utiliza el modelo de bordes separados.",
                        "table-layout: fixed puede hacer más predecible la distribución de columnas.",
                        "Los encabezados y la estructura semántica de la tabla deben definirse en HTML."
                    ]
                },

                {
                    title: "Listas",

                    code: 'ul {\n    list-style-type: disc;\n    padding-left: 22px;\n}\n\n.lista-personalizada {\n    list-style: none;\n    padding: 0;\n}\n\n.lista-personalizada li::before {\n    content: "•";\n    margin-right: 8px;\n}',

                    paragraphs: [
                        "list-style-type define el tipo de marcador.",
                        "list-style-position controla si el marcador queda dentro o fuera del contenido de la lista.",
                        "list-style permite establecer varias propiedades de marcador.",
                        "Si se eliminan los marcadores visuales, debe conservarse la semántica de la lista en HTML."
                    ]
                }
            ]
        },


        // 17. Accesibilidad y buenas prácticas

        {
            id: "css-accesibilidad",
            title: "17. Accesibilidad y buenas prácticas",

            subsections: [
                {
                    title: "Foco y navegación",

                    code: ':focus-visible {\n    outline: 2px solid #6c9dff;\n    outline-offset: 3px;\n}\n\na {\n    color: #8bb2ff;\n}\n\n@media (prefers-reduced-motion: reduce) {\n    html {\n        scroll-behavior: auto;\n    }\n}',

                    paragraphs: [
                        "Mantén un indicador de foco visible para la navegación mediante teclado.",
                        "Asegura contraste suficiente entre texto y fondo.",
                        "No elimines outline sin proporcionar una alternativa visible.",
                        "Utiliza tamaños de texto legibles y permite que la página se amplíe sin perder contenido ni funcionalidad.",
                        "Evita que el diseño dependa exclusivamente de hover o del color."
                    ]
                },

                {
                    title: "Organización del CSS",

                    code: '/* 1. Base */\nbody { margin: 0; }\n\n/* 2. Componentes */\n.card { padding: 16px; }\n\n/* 3. Variantes */\n.card--compact { padding: 8px; }\n\n/* 4. Adaptación */\n@media (max-width: 600px) {\n    .card { padding: 12px; }\n}',

                    paragraphs: [
                        "Agrupa las reglas por responsabilidad y mantén una estructura consistente.",
                        "Utiliza nombres descriptivos y evita selectores innecesariamente complejos.",
                        "Una convención como BEM distingue bloques, elementos y modificadores mediante nombres como card, card__title y card--compact.",
                        "Evita depender de IDs para el estilo general cuando una clase sea suficiente.",
                        "Elimina reglas realmente innecesarias y revisa la cascada antes de añadir !important."
                    ]
                },

                {
                    title: "Reset básico",

                    code: '*,\n*::before,\n*::after {\n    box-sizing: border-box;\n}\n\nbody {\n    margin: 0;\n    min-height: 100vh;\n    line-height: 1.5;\n}\n\nimg,\npicture,\nvideo,\ncanvas,\nsvg {\n    display: block;\n    max-width: 100%;\n}\n\ninput,\nbutton,\ntextarea,\nselect {\n    font: inherit;\n}',

                    paragraphs: [
                        "Un reset o conjunto de estilos base reduce diferencias inesperadas entre navegadores.",
                        "No existe un único reset obligatorio: debe elegirse según las necesidades del proyecto.",
                        "Los elementos multimedia suelen limitarse al ancho del contenedor para evitar desbordamientos."
                    ]
                }
            ]
        },


        // 18. Compatibilidad y características modernas

        {
            id: "css-moderno",
            title: "18. CSS moderno y compatibilidad",

            subsections: [
                {
                    title: "Nuevas funcionalidades",

                    code: '/* Variables */\n:root { --espacio: 1rem; }\n\n/* Selectores relacionales */\n.card:has(img) { padding-top: 1rem; }\n\n/* Anidamiento CSS */\n.card {\n    padding: 1rem;\n\n    & h2 {\n        margin-top: 0;\n    }\n}\n\n/* Capas */\n@layer base, components, utilities;',

                    paragraphs: [
                        "CSS moderno incorpora propiedades y selectores que reducen la necesidad de soluciones alternativas complejas.",
                        ":has() permite seleccionar elementos según relaciones con otros elementos.",
                        "El anidamiento CSS nativo permite escribir reglas relacionadas dentro de otras reglas.",
                        "@layer permite organizar la cascada en capas explícitas.",
                        "La disponibilidad depende de los navegadores y versiones que debas soportar."
                    ]
                },

                {
                    title: "Comprobar compatibilidad",

                    code: '@supports (display: grid) {\n    .layout {\n        display: grid;\n    }\n}\n\n@supports not (display: grid) {\n    .layout {\n        display: flex;\n    }\n}',

                    paragraphs: [
                        "@supports permite aplicar reglas cuando el navegador admite una característica CSS.",
                        "Comprueba la compatibilidad de las propiedades y selectores modernos según el público objetivo.",
                        "Proporciona alternativas razonables cuando una funcionalidad no esté disponible y sea importante para la experiencia."
                    ]
                }
            ]
        },


        // 19. Propiedades de referencia rápida

        {
            id: "css-referencia",
            title: "19. Referencia rápida de propiedades",

            subsections: [
                {
                    title: "Distribución y dimensiones",

                    code: 'display\nwidth / height\nmin-width / max-width\nmin-height / max-height\nmargin / padding\nbox-sizing\noverflow\nposition / inset\nz-index\nflex / flex-direction / flex-wrap\njustify-content / align-items\ngrid-template-columns / grid-template-rows\ngap',

                    paragraphs: [
                        "Estas propiedades controlan el tamaño de los elementos, su posición y la distribución del contenido."
                    ]
                },

                {
                    title: "Texto y apariencia",

                    code: 'color / background-color\nfont-family / font-size / font-weight\nline-height / letter-spacing\ntext-align / text-decoration\nborder / border-radius\nbox-shadow / text-shadow\nopacity / filter\ntransform / transition / animation',

                    paragraphs: [
                        "Estas propiedades controlan la tipografía, la apariencia, los efectos visuales y las animaciones."
                    ]
                },

                {
                    title: "Diseño adaptable",

                    code: '@media\n@container\nmin() / max() / clamp()\ncalc()\nminmax()\nrepeat()\naspect-ratio\nobject-fit\nobject-position',

                    paragraphs: [
                        "Estas reglas y propiedades ayudan a construir interfaces que se adaptan a diferentes tamaños de pantalla y contenedores."
                    ]
                }
            ]
        }

    ]
};

console.info("Temario CSS cargado correctamente.");
