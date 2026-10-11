
"use strict";

window.DEV_REFERENCE_TOPICS = window.DEV_REFERENCE_TOPICS || {};

window.DEV_REFERENCE_TOPICS.sql = {
    id: "sql",
    title: "SQL",
    category: "BASES DE DATOS",
    description: "Referencia de SQL: consultas, relaciones, modificaciones, diseño, índices y transacciones.",

    sections: [
        {
            id: "sql-fundamentos",
            title: "1. Fundamentos de SQL",
            subsections: [
                {
                    title: "¿Qué es SQL?",
                    paragraphs: [
                        "SQL (Structured Query Language) permite definir, consultar y modificar datos en bases de datos relacionales.",
                        "SQL es un lenguaje declarativo: se indica qué resultado se necesita, no necesariamente cómo obtenerlo.",
                        "MySQL, PostgreSQL, SQL Server, Oracle y SQLite implementan SQL con diferencias de sintaxis y funcionalidades."
                    ]
                },
                {
                    title: "Categorías de instrucciones",
                    code: "-- DDL: definición de estructuras\nCREATE TABLE usuarios (id INT);\n\n-- DML: modificación de datos\nINSERT INTO usuarios (id) VALUES (1);\n\n-- DQL: consulta de datos\nSELECT * FROM usuarios;\n\n-- DML: actualización y eliminación\nUPDATE usuarios SET id = 2 WHERE id = 1;\nDELETE FROM usuarios WHERE id = 2;'",
                    paragraphs: [
                        "DDL define estructuras: CREATE, ALTER y DROP.",
                        "DML modifica datos: INSERT, UPDATE y DELETE.",
                        "DQL suele utilizarse para clasificar las consultas SELECT.",
                        "TCL controla transacciones: COMMIT y ROLLBACK.",
                        "DCL administra permisos, por ejemplo GRANT y REVOKE. La disponibilidad exacta depende del motor."
                    ]
                },
                {
                    title: "Comentarios",
                    code: "-- Comentario de una línea\nSELECT nombre FROM usuarios;\n\n/* Comentario\n   de varias líneas */\nSELECT id FROM usuarios;'",
                    paragraphs: [
                        "-- inicia un comentario de línea en los motores habituales.",
                        "/* ... */ delimita comentarios de bloque."
                    ]
                },
                {
                    title: "Convenciones",
                    code: 'SELECT nombre, apellidos\nFROM usuarios\nWHERE activo = 1\nORDER BY apellidos;',
                    paragraphs: [
                        "Es habitual escribir las palabras clave SQL en mayúsculas para facilitar la lectura.",
                        "Separa las cláusulas en líneas diferentes.",
                        "Utiliza nombres de tablas y columnas descriptivos.",
                        "El punto y coma termina una instrucción en muchos clientes SQL."
                    ]
                }
            ]
        },

        {
            id: "sql-consultas",
            title: "2. Consultas SELECT",
            subsections: [
                {
                    title: "SELECT y FROM",
                    code: 'SELECT nombre, email\nFROM usuarios;\n\nSELECT *\nFROM usuarios;',
                    paragraphs: [
                        "SELECT indica las columnas que se quieren obtener.",
                        "FROM indica las tablas o fuentes de datos.",
                        "El asterisco selecciona todas las columnas; en código habitual es preferible enumerar las necesarias."
                    ]
                },
                {
                    title: "Alias con AS",
                    code: 'SELECT\n    nombre AS nombre_usuario,\n    precio * cantidad AS importe_total\nFROM pedidos;',
                    paragraphs: [
                        "AS asigna un alias a una columna o expresión.",
                        "Los alias hacen que los resultados sean más legibles.",
                        "En muchos motores, AS puede omitirse en determinados alias."
                    ]
                },
                {
                    title: "DISTINCT",
                    code: 'SELECT DISTINCT ciudad\nFROM usuarios;',
                    paragraphs: [
                        "DISTINCT elimina filas duplicadas de la combinación de columnas seleccionada.",
                        "DISTINCT puede aplicarse a más de una columna."
                    ]
                },
                {
                    title: "ORDER BY",
                    code: 'SELECT nombre, edad\nFROM usuarios\nORDER BY edad ASC, nombre DESC;',
                    paragraphs: [
                        "ORDER BY ordena el resultado.",
                        "ASC ordena de menor a mayor o alfabéticamente; es el valor predeterminado habitual.",
                        "DESC ordena de mayor a menor o en orden alfabético inverso.",
                        "Se pueden especificar varias columnas para desempatar."
                    ]
                },
                {
                    title: "LIMIT y paginación",
                    code: 'SELECT id, nombre\nFROM usuarios\nORDER BY id\nLIMIT 10 OFFSET 20;',
                    paragraphs: [
                        "LIMIT restringe el número de filas devueltas en MySQL, PostgreSQL y SQLite.",
                        "OFFSET omite las primeras filas del resultado.",
                        "SQL Server utiliza normalmente TOP u OFFSET ... FETCH; Oracle tiene sus propias opciones según la versión.",
                        "Utiliza un orden estable para evitar resultados inconsistentes al paginar."
                    ]
                }
            ]
        },

        {
            id: "sql-filtros",
            title: "3. Filtros y condiciones",
            subsections: [
                {
                    title: "WHERE",
                    code: 'SELECT nombre, edad\nFROM usuarios\nWHERE edad >= 18;',
                    paragraphs: [
                        "WHERE filtra las filas que cumplen una condición.",
                        "Los operadores habituales incluyen =, <>, !=, <, >, <= y >=, aunque <> es el operador estándar de desigualdad."
                    ]
                },
                {
                    title: "AND, OR y NOT",
                    code: 'SELECT *\nFROM usuarios\nWHERE activo = 1\n  AND (ciudad = \'Madrid\' OR ciudad = \'Getafe\');',
                    paragraphs: [
                        "AND exige que ambas condiciones sean verdaderas.",
                        "OR permite que se cumpla alguna condición.",
                        "NOT niega una condición.",
                        "Utiliza paréntesis para dejar clara la prioridad lógica."
                    ]
                },
                {
                    title: "BETWEEN",
                    code: 'SELECT *\nFROM productos\nWHERE precio BETWEEN 10 AND 50;',
                    paragraphs: [
                        "BETWEEN comprueba si un valor está dentro de un intervalo inclusivo.",
                        "Los límites 10 y 50 se incluyen en el ejemplo."
                    ]
                },
                {
                    title: "IN y NOT IN",
                    code: 'SELECT *\nFROM usuarios\nWHERE ciudad IN (\'Madrid\', \'Getafe\', \'Leganés\');',
                    paragraphs: [
                        "IN comprueba si un valor coincide con alguno de los valores indicados.",
                        "NOT IN excluye los valores indicados.",
                        "Ten cuidado con NULL en una lista de NOT IN, ya que puede provocar resultados desconocidos."
                    ]
                },
                {
                    title: "LIKE y comodines",
                    code: 'SELECT * FROM usuarios WHERE nombre LIKE \'A%\';\nSELECT * FROM usuarios WHERE nombre LIKE \'%ana%\';\nSELECT * FROM usuarios WHERE codigo LIKE \'A_C\';',
                    paragraphs: [
                        "% representa cero o más caracteres.",
                        "_ representa exactamente un carácter.",
                        "La sensibilidad a mayúsculas depende del motor, la intercalación y el tipo de comparación."
                    ]
                },
                {
                    title: "IS NULL",
                    code: 'SELECT *\nFROM usuarios\nWHERE telefono IS NULL;\n\nSELECT *\nFROM usuarios\nWHERE telefono IS NOT NULL;',
                    paragraphs: [
                        "NULL representa un valor desconocido o ausente.",
                        "No debe compararse con = NULL ni <> NULL.",
                        "Utiliza IS NULL o IS NOT NULL."
                    ]
                },
                {
                    title: "CASE",
                    code: 'SELECT nombre,\n    CASE\n        WHEN edad < 18 THEN \'Menor\'\n        WHEN edad < 65 THEN \'Adulto\'\n        ELSE \'Senior\'\n    END AS grupo_edad\nFROM usuarios;',
                    paragraphs: [
                        "CASE devuelve un valor según las condiciones evaluadas.",
                        "Se puede utilizar en SELECT, ORDER BY y otras expresiones compatibles."
                    ]
                }
            ]
        },

        {
            id: "sql-funciones",
            title: "4. Funciones SQL",
            subsections: [
                {
                    title: "Funciones de texto",
                    code: 'SELECT\n    UPPER(nombre),\n    LOWER(email),\n    LENGTH(nombre),\n    CONCAT(nombre, \' \', apellidos)\nFROM usuarios;',
                    paragraphs: [
                        "UPPER() convierte a mayúsculas y LOWER() a minúsculas.",
                        "CONCAT() concatena cadenas en motores que ofrecen esta función.",
                        "La función de longitud y su comportamiento con caracteres Unicode pueden variar: por ejemplo, MySQL dispone de LENGTH() y CHAR_LENGTH().",
                        "Las funciones disponibles y su sintaxis varían entre motores."
                    ]
                },
                {
                    title: "Funciones numéricas",
                    code: 'SELECT\n    ABS(-10),\n    ROUND(12.567, 2),\n    CEIL(4.2),\n    FLOOR(4.8),\n    MOD(10, 3);',
                    paragraphs: [
                        "ABS() obtiene el valor absoluto.",
                        "ROUND() redondea un número.",
                        "CEIL() redondea hacia arriba y FLOOR() hacia abajo.",
                        "MOD() calcula el resto; también puede existir el operador % según el motor."
                    ]
                },
                {
                    title: "Fechas y horas",
                    code: 'SELECT CURRENT_DATE;\nSELECT CURRENT_TIMESTAMP;\n\n-- MySQL\nSELECT DATE_ADD(CURRENT_DATE, INTERVAL 7 DAY);',
                    paragraphs: [
                        "CURRENT_DATE devuelve la fecha actual.",
                        "CURRENT_TIMESTAMP devuelve la fecha y hora actuales según las reglas del motor y la sesión.",
                        "Las funciones para sumar fechas, extraer partes y formatear resultados cambian entre motores."
                    ]
                },
                {
                    title: "COALESCE y NULLIF",
                    code: 'SELECT COALESCE(telefono, \'Sin teléfono\') AS telefono\nFROM usuarios;\n\nSELECT NULLIF(precio, 0)\nFROM productos;',
                    paragraphs: [
                        "COALESCE devuelve el primer argumento que no sea NULL.",
                        "NULLIF devuelve NULL si sus dos argumentos son iguales; de lo contrario, devuelve el primer argumento.",
                        "Son útiles para manejar valores ausentes y evitar determinadas operaciones con valores especiales."
                    ]
                }
            ]
        },

        {
            id: "sql-agregacion",
            title: "5. Agregación y agrupaciones",
            subsections: [
                {
                    title: "COUNT, SUM, AVG, MIN y MAX",
                    code: 'SELECT\n    COUNT(*) AS total,\n    SUM(precio) AS suma_precios,\n    AVG(precio) AS precio_medio,\n    MIN(precio) AS minimo,\n    MAX(precio) AS maximo\nFROM productos;',
                    paragraphs: [
                        "COUNT(*) cuenta las filas.",
                        "COUNT(columna) cuenta los valores no NULL de esa columna.",
                        "SUM() calcula una suma y AVG() una media.",
                        "MIN() y MAX() obtienen el mínimo y el máximo.",
                        "Las funciones agregadas generalmente ignoran los valores NULL, salvo COUNT(*), que cuenta las filas."
                    ]
                },
                {
                    title: "GROUP BY",
                    code: 'SELECT ciudad, COUNT(*) AS total_usuarios\nFROM usuarios\nGROUP BY ciudad;',
                    paragraphs: [
                        "GROUP BY agrupa filas que comparten los valores de las columnas indicadas.",
                        "Permite calcular agregaciones por ciudad, categoría, cliente u otro criterio.",
                        "Las columnas seleccionadas deben cumplir las reglas de agrupación del motor."
                    ]
                },
                {
                    title: "HAVING",
                    code: 'SELECT ciudad, COUNT(*) AS total\nFROM usuarios\nGROUP BY ciudad\nHAVING COUNT(*) >= 10;',
                    paragraphs: [
                        "HAVING filtra grupos después de la agrupación.",
                        "WHERE filtra filas antes de agrupar.",
                        "HAVING suele utilizarse con funciones agregadas."
                    ]
                },
                {
                    title: "WHERE frente a HAVING",
                    code: 'SELECT ciudad, COUNT(*) AS total\nFROM usuarios\nWHERE activo = 1\nGROUP BY ciudad\nHAVING COUNT(*) > 5;',
                    paragraphs: [
                        "WHERE selecciona únicamente usuarios activos antes de agrupar.",
                        "GROUP BY reúne las filas por ciudad.",
                        "HAVING conserva solo las ciudades cuyo grupo supera cinco usuarios activos."
                    ]
                }
            ]
        },

        {
            id: "sql-joins",
            title: "6. Relaciones y JOIN",
            subsections: [
                {
                    title: "INNER JOIN",
                    code: 'SELECT u.nombre, p.fecha\nFROM usuarios AS u\nINNER JOIN pedidos AS p\n    ON u.id = p.usuario_id;',
                    paragraphs: [
                        "INNER JOIN devuelve filas que tienen coincidencia en ambas tablas.",
                        "ON define la condición de unión.",
                        "Los alias u y p simplifican las referencias a las tablas."
                    ]
                },
                {
                    title: "LEFT JOIN",
                    code: 'SELECT u.nombre, p.id AS pedido_id\nFROM usuarios AS u\nLEFT JOIN pedidos AS p\n    ON u.id = p.usuario_id;',
                    paragraphs: [
                        "LEFT JOIN conserva todas las filas de la tabla izquierda.",
                        "Cuando no hay coincidencia en la tabla derecha, sus columnas aparecen como NULL."
                    ]
                },
                {
                    title: "RIGHT JOIN",
                    code: 'SELECT u.nombre, p.id AS pedido_id\nFROM usuarios AS u\nRIGHT JOIN pedidos AS p\n    ON u.id = p.usuario_id;',
                    paragraphs: [
                        "RIGHT JOIN conserva todas las filas de la tabla derecha.",
                        "Puedes reescribir muchos RIGHT JOIN invirtiendo el orden de las tablas y utilizando LEFT JOIN.",
                        "La disponibilidad depende del motor."
                    ]
                },
                {
                    title: "CROSS JOIN",
                    code: 'SELECT colores.nombre, tallas.nombre\nFROM colores\nCROSS JOIN tallas;',
                    paragraphs: [
                        "CROSS JOIN produce el producto cartesiano entre dos conjuntos de filas.",
                        "Si una tabla tiene 3 filas y otra 4, el resultado contiene 12 combinaciones."
                    ]
                },
                {
                    title: "Unir más de dos tablas",
                    code: 'SELECT u.nombre, p.id AS pedido_id, pr.nombre AS producto\nFROM usuarios AS u\nJOIN pedidos AS p ON p.usuario_id = u.id\nJOIN detalle_pedido AS d ON d.pedido_id = p.id\nJOIN productos AS pr ON pr.id = d.producto_id;',
                    paragraphs: [
                        "Una consulta puede enlazar varias tablas mediante sus relaciones.",
                        "Cada JOIN debe tener una condición adecuada para evitar combinaciones no deseadas.",
                        "Revisa la cardinalidad de las relaciones para no duplicar resultados accidentalmente."
                    ]
                },
                {
                    title: "Buscar registros sin coincidencia",
                    code: 'SELECT u.id, u.nombre\nFROM usuarios AS u\nLEFT JOIN pedidos AS p\n    ON p.usuario_id = u.id\nWHERE p.id IS NULL;',
                    paragraphs: [
                        "Un LEFT JOIN seguido de una comprobación IS NULL puede encontrar filas sin coincidencias.",
                        "El ejemplo devuelve usuarios que no tienen pedidos.",
                        "Asegúrate de comprobar una columna de la tabla derecha que sea NULL solo cuando no existe una coincidencia."
                    ]
                }
            ]
        },

        {
            id: "sql-subconsultas",
            title: "7. Subconsultas y conjuntos",
            subsections: [
                {
                    title: "Subconsulta escalar",
                    code: 'SELECT nombre, precio\nFROM productos\nWHERE precio > (\n    SELECT AVG(precio)\n    FROM productos\n);',
                    paragraphs: [
                        "Una subconsulta es una consulta dentro de otra instrucción.",
                        "Una subconsulta escalar devuelve un único valor.",
                        "El ejemplo obtiene los productos cuyo precio supera la media."
                    ]
                },
                {
                    title: "IN con subconsulta",
                    code: 'SELECT nombre\nFROM usuarios\nWHERE id IN (\n    SELECT usuario_id\n    FROM pedidos\n);',
                    paragraphs: [
                        "IN puede comparar un valor con los resultados de una subconsulta.",
                        "El ejemplo obtiene usuarios que aparecen en pedidos."
                    ]
                },
                {
                    title: "EXISTS",
                    code: 'SELECT u.nombre\nFROM usuarios AS u\nWHERE EXISTS (\n    SELECT 1\n    FROM pedidos AS p\n    WHERE p.usuario_id = u.id\n);',
                    paragraphs: [
                        "EXISTS comprueba si la subconsulta devuelve al menos una fila.",
                        "La correlación relaciona la subconsulta con la fila externa.",
                        "NOT EXISTS permite buscar registros sin coincidencias."
                    ]
                },
                {
                    title: "UNION y UNION ALL",
                    code: 'SELECT email FROM clientes\nUNION\nSELECT email FROM proveedores;\n\nSELECT email FROM clientes\nUNION ALL\nSELECT email FROM proveedores;',
                    paragraphs: [
                        "UNION combina los resultados compatibles y elimina duplicados.",
                        "UNION ALL combina los resultados sin eliminar duplicados.",
                        "Las consultas deben devolver el mismo número de columnas con tipos compatibles.",
                        "El orden final no está garantizado sin ORDER BY."
                    ]
                },
                {
                    title: "CTE con WITH",
                    code: 'WITH pedidos_por_usuario AS (\n    SELECT usuario_id, COUNT(*) AS total\n    FROM pedidos\n    GROUP BY usuario_id\n)\nSELECT u.nombre, p.total\nFROM usuarios AS u\nJOIN pedidos_por_usuario AS p\n    ON p.usuario_id = u.id;',
                    paragraphs: [
                        "WITH define una expresión de tabla común, o CTE.",
                        "Las CTE permiten dividir consultas complejas en partes con nombre.",
                        "Las CTE recursivas permiten ciertos recorridos jerárquicos cuando el motor las admite."
                    ]
                }
            ]
        },

        {
            id: "sql-modificacion",
            title: "8. Insertar, actualizar y eliminar",
            subsections: [
                {
                    title: "INSERT",
                    code: 'INSERT INTO usuarios (nombre, email)\nVALUES (\'Ana\', \'ana@example.com\');',
                    paragraphs: [
                        "INSERT INTO añade filas.",
                        "Especifica las columnas para que la instrucción no dependa innecesariamente del orden físico de la tabla.",
                        "Los valores deben ser compatibles con los tipos y restricciones de las columnas."
                    ]
                },
                {
                    title: "Insertar varias filas",
                    code: 'INSERT INTO productos (nombre, precio)\nVALUES\n    (\'Teclado\', 29.99),\n    (\'Ratón\', 14.50),\n    (\'Monitor\', 159.00);',
                    paragraphs: [
                        "Muchos motores permiten insertar varias filas en una sola instrucción.",
                        "Esto puede reducir el número de operaciones necesarias."
                    ]
                },
                {
                    title: "INSERT desde SELECT",
                    code: 'INSERT INTO usuarios_archivados (id, nombre)\nSELECT id, nombre\nFROM usuarios\nWHERE activo = 0;',
                    paragraphs: [
                        "INSERT ... SELECT inserta el resultado de una consulta.",
                        "Las columnas de la consulta deben corresponder a las columnas de destino."
                    ]
                },
                {
                    title: "UPDATE",
                    code: 'UPDATE productos\nSET precio = 24.99\nWHERE id = 10;',
                    paragraphs: [
                        "UPDATE modifica filas existentes.",
                        "SET indica los valores nuevos.",
                        "Comprueba el WHERE antes de ejecutar la instrucción."
                    ]
                },
                {
                    title: "Actualizar con expresión",
                    code: 'UPDATE productos\nSET precio = precio * 1.05\nWHERE categoria_id = 2;',
                    paragraphs: [
                        "Las expresiones de SET pueden calcular el nuevo valor a partir del existente.",
                        "El ejemplo incrementa un 5 % los precios de la categoría indicada."
                    ]
                },
                {
                    title: "DELETE",
                    code: 'DELETE FROM usuarios\nWHERE id = 10;',
                    paragraphs: [
                        "DELETE elimina filas de una tabla.",
                        "Sin WHERE, elimina todas las filas de la tabla, sujeto a las restricciones y al comportamiento del motor.",
                        "DELETE no equivale a DROP: la tabla sigue existiendo."
                    ]
                },
                {
                    title: "Antes de modificar datos",
                    code: '-- Comprueba primero qué filas coinciden\nSELECT *\nFROM usuarios\nWHERE activo = 0;\n\n-- Después de verificar, ejecuta la modificación\nUPDATE usuarios\nSET activo = 1\nWHERE activo = 0;',
                    paragraphs: [
                        "Comprueba con SELECT qué filas afectará una modificación.",
                        "Utiliza condiciones específicas y revisa el número de filas afectadas.",
                        "Para cambios importantes, considera ejecutarlos dentro de una transacción cuando el motor y la tabla lo permitan."
                    ]
                }
            ]
        },

        {
            id: "sql-estructuras",
            title: "9. DDL: tablas y estructuras",
            subsections: [
                {
                    title: "CREATE TABLE",
                    code: 'CREATE TABLE usuarios (\n    id INT PRIMARY KEY,\n    nombre VARCHAR(100) NOT NULL,\n    email VARCHAR(255) UNIQUE,\n    edad INT,\n    activo BOOLEAN DEFAULT TRUE\n);',
                    paragraphs: [
                        "CREATE TABLE crea una tabla.",
                        "PRIMARY KEY identifica de forma única cada fila.",
                        "NOT NULL impide que una columna almacene NULL.",
                        "UNIQUE impone una restricción de unicidad.",
                        "DEFAULT establece un valor predeterminado cuando corresponde."
                    ]
                },
                {
                    title: "Tipos de datos habituales",
                    code: 'id INT\nprecio DECIMAL(10, 2)\nnombre VARCHAR(100)\ndescripcion TEXT\nfecha DATE\nfecha_hora TIMESTAMP\nactivo BOOLEAN',
                    paragraphs: [
                        "INT representa números enteros.",
                        "DECIMAL(p, s) representa valores decimales exactos, especialmente útiles para importes.",
                        "VARCHAR(n) almacena cadenas de longitud variable.",
                        "TEXT almacena texto; sus límites y características dependen del motor.",
                        "DATE almacena fechas y TIMESTAMP suele representar una fecha y hora con reglas específicas del motor.",
                        "BOOLEAN puede implementarse de manera diferente según la base de datos."
                    ]
                },
                {
                    title: "AUTO_INCREMENT en MySQL",
                    code: 'CREATE TABLE usuarios (\n    id INT AUTO_INCREMENT PRIMARY KEY,\n    nombre VARCHAR(100) NOT NULL\n);',
                    paragraphs: [
                        "En MySQL, AUTO_INCREMENT genera valores numéricos automáticamente.",
                        "PostgreSQL dispone de identity columns y secuencias.",
                        "SQL Server utiliza IDENTITY y SQLite tiene sus propias reglas para INTEGER PRIMARY KEY."
                    ]
                },
                {
                    title: "ALTER TABLE",
                    code: 'ALTER TABLE usuarios\nADD COLUMN telefono VARCHAR(20);\n\nALTER TABLE usuarios\nMODIFY COLUMN nombre VARCHAR(150) NOT NULL;',
                    paragraphs: [
                        "ALTER TABLE modifica la estructura de una tabla.",
                        "ADD COLUMN añade una columna.",
                        "La sintaxis para modificar o renombrar columnas varía entre motores; MODIFY COLUMN es una forma específica de MySQL."
                    ]
                },
                {
                    title: "DROP y TRUNCATE",
                    code: 'DROP TABLE usuarios_temporales;\n\nTRUNCATE TABLE registros_temporales;',
                    paragraphs: [
                        "DROP TABLE elimina la tabla y su definición.",
                        "TRUNCATE TABLE elimina todas las filas mediante una operación específica del motor.",
                        "TRUNCATE no utiliza WHERE y su comportamiento transaccional, restricciones y reinicio de contadores dependen del motor."
                    ]
                }
            ]
        },

        {
            id: "sql-relaciones",
            title: "10. Claves y restricciones",
            subsections: [
                {
                    title: "Clave primaria",
                    code: 'CREATE TABLE departamentos (\n    id INT PRIMARY KEY,\n    nombre VARCHAR(100) NOT NULL\n);',
                    paragraphs: [
                        "Una clave primaria identifica de forma única cada fila.",
                        "No puede contener NULL.",
                        "Una tabla tiene una sola restricción de clave primaria, que puede estar compuesta por varias columnas."
                    ]
                },
                {
                    title: "Clave foránea",
                    code: 'CREATE TABLE empleados (\n    id INT PRIMARY KEY,\n    nombre VARCHAR(100) NOT NULL,\n    departamento_id INT,\n    FOREIGN KEY (departamento_id)\n        REFERENCES departamentos(id)\n);',
                    paragraphs: [
                        "Una clave foránea establece una relación con una clave candidata de otra tabla.",
                        "Ayuda a mantener la integridad referencial.",
                        "El motor puede rechazar una inserción o modificación que viole la relación."
                    ]
                },
                {
                    title: "ON DELETE y ON UPDATE",
                    code: 'CREATE TABLE pedidos (\n    id INT PRIMARY KEY,\n    usuario_id INT,\n    FOREIGN KEY (usuario_id)\n        REFERENCES usuarios(id)\n        ON DELETE RESTRICT\n        ON UPDATE CASCADE\n);',
                    paragraphs: [
                        "CASCADE propaga determinados cambios a las filas relacionadas.",
                        "RESTRICT o NO ACTION pueden impedir operaciones que violen la integridad referencial.",
                        "SET NULL establece NULL en la clave foránea cuando está permitido.",
                        "Comprueba la sintaxis y el soporte de cada acción en el motor elegido."
                    ]
                },
                {
                    title: "CHECK",
                    code: 'CREATE TABLE productos (\n    id INT PRIMARY KEY,\n    precio DECIMAL(10, 2) NOT NULL,\n    stock INT NOT NULL,\n    CHECK (precio >= 0),\n    CHECK (stock >= 0)\n);',
                    paragraphs: [
                        "CHECK define una condición que deben cumplir los valores de una fila.",
                        "El soporte y la aplicación efectiva de CHECK dependen de la versión y el motor."
                    ]
                },
                {
                    title: "UNIQUE y claves compuestas",
                    code: 'CREATE TABLE matriculas (\n    alumno_id INT,\n    curso_id INT,\n    fecha DATE NOT NULL,\n    PRIMARY KEY (alumno_id, curso_id)\n);',
                    paragraphs: [
                        "Una clave compuesta utiliza varias columnas para identificar una fila.",
                        "UNIQUE impide combinaciones duplicadas según las reglas del motor.",
                        "Las reglas de NULL en restricciones UNIQUE varían entre bases de datos."
                    ]
                }
            ]
        },

        {
            id: "sql-diseno",
            title: "11. Diseño y normalización",
            subsections: [
                {
                    title: "Relación uno a uno",
                    paragraphs: [
                        "Cada fila de una tabla se relaciona con, como máximo, una fila de otra tabla y viceversa.",
                        "Puede implementarse mediante una clave foránea con una restricción UNIQUE o mediante una clave primaria compartida."
                    ]
                },
                {
                    title: "Relación uno a muchos",
                    paragraphs: [
                        "Una fila de la tabla principal puede relacionarse con varias filas de la tabla dependiente.",
                        "La clave foránea suele almacenarse en el lado de muchos.",
                        "Ejemplo: un usuario puede tener varios pedidos."
                    ]
                },
                {
                    title: "Relación muchos a muchos",
                    code: 'CREATE TABLE alumno_curso (\n    alumno_id INT NOT NULL,\n    curso_id INT NOT NULL,\n    PRIMARY KEY (alumno_id, curso_id),\n    FOREIGN KEY (alumno_id) REFERENCES alumnos(id),\n    FOREIGN KEY (curso_id) REFERENCES cursos(id)\n);',
                    paragraphs: [
                        "Una relación muchos a muchos se representa habitualmente mediante una tabla intermedia.",
                        "La tabla intermedia contiene las claves foráneas de las dos entidades.",
                        "Puede almacenar atributos propios de la relación, como fecha de matrícula o calificación."
                    ]
                },
                {
                    title: "Primera forma normal (1FN)",
                    paragraphs: [
                        "Cada atributo debe almacenar un valor del dominio previsto, sin grupos repetidos que deban modelarse como varias filas o relaciones.",
                        "Evita guardar listas de valores independientes en una sola columna cuando deben consultarse y relacionarse como datos separados."
                    ]
                },
                {
                    title: "Segunda forma normal (2FN)",
                    paragraphs: [
                        "La tabla cumple 1FN.",
                        "Cada atributo no principal depende funcionalmente de la clave completa, no solo de una parte de una clave candidata compuesta."
                    ]
                },
                {
                    title: "Tercera forma normal (3FN)",
                    paragraphs: [
                        "La tabla cumple 2FN.",
                        "Se evitan determinadas dependencias transitivas de atributos no principales respecto de claves candidatas.",
                        "La normalización ayuda a reducir redundancias y anomalías de inserción, actualización y eliminación."
                    ]
                }
            ]
        },

        {
            id: "sql-indices",
            title: "12. Índices y rendimiento",
            subsections: [
                {
                    title: "Crear un índice",
                    code: 'CREATE INDEX idx_usuarios_email\nON usuarios(email);',
                    paragraphs: [
                        "Un índice puede acelerar búsquedas, uniones y ordenaciones.",
                        "Los índices ocupan espacio y añaden trabajo a las operaciones de inserción, actualización y eliminación."
                    ]
                },
                {
                    title: "Índice único",
                    code: 'CREATE UNIQUE INDEX idx_usuarios_email_unico\nON usuarios(email);',
                    paragraphs: [
                        "Un índice único impide duplicados según las reglas del motor.",
                        "Las restricciones UNIQUE y los índices únicos están relacionados, pero sus posibilidades y semántica pueden variar."
                    ]
                },
                {
                    title: "Índice compuesto",
                    code: 'CREATE INDEX idx_pedidos_usuario_fecha\nON pedidos(usuario_id, fecha);',
                    paragraphs: [
                        "Un índice compuesto utiliza varias columnas.",
                        "El orden de las columnas influye en las consultas que pueden aprovecharlo.",
                        "El índice del ejemplo puede ser útil para filtrar por usuario y ordenar o filtrar por fecha."
                    ]
                },
                {
                    title: "EXPLAIN",
                    code: 'EXPLAIN\nSELECT *\nFROM pedidos\nWHERE usuario_id = 10;',
                    paragraphs: [
                        "EXPLAIN muestra información sobre el plan de ejecución de una consulta.",
                        "Permite estudiar índices, tipos de acceso y operaciones que el optimizador considera.",
                        "La salida y las opciones de EXPLAIN varían entre motores."
                    ]
                },
                {
                    title: "Buenas prácticas de rendimiento",
                    paragraphs: [
                        "Selecciona únicamente las columnas necesarias.",
                        "Indexa las columnas adecuadas según las consultas reales, no indiscriminadamente.",
                        "Revisa los planes de ejecución de consultas costosas.",
                        "Evita transformar innecesariamente una columna indexada dentro de una condición si eso impide aprovechar el índice.",
                        "Comprueba los datos y la distribución real antes de optimizar."
                    ]
                }
            ]
        },

        {
            id: "sql-transacciones",
            title: "13. Transacciones",
            subsections: [
                {
                    title: "BEGIN, COMMIT y ROLLBACK",
                    code: 'START TRANSACTION;\n\nUPDATE cuentas\nSET saldo = saldo - 100\nWHERE id = 1;\n\nUPDATE cuentas\nSET saldo = saldo + 100\nWHERE id = 2;\n\nCOMMIT;',
                    paragraphs: [
                        "Una transacción agrupa operaciones que deben tratarse como una unidad lógica.",
                        "COMMIT confirma los cambios.",
                        "ROLLBACK revierte los cambios no confirmados cuando el motor y el contexto transaccional lo permiten.",
                        "La sintaxis para iniciar transacciones varía; START TRANSACTION es habitual en MySQL y BEGIN se utiliza en varios motores."
                    ]
                },
                {
                    title: "ACID",
                    paragraphs: [
                        "Atomicidad: la transacción se completa como unidad o se revierte.",
                        "Consistencia: las operaciones mantienen las reglas de integridad definidas.",
                        "Aislamiento: las transacciones concurrentes se coordinan según el nivel de aislamiento.",
                        "Durabilidad: los cambios confirmados se conservan según las garantías del sistema."
                    ]
                },
                {
                    title: "SAVEPOINT",
                    code: 'START TRANSACTION;\n\nUPDATE productos\nSET stock = stock - 1\nWHERE id = 10;\n\nSAVEPOINT despues_stock;\n\nUPDATE productos\nSET precio = -1\nWHERE id = 10;\n\nROLLBACK TO SAVEPOINT despues_stock;\nCOMMIT;',
                    paragraphs: [
                        "SAVEPOINT marca un punto dentro de una transacción.",
                        "ROLLBACK TO SAVEPOINT permite deshacer parte del trabajo sin revertir necesariamente toda la transacción.",
                        "El soporte y las reglas exactas dependen del motor."
                    ]
                },
                {
                    title: "Niveles de aislamiento",
                    paragraphs: [
                        "READ UNCOMMITTED permite el nivel más débil en los motores que lo implementan.",
                        "READ COMMITTED impide lecturas sucias, pero puede permitir otros cambios entre lecturas.",
                        "REPEATABLE READ ofrece garantías adicionales para lecturas repetidas.",
                        "SERIALIZABLE busca el comportamiento equivalente a una ejecución serial.",
                        "Los fenómenos permitidos y la implementación concreta varían entre motores."
                    ]
                }
            ]
        },

        {
            id: "sql-vistas",
            title: "14. Vistas y programación SQL",
            subsections: [
                {
                    title: "Crear una vista",
                    code: 'CREATE VIEW usuarios_activos AS\nSELECT id, nombre, email\nFROM usuarios\nWHERE activo = 1;',
                    paragraphs: [
                        "Una vista guarda una consulta con nombre.",
                        "Al consultar la vista, el motor obtiene resultados a partir de su definición y los datos actuales, según su implementación.",
                        "Las vistas pueden simplificar consultas y limitar las columnas que se exponen."
                    ]
                },
                {
                    title: "Eliminar o reemplazar una vista",
                    code: 'DROP VIEW usuarios_activos;',
                    paragraphs: [
                        "DROP VIEW elimina la definición de una vista.",
                        "CREATE OR REPLACE VIEW está disponible en varios motores, pero no en todos con la misma sintaxis."
                    ]
                },
                {
                    title: "Funciones de ventana",
                    code: 'SELECT\n    usuario_id,\n    fecha,\n    importe,\n    ROW_NUMBER() OVER (\n        PARTITION BY usuario_id\n        ORDER BY fecha DESC\n    ) AS numero_pedido\nFROM pedidos;',
                    paragraphs: [
                        "Las funciones de ventana calculan resultados relacionados con otras filas sin agruparlas en una única fila por grupo.",
                        "PARTITION BY divide las filas en grupos.",
                        "ORDER BY define el orden utilizado dentro de la ventana.",
                        "ROW_NUMBER() asigna una numeración dentro de cada partición."
                    ]
                },
                {
                    title: "RANK y DENSE_RANK",
                    code: 'SELECT\n    nombre,\n    puntuacion,\n    RANK() OVER (ORDER BY puntuacion DESC) AS puesto,\n    DENSE_RANK() OVER (ORDER BY puntuacion DESC) AS puesto_denso\nFROM jugadores;',
                    paragraphs: [
                        "RANK() asigna el mismo puesto a los empates y deja huecos en la numeración posterior.",
                        "DENSE_RANK() asigna el mismo puesto a los empates sin dejar huecos.",
                        "El soporte de funciones de ventana depende de la versión del motor."
                    ]
                }
            ]
        },

        {
            id: "sql-seguridad",
            title: "15. Seguridad y buenas prácticas",
            subsections: [
                {
                    title: "Inyección SQL",
                    code: '-- Evita concatenar directamente entradas del usuario\n-- Utiliza consultas parametrizadas desde el lenguaje de programación',
                    paragraphs: [
                        "La inyección SQL puede producirse cuando datos externos se interpretan como parte del código SQL.",
                        "Utiliza consultas parametrizadas en lugar de concatenar entradas del usuario.",
                        "Validar una entrada ayuda, pero no sustituye la parametrización."
                    ]
                },
                {
                    title: "Permisos mínimos",
                    paragraphs: [
                        "Cada aplicación debe utilizar una cuenta con los permisos estrictamente necesarios.",
                        "Evita usar una cuenta administradora para las operaciones ordinarias de una aplicación.",
                        "Gestiona credenciales mediante mecanismos seguros y no las incluyas en el repositorio."
                    ]
                },
                {
                    title: "Integridad de los datos",
                    paragraphs: [
                        "Utiliza claves primarias, claves foráneas, restricciones UNIQUE, NOT NULL y CHECK cuando correspondan.",
                        "Elige tipos de datos apropiados para cada columna.",
                        "Utiliza transacciones para operaciones relacionadas.",
                        "Diseña copias de seguridad y procedimientos de recuperación."
                    ]
                },
                {
                    title: "Lista de comprobación",
                    code: '-- Consulta limitada y ordenada\nSELECT id, nombre\nFROM usuarios\nWHERE activo = 1\nORDER BY nombre\nLIMIT 20;',
                    paragraphs: [
                        "Evita SELECT * cuando no necesites todas las columnas.",
                        "Verifica las condiciones antes de ejecutar UPDATE o DELETE.",
                        "Utiliza ORDER BY cuando el orden sea importante.",
                        "Prueba consultas con datos representativos.",
                        "Comprueba compatibilidad con el motor y su versión."
                    ]
                }
            ]
        }
    ]
};

console.info("Temario SQL cargado correctamente.");
