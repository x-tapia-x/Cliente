
"use strict";

window.DEV_REFERENCE_TOPICS = window.DEV_REFERENCE_TOPICS || {};

window.DEV_REFERENCE_TOPICS.javascript = {
    id: "javascript",
    title: "JavaScript",
    category: "DESARROLLO WEB",
    description: "Referencia de JavaScript: fundamentos, funciones, arrays, objetos, DOM, eventos, asincronía, almacenamiento y APIs del navegador.",

    sections: [
        {
            id: "js-fundamentos",
            title: "1. Fundamentos",

            subsections: [
                {
                    title: "Incluir JavaScript en HTML",
                    code: '<script src="js/app.js" defer></script>\n\n<script>\n    console.log("Hola, mundo");\n</script>',
                    paragraphs: [
                        "Una hoja JavaScript externa se incorpora con el elemento script y el atributo src.",
                        "defer ejecuta el script después de analizar el HTML y conserva el orden de los scripts diferidos.",
                        "Los módulos pueden cargarse mediante type=\"module\". Se ejecutan en modo estricto automáticamente."
                    ]
                },
                {
                    title: "Consola y comentarios",
                    code: 'console.log("Mensaje");\nconsole.warn("Advertencia");\nconsole.error("Error");\nconsole.table([{ nombre: "Ana", edad: 22 }]);\n\n// Comentario de una línea\n\n/* Comentario\n   de varias líneas */',
                    paragraphs: [
                        "console.log() muestra información en la consola del navegador.",
                        "console.warn() y console.error() ayudan a distinguir advertencias y errores.",
                        "console.table() presenta datos tabulares de forma cómoda.",
                        "Los comentarios explican el código sin ejecutarse."
                    ]
                },
                {
                    title: "Variables: let y const",
                    code: 'let edad = 22;\nedad = 23;\n\nconst nombre = "Ana";\n\nconst usuario = {\n    nombre: "Ana"\n};\n\nusuario.nombre = "Luis";',
                    paragraphs: [
                        "let declara una variable cuyo valor puede reasignarse.",
                        "const declara una referencia que no puede reasignarse. Si contiene un objeto o array, sus propiedades o elementos todavía pueden modificarse.",
                        "var tiene un ámbito de función y reglas de elevación diferentes. En código moderno se suele preferir let y const.",
                        "Declara con const por defecto y utiliza let cuando necesites reasignar."
                    ]
                },
                {
                    title: "Tipos de datos",
                    code: 'const texto = "Hola";\nconst numero = 25;\nconst decimal = 3.14;\nconst activo = true;\nconst vacio = null;\nlet sinAsignar;\nconst simbolo = Symbol("id");\nconst grande = 12345678901234567890n;\n\nconsole.log(typeof texto);  // string\nconsole.log(typeof numero); // number\nconsole.log(typeof activo); // boolean\nconsole.log(typeof sinAsignar); // undefined\nconsole.log(typeof null); // object',
                    paragraphs: [
                        "Los tipos primitivos incluyen string, number, bigint, boolean, undefined, symbol y null.",
                        "Los objetos incluyen objetos literales, arrays, funciones y otras estructuras.",
                        "typeof null devuelve \"object\" por una particularidad histórica del lenguaje.",
                        "JavaScript utiliza tipado dinámico: una variable puede contener valores de distintos tipos a lo largo de su vida."
                    ]
                },
                {
                    title: "Conversión de tipos",
                    code: 'Number("25");       // 25\nString(25);          // "25"\nBoolean(1);          // true\nparseInt("42px", 10); // 42\nparseFloat("3.5");    // 3.5\n\nNumber("hola");      // NaN\nNumber.isNaN(Number("hola")); // true',
                    paragraphs: [
                        "Number() intenta convertir un valor en número.",
                        "String() convierte un valor en cadena.",
                        "Boolean() convierte un valor en booleano según su valor de verdad.",
                        "parseInt() analiza un entero y parseFloat() un número decimal.",
                        "NaN representa un resultado numérico no válido. Comprueba con Number.isNaN() cuando sea necesario."
                    ]
                },
                {
                    title: "Plantillas de texto",
                    code: 'const nombre = "Ana";\nconst edad = 22;\n\nconst mensaje = `Me llamo ${nombre} y tengo ${edad} años.`;\nconsole.log(mensaje);',
                    paragraphs: [
                        "Las plantillas literales utilizan acentos graves.",
                        "Permiten insertar expresiones mediante ${...} y escribir cadenas en varias líneas."
                    ]
                }
            ]
        },

        {
            id: "js-operadores",
            title: "2. Operadores",

            subsections: [
                {
                    title: "Aritméticos",
                    code: 'let a = 10;\nlet b = 3;\n\na + b;  // 13\na - b;  // 7\na * b;  // 30\na / b;  // 3.333...\na % b;  // 1\na ** b; // 1000\n\na++;    // Incremento\nb--;    // Decremento',
                    paragraphs: [
                        "Los operadores aritméticos permiten sumar, restar, multiplicar, dividir, obtener el resto y calcular potencias.",
                        "% devuelve el resto de una división.",
                        "++ incrementa y -- decrementa en una unidad."
                    ]
                },
                {
                    title: "Asignación",
                    code: 'let x = 10;\n\nx += 5;  // x = x + 5\nx -= 2;  // x = x - 2\nx *= 3;  // x = x * 3\nx /= 2;  // x = x / 2\nx %= 4;  // x = x % 4',
                    paragraphs: [
                        "Los operadores compuestos combinan una operación con la asignación.",
                        "También existen operadores como **=, &&=, ||= y ??=."
                    ]
                },
                {
                    title: "Comparación",
                    code: '5 == "5";  // true\n5 === "5"; // false\n5 != "5";  // false\n5 !== "5"; // true\n10 > 5;     // true\n10 >= 10;   // true',
                    paragraphs: [
                        "== compara valores aplicando conversión de tipos en ciertos casos.",
                        "=== compara sin realizar esa conversión implícita.",
                        "Se recomienda utilizar === y !== en la mayoría de comparaciones para evitar resultados inesperados."
                    ]
                },
                {
                    title: "Lógicos y valores por defecto",
                    code: 'true && false; // false\ntrue || false; // true\n!true;          // false\n\nconst nombre = "";\nconst visible = nombre || "Invitado";\nconst cantidad = 0 ?? 10; // 0\n\nconst usuario = null;\nconst pais = usuario?.direccion?.pais;',
                    paragraphs: [
                        "&& representa AND, || representa OR y ! representa NOT.",
                        "Los operadores lógicos utilizan cortocircuito y pueden devolver uno de los operandos, no necesariamente un booleano.",
                        "|| utiliza el valor alternativo cuando el operando es falsy, como 0, false o una cadena vacía.",
                        "?? utiliza el valor alternativo solo cuando el operando es null o undefined.",
                        "?. permite acceder de forma segura a propiedades cuando el valor anterior es null o undefined."
                    ]
                },
                {
                    title: "Operador ternario",
                    code: 'const edad = 20;\nconst resultado = edad >= 18 ? "Mayor de edad" : "Menor de edad";',
                    paragraphs: [
                        "El operador ternario evalúa una condición y devuelve uno de dos valores.",
                        "Es útil para expresiones sencillas. Para lógica compleja, utiliza if/else."
                    ]
                },
                {
                    title: "Operadores de tipo",
                    code: 'typeof "Hola"; // "string"\ntypeof 42;      // "number"\n\nconst lista = [];\nconsole.log(Array.isArray(lista)); // true\n\nclass Persona {}\nconst persona = new Persona();\npersona instanceof Persona; // true',
                    paragraphs: [
                        "typeof permite consultar el tipo de un valor.",
                        "Array.isArray() permite comprobar si un valor es un array.",
                        "instanceof comprueba si el prototipo de un constructor aparece en la cadena de prototipos del objeto."
                    ]
                }
            ]
        },

        {
            id: "js-condiciones",
            title: "3. Condiciones y bucles",

            subsections: [
                {
                    title: "if, else if y else",
                    code: 'const nota = 7;\n\nif (nota >= 9) {\n    console.log("Sobresaliente");\n} else if (nota >= 5) {\n    console.log("Aprobado");\n} else {\n    console.log("Suspenso");\n}',
                    paragraphs: [
                        "if ejecuta un bloque cuando la condición es verdadera.",
                        "else if permite comprobar condiciones adicionales y else define el caso restante."
                    ]
                },
                {
                    title: "switch",
                    code: 'const dia = 2;\n\nswitch (dia) {\n    case 1:\n        console.log("Lunes");\n        break;\n    case 2:\n        console.log("Martes");\n        break;\n    default:\n        console.log("Otro día");\n}',
                    paragraphs: [
                        "switch compara una expresión con diferentes casos.",
                        "break evita continuar ejecutando los siguientes casos.",
                        "default se utiliza cuando ningún caso coincide."
                    ]
                },
                {
                    title: "Bucle for",
                    code: 'for (let i = 0; i < 5; i++) {\n    console.log(i);\n}',
                    paragraphs: [
                        "for agrupa la inicialización, la condición y la actualización del bucle.",
                        "Es útil cuando necesitas controlar un contador o una secuencia de iteraciones."
                    ]
                },
                {
                    title: "while y do...while",
                    code: 'let contador = 0;\n\nwhile (contador < 3) {\n    console.log(contador);\n    contador++;\n}\n\ndo {\n    console.log("Se ejecuta al menos una vez");\n} while (false);',
                    paragraphs: [
                        "while repite el bloque mientras la condición sea verdadera.",
                        "do...while ejecuta el bloque al menos una vez y comprueba la condición después."
                    ]
                },
                {
                    title: "for...of y for...in",
                    code: 'const numeros = [10, 20, 30];\n\nfor (const numero of numeros) {\n    console.log(numero);\n}\n\nconst persona = { nombre: "Ana", edad: 22 };\n\nfor (const propiedad in persona) {\n    console.log(propiedad, persona[propiedad]);\n}',
                    paragraphs: [
                        "for...of recorre los valores de objetos iterables, como arrays y cadenas.",
                        "for...in recorre las claves enumerables propias y heredadas de un objeto.",
                        "Para recorrer las propiedades propias de un objeto, Object.keys(), Object.entries() o Object.values() suelen ser opciones más claras."
                    ]
                },
                {
                    title: "break y continue",
                    code: 'for (let i = 0; i < 10; i++) {\n    if (i === 3) continue;\n    if (i === 7) break;\n    console.log(i);\n}',
                    paragraphs: [
                        "break termina el bucle.",
                        "continue omite el resto de la iteración actual y pasa a la siguiente."
                    ]
                }
            ]
        },

        {
            id: "js-funciones",
            title: "4. Funciones",

            subsections: [
                {
                    title: "Declaración y llamada",
                    code: 'function saludar(nombre) {\n    return `Hola, ${nombre}`;\n}\n\nconst mensaje = saludar("Ana");\nconsole.log(mensaje);',
                    paragraphs: [
                        "Una función agrupa instrucciones reutilizables.",
                        "Los parámetros reciben los datos y return devuelve un resultado.",
                        "Si no se especifica return, la función devuelve undefined."
                    ]
                },
                {
                    title: "Parámetros por defecto",
                    code: 'function sumar(a = 0, b = 0) {\n    return a + b;\n}\n\nsumar(3, 4); // 7\nsumar(3);    // 3',
                    paragraphs: [
                        "Los parámetros por defecto se utilizan cuando el argumento correspondiente es undefined.",
                        "Un argumento null no activa automáticamente el valor por defecto."
                    ]
                },
                {
                    title: "Funciones anónimas y callbacks",
                    code: 'const duplicar = function (numero) {\n    return numero * 2;\n};\n\nfunction procesar(numero, callback) {\n    return callback(numero);\n}\n\nprocesar(5, duplicar); // 10',
                    paragraphs: [
                        "Una expresión de función permite asignar una función a una variable.",
                        "Un callback es una función que se pasa a otra función para ejecutarse posteriormente o durante su procesamiento."
                    ]
                },
                {
                    title: "Funciones flecha",
                    code: 'const sumar = (a, b) => a + b;\nconst cuadrado = numero => numero ** 2;\nconst saludar = () => "Hola";\n\nconst resultado = sumar(3, 4);',
                    paragraphs: [
                        "Las funciones flecha utilizan =>.",
                        "Una expresión sin llaves devuelve su resultado implícitamente.",
                        "Con llaves se necesita return para devolver un valor.",
                        "Las funciones flecha no tienen su propio this ni arguments y no pueden utilizarse como constructores."
                    ]
                },
                {
                    title: "Rest y spread",
                    code: 'function sumarTodos(...numeros) {\n    return numeros.reduce((total, n) => total + n, 0);\n}\n\nsumarTodos(1, 2, 3); // 6\n\nconst original = [1, 2, 3];\nconst copia = [...original, 4];\n\nconst usuario = { nombre: "Ana" };\nconst actualizado = { ...usuario, edad: 22 };',
                    paragraphs: [
                        "El parámetro rest (...nombre) agrupa los argumentos restantes en un array.",
                        "El operador spread (...) expande elementos de un iterable o propiedades de un objeto en contextos compatibles.",
                        "Las copias mediante spread son superficiales: los objetos anidados siguen compartiéndose por referencia."
                    ]
                },
                {
                    title: "Ámbito y closures",
                    code: 'function crearContador() {\n    let contador = 0;\n\n    return function () {\n        contador++;\n        return contador;\n    };\n}\n\nconst siguiente = crearContador();\nsiguiente(); // 1\nsiguiente(); // 2',
                    paragraphs: [
                        "El ámbito determina dónde puede accederse a una variable.",
                        "let y const tienen ámbito de bloque.",
                        "Un closure permite que una función conserve acceso al ámbito léxico en el que fue creada, incluso después de que la función exterior haya terminado."
                    ]
                },
                {
                    title: "Recursividad",
                    code: 'function factorial(n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}\n\nfactorial(5); // 120',
                    paragraphs: [
                        "Una función recursiva se llama a sí misma.",
                        "Necesita un caso base que detenga la recursión para evitar llamadas indefinidas."
                    ]
                }
            ]
        },

        {
            id: "js-arrays",
            title: "5. Arrays",

            subsections: [
                {
                    title: "Crear y acceder",
                    code: 'const frutas = ["manzana", "pera", "uva"];\n\nfrutas[0]; // "manzana"\nfrutas.length; // 3\nfrutas[frutas.length - 1]; // "uva"\n\nfrutas[1] = "naranja";',
                    paragraphs: [
                        "Los arrays almacenan colecciones ordenadas de valores.",
                        "El primer índice es 0 y length indica la longitud del array.",
                        "Los arrays pueden contener distintos tipos de valores."
                    ]
                },
                {
                    title: "Añadir y eliminar elementos",
                    code: 'const numeros = [1, 2, 3];\n\nnumeros.push(4);     // Añade al final\nnumeros.pop();       // Elimina el último\nnumeros.unshift(0);  // Añade al principio\nnumeros.shift();     // Elimina el primero\n\nnumeros.splice(1, 1); // Elimina desde el índice 1',
                    paragraphs: [
                        "push() y pop() trabajan con el final del array.",
                        "unshift() y shift() trabajan con el principio.",
                        "splice() modifica el array original y permite insertar, sustituir o eliminar elementos."
                    ]
                },
                {
                    title: "slice, includes e indexOf",
                    code: 'const numeros = [10, 20, 30, 40];\n\nnumeros.slice(1, 3); // [20, 30]\nnumeros.includes(20); // true\nnumeros.indexOf(30); // 2\nnumeros.join(" - "); // "10 - 20 - 30 - 40"',
                    paragraphs: [
                        "slice() devuelve una porción sin modificar el array original.",
                        "includes() comprueba si existe un valor.",
                        "indexOf() devuelve el índice de la primera coincidencia o -1.",
                        "join() convierte los elementos en una cadena utilizando un separador."
                    ]
                },
                {
                    title: "map, filter y find",
                    code: 'const numeros = [1, 2, 3, 4, 5];\n\nconst dobles = numeros.map(n => n * 2);\nconst pares = numeros.filter(n => n % 2 === 0);\nconst primero = numeros.find(n => n > 3);\nconst indice = numeros.findIndex(n => n > 3);',
                    paragraphs: [
                        "map() crea un nuevo array transformando cada elemento.",
                        "filter() crea un array con los elementos que cumplen una condición.",
                        "find() devuelve el primer elemento que cumple una condición.",
                        "findIndex() devuelve el índice del primer elemento que cumple la condición o -1."
                    ]
                },
                {
                    title: "reduce, some y every",
                    code: 'const numeros = [1, 2, 3, 4];\n\nconst suma = numeros.reduce((total, n) => total + n, 0);\nconst hayPares = numeros.some(n => n % 2 === 0);\nconst todosPositivos = numeros.every(n => n > 0);',
                    paragraphs: [
                        "reduce() acumula los elementos en un resultado.",
                        "some() devuelve true si al menos un elemento cumple la condición.",
                        "every() devuelve true si todos los elementos cumplen la condición.",
                        "Proporcionar un valor inicial a reduce() suele evitar casos especiales con arrays vacíos."
                    ]
                },
                {
                    title: "Ordenar arrays",
                    code: 'const numeros = [10, 2, 30, 4];\n\nnumeros.sort((a, b) => a - b);\n// [2, 4, 10, 30]\n\nconst nombres = ["Luis", "Ana", "Eva"];\nnombres.sort((a, b) => a.localeCompare(b, "es"));',
                    paragraphs: [
                        "sort() modifica el array original.",
                        "Sin comparador, sort() ordena convirtiendo los elementos en cadenas.",
                        "Para números en orden ascendente utiliza (a, b) => a - b.",
                        "toSorted() devuelve una copia ordenada en entornos que admitan esa función."
                    ]
                },
                {
                    title: "Desestructuración",
                    code: 'const colores = ["azul", "verde", "negro"];\nconst [primero, segundo] = colores;\n\nconst persona = { nombre: "Ana", edad: 22 };\nconst { nombre, edad } = persona;',
                    paragraphs: [
                        "La desestructuración extrae elementos de arrays o propiedades de objetos en variables.",
                        "Permite definir valores por defecto y renombrar propiedades."
                    ]
                }
            ]
        },

        {
            id: "js-objetos",
            title: "6. Objetos",

            subsections: [
                {
                    title: "Crear y acceder a propiedades",
                    code: 'const persona = {\n    nombre: "Ana",\n    edad: 22,\n    saludar() {\n        return `Hola, soy ${this.nombre}`;\n    }\n};\n\npersona.nombre;\npersona["edad"];\npersona.saludar();',
                    paragraphs: [
                        "Los objetos almacenan propiedades mediante pares clave-valor.",
                        "Se puede acceder a una propiedad con punto o con corchetes.",
                        "Los métodos son funciones asociadas a propiedades de un objeto."
                    ]
                },
                {
                    title: "Modificar y comprobar propiedades",
                    code: 'const usuario = { nombre: "Ana" };\n\nusuario.edad = 22;\nusuario.nombre = "Luis";\ndelete usuario.edad;\n\n"nombre" in usuario;\nObject.hasOwn(usuario, "nombre");',
                    paragraphs: [
                        "Se pueden añadir y modificar propiedades mediante asignación.",
                        "delete elimina una propiedad configurable.",
                        "in comprueba si una propiedad existe en el objeto o su cadena de prototipos.",
                        "Object.hasOwn() comprueba si la propiedad pertenece directamente al objeto."
                    ]
                },
                {
                    title: "Métodos estáticos de Object",
                    code: 'const persona = { nombre: "Ana", edad: 22 };\n\nObject.keys(persona);\nObject.values(persona);\nObject.entries(persona);\n\nconst copia = Object.assign({}, persona);\nconst otraCopia = { ...persona };',
                    paragraphs: [
                        "Object.keys() devuelve las claves propias enumerables.",
                        "Object.values() devuelve los valores y Object.entries() devuelve pares clave-valor.",
                        "Object.assign() y spread permiten copiar propiedades propias enumerables, pero las copias son superficiales."
                    ]
                },
                {
                    title: "this",
                    code: 'const persona = {\n    nombre: "Ana",\n    saludar() {\n        return this.nombre;\n    }\n};\n\npersona.saludar(); // "Ana"',
                    paragraphs: [
                        "En un método llamado como objeto.metodo(), this suele referirse al objeto situado antes del punto.",
                        "El valor de this depende de cómo se invoca una función.",
                        "Las funciones flecha no crean su propio this; utilizan el del contexto léxico."
                    ]
                },
                {
                    title: "Clases y herencia",
                    code: 'class Persona {\n    constructor(nombre) {\n        this.nombre = nombre;\n    }\n\n    saludar() {\n        return `Hola, ${this.nombre}`;\n    }\n}\n\nclass Alumno extends Persona {\n    constructor(nombre, curso) {\n        super(nombre);\n        this.curso = curso;\n    }\n}\n\nconst alumno = new Alumno("Ana", "DAW");',
                    paragraphs: [
                        "class proporciona una sintaxis para crear clases y trabajar con prototipos.",
                        "constructor inicializa las instancias.",
                        "extends permite establecer herencia y super() invoca el constructor de la clase base.",
                        "Los métodos de clase se definen en el prototipo y no se enumeran como propiedades propias de la instancia."
                    ]
                },
                {
                    title: "JSON",
                    code: 'const persona = { nombre: "Ana", edad: 22 };\n\nconst texto = JSON.stringify(persona);\nconst objeto = JSON.parse(texto);',
                    paragraphs: [
                        "JSON.stringify() convierte valores compatibles en una cadena JSON.",
                        "JSON.parse() analiza una cadena JSON y crea el valor correspondiente.",
                        "JSON no representa directamente funciones, undefined o referencias circulares como propiedades JSON ordinarias.",
                        "No analices datos externos como si fueran fiables: valida el contenido recibido."
                    ]
                }
            ]
        },

        {
            id: "js-dom",
            title: "7. DOM y manipulación de HTML",

            subsections: [
                {
                    title: "Seleccionar elementos",
                    code: 'const titulo = document.getElementById("titulo");\nconst primero = document.querySelector(".tarjeta");\nconst todos = document.querySelectorAll(".tarjeta");\n\nconsole.log(titulo);\nconsole.log(todos.length);',
                    paragraphs: [
                        "document representa el documento HTML cargado.",
                        "getElementById() busca un elemento por ID.",
                        "querySelector() devuelve el primer elemento que coincide con un selector CSS.",
                        "querySelectorAll() devuelve una NodeList estática con los elementos coincidentes."
                    ]
                },
                {
                    title: "Modificar texto y HTML",
                    code: 'const titulo = document.querySelector("#titulo");\n\ntitulo.textContent = "Nuevo título";\ntitulo.setAttribute("title", "Información adicional");\ntitulo.classList.add("activo");\ntitulo.classList.remove("oculto");\ntitulo.classList.toggle("seleccionado");',
                    paragraphs: [
                        "textContent modifica el contenido textual.",
                        "setAttribute() establece un atributo.",
                        "classList permite añadir, eliminar, alternar y comprobar clases.",
                        "Utiliza textContent para mostrar texto externo. Evita insertar contenido no fiable mediante innerHTML."
                    ]
                },
                {
                    title: "Crear y eliminar elementos",
                    code: 'const elemento = document.createElement("p");\nelemento.textContent = "Nuevo párrafo";\n\ndocument.body.append(elemento);\n\nconst lista = document.querySelector("ul");\nconst item = document.createElement("li");\nitem.textContent = "Elemento";\nlista.append(item);\n\nitem.remove();',
                    paragraphs: [
                        "createElement() crea un nodo HTML.",
                        "append() añade nodos o texto al final de un elemento.",
                        "prepend() inserta contenido al principio.",
                        "remove() elimina un elemento del documento."
                    ]
                },
                {
                    title: "Atributos y propiedades",
                    code: 'const input = document.querySelector("#nombre");\n\nconsole.log(input.value);\nconsole.log(input.checked);\nconsole.log(input.disabled);\n\ninput.value = "Ana";\ninput.disabled = false;',
                    paragraphs: [
                        "Los controles tienen propiedades como value, checked y disabled.",
                        "Las propiedades DOM representan el estado del elemento; los atributos HTML reflejan principalmente la configuración declarada.",
                        "Para leer o cambiar el estado actual de un control, utiliza la propiedad DOM adecuada."
                    ]
                },
                {
                    title: "Navegar por el DOM",
                    code: 'const elemento = document.querySelector(".item");\n\nelemento.parentElement;\nelemento.children;\nelemento.firstElementChild;\nelemento.lastElementChild;\nelemento.nextElementSibling;\nelemento.previousElementSibling;',
                    paragraphs: [
                        "parentElement devuelve el elemento padre.",
                        "children contiene los elementos hijos directos.",
                        "firstElementChild y lastElementChild devuelven el primer y último hijo elemento.",
                        "nextElementSibling y previousElementSibling permiten recorrer hermanos."
                    ]
                },
                {
                    title: "DOMContentLoaded",
                    code: 'document.addEventListener("DOMContentLoaded", () => {\n    const boton = document.querySelector("#boton");\n\n    if (boton) {\n        boton.textContent = "Listo";\n    }\n});',
                    paragraphs: [
                        "DOMContentLoaded se dispara cuando el documento HTML ha sido analizado y el DOM está construido.",
                        "Con scripts externos que utilizan defer normalmente no necesitas esperar manualmente a este evento.",
                        "Comprueba que los elementos existen antes de utilizarlos cuando su presencia no esté garantizada."
                    ]
                }
            ]
        },

        {
            id: "js-eventos",
            title: "8. Eventos de ratón, teclado y formularios",

            subsections: [
                {
                    title: "Eventos de ratón",
                    code: 'const boton = document.querySelector("#boton");\n\nboton.addEventListener("click", () => {\n    console.log("Clic");\n});\n\nboton.addEventListener("dblclick", () => {\n    console.log("Doble clic");\n});\n\nboton.addEventListener("mouseenter", () => {\n    console.log("Puntero dentro");\n});',
                    paragraphs: [
                        "addEventListener() registra una función que se ejecuta cuando ocurre un evento.",
                        "click detecta clics; dblclick detecta doble clic y mouseenter detecta la entrada del puntero.",
                        "Considera también la interacción táctil y por teclado, especialmente en controles personalizados."
                    ]
                },
                {
                    title: "Teclas de teclado",
                    code: 'document.addEventListener("keydown", event => {\n    if (event.key === "ArrowUp") {\n        console.log("Arriba");\n    }\n\n    if (event.key === "ArrowDown") {\n        console.log("Abajo");\n    }\n\n    if (event.key === "ArrowLeft") {\n        console.log("Izquierda");\n    }\n\n    if (event.key === "ArrowRight") {\n        console.log("Derecha");\n    }\n});',
                    paragraphs: [
                        "keydown se dispara cuando se pulsa una tecla.",
                        "event.key devuelve la tecla según la interpretación del teclado, por ejemplo ArrowLeft, Enter o Escape.",
                        "event.code identifica la posición física de la tecla, como KeyA.",
                        "En interfaces que capturan flechas, comprueba si el usuario está escribiendo en un input o textarea antes de interceptarlas."
                    ]
                },
                {
                    title: "Ctrl, Shift y combinaciones",
                    code: 'document.addEventListener("keydown", event => {\n    if (event.ctrlKey && event.key.toLowerCase() === "s") {\n        event.preventDefault();\n        console.log("Guardar dentro de la aplicación");\n    }\n\n    if (event.shiftKey && event.key === "ArrowRight") {\n        console.log("Mayúsculas + flecha derecha");\n    }\n});',
                    paragraphs: [
                        "ctrlKey, shiftKey, altKey y metaKey indican si los modificadores correspondientes están activos.",
                        "preventDefault() cancela el comportamiento predeterminado cuando el evento lo permite.",
                        "No interceptes combinaciones globales sin necesidad: puedes impedir funciones esperadas del navegador."
                    ]
                },
                {
                    title: "Eventos de formularios",
                    code: 'const formulario = document.querySelector("#formulario");\n\nformulario.addEventListener("submit", event => {\n    event.preventDefault();\n\n    const nombre = document.querySelector("#nombre").value;\n    console.log(nombre);\n});',
                    paragraphs: [
                        "submit se produce cuando se intenta enviar un formulario.",
                        "preventDefault() permite gestionar el envío con JavaScript.",
                        "La validación del navegador ayuda a la experiencia de usuario, pero los datos deben validarse también en el servidor."
                    ]
                },
                {
                    title: "Input y change",
                    code: 'const campo = document.querySelector("#nombre");\n\ncampo.addEventListener("input", event => {\n    console.log(event.target.value);\n});\n\ncampo.addEventListener("change", event => {\n    console.log("Valor confirmado:", event.target.value);\n});',
                    paragraphs: [
                        "input se dispara cuando el valor cambia durante la edición.",
                        "change se dispara cuando el cambio se confirma según el tipo de control.",
                        "event.target identifica el elemento que originó el evento."
                    ]
                },
                {
                    title: "Delegación de eventos",
                    code: 'document.querySelector("#lista").addEventListener("click", event => {\n    const boton = event.target.closest("button[data-accion]");\n\n    if (!boton) return;\n\n    console.log(boton.dataset.accion);\n});',
                    paragraphs: [
                        "La delegación consiste en escuchar eventos en un elemento antecesor y determinar qué descendiente los originó.",
                        "Permite gestionar elementos añadidos dinámicamente sin registrar un listener para cada uno.",
                        "closest() busca el elemento coincidente más cercano, empezando por el propio elemento."
                    ]
                },
                {
                    title: "Propagación y prevención",
                    code: 'elemento.addEventListener("click", event => {\n    event.stopPropagation();\n});\n\nformulario.addEventListener("submit", event => {\n    event.preventDefault();\n});',
                    paragraphs: [
                        "Los eventos pueden propagarse por distintas fases del DOM.",
                        "stopPropagation() detiene la propagación del evento.",
                        "preventDefault() cancela la acción predeterminada cuando es cancelable.",
                        "No son métodos equivalentes: uno afecta a la propagación y el otro al comportamiento predeterminado."
                    ]
                }
            ]
        },

        {
            id: "js-timers",
            title: "9. Temporizadores",

            subsections: [
                {
                    title: "setTimeout",
                    code: 'const id = setTimeout(() => {\n    console.log("Ejecutado una vez");\n}, 1000);\n\nclearTimeout(id);',
                    paragraphs: [
                        "setTimeout() programa una función para ejecutarse después de un retraso mínimo aproximado.",
                        "clearTimeout() cancela un temporizador pendiente.",
                        "El retraso real depende de la carga del navegador y de otras condiciones."
                    ]
                },
                {
                    title: "setInterval",
                    code: 'const id = setInterval(() => {\n    console.log("Repetición");\n}, 1000);\n\nclearInterval(id);',
                    paragraphs: [
                        "setInterval() programa ejecuciones repetidas.",
                        "clearInterval() cancela el intervalo.",
                        "Si una operación puede tardar más que el intervalo, considera programar la siguiente ejecución después de terminar la anterior."
                    ]
                }
            ]
        },

        {
            id: "js-string",
            title: "10. Métodos de String",

            subsections: [
                {
                    title: "Consultar y transformar cadenas",
                    code: 'const texto = "JavaScript";\n\ntexto.length;\ntexto.toUpperCase();\ntexto.toLowerCase();\ntexto.includes("Script");\ntexto.startsWith("Java");\ntexto.endsWith("Script");\ntexto.indexOf("Script");',
                    paragraphs: [
                        "length devuelve la longitud de la cadena.",
                        "toUpperCase() y toLowerCase() cambian las mayúsculas y minúsculas.",
                        "includes(), startsWith() y endsWith() comprueban coincidencias.",
                        "indexOf() devuelve la posición de la primera coincidencia o -1."
                    ]
                },
                {
                    title: "Extraer y reemplazar",
                    code: 'const texto = "Hola mundo";\n\ntexto.slice(0, 4); // "Hola"\ntexto.substring(5, 10); // "mundo"\ntexto.replace("mundo", "Ana");\ntexto.replaceAll("a", "o");',
                    paragraphs: [
                        "slice() extrae una porción y permite utilizar índices negativos.",
                        "substring() extrae una porción entre dos posiciones.",
                        "replace() sustituye la primera coincidencia textual o las coincidencias indicadas por una expresión regular.",
                        "replaceAll() sustituye todas las coincidencias literales o las coincidencias de una expresión regular global."
                    ]
                },
                {
                    title: "Separar y limpiar",
                    code: 'const texto = "  Ana, Luis, Eva  ";\n\ntexto.trim();\ntexto.trimStart();\ntexto.trimEnd();\ntexto.split(",");\n\nconst palabras = "hola mundo".split(" ");',
                    paragraphs: [
                        "trim() elimina espacios en blanco al principio y al final.",
                        "trimStart() y trimEnd() limpian un solo extremo.",
                        "split() divide una cadena en un array utilizando un separador."
                    ]
                }
            ]
        },

        {
            id: "js-number-math",
            title: "11. Number y Math",

            subsections: [
                {
                    title: "Number",
                    code: 'Number.isInteger(10); // true\nNumber.isFinite(10); // true\nNumber.isNaN(NaN); // true\n\nNumber.parseInt("42px", 10); // 42\nNumber.parseFloat("3.14"); // 3.14\n\n(3.14159).toFixed(2); // "3.14"',
                    paragraphs: [
                        "Number.isInteger() comprueba si un valor es un entero.",
                        "Number.isFinite() comprueba si es un número finito.",
                        "Number.isNaN() comprueba si el valor es NaN.",
                        "toFixed() devuelve una cadena con una cantidad especificada de decimales; no garantiza por sí sola un cálculo monetario exacto."
                    ]
                },
                {
                    title: "Math",
                    code: 'Math.round(4.6); // 5\nMath.floor(4.9); // 4\nMath.ceil(4.1); // 5\nMath.trunc(4.9); // 4\nMath.abs(-10); // 10\nMath.min(3, 8, 1); // 1\nMath.max(3, 8, 1); // 8\nMath.sqrt(25); // 5\nMath.random(); // [0, 1)',
                    paragraphs: [
                        "Math.round() redondea al entero más cercano.",
                        "Math.floor() redondea hacia menos infinito y Math.ceil() hacia más infinito.",
                        "Math.trunc() elimina la parte decimal.",
                        "Math.abs() devuelve el valor absoluto.",
                        "Math.random() devuelve un número pseudoaleatorio mayor o igual que 0 y menor que 1."
                    ]
                },
                {
                    title: "Número aleatorio entero",
                    code: 'function aleatorio(min, max) {\n    return Math.floor(Math.random() * (max - min + 1)) + min;\n}\n\naleatorio(1, 10);',
                    paragraphs: [
                        "Esta fórmula genera un entero entre min y max, ambos incluidos, cuando los límites son enteros válidos.",
                        "Math.random() no debe utilizarse para generar secretos criptográficos."
                    ]
                }
            ]
        },

        {
            id: "js-date",
            title: "12. Fecha y hora",

            subsections: [
                {
                    title: "Crear fechas",
                    code: 'const ahora = new Date();\nconst fecha = new Date("2026-10-11T10:30:00");\n\nahora.getFullYear();\nahora.getMonth(); // 0-11\nahora.getDate();\nahora.getDay(); // 0-6, domingo = 0\nahora.getHours();\nahora.getMinutes();',
                    paragraphs: [
                        "Date representa una fecha y hora.",
                        "getMonth() devuelve un valor entre 0 y 11.",
                        "getDate() devuelve el día del mes y getDay() el día de la semana.",
                        "Los métodos get... utilizan la hora local; los métodos getUTC... utilizan UTC.",
                        "Las cadenas con fecha y hora sin zona horaria pueden interpretarse como hora local, mientras que una fecha ISO solo con año, mes y día se interpreta como UTC."
                    ]
                },
                {
                    title: "Modificar fechas",
                    code: 'const fecha = new Date();\nfecha.setDate(fecha.getDate() + 7);\n\nconst milisegundos = fecha.getTime();',
                    paragraphs: [
                        "Los métodos set... permiten modificar partes de una fecha.",
                        "getTime() devuelve los milisegundos desde el inicio de la época Unix.",
                        "Al modificar fechas, el calendario ajusta automáticamente los cambios de mes y año."
                    ]
                },
                {
                    title: "Formatear",
                    code: 'const fecha = new Date();\n\nfecha.toLocaleDateString("es-ES");\nfecha.toLocaleTimeString("es-ES");\nfecha.toLocaleString("es-ES", {\n    dateStyle: "long",\n    timeStyle: "short"\n});\n\nfecha.toISOString();',
                    paragraphs: [
                        "Los métodos toLocale... permiten presentar fechas según un idioma y unas opciones.",
                        "toISOString() devuelve una representación ISO en UTC.",
                        "La fecha y hora mostradas al usuario deberían respetar el contexto y la zona horaria de la aplicación."
                    ]
                }
            ]
        },

        {
            id: "js-dom-storage",
            title: "13. Almacenamiento del navegador",

            subsections: [
                {
                    title: "localStorage",
                    code: 'localStorage.setItem("nombre", "Ana");\n\nconst nombre = localStorage.getItem("nombre");\nlocalStorage.removeItem("nombre");\nlocalStorage.clear();',
                    paragraphs: [
                        "localStorage guarda cadenas de forma persistente en el origen correspondiente.",
                        "Los datos normalmente permanecen después de cerrar el navegador.",
                        "No almacenes contraseñas, secretos ni datos sensibles sin una arquitectura de seguridad adecuada.",
                        "El almacenamiento puede estar restringido o producir errores en ciertos contextos."
                    ]
                },
                {
                    title: "sessionStorage",
                    code: 'sessionStorage.setItem("paso", "2");\nconst paso = sessionStorage.getItem("paso");',
                    paragraphs: [
                        "sessionStorage guarda datos durante la sesión de una pestaña.",
                        "Al cerrar la pestaña, su almacenamiento de sesión normalmente desaparece.",
                        "Los métodos principales son similares a los de localStorage."
                    ]
                },
                {
                    title: "Guardar objetos como JSON",
                    code: 'const usuario = { nombre: "Ana", edad: 22 };\n\nlocalStorage.setItem("usuario", JSON.stringify(usuario));\n\nconst texto = localStorage.getItem("usuario");\nconst recuperado = texto ? JSON.parse(texto) : null;',
                    paragraphs: [
                        "El almacenamiento web guarda cadenas, por lo que los objetos se suelen serializar con JSON.stringify().",
                        "JSON.parse() reconstruye los valores compatibles.",
                        "Gestiona errores de análisis y cambios de estructura cuando los datos pueden estar corruptos o proceder de versiones anteriores."
                    ]
                },
                {
                    title: "Cookies",
                    code: 'document.cookie = "tema=oscuro; Path=/; SameSite=Lax";',
                    paragraphs: [
                        "Las cookies pueden enviarse al servidor en solicitudes HTTP según su configuración.",
                        "Las cookies de autenticación deben configurarse desde el servidor con atributos como Secure, HttpOnly y SameSite cuando corresponda.",
                        "JavaScript no puede leer cookies marcadas como HttpOnly.",
                        "No utilices cookies para guardar contraseñas en texto plano."
                    ]
                }
            ]
        },

        {
            id: "js-asincrono",
            title: "14. Programación asíncrona",

            subsections: [
                {
                    title: "Callbacks",
                    code: 'function ejecutar(callback) {\n    console.log("Inicio");\n    callback();\n}\n\nejecutar(() => console.log("Terminado"));',
                    paragraphs: [
                        "Un callback permite ejecutar una función proporcionada por otro código.",
                        "Es habitual en eventos, temporizadores y APIs que notifican resultados posteriormente."
                    ]
                },
                {
                    title: "Promesas",
                    code: 'const promesa = new Promise((resolve, reject) => {\n    const correcto = true;\n\n    if (correcto) {\n        resolve("Operación completada");\n    } else {\n        reject(new Error("Ha ocurrido un error"));\n    }\n});\n\npromesa\n    .then(resultado => console.log(resultado))\n    .catch(error => console.error(error))\n    .finally(() => console.log("Fin"));',
                    paragraphs: [
                        "Una Promise representa el resultado eventual de una operación.",
                        "resolve cumple la promesa y reject la rechaza.",
                        "then() procesa el resultado; catch() gestiona rechazos y finally() ejecuta una acción final.",
                        "Las promesas tienen los estados pendiente, cumplida o rechazada."
                    ]
                },
                {
                    title: "async y await",
                    code: 'async function obtenerDato() {\n    try {\n        const resultado = await Promise.resolve("Hola");\n        console.log(resultado);\n    } catch (error) {\n        console.error(error);\n    }\n}\n\nobtenerDato();',
                    paragraphs: [
                        "Una función async devuelve una promesa.",
                        "await espera el resultado de una promesa dentro de un contexto válido, como una función async.",
                        "try/catch permite gestionar errores durante operaciones asíncronas."
                    ]
                },
                {
                    title: "fetch y API HTTP",
                    code: 'async function cargarUsuarios() {\n    try {\n        const respuesta = await fetch("https://jsonplaceholder.typicode.com/users");\n\n        if (!respuesta.ok) {\n            throw new Error(`HTTP ${respuesta.status}`);\n        }\n\n        const usuarios = await respuesta.json();\n        console.log(usuarios);\n    } catch (error) {\n        console.error("No se pudieron cargar los usuarios:", error);\n    }\n}\n\ncargarUsuarios();',
                    paragraphs: [
                        "fetch() realiza solicitudes de red y devuelve una promesa con un objeto Response.",
                        "Una respuesta HTTP de error, como 404 o 500, no provoca por sí sola el rechazo de fetch(). Comprueba response.ok o response.status.",
                        "response.json() devuelve una promesa que analiza el cuerpo como JSON.",
                        "Las solicitudes entre orígenes pueden estar sujetas a las reglas CORS."
                    ]
                },
                {
                    title: "Promise.all y Promise.allSettled",
                    code: 'const resultados = await Promise.all([\n    fetch("/api/usuarios"),\n    fetch("/api/productos")\n]);\n\nconst estados = await Promise.allSettled([\n    Promise.resolve("OK"),\n    Promise.reject(new Error("Fallo"))\n]);',
                    paragraphs: [
                        "Promise.all() espera a que todas las promesas se cumplan y rechaza si alguna se rechaza.",
                        "Promise.allSettled() espera a que todas terminen, tanto si se cumplen como si se rechazan.",
                        "Estas herramientas permiten coordinar varias operaciones asíncronas."
                    ]
                }
            ]
        },

        {
            id: "js-regex",
            title: "15. Expresiones regulares",

            subsections: [
                {
                    title: "Crear y comprobar patrones",
                    code: 'const patron = /^[A-Z]{2}\\d{4}$/;\n\npatron.test("AB1234"); // true\npatron.test("ab1234"); // false',
                    paragraphs: [
                        "Las expresiones regulares describen patrones para buscar, validar o sustituir texto.",
                        "test() devuelve true o false según exista una coincidencia.",
                        "Los anclajes ^ y $ representan el principio y el final del patrón."
                    ]
                },
                {
                    title: "Métodos habituales",
                    code: 'const texto = "Pedido 123 y pedido 456";\n\ntexto.match(/\\d+/g);\ntexto.replace(/pedido/gi, "Orden");\n"ana@email.com".match(/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/);',
                    paragraphs: [
                        "match() devuelve las coincidencias según el patrón y sus banderas.",
                        "replace() permite sustituir coincidencias.",
                        "Las expresiones regulares sencillas pueden ayudar a validar formatos, pero no garantizan que una dirección de correo exista.",
                        "Para validaciones importantes, aplica las reglas necesarias también en el servidor."
                    ]
                }
            ]
        },

        {
            id: "js-modulos",
            title: "16. Módulos JavaScript",

            subsections: [
                {
                    title: "Exportar e importar",
                    code: '// archivo: matematicas.js\nexport function sumar(a, b) {\n    return a + b;\n}\n\nexport const PI = Math.PI;\n\n// archivo: app.js\nimport { sumar, PI } from "./matematicas.js";\n\nconsole.log(sumar(2, 3));\nconsole.log(PI);',
                    paragraphs: [
                        "Los módulos permiten separar el código en archivos con responsabilidades específicas.",
                        "export expone funciones, variables o clases.",
                        "import permite utilizar las exportaciones de otros módulos.",
                        "Los módulos se cargan con type=\"module\" en HTML y utilizan ámbito propio."
                    ]
                },
                {
                    title: "Exportación por defecto",
                    code: '// archivo: usuario.js\nexport default class Usuario {\n    constructor(nombre) {\n        this.nombre = nombre;\n    }\n}\n\n// archivo: app.js\nimport Usuario from "./usuario.js";',
                    paragraphs: [
                        "Un módulo puede tener una exportación por defecto.",
                        "La exportación por defecto se importa con el nombre que elija quien la importa.",
                        "Los módulos del navegador suelen requerir que la aplicación se sirva mediante HTTP para evitar problemas de seguridad y carga asociados a file://."
                    ]
                }
            ]
        },

        {
            id: "js-bom",
            title: "17. BOM y APIs del navegador",

            subsections: [
                {
                    title: "window y diálogos",
                    code: 'console.log(window.innerWidth);\nconsole.log(window.innerHeight);\n\nalert("Aviso");\nconst confirmado = confirm("¿Continuar?");\nconst nombre = prompt("¿Cómo te llamas?");',
                    paragraphs: [
                        "window representa el contexto global de una ventana del navegador.",
                        "innerWidth e innerHeight indican dimensiones del área de visualización.",
                        "alert(), confirm() y prompt() muestran diálogos nativos y pueden bloquear temporalmente la interacción.",
                        "En aplicaciones completas suele ser preferible crear diálogos propios accesibles."
                    ]
                },
                {
                    title: "location e history",
                    code: 'console.log(location.href);\nconsole.log(location.pathname);\n\n// location.assign("/inicio");\n// history.back();\n// history.forward();\n// history.pushState({}, "", "/perfil");',
                    paragraphs: [
                        "location permite consultar o modificar la URL actual.",
                        "history permite navegar por el historial y gestionar el estado de navegación.",
                        "pushState() modifica la URL y el estado del historial sin cargar necesariamente otra página.",
                        "Si utilizas pushState(), gestiona también los cambios de ruta y la navegación hacia atrás y adelante."
                    ]
                },
                {
                    title: "navigator y portapapeles",
                    code: 'console.log(navigator.language);\nconsole.log(navigator.onLine);\n\nasync function copiar(texto) {\n    await navigator.clipboard.writeText(texto);\n}',
                    paragraphs: [
                        "navigator proporciona información y APIs relacionadas con el entorno del navegador.",
                        "La API moderna de portapapeles normalmente requiere un contexto seguro y permiso o activación del usuario.",
                        "La disponibilidad depende del navegador y de las políticas de seguridad."
                    ]
                },
                {
                    title: "Geolocalización",
                    code: 'navigator.geolocation.getCurrentPosition(\n    posicion => {\n        console.log(posicion.coords.latitude);\n        console.log(posicion.coords.longitude);\n    },\n    error => {\n        console.error(error.message);\n    }\n);',
                    paragraphs: [
                        "La API de geolocalización puede obtener la ubicación cuando el usuario concede permiso.",
                        "Normalmente requiere HTTPS o un contexto seguro equivalente.",
                        "Solicita la ubicación solo cuando sea necesaria y explica su finalidad."
                    ]
                },
                {
                    title: "Redimensionamiento y desplazamiento",
                    code: 'window.addEventListener("resize", () => {\n    console.log(window.innerWidth);\n});\n\nwindow.addEventListener("scroll", () => {\n    console.log(window.scrollY);\n});',
                    paragraphs: [
                        "resize permite detectar cambios en las dimensiones de la ventana.",
                        "scroll permite reaccionar al desplazamiento.",
                        "Los eventos frecuentes pueden requerir optimización para evitar trabajo excesivo."
                    ]
                }
            ]
        },

        {
            id: "js-storage-api",
            title: "18. APIs adicionales del navegador",

            subsections: [
                {
                    title: "Intersection Observer",
                    code: 'const observador = new IntersectionObserver(entradas => {\n    entradas.forEach(entrada => {\n        if (entrada.isIntersecting) {\n            console.log("Elemento visible");\n        }\n    });\n});\n\nobservador.observe(document.querySelector(".objetivo"));',
                    paragraphs: [
                        "IntersectionObserver detecta cambios en la intersección de un elemento con su contenedor o viewport.",
                        "Puede utilizarse para carga diferida, elementos que aparecen al desplazarse y observación de visibilidad."
                    ]
                },
                {
                    title: "Mutation Observer",
                    code: 'const objetivo = document.querySelector("#contenedor");\n\nconst observador = new MutationObserver(mutaciones => {\n    console.log(mutaciones);\n});\n\nobservador.observe(objetivo, {\n    childList: true,\n    subtree: true,\n    attributes: true\n});',
                    paragraphs: [
                        "MutationObserver permite observar cambios en el DOM.",
                        "Puede configurarse para observar hijos, descendientes, atributos o cambios de texto.",
                        "Desconecta el observador con disconnect() cuando ya no sea necesario."
                    ]
                },
                {
                    title: "Web Workers",
                    code: '// app.js\nconst worker = new Worker("worker.js");\nworker.postMessage({ numero: 5 });\nworker.onmessage = event => console.log(event.data);\n\n// worker.js\nself.onmessage = event => {\n    const resultado = event.data.numero ** 2;\n    self.postMessage(resultado);\n};',
                    paragraphs: [
                        "Web Workers ejecutan JavaScript en un hilo separado del principal.",
                        "Permiten realizar cálculos sin bloquear directamente la interfaz.",
                        "Los workers se comunican mediante mensajes y no acceden directamente al DOM."
                    ]
                },
                {
                    title: "Canvas",
                    code: 'const canvas = document.querySelector("canvas");\nconst contexto = canvas.getContext("2d");\n\ncontexto.fillStyle = "#6c9dff";\ncontexto.fillRect(20, 20, 100, 60);',
                    paragraphs: [
                        "Canvas proporciona una superficie de dibujo que se controla con JavaScript.",
                        "getContext(\"2d\") obtiene el contexto de dibujo bidimensional.",
                        "Para gráficos importantes, ofrece una alternativa textual accesible y considera el escalado para pantallas de alta densidad."
                    ]
                },
                {
                    title: "Drag and Drop",
                    code: 'const elemento = document.querySelector(".arrastrable");\nelemento.draggable = true;\n\nelemento.addEventListener("dragstart", event => {\n    event.dataTransfer.setData("text/plain", elemento.id);\n});',
                    paragraphs: [
                        "La API Drag and Drop permite implementar interacciones de arrastrar y soltar.",
                        "Define también una alternativa accesible mediante teclado o controles convencionales."
                    ]
                }
            ]
        },

        {
            id: "js-errores",
            title: "19. Errores y depuración",

            subsections: [
                {
                    title: "try, catch y finally",
                    code: 'try {\n    const datos = JSON.parse("{mal json}");\n    console.log(datos);\n} catch (error) {\n    console.error("No se pudieron analizar los datos", error);\n} finally {\n    console.log("Proceso terminado");\n}',
                    paragraphs: [
                        "try contiene el código que puede producir una excepción.",
                        "catch permite gestionar el error.",
                        "finally se ejecuta al finalizar el bloque, tanto si se produce un error como si no."
                    ]
                },
                {
                    title: "Lanzar errores",
                    code: 'function dividir(a, b) {\n    if (b === 0) {\n        throw new Error("No se puede dividir entre cero");\n    }\n\n    return a / b;\n}',
                    paragraphs: [
                        "throw lanza una excepción.",
                        "Error permite representar fallos con un mensaje y una traza.",
                        "No captures todos los errores para ignorarlos: registra, gestiona o propaga el problema según corresponda."
                    ]
                },
                {
                    title: "Depuración en Chrome",
                    code: 'const numeros = [1, 2, 3];\n\ndebugger;\n\nnumeros.forEach(numero => {\n    console.log(numero);\n});',
                    paragraphs: [
                        "La instrucción debugger pausa la ejecución cuando las herramientas de desarrollo están abiertas y la pausa está habilitada.",
                        "En Chrome puedes revisar variables, pila de llamadas, puntos de interrupción y errores desde DevTools.",
                        "Elimina puntos de interrupción temporales y mensajes de depuración innecesarios antes de publicar."
                    ]
                }
            ]
        },

        {
            id: "js-seguridad",
            title: "20. Seguridad y buenas prácticas",

            subsections: [
                {
                    title: "Evitar inyección HTML",
                    code: 'const mensaje = document.querySelector("#mensaje");\nconst textoExterno = "<img src=x onerror=alert(1)>";\n\nmensaje.textContent = textoExterno;',
                    paragraphs: [
                        "Cuando el contenido procede de usuarios o fuentes externas, utiliza textContent para mostrarlo como texto.",
                        "Insertar datos no fiables mediante innerHTML puede permitir ataques XSS.",
                        "Si necesitas procesar HTML, utiliza una estrategia de sanitización adecuada y mantenida."
                    ]
                },
                {
                    title: "Validación y confianza",
                    code: 'const edad = Number(input.value);\n\nif (!Number.isFinite(edad) || edad < 0) {\n    mostrarError("Introduce una edad válida");\n}',
                    paragraphs: [
                        "Valida los datos antes de utilizarlos y comunica los errores de forma clara.",
                        "La validación en el cliente mejora la experiencia, pero puede eludirse.",
                        "El servidor debe validar las entradas y autorizar las operaciones protegidas."
                    ]
                },
                {
                    title: "Buenas prácticas generales",
                    paragraphs: [
                        "Utiliza nombres descriptivos para variables, funciones y clases.",
                        "Separa responsabilidades en funciones y módulos pequeños.",
                        "Prefiere const cuando no necesites reasignar una variable.",
                        "Evita variables globales innecesarias.",
                        "Gestiona los errores y los estados de carga de las operaciones asíncronas.",
                        "Comprueba compatibilidad, accesibilidad y funcionamiento con teclado.",
                        "No guardes claves secretas ni credenciales privadas en el código del navegador."
                    ]
                }
            ]
        }
    ]
};

console.info("Temario JavaScript cargado correctamente.");
