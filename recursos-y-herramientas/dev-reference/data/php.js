
"use strict";

window.DEV_REFERENCE_TOPICS = window.DEV_REFERENCE_TOPICS || {};

window.DEV_REFERENCE_TOPICS.php = {
    id: "php",
    title: "PHP",
    category: "PROGRAMACIÓN WEB",
    description: "Referencia de PHP: sintaxis, funciones, arrays, POO, formularios, sesiones, bases de datos y seguridad.",

    sections: [
        {
            id: "php-fundamentos",
            title: "1. Fundamentos",
            subsections: [
                {
                    title: "Primer programa",
                    code: '<?php\necho "Hola, mundo";',
                    paragraphs: [
                        "PHP es un lenguaje de programación que se ejecuta principalmente en el servidor.",
                        "El código PHP se delimita con <?php y puede generar HTML, JSON u otras respuestas.",
                        "Los archivos PHP suelen utilizar la extensión .php."
                    ]
                },
                {
                    title: "Comentarios",
                    code: '<?php\n// Comentario de una línea\n\n# También se puede usar este formato\n\n/* Comentario\n   de varias líneas */',
                    paragraphs: [
                        "// y # permiten escribir comentarios de una línea.",
                        "/* ... */ delimita comentarios de varias líneas."
                    ]
                },
                {
                    title: "Mostrar información",
                    code: '<?php\necho "Hola";\nprint "Mundo";\n\nvar_dump(123);\nprint_r(["PHP", "SQL"]);',
                    paragraphs: [
                        "echo muestra una o varias expresiones.",
                        "print muestra una expresión y devuelve 1.",
                        "var_dump() muestra información sobre tipos y valores.",
                        "print_r() presenta de forma legible arrays y objetos."
                    ]
                },
                {
                    title: "Variables",
                    code: '<?php\n$nombre = "Ana";\n$edad = 22;\n$altura = 1.69;\n$activo = true;\n$sinValor = null;\n\necho $nombre;',
                    paragraphs: [
                        "Las variables comienzan con el símbolo $.",
                        "Los nombres distinguen entre mayúsculas y minúsculas.",
                        "PHP es dinámico en cuanto a los tipos de las variables.",
                        "Una variable debe recibir un valor antes de utilizarse."
                    ]
                },
                {
                    title: "Constantes",
                    code: '<?php\nconst IVA = 0.21;\n\ndefine("APP_NAME", "Mi aplicación");\n\necho IVA;',
                    paragraphs: [
                        "Las constantes mantienen su valor una vez definidas.",
                        "const permite declarar constantes en el código.",
                        "define() permite definir constantes durante la ejecución."
                    ]
                },
                {
                    title: "Tipos de datos",
                    code: '<?php\n$texto = "Hola";       // string\n$entero = 10;          // int\n$decimal = 3.14;       // float\n$activo = true;        // bool\n$lista = [1, 2, 3];    // array\n$sinValor = null;      // null',
                    paragraphs: [
                        "Los tipos habituales incluyen string, int, float, bool, array, object y null.",
                        "PHP también dispone de tipos como callable, iterable y resource.",
                        "Puedes comprobar el tipo con gettype() o utilizar var_dump()."
                    ]
                },
                {
                    title: "Conversión de tipos",
                    code: '<?php\n$texto = "25";\n$numero = (int) $texto;\n$decimal = (float) "3.5";\n$cadena = (string) 100;\n\nvar_dump($numero, $decimal, $cadena);',
                    paragraphs: [
                        "Puedes convertir valores mediante conversiones explícitas.",
                        "Los resultados dependen del tipo de origen y de las reglas de conversión de PHP.",
                        "Valida los datos externos antes de convertirlos."
                    ]
                }
            ]
        },

        {
            id: "php-operadores",
            title: "2. Operadores",
            subsections: [
                {
                    title: "Aritméticos",
                    code: '<?php\n$a = 10;\n$b = 3;\n\necho $a + $b;\necho $a - $b;\necho $a * $b;\necho $a / $b;\necho $a % $b;\necho $a ** $b;',
                    paragraphs: [
                        "+ suma, - resta, * multiplica y / divide.",
                        "% calcula el resto de la división entera.",
                        "** realiza una potencia."
                    ]
                },
                {
                    title: "Comparación",
                    code: '<?php\nvar_dump(5 == "5");\nvar_dump(5 === "5");\nvar_dump(5 != 4);\nvar_dump(5 !== "5");\nvar_dump(3 < 5);\nvar_dump(5 >= 5);',
                    paragraphs: [
                        "== compara valores aplicando las reglas de comparación de PHP.",
                        "=== compara valor y tipo.",
                        "!= y !== comprueban desigualdad con y sin comparación estricta.",
                        "Para evitar conversiones inesperadas, suele ser preferible utilizar comparaciones estrictas."
                    ]
                },
                {
                    title: "Lógicos",
                    code: '<?php\n$edad = 22;\n$permiso = true;\n\nvar_dump($edad >= 18 && $permiso);\nvar_dump($edad < 18 || $permiso);\nvar_dump(!$permiso);',
                    paragraphs: [
                        "&& representa AND lógico.",
                        "|| representa OR lógico.",
                        "! niega una expresión.",
                        "Las expresiones lógicas pueden evaluarse mediante cortocircuito."
                    ]
                },
                {
                    title: "Asignación",
                    code: '<?php\n$numero = 10;\n$numero += 5;\n$numero -= 2;\n$numero *= 3;\n$numero /= 2;\n\n$texto = "Hola";\n$texto .= " mundo";',
                    paragraphs: [
                        "Los operadores compuestos combinan una operación con una asignación.",
                        ".= concatena una cadena al valor existente."
                    ]
                },
                {
                    title: "Operador ternario",
                    code: '<?php\n$edad = 20;\n$mensaje = $edad >= 18 ? "Mayor de edad" : "Menor de edad";',
                    paragraphs: [
                        "El operador ternario elige entre dos expresiones según una condición.",
                        "Para lógica compleja, utiliza if para mantener la legibilidad."
                    ]
                },
                {
                    title: "Operador null coalescing",
                    code: '<?php\n$nombre = $_GET["nombre"] ?? "Invitado";',
                    paragraphs: [
                        "?? devuelve el operando de la izquierda si existe y no es null; de lo contrario, devuelve el de la derecha.",
                        "Es útil para proporcionar valores predeterminados."
                    ]
                },
                {
                    title: "Operador nullsafe",
                    code: '<?php\n$ciudad = $usuario?->direccion?->ciudad;',
                    paragraphs: [
                        "?-> permite acceder a propiedades o métodos de forma segura cuando el objeto puede ser null.",
                        "Está disponible desde PHP 8.0."
                    ]
                }
            ]
        },

        {
            id: "php-condiciones",
            title: "3. Condiciones y bucles",
            subsections: [
                {
                    title: "if, elseif y else",
                    code: '<?php\n$nota = 7;\n\nif ($nota >= 9) {\n    echo "Sobresaliente";\n} elseif ($nota >= 5) {\n    echo "Aprobado";\n} else {\n    echo "Suspenso";\n}',
                    paragraphs: [
                        "if ejecuta un bloque cuando una condición es verdadera.",
                        "elseif permite comprobar condiciones adicionales.",
                        "else ejecuta el bloque alternativo."
                    ]
                },
                {
                    title: "switch",
                    code: '<?php\n$dia = 2;\n\nswitch ($dia) {\n    case 1:\n        echo "Lunes";\n        break;\n    case 2:\n        echo "Martes";\n        break;\n    default:\n        echo "Otro día";\n}',
                    paragraphs: [
                        "switch compara una expresión con distintos casos.",
                        "break evita continuar ejecutando los casos siguientes.",
                        "default se ejecuta cuando no coincide ningún caso."
                    ]
                },
                {
                    title: "match",
                    code: '<?php\n$dia = 2;\n\n$nombre = match ($dia) {\n    1 => "Lunes",\n    2 => "Martes",\n    3 => "Miércoles",\n    default => "Otro día"\n};',
                    paragraphs: [
                        "match es una expresión introducida en PHP 8.0.",
                        "Utiliza comparación estricta y devuelve un valor.",
                        "No requiere break y debe cubrir los casos posibles, normalmente con default."
                    ]
                },
                {
                    title: "while",
                    code: '<?php\n$i = 1;\n\nwhile ($i <= 5) {\n    echo $i;\n    $i++;\n}',
                    paragraphs: [
                        "while repite un bloque mientras la condición sea verdadera.",
                        "Asegúrate de que la condición pueda dejar de cumplirse."
                    ]
                },
                {
                    title: "do...while",
                    code: '<?php\n$i = 1;\n\ndo {\n    echo $i;\n    $i++;\n} while ($i <= 5);',
                    paragraphs: [
                        "do...while ejecuta el bloque al menos una vez antes de comprobar la condición."
                    ]
                },
                {
                    title: "for",
                    code: '<?php\nfor ($i = 0; $i < 5; $i++) {\n    echo $i;\n}',
                    paragraphs: [
                        "for agrupa la inicialización, la condición y la actualización del contador."
                    ]
                },
                {
                    title: "foreach",
                    code: '<?php\n$frutas = ["Manzana", "Pera", "Uva"];\n\nforeach ($frutas as $fruta) {\n    echo $fruta;\n}\n\nforeach ($frutas as $indice => $fruta) {\n    echo $indice . ": " . $fruta;\n}',
                    paragraphs: [
                        "foreach recorre arrays y otros iterables.",
                        "La forma con índice permite acceder a la clave y al valor."
                    ]
                },
                {
                    title: "break y continue",
                    code: '<?php\nfor ($i = 1; $i <= 10; $i++) {\n    if ($i === 3) {\n        continue;\n    }\n\n    if ($i === 8) {\n        break;\n    }\n\n    echo $i;\n}',
                    paragraphs: [
                        "break termina el bucle actual.",
                        "continue omite el resto de la iteración actual."
                    ]
                }
            ]
        },

        {
            id: "php-cadenas",
            title: "4. Cadenas de texto",
            subsections: [
                {
                    title: "Comillas simples y dobles",
                    code: '<?php\n$nombre = "Ana";\n\necho "Hola, $nombre";\necho \'Hola, \' . $nombre;',
                    paragraphs: [
                        "Las comillas dobles permiten interpolar variables.",
                        "Las comillas simples interpretan la mayoría de los caracteres literalmente.",
                        "El operador punto concatena cadenas."
                    ]
                },
                {
                    title: "Longitud y mayúsculas",
                    code: '<?php\n$texto = "Hola";\n\necho strlen($texto);\necho strtoupper($texto);\necho strtolower($texto);',
                    paragraphs: [
                        "strlen() devuelve la longitud en bytes, no necesariamente el número de caracteres Unicode.",
                        "strtoupper() y strtolower() convierten mayúsculas y minúsculas para cadenas compatibles.",
                        "Para texto UTF-8, considera las funciones multibyte como mb_strlen() y mb_strtoupper() cuando estén disponibles."
                    ]
                },
                {
                    title: "Buscar y reemplazar",
                    code: '<?php\n$texto = "PHP es útil";\n\necho str_contains($texto, "útil");\necho str_replace("útil", "potente", $texto);',
                    paragraphs: [
                        "str_contains() comprueba si una cadena contiene otra desde PHP 8.0.",
                        "str_replace() reemplaza coincidencias.",
                        "strpos() permite localizar la posición de una subcadena; comprueba el resultado con !== false."
                    ]
                },
                {
                    title: "Separar y unir",
                    code: '<?php\n$texto = "rojo,verde,azul";\n$colores = explode(",", $texto);\n\n$textoFinal = implode(" | ", $colores);',
                    paragraphs: [
                        "explode() divide una cadena usando un separador.",
                        "implode() une los elementos de un array en una cadena."
                    ]
                },
                {
                    title: "Eliminar espacios",
                    code: '<?php\n$texto = "  Hola mundo  ";\n\necho trim($texto);\necho ltrim($texto);\necho rtrim($texto);',
                    paragraphs: [
                        "trim() elimina caracteres especificados, por defecto ciertos espacios, de ambos extremos.",
                        "ltrim() actúa sobre el inicio y rtrim() sobre el final."
                    ]
                },
                {
                    title: "Heredoc y Nowdoc",
                    code: `<?php
$nombre = "Ana";

$mensaje = <<<TXT
Hola, $nombre.
Bienvenida.
TXT;

$literal = <<<'TXT'
Hola, $nombre.
TXT;`,
                    paragraphs: [
                        "Heredoc permite escribir cadenas multilínea con interpolación de variables.",
                        "Nowdoc utiliza comillas simples en el identificador y no interpola variables."
                    ]
                }
            ]
        },

        {
            id: "php-arrays",
            title: "5. Arrays",
            subsections: [
                {
                    title: "Crear arrays",
                    code: '<?php\n$numeros = [10, 20, 30];\n$usuario = [\n    "nombre" => "Ana",\n    "edad" => 22\n];',
                    paragraphs: [
                        "Los arrays de PHP son estructuras ordenadas que pueden utilizar claves numéricas o de texto.",
                        "Pueden almacenar valores de diferentes tipos."
                    ]
                },
                {
                    title: "Leer y modificar",
                    code: '<?php\n$frutas = ["Manzana", "Pera"];\n\necho $frutas[0];\n$frutas[1] = "Uva";\n$frutas[] = "Naranja";',
                    paragraphs: [
                        "Los índices numéricos comienzan normalmente en cero.",
                        "[] añade un elemento al final de un array."
                    ]
                },
                {
                    title: "Arrays asociativos",
                    code: '<?php\n$usuario = [\n    "nombre" => "Ana",\n    "email" => "ana@example.com"\n];\n\necho $usuario["nombre"];',
                    paragraphs: [
                        "Los arrays asociativos utilizan claves con nombre.",
                        "Comprueba que una clave existe cuando sea necesario con array_key_exists() o isset(), teniendo en cuenta su diferencia con NULL."
                    ]
                },
                {
                    title: "Contar y comprobar",
                    code: '<?php\n$datos = ["a", "b", "c"];\n\necho count($datos);\nvar_dump(in_array("b", $datos, true));\nvar_dump(array_key_exists("nombre", $usuario));',
                    paragraphs: [
                        "count() devuelve el número de elementos.",
                        "in_array() comprueba si un valor está presente.",
                        "El tercer argumento true solicita una comparación estricta.",
                        "array_key_exists() comprueba si existe una clave, incluso si su valor es null."
                    ]
                },
                {
                    title: "Funciones útiles",
                    code: '<?php\n$numeros = [4, 1, 8, 2];\n\nsort($numeros);\n$invertido = array_reverse($numeros);\n$filtrados = array_filter($numeros, fn($n) => $n > 2);\n$dobles = array_map(fn($n) => $n * 2, $numeros);',
                    paragraphs: [
                        "sort() ordena un array por valores y renumera sus claves numéricas.",
                        "array_reverse() devuelve los elementos en orden inverso.",
                        "array_filter() conserva los elementos que cumplen la condición.",
                        "array_map() transforma los elementos."
                    ]
                },
                {
                    title: "array_merge",
                    code: '<?php\n$a = ["rojo", "verde"];\n$b = ["azul"];\n\n$resultado = array_merge($a, $b);',
                    paragraphs: [
                        "array_merge() combina arrays.",
                        "Las claves numéricas se vuelven a indexar y las claves de texto duplicadas pueden sobrescribirse."
                    ]
                },
                {
                    title: "Desestructuración",
                    code: '<?php\n$colores = ["rojo", "verde", "azul"];\n\n[$primero, $segundo, $tercero] = $colores;\n\n$usuario = ["nombre" => "Ana", "edad" => 22];\n["nombre" => $nombre, "edad" => $edad] = $usuario;',
                    paragraphs: [
                        "La sintaxis de desestructuración permite asignar elementos del array a variables.",
                        "Puede utilizar índices numéricos o claves asociativas."
                    ]
                }
            ]
        },

        {
            id: "php-funciones",
            title: "6. Funciones",
            subsections: [
                {
                    title: "Declarar una función",
                    code: '<?php\nfunction saludar() {\n    echo "Hola";\n}\n\nsaludar();',
                    paragraphs: [
                        "function declara una función.",
                        "Una función agrupa instrucciones reutilizables."
                    ]
                },
                {
                    title: "Parámetros y retorno",
                    code: '<?php\nfunction sumar($a, $b) {\n    return $a + $b;\n}\n\n$resultado = sumar(3, 4);',
                    paragraphs: [
                        "Los parámetros reciben los valores enviados al llamar a la función.",
                        "return devuelve un resultado y termina la ejecución de la función."
                    ]
                },
                {
                    title: "Tipos de parámetros y retorno",
                    code: '<?php\nfunction sumar(int $a, int $b): int {\n    return $a + $b;\n}\n\nfunction nombre(): string {\n    return "Ana";\n}',
                    paragraphs: [
                        "Los tipos declarados documentan y restringen los valores admitidos.",
                        "PHP dispone de declaraciones para parámetros y valores de retorno.",
                        "El comportamiento de algunas conversiones depende del modo estricto y del tipo declarado."
                    ]
                },
                {
                    title: "Parámetros predeterminados",
                    code: '<?php\nfunction saludar(string $nombre = "Invitado"): string {\n    return "Hola, " . $nombre;\n}\n\necho saludar();\necho saludar("Ana");',
                    paragraphs: [
                        "Los parámetros predeterminados permiten omitir argumentos al llamar a la función.",
                        "Los parámetros opcionales deben organizarse de acuerdo con las reglas de la versión de PHP utilizada."
                    ]
                },
                {
                    title: "Argumentos con nombre",
                    code: '<?php\nfunction crearUsuario(string $nombre, int $edad): array {\n    return ["nombre" => $nombre, "edad" => $edad];\n}\n\n$usuario = crearUsuario(edad: 22, nombre: "Ana");',
                    paragraphs: [
                        "Los argumentos con nombre se introdujeron en PHP 8.0.",
                        "Permiten indicar explícitamente qué parámetro recibe cada argumento."
                    ]
                },
                {
                    title: "Funciones anónimas y flecha",
                    code: '<?php\n$multiplicar = function ($a, $b) {\n    return $a * $b;\n};\n\n$duplicar = fn($n) => $n * 2;\n\necho $multiplicar(3, 4);\necho $duplicar(5);',
                    paragraphs: [
                        "Una función anónima puede asignarse a una variable o pasarse como argumento.",
                        "Las funciones flecha utilizan fn y una expresión.",
                        "Las funciones flecha capturan automáticamente por valor las variables externas que utilizan."
                    ]
                },
                {
                    title: "Alcance de variables",
                    code: '<?php\n$mensaje = "Global";\n\nfunction mostrar() {\n    global $mensaje;\n    echo $mensaje;\n}\n\nmostrar();',
                    paragraphs: [
                        "Las variables definidas fuera de una función no están disponibles automáticamente dentro de ella.",
                        "global permite acceder a una variable global, aunque conviene evitar dependencias globales innecesarias.",
                        "También se puede pasar información mediante parámetros."
                    ]
                },
                {
                    title: "Referencias",
                    code: '<?php\nfunction incrementar(int &$numero): void {\n    $numero++;\n}\n\n$valor = 5;\nincrementar($valor);',
                    paragraphs: [
                        "El símbolo & permite pasar una variable por referencia en determinados contextos.",
                        "La función puede modificar directamente la variable original.",
                        "Utiliza referencias solo cuando sean necesarias para que el flujo de datos resulte claro."
                    ]
                }
            ]
        },

        {
            id: "php-poo",
            title: "7. Programación orientada a objetos",
            subsections: [
                {
                    title: "Clases y objetos",
                    code: '<?php\nclass Usuario {\n    public string $nombre;\n\n    public function saludar(): string {\n        return "Hola, " . $this->nombre;\n    }\n}\n\n$usuario = new Usuario();\n$usuario->nombre = "Ana";\necho $usuario->saludar();',
                    paragraphs: [
                        "class define una clase.",
                        "new crea un objeto.",
                        "$this hace referencia al objeto actual desde un método no estático."
                    ]
                },
                {
                    title: "Constructor",
                    code: '<?php\nclass Usuario {\n    public function __construct(\n        public string $nombre,\n        public int $edad\n    ) {}\n}\n\n$usuario = new Usuario("Ana", 22);',
                    paragraphs: [
                        "__construct() se ejecuta al crear una instancia.",
                        "La promoción de propiedades del constructor está disponible desde PHP 8.0.",
                        "En versiones anteriores, las propiedades deben declararse y asignarse explícitamente."
                    ]
                },
                {
                    title: "Encapsulación",
                    code: '<?php\nclass Cuenta {\n    private float $saldo = 0;\n\n    public function ingresar(float $cantidad): void {\n        if ($cantidad > 0) {\n            $this->saldo += $cantidad;\n        }\n    }\n\n    public function consultarSaldo(): float {\n        return $this->saldo;\n    }\n}',
                    paragraphs: [
                        "public permite el acceso desde cualquier contexto autorizado.",
                        "protected permite el acceso desde la clase y sus descendientes.",
                        "private restringe el acceso a la clase que declara el miembro.",
                        "La encapsulación protege el estado interno del objeto."
                    ]
                },
                {
                    title: "Herencia",
                    code: '<?php\nclass Animal {\n    public function hablar(): string {\n        return "Sonido";\n    }\n}\n\nclass Perro extends Animal {\n    public function hablar(): string {\n        return "Guau";\n    }\n}',
                    paragraphs: [
                        "extends permite heredar de una clase.",
                        "Una clase puede redefinir un método heredado cuando las reglas de compatibilidad lo permiten.",
                        "PHP admite herencia de una sola clase, además de interfaces y traits."
                    ]
                },
                {
                    title: "Interfaces",
                    code: '<?php\ninterface Exportable {\n    public function exportar(): string;\n}\n\nclass Informe implements Exportable {\n    public function exportar(): string {\n        return "Contenido";\n    }\n}',
                    paragraphs: [
                        "Una interfaz define un contrato de métodos públicos.",
                        "implements indica que una clase implementa una interfaz.",
                        "Una clase puede implementar varias interfaces."
                    ]
                },
                {
                    title: "Clases abstractas",
                    code: '<?php\nabstract class Figura {\n    abstract public function area(): float;\n}\n\nclass Cuadrado extends Figura {\n    public function __construct(private float $lado) {}\n\n    public function area(): float {\n        return $this->lado * $this->lado;\n    }\n}',
                    paragraphs: [
                        "Una clase abstracta no puede instanciarse directamente.",
                        "Puede contener métodos abstractos y métodos con implementación.",
                        "Las clases concretas deben implementar los métodos abstractos heredados."
                    ]
                },
                {
                    title: "Métodos y propiedades estáticos",
                    code: '<?php\nclass Calculadora {\n    public static function sumar(int $a, int $b): int {\n        return $a + $b;\n    }\n}\n\necho Calculadora::sumar(2, 3);',
                    paragraphs: [
                        "static declara miembros asociados a la clase, no a una instancia concreta.",
                        "El operador :: permite acceder a miembros estáticos y otros elementos de clase."
                    ]
                },
                {
                    title: "Traits",
                    code: '<?php\ntrait Registrable {\n    public function registrar(string $mensaje): void {\n        echo $mensaje;\n    }\n}\n\nclass Servicio {\n    use Registrable;\n}',
                    paragraphs: [
                        "Los traits permiten reutilizar métodos entre clases sin establecer una relación de herencia.",
                        "use incorpora el trait a la clase."
                    ]
                },
                {
                    title: "Espacios de nombres",
                    code: '<?php\nnamespace App\\Model;\n\nclass Usuario {}\n\n// En otro archivo:\n// use App\\Model\\Usuario;\n// $usuario = new Usuario();',
                    paragraphs: [
                        "namespace organiza clases, interfaces, funciones y constantes.",
                        "use importa nombres para utilizarlos con una sintaxis más breve.",
                        "La declaración de namespace debe respetar las reglas de posición de PHP."
                    ]
                }
            ]
        },

        {
            id: "php-excepciones",
            title: "8. Errores y excepciones",
            subsections: [
                {
                    title: "try, catch y finally",
                    code: '<?php\ntry {\n    throw new RuntimeException("Ha ocurrido un error");\n} catch (RuntimeException $e) {\n    echo $e->getMessage();\n} finally {\n    // Limpieza que deba realizarse\n}',
                    paragraphs: [
                        "throw lanza una excepción.",
                        "catch permite capturar una excepción de un tipo compatible.",
                        "finally se utiliza para operaciones de limpieza que deban ejecutarse al salir del bloque, sujeto a las reglas del flujo de control."
                    ]
                },
                {
                    title: "Crear excepciones",
                    code: '<?php\nfunction dividir(float $a, float $b): float {\n    if ($b == 0.0) {\n        throw new InvalidArgumentException("El divisor no puede ser cero");\n    }\n\n    return $a / $b;\n}',
                    paragraphs: [
                        "InvalidArgumentException es adecuada para argumentos inválidos.",
                        "Las excepciones permiten comunicar errores sin depender únicamente de valores especiales."
                    ]
                },
                {
                    title: "Registro de errores",
                    paragraphs: [
                        "En desarrollo, habilita una configuración de errores apropiada para detectar problemas.",
                        "En producción, evita mostrar detalles internos, rutas, consultas o credenciales al usuario.",
                        "Registra los errores de forma controlada y protege los archivos de registro."
                    ]
                }
            ]
        },

        {
            id: "php-web",
            title: "9. Formularios y peticiones HTTP",
            subsections: [
                {
                    title: "Formulario HTML",
                    code: '<form action="procesar.php" method="post">\n    <label for="nombre">Nombre</label>\n    <input id="nombre" name="nombre" required>\n    <button type="submit">Enviar</button>\n</form>',
                    paragraphs: [
                        "El atributo name define la clave utilizada para enviar un campo.",
                        "method=\"post\" envía los datos en el cuerpo de la petición.",
                        "La validación HTML mejora la experiencia, pero no sustituye la validación en el servidor."
                    ]
                },
                {
                    title: "Leer datos POST",
                    code: '<?php\n$nombre = $_POST["nombre"] ?? "";\n\nif (!is_string($nombre)) {\n    $nombre = "";\n}\n\n$nombre = trim($nombre);',
                    paragraphs: [
                        "$_POST contiene datos recibidos mediante una petición POST con un tipo de contenido compatible.",
                        "Comprueba los tipos y valida los valores antes de utilizarlos.",
                        "No confíes en que los datos enviados por el navegador sean correctos."
                    ]
                },
                {
                    title: "Leer datos GET",
                    code: '<?php\n$id = filter_input(INPUT_GET, "id", FILTER_VALIDATE_INT);\n\nif ($id === false || $id === null) {\n    http_response_code(400);\n    exit("ID no válido");\n}',
                    paragraphs: [
                        "$_GET contiene los parámetros de la URL.",
                        "filter_input() permite aplicar filtros a determinadas entradas externas.",
                        "Distingue entre un valor inválido y un parámetro ausente."
                    ]
                },
                {
                    title: "Escapar HTML",
                    code: '<?php\n$nombre = $_POST["nombre"] ?? "";\n\nif (!is_string($nombre)) {\n    $nombre = "";\n}\n\necho htmlspecialchars(\n    $nombre,\n    ENT_QUOTES | ENT_SUBSTITUTE,\n    "UTF-8"\n);',
                    paragraphs: [
                        "htmlspecialchars() convierte caracteres especiales en entidades HTML.",
                        "Escapa los datos cuando se insertan en un contexto HTML apropiado.",
                        "El escape debe adaptarse al contexto de salida; HTML, JavaScript, CSS y URL tienen reglas distintas."
                    ]
                },
                {
                    title: "Redirecciones",
                    code: '<?php\nheader("Location: inicio.php", true, 303);\nexit;',
                    paragraphs: [
                        "header() permite enviar cabeceras HTTP.",
                        "Las cabeceras deben enviarse antes de producir salida al cliente.",
                        "exit detiene la ejecución después de la redirección.",
                        "El código 303 es útil para redirigir a una petición GET después de procesar un formulario POST."
                    ]
                },
                {
                    title: "Códigos HTTP",
                    code: '<?php\nhttp_response_code(404);\necho "Recurso no encontrado";',
                    paragraphs: [
                        "200 indica éxito general.",
                        "201 indica que se ha creado un recurso.",
                        "400 indica una petición incorrecta.",
                        "401 se refiere a falta de autenticación válida.",
                        "403 indica que el acceso está prohibido.",
                        "404 indica que el recurso no se encuentra.",
                        "500 indica un error interno del servidor."
                    ]
                }
            ]
        },

        {
            id: "php-sesiones",
            title: "10. Sesiones y cookies",
            subsections: [
                {
                    title: "Sesiones",
                    code: '<?php\nsession_start();\n\n$_SESSION["usuario_id"] = 25;\n$_SESSION["rol"] = "editor";',
                    paragraphs: [
                        "session_start() inicia o reanuda una sesión.",
                        "Los datos de $_SESSION se mantienen entre peticiones mediante el mecanismo de sesión configurado.",
                        "Inicia la sesión antes de enviar contenido cuando la configuración lo requiera."
                    ]
                },
                {
                    title: "Leer y eliminar datos de sesión",
                    code: '<?php\nsession_start();\n\n$usuarioId = $_SESSION["usuario_id"] ?? null;\nunset($_SESSION["rol"]);\n\n// Para eliminar todos los datos de la sesión:\nsession_unset();',
                    paragraphs: [
                        "unset() elimina una variable o clave concreta.",
                        "session_unset() elimina las variables de sesión actuales.",
                        "Eliminar los datos de sesión no es lo mismo que invalidar por completo el identificador de sesión."
                    ]
                },
                {
                    title: "Cerrar sesión",
                    code: '<?php\nsession_start();\n$_SESSION = [];\n\nif (ini_get("session.use_cookies")) {\n    $params = session_get_cookie_params();\n    setcookie(session_name(), "", [\n        "expires" => time() - 42000,\n        "path" => $params["path"],\n        "domain" => $params["domain"],\n        "secure" => $params["secure"],\n        "httponly" => $params["httponly"],\n        "samesite" => $params["samesite"] ?? "Lax"\n    ]);\n}\n\nsession_destroy();',
                    paragraphs: [
                        "Cerrar sesión implica eliminar los datos, invalidar la sesión y gestionar su cookie según la configuración.",
                        "En una aplicación real, revisa la configuración del almacenamiento de sesiones y las políticas de seguridad."
                    ]
                },
                {
                    title: "Regenerar el identificador",
                    code: '<?php\nsession_start();\nsession_regenerate_id(true);',
                    paragraphs: [
                        "Regenerar el identificador después de autenticar al usuario ayuda a prevenir la fijación de sesión.",
                        "Gestiona correctamente las transiciones entre sesiones antiguas y nuevas."
                    ]
                },
                {
                    title: "Cookies",
                    code: '<?php\nsetcookie("tema", "oscuro", [\n    "expires" => time() + 86400,\n    "path" => "/",\n    "secure" => true,\n    "httponly" => true,\n    "samesite" => "Lax"\n]);',
                    paragraphs: [
                        "setcookie() envía una cabecera para crear o modificar una cookie.",
                        "Las opciones secure, httponly y samesite ayudan a controlar su exposición y envío.",
                        "secure requiere HTTPS para enviar la cookie.",
                        "Las cookies deben configurarse antes de enviar la respuesta."
                    ]
                }
            ]
        },

        {
            id: "php-archivos",
            title: "11. Archivos y directorios",
            subsections: [
                {
                    title: "Leer un archivo",
                    code: '<?php\n$contenido = file_get_contents("datos.txt");\necho $contenido;',
                    paragraphs: [
                        "file_get_contents() lee el contenido de un archivo en una cadena cuando la operación tiene éxito.",
                        "Comprueba posibles errores antes de utilizar el resultado."
                    ]
                },
                {
                    title: "Escribir un archivo",
                    code: '<?php\nfile_put_contents("registro.txt", "Nueva línea\\n", FILE_APPEND);',
                    paragraphs: [
                        "file_put_contents() escribe contenido en un archivo.",
                        "FILE_APPEND añade el contenido al final en lugar de reemplazar el contenido existente.",
                        "Controla las rutas, los permisos y el acceso simultáneo cuando corresponda."
                    ]
                },
                {
                    title: "Abrir y cerrar archivos",
                    code: '<?php\n$archivo = fopen("datos.txt", "r");\n\nif ($archivo !== false) {\n    try {\n        while (($linea = fgets($archivo)) !== false) {\n            echo $linea;\n        }\n    } finally {\n        fclose($archivo);\n    }\n}',
                    paragraphs: [
                        "fopen() abre un archivo en el modo indicado.",
                        "fgets() lee una línea.",
                        "fclose() libera el recurso abierto.",
                        "Comprueba siempre si fopen() ha fallado."
                    ]
                },
                {
                    title: "Comprobar rutas",
                    code: '<?php\n$ruta = __DIR__ . "/datos.txt";\n\nif (is_file($ruta) && is_readable($ruta)) {\n    echo file_get_contents($ruta);\n}',
                    paragraphs: [
                        "__DIR__ contiene el directorio del archivo PHP actual.",
                        "is_file() comprueba si una ruta corresponde a un archivo regular.",
                        "is_readable() comprueba si el archivo se puede leer con los permisos actuales."
                    ]
                },
                {
                    title: "Subida de archivos",
                    code: '<form action="subir.php" method="post" enctype="multipart/form-data">\n    <input type="file" name="archivo" required>\n    <button type="submit">Subir</button>\n</form>',
                    paragraphs: [
                        "Los formularios de subida utilizan enctype=\"multipart/form-data\".",
                        "PHP expone la información recibida en $_FILES.",
                        "Valida el tamaño, el tipo real del archivo y los errores de subida.",
                        "No confíes únicamente en la extensión o el tipo MIME enviado por el navegador.",
                        "Utiliza nombres generados por el servidor y evita guardar archivos ejecutables en ubicaciones públicas."
                    ]
                },
                {
                    title: "Mover una subida",
                    code: '<?php\nif (\n    isset($_FILES["archivo"])\n    && $_FILES["archivo"]["error"] === UPLOAD_ERR_OK\n) {\n    $temporal = $_FILES["archivo"]["tmp_name"];\n    $destino = __DIR__ . "/uploads/" . bin2hex(random_bytes(16));\n\n    if (is_uploaded_file($temporal)) {\n        move_uploaded_file($temporal, $destino);\n    }\n}',
                    paragraphs: [
                        "move_uploaded_file() mueve un archivo subido mediante HTTP POST.",
                        "El ejemplo ilustra la generación de un nombre aleatorio, pero una aplicación debe validar previamente el tamaño, el tipo de contenido y las políticas de almacenamiento.",
                        "La carpeta de destino debe existir y tener permisos adecuados."
                    ]
                }
            ]
        },

        {
            id: "php-bases-datos",
            title: "12. Bases de datos con PDO",
            subsections: [
                {
                    title: "Conexión PDO",
                    code: '<?php\n$dsn = "mysql:host=localhost;dbname=tienda;charset=utf8mb4";\n$usuario = "app_user";\n$contrasena = "CAMBIAR_POR_UN_SECRETO";\n\n$pdo = new PDO($dsn, $usuario, $contrasena, [\n    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,\n    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,\n    PDO::ATTR_EMULATE_PREPARES => false\n]);',
                    paragraphs: [
                        "PDO ofrece una interfaz para trabajar con distintos motores de bases de datos.",
                        "El controlador PDO correspondiente debe estar instalado.",
                        "Guarda las credenciales fuera del código público y del repositorio.",
                        "Las opciones disponibles y el comportamiento de las consultas preparadas dependen del controlador."
                    ]
                },
                {
                    title: "Consulta preparada",
                    code: '<?php\n$sql = "SELECT id, nombre FROM usuarios WHERE email = :email";\n$stmt = $pdo->prepare($sql);\n$stmt->execute(["email" => $email]);\n\n$usuario = $stmt->fetch();',
                    paragraphs: [
                        "prepare() prepara una consulta con marcadores de parámetros.",
                        "execute() proporciona los valores para esos parámetros.",
                        "Las consultas preparadas ayudan a prevenir inyecciones SQL cuando se utilizan correctamente.",
                        "Los marcadores representan valores, no nombres de tablas, columnas ni fragmentos SQL."
                    ]
                },
                {
                    title: "Obtener varios resultados",
                    code: '<?php\n$stmt = $pdo->query("SELECT id, nombre FROM usuarios");\n$usuarios = $stmt->fetchAll();\n\nforeach ($usuarios as $usuario) {\n    echo htmlspecialchars($usuario["nombre"], ENT_QUOTES, "UTF-8");\n}',
                    paragraphs: [
                        "query() ejecuta una consulta sin parámetros externos.",
                        "fetch() obtiene una fila y fetchAll() obtiene las filas restantes.",
                        "Para resultados grandes, considera recorrer el conjunto sin cargar todas las filas en memoria."
                    ]
                },
                {
                    title: "INSERT",
                    code: '<?php\n$sql = "INSERT INTO usuarios (nombre, email) VALUES (:nombre, :email)";\n$stmt = $pdo->prepare($sql);\n$stmt->execute([\n    "nombre" => $nombre,\n    "email" => $email\n]);\n\n$id = $pdo->lastInsertId();',
                    paragraphs: [
                        "lastInsertId() permite consultar el identificador generado en determinados escenarios y controladores.",
                        "Comprueba su comportamiento con el motor y la estrategia de claves que utilices."
                    ]
                },
                {
                    title: "UPDATE y DELETE",
                    code: '<?php\n$stmt = $pdo->prepare(\n    "UPDATE usuarios SET nombre = :nombre WHERE id = :id"\n);\n$stmt->execute([\n    "nombre" => $nombre,\n    "id" => $id\n]);',
                    paragraphs: [
                        "Utiliza parámetros para los valores recibidos externamente.",
                        "Asegúrate de que las condiciones identifican las filas que deseas modificar.",
                        "rowCount() puede ayudar a conocer las filas afectadas, pero su semántica depende del controlador y de la operación."
                    ]
                },
                {
                    title: "Transacciones con PDO",
                    code: '<?php\ntry {\n    $pdo->beginTransaction();\n\n    $stmt = $pdo->prepare(\n        "UPDATE cuentas SET saldo = saldo - :cantidad WHERE id = :id"\n    );\n    $stmt->execute(["cantidad" => 100, "id" => 1]);\n\n    $pdo->commit();\n} catch (Throwable $e) {\n    if ($pdo->inTransaction()) {\n        $pdo->rollBack();\n    }\n\n    throw $e;\n}',
                    paragraphs: [
                        "beginTransaction() inicia una transacción cuando el controlador lo permite.",
                        "commit() confirma y rollBack() revierte la transacción.",
                        "Adapta el tratamiento de errores a la arquitectura de la aplicación y evita exponer detalles internos al usuario."
                    ]
                }
            ]
        },

        {
            id: "php-json",
            title: "13. JSON y APIs",
            subsections: [
                {
                    title: "Codificar y decodificar JSON",
                    code: '<?php\n$usuario = [\n    "id" => 1,\n    "nombre" => "Ana"\n];\n\n$json = json_encode($usuario, JSON_THROW_ON_ERROR);\n$datos = json_decode($json, true, 512, JSON_THROW_ON_ERROR);',
                    paragraphs: [
                        "json_encode() convierte valores compatibles a JSON.",
                        "json_decode() interpreta JSON y devuelve los valores correspondientes.",
                        "JSON_THROW_ON_ERROR permite tratar los errores mediante excepciones.",
                        "El segundo argumento true de json_decode() solicita arrays asociativos."
                    ]
                },
                {
                    title: "Respuesta JSON",
                    code: '<?php\nheader("Content-Type: application/json; charset=utf-8");\n\n$respuesta = [\n    "ok" => true,\n    "mensaje" => "Operación completada"\n];\n\necho json_encode($respuesta, JSON_THROW_ON_ERROR);',
                    paragraphs: [
                        "Content-Type indica que la respuesta contiene JSON.",
                        "Una API también debe devolver códigos HTTP adecuados y validar la entrada."
                    ]
                },
                {
                    title: "Leer el cuerpo JSON",
                    code: '<?php\n$contenido = file_get_contents("php://input");\n$datos = json_decode($contenido, true);\n\nif (!is_array($datos)) {\n    http_response_code(400);\n    exit;\n}',
                    paragraphs: [
                        "php://input permite leer el cuerpo sin procesar de una petición.",
                        "Valida la estructura, los tipos y los campos esperados antes de procesar los datos.",
                        "Establece límites de tamaño y tratamiento de errores adecuados."
                    ]
                }
            ]
        },

        {
            id: "php-modulos",
            title: "14. Organización del proyecto",
            subsections: [
                {
                    title: "include y require",
                    code: '<?php\nrequire_once __DIR__ . "/config.php";\ninclude __DIR__ . "/funciones.php";',
                    paragraphs: [
                        "include incorpora y evalúa un archivo; un fallo genera una advertencia.",
                        "require trata la ausencia del archivo como un error que impide continuar normalmente.",
                        "include_once y require_once evitan volver a incluir el mismo archivo durante una petición.",
                        "Utiliza rutas controladas por el servidor, no rutas arbitrarias recibidas del usuario."
                    ]
                },
                {
                    title: "Composer y autoload",
                    code: 'composer init\ncomposer require vendor/paquete',
                    paragraphs: [
                        "Composer administra dependencias de PHP.",
                        "El archivo composer.json describe el proyecto y sus dependencias.",
                        "vendor/autoload.php registra el autoload generado por Composer.",
                        "No subas dependencias instaladas sin necesidad; sigue la estrategia de despliegue del proyecto."
                    ]
                },
                {
                    title: "Autoload de Composer",
                    code: '<?php\nrequire_once __DIR__ . "/vendor/autoload.php";',
                    paragraphs: [
                        "Incluye el autoloader para cargar clases de dependencias y namespaces configurados.",
                        "La estructura de namespaces suele definirse mediante PSR-4 en composer.json."
                    ]
                },
                {
                    title: "Configuración por entorno",
                    paragraphs: [
                        "Separa la configuración del código de negocio.",
                        "No guardes contraseñas, claves API ni secretos en repositorios públicos.",
                        "Utiliza variables de entorno o un sistema de secretos adecuado.",
                        "Mantén separadas las configuraciones de desarrollo, pruebas y producción."
                    ]
                }
            ]
        },

        {
            id: "php-seguridad",
            title: "15. Seguridad y buenas prácticas",
            subsections: [
                {
                    title: "Validación de entradas",
                    code: '<?php\n$email = filter_input(INPUT_POST, "email", FILTER_VALIDATE_EMAIL);\n\nif ($email === false || $email === null) {\n    http_response_code(400);\n    exit("Correo no válido");\n}',
                    paragraphs: [
                        "Valida los datos externos en el servidor.",
                        "Comprueba los tipos, los límites, los formatos y los valores permitidos.",
                        "No confundas validación con escape de salida."
                    ]
                },
                {
                    title: "Prevención de SQL injection",
                    code: '<?php\n$stmt = $pdo->prepare(\n    "SELECT id, nombre FROM usuarios WHERE email = :email"\n);\n$stmt->execute(["email" => $email]);',
                    paragraphs: [
                        "No construyas consultas concatenando datos del usuario.",
                        "Utiliza consultas preparadas y parámetros.",
                        "Los nombres dinámicos de columnas u ordenación requieren una lista permitida de opciones; no se parametrizan como valores ordinarios."
                    ]
                },
                {
                    title: "Prevención de XSS",
                    code: '<?php\necho htmlspecialchars(\n    $nombre,\n    ENT_QUOTES | ENT_SUBSTITUTE,\n    "UTF-8"\n);',
                    paragraphs: [
                        "XSS ocurre cuando datos no confiables se interpretan como código en el navegador.",
                        "Escapa los valores en el momento de generar la salida HTML.",
                        "No introduzcas datos no confiables en JavaScript o CSS sin las medidas específicas para ese contexto."
                    ]
                },
                {
                    title: "CSRF",
                    code: '<?php\nsession_start();\n\nif (empty($_SESSION["csrf_token"])) {\n    $_SESSION["csrf_token"] = bin2hex(random_bytes(32));\n}\n\n$token = $_SESSION["csrf_token"];',
                    paragraphs: [
                        "CSRF intenta provocar acciones utilizando la sesión autenticada de una víctima.",
                        "En operaciones sensibles, utiliza un token impredecible vinculado a la sesión y compruébalo en el servidor.",
                        "La cookie SameSite es una defensa adicional, no siempre un sustituto del token CSRF."
                    ]
                },
                {
                    title: "Contraseñas",
                    code: '<?php\n$hash = password_hash($contrasena, PASSWORD_DEFAULT);\n\nif (password_verify($contrasenaIntroducida, $hash)) {\n    echo "Contraseña correcta";\n}',
                    paragraphs: [
                        "password_hash() genera un hash de contraseña con un algoritmo adecuado.",
                        "password_verify() verifica una contraseña frente al hash almacenado.",
                        "No almacenes contraseñas en texto plano ni utilices MD5 o SHA-1 para almacenar contraseñas."
                    ]
                },
                {
                    title: "Producción",
                    paragraphs: [
                        "Desactiva la visualización pública de errores y registra los fallos de forma segura.",
                        "Mantén PHP y sus dependencias actualizados.",
                        "Aplica permisos mínimos a archivos y cuentas de base de datos.",
                        "Utiliza HTTPS y cookies de sesión seguras.",
                        "Valida subidas de archivos y limita los recursos consumidos.",
                        "Revisa dependencias y configura copias de seguridad."
                    ]
                }
            ]
        }
    ]
};

console.info("Temario PHP cargado correctamente.");
