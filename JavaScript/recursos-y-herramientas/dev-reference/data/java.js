
"use strict";

window.DEV_REFERENCE_TOPICS = window.DEV_REFERENCE_TOPICS || {};

window.DEV_REFERENCE_TOPICS.java = {
    id: "java",
    title: "Java",
    category: "PROGRAMACIÓN",
    description: "Referencia de Java: fundamentos, POO, colecciones, excepciones, Streams, archivos y bases de datos.",

    sections: [
        {
            id: "java-fundamentos",
            title: "1. Fundamentos",

            subsections: [
                {
                    title: "Estructura de un programa",
                    code: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hola, mundo");\n    }\n}',
                    paragraphs: [
                        "class declara una clase.",
                        "main es el punto de entrada tradicional de una aplicación Java.",
                        "System.out.println() muestra texto y añade un salto de línea.",
                        "Las instrucciones normalmente terminan con punto y coma.",
                        "El nombre del archivo debe coincidir con la clase pública de nivel superior: Main.java."
                    ]
                },
                {
                    title: "Variables y constantes",
                    code: 'int edad = 22;\nString nombre = "Ana";\nvar ciudad = "Madrid";\n\nfinal double PI = 3.14159;',
                    paragraphs: [
                        "Una variable almacena un valor de un tipo determinado.",
                        "var permite inferir el tipo local a partir del valor inicial; no convierte Java en un lenguaje dinámicamente tipado.",
                        "final impide reasignar una variable después de su inicialización.",
                        "En objetos, final impide cambiar la referencia, pero no necesariamente modificar el estado del objeto."
                    ]
                },
                {
                    title: "Tipos primitivos",
                    code: 'byte a = 10;\nshort b = 1000;\nint c = 100000;\nlong d = 100000L;\nfloat e = 2.5f;\ndouble f = 3.14159;\nchar letra = \'A\';\nboolean activo = true;',
                    paragraphs: [
                        "Java tiene ocho tipos primitivos: byte, short, int, long, float, double, char y boolean.",
                        "byte, short, int y long representan enteros.",
                        "float y double representan números de coma flotante.",
                        "char representa una unidad de código UTF-16.",
                        "boolean representa true o false."
                    ]
                },
                {
                    title: "Tipos de referencia",
                    code: 'String nombre = "Ana";\nint[] numeros = {1, 2, 3};\nPersona persona = new Persona();\n\nString vacio = "";\nString sinValor = null;',
                    paragraphs: [
                        "Las clases, arrays, interfaces y enumeraciones se utilizan como tipos de referencia.",
                        "Una variable de referencia puede apuntar a un objeto o, si el tipo lo permite, contener null.",
                        "Una cadena vacía no es lo mismo que null."
                    ]
                },
                {
                    title: "Conversión de tipos",
                    code: 'int numero = 10;\ndouble decimal = numero;\n\nint entero = (int) 9.8;\n\nString texto = "123";\nint resultado = Integer.parseInt(texto);\n\ndouble valor = Double.parseDouble("12.5");',
                    paragraphs: [
                        "Una conversión implícita puede realizarse cuando el tipo de destino admite el valor de origen.",
                        "Un cast como (int) puede perder información.",
                        "Integer.parseInt() y Double.parseDouble() convierten cadenas numéricas.",
                        "Las conversiones inválidas pueden provocar NumberFormatException."
                    ]
                },
                {
                    title: "Entrada por teclado",
                    code: 'import java.util.Scanner;\n\nScanner scanner = new Scanner(System.in);\n\nSystem.out.print("Nombre: ");\nString nombre = scanner.nextLine();\n\nSystem.out.print("Edad: ");\nint edad = Integer.parseInt(scanner.nextLine());\n\nSystem.out.println(nombre + ": " + edad);',
                    paragraphs: [
                        "Scanner permite leer datos de la entrada estándar.",
                        "nextLine() lee una línea completa.",
                        "Leer una línea y convertirla después puede evitar problemas al mezclar nextInt() con nextLine().",
                        "En una aplicación pequeña puede cerrarse el Scanner al terminar; evita cerrar System.in si el resto de la aplicación necesita seguir utilizándolo."
                    ]
                },
                {
                    title: "Cadenas e interpolación",
                    code: 'String nombre = "Ana";\nint edad = 22;\ndouble precio = 19.95;\n\nSystem.out.println("Hola, " + nombre);\nSystem.out.printf("Edad: %d%n", edad);\nSystem.out.printf("Precio: %.2f €%n", precio);',
                    paragraphs: [
                        "El operador + concatena cadenas.",
                        "printf() permite formatear la salida.",
                        "%s representa una cadena, %d un entero, %f un número de coma flotante y %n un salto de línea.",
                        "Java no utiliza la interpolación con $\"...\" propia de C#."
                    ]
                },
                {
                    title: "Comentarios",
                    code: '// Comentario de una línea\n\n/* Comentario\n   de varias líneas */\n\n/**\n * Documentación del método.\n * @param nombre nombre del usuario\n * @return saludo generado\n */',
                    paragraphs: [
                        "// inicia un comentario de una línea.",
                        "/* ... */ delimita un comentario de varias líneas.",
                        "/** ... */ permite escribir documentación Javadoc."
                    ]
                }
            ]
        },

        {
            id: "java-operadores",
            title: "2. Operadores",

            subsections: [
                {
                    title: "Aritméticos",
                    code: 'int a = 10;\nint b = 3;\n\nSystem.out.println(a + b); // 13\nSystem.out.println(a - b); // 7\nSystem.out.println(a * b); // 30\nSystem.out.println(a / b); // 3\nSystem.out.println(a % b); // 1',
                    paragraphs: [
                        "Los operadores aritméticos son +, -, *, / y %.",
                        "La división entre enteros devuelve un entero y descarta la parte decimal.",
                        "El operador % obtiene el resto de una división."
                    ]
                },
                {
                    title: "Comparación y lógicos",
                    code: 'int edad = 20;\n\nboolean mayor = edad >= 18;\nboolean valido = edad > 0 && edad < 120;\nboolean alternativo = edad < 18 || edad >= 65;\nboolean contrario = !mayor;',
                    paragraphs: [
                        "Los operadores de comparación incluyen ==, !=, <, >, <= y >=.",
                        "&& representa AND, || representa OR y ! representa NOT.",
                        "Las expresiones lógicas permiten combinar varias condiciones."
                    ]
                },
                {
                    title: "Incremento y decremento",
                    code: 'int numero = 5;\n\nnumero++;\nnumero--;\n\nint a = numero++;\nint b = ++numero;',
                    paragraphs: [
                        "++ incrementa una unidad y -- decrementa una unidad.",
                        "El operador como prefijo modifica primero el valor y después lo utiliza en la expresión.",
                        "Como sufijo utiliza primero el valor actual y después lo modifica."
                    ]
                },
                {
                    title: "Asignación compuesta",
                    code: 'int numero = 10;\n\nnumero += 5;\nnumero -= 2;\nnumero *= 3;\nnumero /= 2;\nnumero %= 4;',
                    paragraphs: [
                        "Los operadores +=, -=, *=, /= y %= combinan una operación con la asignación."
                    ]
                },
                {
                    title: "Operador ternario",
                    code: 'int edad = 20;\nString resultado = edad >= 18 ? "Adulto" : "Menor";',
                    paragraphs: [
                        "El operador ternario evalúa una condición y devuelve una de dos expresiones.",
                        "Su sintaxis es condición ? valorSiVerdadero : valorSiFalso."
                    ]
                }
            ]
        },

        {
            id: "java-condiciones",
            title: "3. Condiciones y bucles",

            subsections: [
                {
                    title: "if, else if y else",
                    code: 'int nota = 7;\n\nif (nota >= 9) {\n    System.out.println("Sobresaliente");\n} else if (nota >= 5) {\n    System.out.println("Aprobado");\n} else {\n    System.out.println("Suspenso");\n}',
                    paragraphs: [
                        "if ejecuta un bloque cuando se cumple una condición.",
                        "else if permite evaluar condiciones adicionales.",
                        "else define el bloque alternativo cuando ninguna condición anterior se cumple."
                    ]
                },
                {
                    title: "switch tradicional",
                    code: 'int dia = 2;\n\nswitch (dia) {\n    case 1:\n        System.out.println("Lunes");\n        break;\n    case 2:\n        System.out.println("Martes");\n        break;\n    default:\n        System.out.println("Otro día");\n}',
                    paragraphs: [
                        "switch selecciona un caso según el valor de una expresión.",
                        "break evita continuar ejecutando los siguientes casos en un switch tradicional.",
                        "default se ejecuta cuando ningún caso coincide."
                    ]
                },
                {
                    title: "switch como expresión",
                    code: 'int dia = 2;\n\nString nombre = switch (dia) {\n    case 1 -> "Lunes";\n    case 2 -> "Martes";\n    case 3 -> "Miércoles";\n    default -> "Otro día";\n};',
                    paragraphs: [
                        "Las expresiones switch permiten devolver un valor.",
                        "La sintaxis con flecha evita la caída accidental entre casos.",
                        "Las expresiones switch están disponibles desde Java 14."
                    ]
                },
                {
                    title: "Bucle for",
                    code: 'for (int i = 0; i < 5; i++) {\n    System.out.println(i);\n}',
                    paragraphs: [
                        "for combina inicialización, condición y actualización.",
                        "Es útil cuando se necesita controlar un contador o un índice."
                    ]
                },
                {
                    title: "while y do...while",
                    code: 'int contador = 0;\n\nwhile (contador < 3) {\n    System.out.println(contador);\n    contador++;\n}\n\ndo {\n    System.out.println("Se ejecuta al menos una vez");\n} while (false);',
                    paragraphs: [
                        "while comprueba la condición antes de ejecutar cada iteración.",
                        "do...while ejecuta el bloque al menos una vez antes de comprobar la condición."
                    ]
                },
                {
                    title: "for-each",
                    code: 'String[] nombres = {"Ana", "Luis", "Eva"};\n\nfor (String nombre : nombres) {\n    System.out.println(nombre);\n}',
                    paragraphs: [
                        "El bucle for-each recorre arrays y colecciones iterables.",
                        "Es útil cuando no necesitas controlar manualmente el índice."
                    ]
                },
                {
                    title: "break y continue",
                    code: 'for (int i = 0; i < 10; i++) {\n    if (i == 3) {\n        continue;\n    }\n\n    if (i == 7) {\n        break;\n    }\n\n    System.out.println(i);\n}',
                    paragraphs: [
                        "break termina el bucle.",
                        "continue omite el resto de la iteración actual."
                    ]
                }
            ]
        },

        {
            id: "java-metodos",
            title: "4. Métodos",

            subsections: [
                {
                    title: "Declarar y llamar métodos",
                    code: 'static int sumar(int a, int b) {\n    return a + b;\n}\n\nint resultado = sumar(3, 4);',
                    paragraphs: [
                        "Un método agrupa instrucciones reutilizables.",
                        "La declaración incluye modificadores opcionales, tipo de retorno, nombre y parámetros.",
                        "void indica que el método no devuelve un valor.",
                        "return devuelve el resultado y finaliza la ejecución del método."
                    ]
                },
                {
                    title: "Parámetros y argumentos",
                    code: 'static void saludar(String nombre) {\n    System.out.println("Hola, " + nombre);\n}\n\nsaludar("Ana");',
                    paragraphs: [
                        "Un parámetro aparece en la declaración del método.",
                        "Un argumento es el valor que se pasa al llamar al método."
                    ]
                },
                {
                    title: "Sobrecarga",
                    code: 'static int sumar(int a, int b) {\n    return a + b;\n}\n\nstatic double sumar(double a, double b) {\n    return a + b;\n}',
                    paragraphs: [
                        "La sobrecarga permite definir varios métodos con el mismo nombre y diferentes listas de parámetros.",
                        "El compilador elige la versión adecuada según los argumentos.",
                        "Cambiar solamente el tipo de retorno no permite crear una sobrecarga."
                    ]
                },
                {
                    title: "Parámetros varargs",
                    code: 'static int sumar(int... numeros) {\n    int total = 0;\n\n    for (int numero : numeros) {\n        total += numero;\n    }\n\n    return total;\n}\n\nint resultado = sumar(1, 2, 3, 4);',
                    paragraphs: [
                        "varargs permite pasar cero o más argumentos de un mismo tipo.",
                        "Dentro del método, el parámetro se trata como un array.",
                        "Un método solo puede declarar un parámetro varargs y debe ser el último parámetro."
                    ]
                },
                {
                    title: "Paso de argumentos",
                    code: 'static void cambiar(int numero) {\n    numero = 100;\n}\n\nint valor = 10;\ncambiar(valor);\nSystem.out.println(valor); // 10',
                    paragraphs: [
                        "Java siempre pasa argumentos por valor.",
                        "Con tipos primitivos se copia el valor.",
                        "Con objetos se copia el valor de la referencia; el método puede modificar el objeto, pero reasignar su parámetro no cambia la variable de referencia original."
                    ]
                },
                {
                    title: "Recursividad",
                    code: 'static int factorial(int n) {\n    if (n <= 1) {\n        return 1;\n    }\n\n    return n * factorial(n - 1);\n}',
                    paragraphs: [
                        "Un método recursivo se llama a sí mismo.",
                        "Debe tener un caso base para detener la recursión.",
                        "Una recursión demasiado profunda puede provocar StackOverflowError."
                    ]
                }
            ]
        },

        {
            id: "java-arrays-strings",
            title: "5. Arrays y cadenas",

            subsections: [
                {
                    title: "Crear arrays",
                    code: 'int[] numeros = {10, 20, 30};\nint[] valores = new int[3];\n\nSystem.out.println(numeros[0]);\nSystem.out.println(numeros.length);\n\nvalores[0] = 50;',
                    paragraphs: [
                        "Los arrays tienen una longitud fija una vez creados.",
                        "Los índices comienzan en cero.",
                        "length devuelve la cantidad de elementos.",
                        "Acceder a un índice fuera de rango provoca ArrayIndexOutOfBoundsException."
                    ]
                },
                {
                    title: "Arrays multidimensionales",
                    code: 'int[][] matriz = {\n    {1, 2, 3},\n    {4, 5, 6}\n};\n\nSystem.out.println(matriz[0][1]);\nSystem.out.println(matriz.length);\nSystem.out.println(matriz[0].length);',
                    paragraphs: [
                        "Java utiliza arrays de arrays para representar matrices.",
                        "Las filas pueden tener longitudes diferentes.",
                        "matriz.length devuelve el número de filas y matriz[0].length la longitud de la primera fila."
                    ]
                },
                {
                    title: "Métodos de String",
                    code: 'String texto = " Hola Mundo ";\n\ntexto.length();\ntexto.trim();\ntexto.toUpperCase();\ntexto.toLowerCase();\ntexto.contains("Hola");\ntexto.startsWith("Hola");\ntexto.replace("Mundo", "Ana");\ntexto.split(" ");',
                    paragraphs: [
                        "String es inmutable: sus operaciones devuelven cadenas nuevas.",
                        "length() devuelve la longitud.",
                        "trim() elimina determinados espacios de los extremos; strip() ofrece un tratamiento Unicode más amplio desde Java 11.",
                        "contains(), startsWith() y endsWith() permiten buscar coincidencias.",
                        "split() divide la cadena utilizando una expresión regular."
                    ]
                },
                {
                    title: "Comparar cadenas",
                    code: 'String a = new String("Hola");\nString b = new String("Hola");\n\nSystem.out.println(a == b);      // false\nSystem.out.println(a.equals(b)); // true',
                    paragraphs: [
                        "== compara referencias cuando se aplica a objetos.",
                        "equals() compara el contenido si la clase implementa esa semántica.",
                        "Para comparar el contenido de cadenas utiliza normalmente equals(), no ==."
                    ]
                },
                {
                    title: "StringBuilder",
                    code: 'StringBuilder sb = new StringBuilder();\n\nsb.append("Hola");\nsb.append(" ");\nsb.append("mundo");\n\nString resultado = sb.toString();',
                    paragraphs: [
                        "StringBuilder permite construir cadenas mediante múltiples operaciones.",
                        "Resulta útil en bucles o cuando se concatena repetidamente.",
                        "toString() devuelve el resultado como String."
                    ]
                }
            ]
        },

        {
            id: "java-poo",
            title: "6. Programación orientada a objetos",

            subsections: [
                {
                    title: "Clases y objetos",
                    code: 'class Persona {\n    String nombre;\n    int edad;\n\n    void saludar() {\n        System.out.println("Hola, soy " + nombre);\n    }\n}\n\nPersona persona = new Persona();\npersona.nombre = "Ana";\npersona.edad = 22;\npersona.saludar();',
                    paragraphs: [
                        "Una clase define el estado y comportamiento de un tipo.",
                        "Un objeto es una instancia de una clase.",
                        "Los campos almacenan estado y los métodos definen comportamiento."
                    ]
                },
                {
                    title: "Encapsulación",
                    code: 'class CuentaBancaria {\n    private double saldo;\n\n    public double getSaldo() {\n        return saldo;\n    }\n\n    public void ingresar(double cantidad) {\n        if (cantidad <= 0) {\n            throw new IllegalArgumentException("Cantidad inválida");\n        }\n\n        saldo += cantidad;\n    }\n}',
                    paragraphs: [
                        "La encapsulación oculta el estado interno y controla cómo se modifica.",
                        "private limita el acceso al interior de la clase.",
                        "Los métodos públicos pueden validar las operaciones permitidas.",
                        "Para importes monetarios reales suele preferirse BigDecimal en lugar de double."
                    ]
                },
                {
                    title: "Constructores",
                    code: 'class Persona {\n    private final String nombre;\n    private final int edad;\n\n    public Persona(String nombre, int edad) {\n        this.nombre = nombre;\n        this.edad = edad;\n    }\n\n    public String getNombre() {\n        return nombre;\n    }\n}',
                    paragraphs: [
                        "El constructor inicializa el objeto.",
                        "Tiene el mismo nombre que la clase y no declara tipo de retorno.",
                        "this hace referencia a la instancia actual.",
                        "final permite que esos campos se asignen una vez, normalmente durante la inicialización."
                    ]
                },
                {
                    title: "Modificadores de acceso",
                    code: 'public class Ejemplo {\n    public int a;\n    protected int b;\n    int c;\n    private int d;\n}',
                    paragraphs: [
                        "public permite el acceso desde cualquier lugar donde el tipo sea accesible.",
                        "protected permite el acceso desde el paquete y desde subclases según las reglas del lenguaje.",
                        "Sin modificador, el miembro tiene acceso de paquete.",
                        "private limita el acceso a la propia clase."
                    ]
                },
                {
                    title: "static",
                    code: 'class Contador {\n    static int total;\n    int valor;\n\n    Contador() {\n        total++;\n    }\n}\n\nContador primero = new Contador();\nContador segundo = new Contador();\nSystem.out.println(Contador.total);',
                    paragraphs: [
                        "Los miembros static pertenecen a la clase y no a una instancia concreta.",
                        "Se accede a ellos normalmente utilizando el nombre de la clase.",
                        "Los campos static compartidos requieren cuidado si varios hilos los modifican."
                    ]
                },
                {
                    title: "Herencia",
                    code: 'class Animal {\n    void comer() {\n        System.out.println("Comiendo");\n    }\n}\n\nclass Perro extends Animal {\n    void ladrar() {\n        System.out.println("Guau");\n    }\n}\n\nPerro perro = new Perro();\nperro.comer();\nperro.ladrar();',
                    paragraphs: [
                        "extends declara que una clase hereda de otra.",
                        "Java permite heredar de una sola clase directamente.",
                        "Una clase puede implementar varias interfaces.",
                        "La herencia facilita especializar un comportamiento existente."
                    ]
                },
                {
                    title: "super y override",
                    code: 'class Animal {\n    void hacerSonido() {\n        System.out.println("Sonido");\n    }\n}\n\nclass Perro extends Animal {\n    @Override\n    void hacerSonido() {\n        super.hacerSonido();\n        System.out.println("Guau");\n    }\n}',
                    paragraphs: [
                        "super permite acceder a miembros de la clase base y llamar a su constructor.",
                        "@Override indica que el método redefine un método heredado.",
                        "La anotación ayuda al compilador a detectar errores en la firma."
                    ]
                },
                {
                    title: "Polimorfismo",
                    code: 'Animal animal = new Perro();\nanimal.hacerSonido();',
                    paragraphs: [
                        "Una referencia de tipo base puede apuntar a un objeto de una clase derivada.",
                        "La implementación de un método de instancia sobrescrito se selecciona según el tipo real del objeto.",
                        "El tipo de la referencia determina qué miembros pueden invocarse directamente."
                    ]
                },
                {
                    title: "Clases abstractas",
                    code: 'abstract class Figura {\n    abstract double calcularArea();\n\n    void mostrar() {\n        System.out.println(calcularArea());\n    }\n}\n\nclass Cuadrado extends Figura {\n    private final double lado;\n\n    Cuadrado(double lado) {\n        this.lado = lado;\n    }\n\n    @Override\n    double calcularArea() {\n        return lado * lado;\n    }\n}',
                    paragraphs: [
                        "Una clase abstracta no puede instanciarse directamente.",
                        "Puede incluir métodos abstractos y métodos con implementación.",
                        "Una subclase concreta debe implementar los métodos abstractos pendientes."
                    ]
                },
                {
                    title: "Composición",
                    code: 'class Motor {\n    void arrancar() {\n        System.out.println("Motor arrancado");\n    }\n}\n\nclass Coche {\n    private final Motor motor = new Motor();\n\n    void arrancar() {\n        motor.arrancar();\n    }\n}',
                    paragraphs: [
                        "La composición construye un objeto utilizando otros objetos.",
                        "Es una alternativa a la herencia cuando una clase necesita colaborar con otra sin ser un subtipo de ella."
                    ]
                }
            ]
        },

        {
            id: "java-interfaces",
            title: "7. Interfaces, enum y records",

            subsections: [
                {
                    title: "Interfaces",
                    code: 'interface Notificable {\n    void enviar(String mensaje);\n}\n\nclass Correo implements Notificable {\n    @Override\n    public void enviar(String mensaje) {\n        System.out.println("Correo: " + mensaje);\n    }\n}',
                    paragraphs: [
                        "Una interfaz define un contrato que implementan las clases.",
                        "implements declara que una clase implementa una interfaz.",
                        "Los métodos abstractos de una interfaz son públicos de forma implícita, por lo que su implementación no puede reducir la visibilidad."
                    ]
                },
                {
                    title: "Interfaces múltiples",
                    code: 'interface Imprimible {\n    void imprimir();\n}\n\ninterface Guardable {\n    void guardar();\n}\n\nclass Documento implements Imprimible, Guardable {\n    public void imprimir() {}\n    public void guardar() {}\n}',
                    paragraphs: [
                        "Una clase puede implementar varias interfaces.",
                        "Las interfaces permiten desacoplar el código de implementaciones concretas."
                    ]
                },
                {
                    title: "Métodos default y static en interfaces",
                    code: 'interface Saludo {\n    default void saludar() {\n        System.out.println("Hola");\n    }\n\n    static void despedir() {\n        System.out.println("Adiós");\n    }\n}\n\nSaludo.despedir();',
                    paragraphs: [
                        "Un método default proporciona una implementación heredable en una interfaz.",
                        "Un método static pertenece a la interfaz y se invoca mediante su nombre.",
                        "Los métodos default están disponibles desde Java 8."
                    ]
                },
                {
                    title: "Enumeraciones",
                    code: 'enum EstadoPedido {\n    PENDIENTE,\n    ENVIADO,\n    ENTREGADO,\n    CANCELADO\n}\n\nEstadoPedido estado = EstadoPedido.PENDIENTE;',
                    paragraphs: [
                        "enum define un conjunto fijo de constantes.",
                        "Las enumeraciones pueden incluir campos, constructores y métodos.",
                        "Son preferibles a números o cadenas mágicas para representar estados conocidos."
                    ]
                },
                {
                    title: "Records",
                    code: 'record Persona(String nombre, int edad) {}\n\nPersona persona = new Persona("Ana", 22);\nSystem.out.println(persona.nombre());\nSystem.out.println(persona.edad());',
                    paragraphs: [
                        "record permite declarar clases orientadas a transportar datos con menos código repetitivo.",
                        "Los componentes generan accesores, equals(), hashCode() y toString().",
                        "Los records están disponibles desde Java 16.",
                        "Sus componentes son finales, aunque una referencia almacenada dentro de un record podría apuntar a un objeto mutable."
                    ]
                }
            ]
        },

        {
            id: "java-colecciones",
            title: "8. Colecciones",

            subsections: [
                {
                    title: "List y ArrayList",
                    code: 'import java.util.ArrayList;\nimport java.util.List;\n\nList<String> nombres = new ArrayList<>();\n\nnombres.add("Ana");\nnombres.add("Luis");\nnombres.remove("Ana");\nboolean existe = nombres.contains("Luis");\nint cantidad = nombres.size();',
                    paragraphs: [
                        "List define una colección ordenada con acceso por índice.",
                        "ArrayList es una implementación habitual de List.",
                        "add() añade elementos, remove() elimina y size() devuelve la cantidad de elementos.",
                        "Es preferible declarar la variable mediante la interfaz List cuando no se necesitan operaciones específicas de ArrayList."
                    ]
                },
                {
                    title: "Set y HashSet",
                    code: 'import java.util.HashSet;\nimport java.util.Set;\n\nSet<String> nombres = new HashSet<>();\n\nnombres.add("Ana");\nnombres.add("Luis");\nnombres.add("Ana");\n\nSystem.out.println(nombres.size()); // 2',
                    paragraphs: [
                        "Set representa una colección sin elementos duplicados según sus reglas de igualdad.",
                        "HashSet no garantiza un orden de iteración concreto.",
                        "LinkedHashSet conserva el orden de inserción y TreeSet mantiene los elementos ordenados."
                    ]
                },
                {
                    title: "Map y HashMap",
                    code: 'import java.util.HashMap;\nimport java.util.Map;\n\nMap<String, Integer> edades = new HashMap<>();\n\nedades.put("Ana", 22);\nedades.put("Luis", 25);\n\nInteger edad = edades.get("Ana");\nboolean existe = edades.containsKey("Luis");',
                    paragraphs: [
                        "Map almacena pares de clave y valor.",
                        "Las claves son únicas; los valores pueden repetirse.",
                        "put() inserta o reemplaza una asociación y get() consulta su valor.",
                        "HashMap no garantiza el orden de iteración."
                    ]
                },
                {
                    title: "Queue y Deque",
                    code: 'import java.util.ArrayDeque;\nimport java.util.Queue;\nimport java.util.Deque;\n\nQueue<String> cola = new ArrayDeque<>();\ncola.offer("Ana");\ncola.offer("Luis");\nString primero = cola.poll();\n\nDeque<Integer> pila = new ArrayDeque<>();\npila.push(10);\npila.push(20);\nint cima = pila.pop();',
                    paragraphs: [
                        "Queue permite representar colas FIFO.",
                        "Deque admite operaciones por ambos extremos y puede utilizarse como pila o cola.",
                        "offer() añade, poll() extrae o devuelve null si no hay elementos, y push()/pop() permiten operaciones de pila.",
                        "ArrayDeque suele ser una opción adecuada para pilas y colas sin necesidad de acceso concurrente."
                    ]
                },
                {
                    title: "Iterator",
                    code: 'import java.util.ArrayList;\nimport java.util.Iterator;\nimport java.util.List;\n\nList<Integer> numeros = new ArrayList<>(List.of(1, 2, 3, 4));\nIterator<Integer> it = numeros.iterator();\n\nwhile (it.hasNext()) {\n    int numero = it.next();\n    if (numero % 2 == 0) {\n        it.remove();\n    }\n}',
                    paragraphs: [
                        "Iterator permite recorrer una colección elemento a elemento.",
                        "hasNext() comprueba si quedan elementos y next() obtiene el siguiente.",
                        "remove() permite eliminar el último elemento devuelto cuando la implementación lo admite."
                    ]
                }
            ]
        },

        {
            id: "java-genericos",
            title: "9. Genéricos",

            subsections: [
                {
                    title: "Clases genéricas",
                    code: 'class Caja<T> {\n    private T valor;\n\n    public void setValor(T valor) {\n        this.valor = valor;\n    }\n\n    public T getValor() {\n        return valor;\n    }\n}\n\nCaja<String> caja = new Caja<>();\ncaja.setValor("Hola");',
                    paragraphs: [
                        "Los genéricos permiten crear clases y métodos reutilizables con diferentes tipos.",
                        "T representa un parámetro de tipo.",
                        "El compilador comprueba la compatibilidad de tipos en tiempo de compilación."
                    ]
                },
                {
                    title: "Métodos genéricos",
                    code: 'static <T> T primero(T[] elementos) {\n    return elementos[0];\n}\n\nString nombre = primero(new String[] {"Ana", "Luis"});',
                    paragraphs: [
                        "Un método genérico declara sus parámetros de tipo antes del tipo de retorno.",
                        "El compilador suele inferir el tipo a partir de los argumentos."
                    ]
                },
                {
                    title: "Tipos acotados",
                    code: 'static <T extends Number> double duplicar(T numero) {\n    return numero.doubleValue() * 2;\n}',
                    paragraphs: [
                        "extends limita el parámetro genérico a una clase base o una interfaz compatible.",
                        "La restricción permite utilizar los miembros definidos por el tipo acotado."
                    ]
                },
                {
                    title: "Wildcards",
                    code: 'static double sumar(List<? extends Number> numeros) {\n    double total = 0;\n\n    for (Number numero : numeros) {\n        total += numero.doubleValue();\n    }\n\n    return total;\n}',
                    paragraphs: [
                        "? extends Number representa un tipo desconocido que es Number o una subclase.",
                        "? super Integer permite aceptar listas de Integer o de tipos superiores compatibles.",
                        "La regla PECS se resume en Producer Extends, Consumer Super para decidir entre extends y super en muchos métodos genéricos."
                    ]
                }
            ]
        },

        {
            id: "java-excepciones",
            title: "10. Excepciones",

            subsections: [
                {
                    title: "try y catch",
                    code: 'try {\n    int numero = Integer.parseInt("abc");\n} catch (NumberFormatException ex) {\n    System.out.println("Número inválido");\n}',
                    paragraphs: [
                        "try contiene el código que puede lanzar una excepción.",
                        "catch captura excepciones del tipo indicado o de sus subtipos.",
                        "Captura excepciones específicas cuando puedas gestionarlas de forma útil."
                    ]
                },
                {
                    title: "finally",
                    code: 'try {\n    System.out.println("Operación");\n} catch (RuntimeException ex) {\n    System.out.println(ex.getMessage());\n} finally {\n    System.out.println("Limpieza");\n}',
                    paragraphs: [
                        "finally permite ejecutar tareas de limpieza independientemente de si el bloque termina normalmente o por una excepción.",
                        "Para recursos que implementan AutoCloseable, suele preferirse try-with-resources."
                    ]
                },
                {
                    title: "Excepciones checked y unchecked",
                    code: 'import java.io.IOException;\n\nstatic void leerArchivo() throws IOException {\n    // Operación que puede producir IOException.\n}',
                    paragraphs: [
                        "Las excepciones checked deben capturarse o declararse con throws.",
                        "Las excepciones unchecked derivan de RuntimeException y no están sujetas a esa obligación.",
                        "Error representa problemas graves de la JVM o del entorno y normalmente no debe tratarse como una excepción ordinaria de la aplicación."
                    ]
                },
                {
                    title: "Lanzar excepciones",
                    code: 'static void validarEdad(int edad) {\n    if (edad < 0) {\n        throw new IllegalArgumentException("Edad no válida");\n    }\n}',
                    paragraphs: [
                        "throw lanza una excepción.",
                        "throws declara excepciones checked que un método puede propagar.",
                        "IllegalArgumentException es apropiada cuando un argumento no cumple las condiciones esperadas."
                    ]
                },
                {
                    title: "Excepciones personalizadas",
                    code: 'class SaldoInsuficienteException extends Exception {\n    public SaldoInsuficienteException(String mensaje) {\n        super(mensaje);\n    }\n}',
                    paragraphs: [
                        "Una excepción personalizada representa un error específico del dominio de la aplicación.",
                        "Extender Exception crea normalmente una excepción checked.",
                        "Extender RuntimeException crea una excepción unchecked."
                    ]
                },
                {
                    title: "try-with-resources",
                    code: 'import java.io.BufferedReader;\nimport java.io.FileReader;\nimport java.io.IOException;\n\ntry (BufferedReader lector = new BufferedReader(new FileReader("datos.txt"))) {\n    String linea;\n    while ((linea = lector.readLine()) != null) {\n        System.out.println(linea);\n    }\n} catch (IOException ex) {\n    System.out.println("Error de lectura: " + ex.getMessage());\n}',
                    paragraphs: [
                        "try-with-resources cierra automáticamente los recursos que implementan AutoCloseable.",
                        "Es adecuado para archivos, conexiones y otros recursos que deban liberarse.",
                        "Está disponible desde Java 7."
                    ]
                }
            ]
        },

        {
            id: "java-lambdas-streams",
            title: "11. Lambdas y Streams",

            subsections: [
                {
                    title: "Expresiones lambda",
                    code: 'Runnable tarea = () -> System.out.println("Ejecutando");\ntarea.run();\n\njava.util.function.Function<Integer, Integer> doble = n -> n * 2;\nSystem.out.println(doble.apply(5));',
                    paragraphs: [
                        "Las expresiones lambda permiten expresar implementaciones de interfaces funcionales de forma concisa.",
                        "Una interfaz funcional tiene un único método abstracto.",
                        "Runnable y Function son interfaces funcionales comunes."
                    ]
                },
                {
                    title: "filter y map",
                    code: 'import java.util.List;\nimport java.util.stream.Collectors;\n\nList<Integer> numeros = List.of(1, 2, 3, 4, 5, 6);\n\nList<Integer> resultado = numeros.stream()\n    .filter(n -> n % 2 == 0)\n    .map(n -> n * 2)\n    .collect(Collectors.toList());',
                    paragraphs: [
                        "stream() crea un flujo de elementos para realizar operaciones de procesamiento.",
                        "filter() selecciona elementos que cumplen una condición.",
                        "map() transforma cada elemento.",
                        "collect() reúne los resultados en una colección u otro contenedor."
                    ]
                },
                {
                    title: "forEach, sorted y count",
                    code: 'List<String> nombres = List.of("Luis", "Ana", "Eva");\n\nnombres.stream()\n    .sorted()\n    .forEach(System.out::println);\n\nlong cantidad = nombres.stream().count();',
                    paragraphs: [
                        "sorted() ordena los elementos según su orden natural o un comparador.",
                        "forEach() realiza una acción sobre cada elemento.",
                        "count() devuelve la cantidad de elementos procesados.",
                        "System.out::println es una referencia a método."
                    ]
                },
                {
                    title: "reduce",
                    code: 'List<Integer> numeros = List.of(1, 2, 3, 4);\n\nint suma = numeros.stream()\n    .reduce(0, Integer::sum);',
                    paragraphs: [
                        "reduce() combina los elementos para producir un resultado.",
                        "En este ejemplo, el valor inicial es cero y la operación suma los elementos."
                    ]
                },
                {
                    title: "Optional",
                    code: 'import java.util.Optional;\n\nOptional<String> nombre = Optional.of("Ana");\n\nString resultado = nombre.orElse("Invitado");\nnombre.ifPresent(System.out::println);',
                    paragraphs: [
                        "Optional representa explícitamente un valor que puede estar presente o ausente.",
                        "of() exige un valor no nulo; ofNullable() admite null.",
                        "orElse() proporciona un valor alternativo y ifPresent() ejecuta una acción si hay valor."
                    ]
                }
            ]
        },

        {
            id: "java-archivos",
            title: "12. Archivos y directorios",

            subsections: [
                {
                    title: "Path y Files",
                    code: 'import java.nio.file.Path;\nimport java.nio.file.Files;\n\nPath ruta = Path.of("datos.txt");\n\nboolean existe = Files.exists(ruta);\nboolean archivo = Files.isRegularFile(ruta);\nboolean carpeta = Files.isDirectory(Path.of("."));',
                    paragraphs: [
                        "Path representa una ruta del sistema de archivos.",
                        "Files proporciona métodos para comprobar, leer, escribir y manipular archivos.",
                        "Path.of() está disponible desde Java 11."
                    ]
                },
                {
                    title: "Escribir y leer texto",
                    code: 'import java.nio.file.Files;\nimport java.nio.file.Path;\nimport java.io.IOException;\n\nPath ruta = Path.of("datos.txt");\n\ntry {\n    Files.writeString(ruta, "Hola, mundo");\n    String contenido = Files.readString(ruta);\n    System.out.println(contenido);\n} catch (IOException ex) {\n    System.out.println(ex.getMessage());\n}',
                    paragraphs: [
                        "Files.writeString() escribe texto y crea o trunca el archivo según las opciones utilizadas.",
                        "Files.readString() lee el contenido completo como texto.",
                        "Estos métodos están disponibles desde Java 11.",
                        "Para archivos grandes, evita cargar todo el contenido en memoria si no es necesario."
                    ]
                },
                {
                    title: "Leer líneas",
                    code: 'import java.nio.file.Files;\nimport java.nio.file.Path;\nimport java.io.IOException;\n\ntry (var lineas = Files.lines(Path.of("datos.txt"))) {\n    lineas.forEach(System.out::println);\n} catch (IOException ex) {\n    System.out.println(ex.getMessage());\n}',
                    paragraphs: [
                        "Files.lines() devuelve un Stream de líneas.",
                        "El stream debe cerrarse; try-with-resources se encarga de ello.",
                        "Es útil para procesar archivos de texto línea por línea."
                    ]
                },
                {
                    title: "Copiar, mover y eliminar",
                    code: 'import java.nio.file.Files;\nimport java.nio.file.Path;\nimport java.nio.file.StandardCopyOption;\n\nPath origen = Path.of("datos.txt");\nPath copia = Path.of("copia.txt");\nPath destino = Path.of("destino.txt");\n\nFiles.copy(origen, copia, StandardCopyOption.REPLACE_EXISTING);\nFiles.move(copia, destino, StandardCopyOption.REPLACE_EXISTING);\nFiles.deleteIfExists(destino);',
                    paragraphs: [
                        "Files.copy() copia archivos.",
                        "Files.move() mueve o renombra rutas.",
                        "Files.deleteIfExists() elimina el archivo si existe.",
                        "Estas operaciones pueden lanzar IOException."
                    ]
                },
                {
                    title: "File clásico",
                    code: 'import java.io.File;\n\nFile archivo = new File("datos.txt");\n\nSystem.out.println(archivo.exists());\nSystem.out.println(archivo.getName());\nSystem.out.println(archivo.length());',
                    paragraphs: [
                        "File es una API clásica para representar rutas y realizar algunas operaciones sobre el sistema de archivos.",
                        "Para operaciones modernas, Path y Files suelen ofrecer una API más completa."
                    ]
                }
            ]
        },

        {
            id: "java-jdbc",
            title: "13. JDBC y bases de datos",

            subsections: [
                {
                    title: "Conceptos de JDBC",
                    code: 'import java.sql.Connection;\nimport java.sql.DriverManager;\nimport java.sql.SQLException;\n\nString url = System.getenv("DB_URL");\nString usuario = System.getenv("DB_USER");\nString clave = System.getenv("DB_PASSWORD");\n\ntry (Connection conexion = DriverManager.getConnection(url, usuario, clave)) {\n    System.out.println("Conexión establecida");\n} catch (SQLException ex) {\n    System.out.println("Error de base de datos");\n}',
                    paragraphs: [
                        "JDBC es la API estándar de Java para conectarse a bases de datos relacionales.",
                        "DriverManager obtiene una conexión utilizando una URL y las credenciales.",
                        "El controlador JDBC correspondiente debe estar incluido en el proyecto.",
                        "Guarda las credenciales fuera del código fuente y no las publiques en el repositorio."
                    ]
                },
                {
                    title: "Statement y PreparedStatement",
                    code: 'String sql = "SELECT nombre FROM usuarios WHERE id = ?";\n\ntry (var conexion = DriverManager.getConnection(url, usuario, clave);\n     var consulta = conexion.prepareStatement(sql)) {\n\n    consulta.setInt(1, 10);\n\n    try (var resultado = consulta.executeQuery()) {\n        while (resultado.next()) {\n            System.out.println(resultado.getString("nombre"));\n        }\n    }\n}',
                    paragraphs: [
                        "Statement ejecuta sentencias SQL.",
                        "PreparedStatement utiliza parámetros y es la opción habitual para consultas que incluyen valores variables.",
                        "Los parámetros evitan concatenar directamente datos de usuario dentro de SQL.",
                        "Los índices de los parámetros comienzan en uno."
                    ]
                },
                {
                    title: "executeQuery y executeUpdate",
                    code: 'String consultaSQL = "SELECT * FROM usuarios";\nString insertarSQL = "INSERT INTO usuarios(nombre) VALUES (?)";\n\ntry (var consulta = conexion.prepareStatement(consultaSQL);\n     var resultado = consulta.executeQuery()) {\n    while (resultado.next()) {\n        System.out.println(resultado.getString("nombre"));\n    }\n}\n\ntry (var insertar = conexion.prepareStatement(insertarSQL)) {\n    insertar.setString(1, "Ana");\n    int filas = insertar.executeUpdate();\n}',
                    paragraphs: [
                        "executeQuery() se utiliza normalmente con consultas que devuelven un ResultSet.",
                        "executeUpdate() se utiliza normalmente para INSERT, UPDATE y DELETE, y devuelve el número de filas afectadas.",
                        "El ejemplo presupone que la conexión conexion ya está abierta."
                    ]
                },
                {
                    title: "Transacciones",
                    code: 'try (var conexion = DriverManager.getConnection(url, usuario, clave)) {\n    conexion.setAutoCommit(false);\n\n    try {\n        // Ejecutar varias operaciones SQL.\n        conexion.commit();\n    } catch (SQLException ex) {\n        conexion.rollback();\n        throw ex;\n    }\n}',
                    paragraphs: [
                        "Una transacción agrupa operaciones que deben confirmarse o revertirse conjuntamente.",
                        "commit() confirma los cambios y rollback() intenta deshacerlos.",
                        "En aplicaciones reales, gestiona también los errores que puedan ocurrir al revertir o cerrar la conexión."
                    ]
                },
                {
                    title: "Patrón DAO",
                    paragraphs: [
                        "DAO (Data Access Object) separa el acceso a datos de la lógica de negocio.",
                        "Un DAO puede ofrecer métodos como buscarPorId(), listar(), insertar(), actualizar() y eliminar().",
                        "Esta separación facilita las pruebas y reduce el acoplamiento entre la aplicación y la base de datos."
                    ]
                }
            ]
        },

        {
            id: "java-memoria",
            title: "14. Memoria y referencias",

            subsections: [
                {
                    title: "Stack y heap",
                    paragraphs: [
                        "La JVM administra la memoria utilizada por la aplicación.",
                        "El stack de cada hilo almacena información de las llamadas y variables locales, entre otros datos.",
                        "El heap alberga objetos y arrays.",
                        "Esta descripción es conceptual: los detalles exactos dependen de la implementación de la JVM y de las optimizaciones."
                    ]
                },
                {
                    title: "Garbage Collector",
                    paragraphs: [
                        "El recolector de basura recupera memoria de objetos que ya no son alcanzables.",
                        "No es necesario liberar manualmente cada objeto.",
                        "La recolección de basura no sustituye el cierre de archivos, conexiones u otros recursos externos."
                    ]
                },
                {
                    title: "equals y hashCode",
                    code: 'class Usuario {\n    private final int id;\n\n    Usuario(int id) {\n        this.id = id;\n    }\n\n    @Override\n    public boolean equals(Object objeto) {\n        if (this == objeto) return true;\n        if (!(objeto instanceof Usuario otro)) return false;\n        return id == otro.id;\n    }\n\n    @Override\n    public int hashCode() {\n        return Integer.hashCode(id);\n    }\n}',
                    paragraphs: [
                        "equals() define la igualdad lógica entre objetos.",
                        "Si dos objetos son iguales según equals(), deben producir el mismo hashCode().",
                        "Al sobrescribir equals(), normalmente también debe sobrescribirse hashCode(), especialmente si los objetos se utilizan en HashSet o como claves de HashMap.",
                        "La sintaxis instanceof con variable de patrón está disponible desde Java 16."
                    ]
                }
            ]
        },

        {
            id: "java-buenas-practicas",
            title: "15. Buenas prácticas",

            subsections: [
                {
                    title: "Convenciones de nombres",
                    code: 'class UsuarioService {\n    private final String nombre;\n\n    UsuarioService(String nombre) {\n        this.nombre = nombre;\n    }\n\n    public String obtenerNombre() {\n        return nombre;\n    }\n}',
                    paragraphs: [
                        "PascalCase se utiliza habitualmente en nombres de clases e interfaces.",
                        "camelCase se utiliza en métodos y variables.",
                        "Las constantes static final suelen nombrarse en MAYÚSCULAS_CON_GUIONES.",
                        "Utiliza nombres descriptivos y sigue las convenciones del proyecto."
                    ]
                },
                {
                    title: "Separación de responsabilidades",
                    paragraphs: [
                        "Divide el programa en clases y métodos con responsabilidades claras.",
                        "Evita concentrar toda la lógica en main().",
                        "Separa la interfaz, las reglas de negocio y el acceso a datos.",
                        "Utiliza interfaces cuando ayuden a reducir el acoplamiento."
                    ]
                },
                {
                    title: "Seguridad y errores",
                    paragraphs: [
                        "Valida los datos externos antes de utilizarlos.",
                        "Utiliza PreparedStatement para consultas JDBC con parámetros.",
                        "No almacenes contraseñas ni credenciales directamente en el código.",
                        "No captures excepciones silenciosamente.",
                        "No expongas trazas internas ni datos sensibles al usuario final."
                    ]
                },
                {
                    title: "Versiones de Java",
                    paragraphs: [
                        "Comprueba la versión de Java configurada para el proyecto.",
                        "var en variables locales está disponible desde Java 10.",
                        "Las expresiones switch se finalizaron en Java 14.",
                        "Los records se finalizaron en Java 16.",
                        "Path.of(), Files.readString() y Files.writeString() están disponibles desde Java 11.",
                        "No utilices una característica más reciente que la versión de destino del proyecto."
                    ]
                }
            ]
        }
    ]
};

console.info("Temario Java cargado correctamente.");
