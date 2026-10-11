
"use strict";

window.DEV_REFERENCE_TOPICS = window.DEV_REFERENCE_TOPICS || {};

window.DEV_REFERENCE_TOPICS.csharp = {
    id: "csharp",
    title: "C#",
    category: "PROGRAMACIÓN",
    description: "Referencia de C#: sintaxis, tipos, métodos, POO, colecciones, LINQ, excepciones y archivos.",

    sections: [
        {
            id: "cs-fundamentos",
            title: "1. Fundamentos",

            subsections: [
                {
                    title: "Programa básico",
                    code: 'using System;\n\nConsole.WriteLine("Hola, mundo");',
                    paragraphs: [
                        "Console.WriteLine() muestra texto y termina la línea.",
                        "Console.Write() muestra texto sin añadir un salto de línea.",
                        "En versiones modernas de C#, las instrucciones de nivel superior permiten escribir programas sin declarar explícitamente una clase Program ni un método Main."
                    ]
                },
                {
                    title: "Variables y constantes",
                    code: 'int edad = 22;\nstring nombre = "Ana";\nbool activo = true;\ndouble altura = 1.69;\n\nconst double PI = 3.14159;\n\nvar ciudad = "Madrid";',
                    paragraphs: [
                        "Una variable almacena un valor de un tipo determinado.",
                        "const declara una constante cuyo valor debe conocerse en compilación.",
                        "var permite inferir el tipo a partir de la expresión inicial; no convierte la variable en dinámicamente tipada.",
                        "C# distingue entre mayúsculas y minúsculas."
                    ]
                },
                {
                    title: "Tipos de datos habituales",
                    code: 'int cantidad = 10;\nlong poblacion = 8000000L;\nfloat temperatura = 20.5f;\ndouble precio = 19.99;\ndecimal saldo = 1250.50m;\nbool aprobado = true;\nchar letra = \'A\';\nstring texto = "Hola";',
                    paragraphs: [
                        "int almacena enteros de 32 bits.",
                        "long almacena enteros de 64 bits.",
                        "float y double representan números de coma flotante.",
                        "decimal resulta especialmente útil para cantidades monetarias.",
                        "bool representa true o false.",
                        "char representa un carácter UTF-16 y string una secuencia de caracteres."
                    ]
                },
                {
                    title: "Tipos por valor y por referencia",
                    code: 'int a = 10;\nint b = a;\nb = 20;\n\nConsole.WriteLine(a); // 10\n\nint[] primero = { 1, 2, 3 };\nint[] segundo = primero;\nsegundo[0] = 99;\n\nConsole.WriteLine(primero[0]); // 99',
                    paragraphs: [
                        "Los tipos por valor, como int y bool, copian el valor al asignarse.",
                        "Los arrays y las clases son tipos por referencia: una asignación copia la referencia al objeto.",
                        "Las estructuras struct son tipos por valor; las clases class son tipos por referencia."
                    ]
                },
                {
                    title: "Conversión de tipos",
                    code: 'int numero = 10;\ndouble decimalNumero = numero;\n\nint entero = (int) 9.8; // 9\n\nstring texto = "123";\nint resultado = int.Parse(texto);\n\nif (int.TryParse("123", out int valor))\n{\n    Console.WriteLine(valor);\n}',
                    paragraphs: [
                        "Una conversión implícita se realiza cuando el lenguaje permite convertir el tipo de origen al de destino sin una conversión explícita.",
                        "Un cast como (int) puede perder información.",
                        "Parse() convierte una cadena válida o produce una excepción.",
                        "TryParse() devuelve un booleano e indica el resultado mediante out, por lo que es útil al procesar entradas de usuario."
                    ]
                },
                {
                    title: "Interpolación de cadenas",
                    code: 'string nombre = "Ana";\nint edad = 22;\ndecimal precio = 19.95m;\n\nConsole.WriteLine($"Me llamo {nombre} y tengo {edad} años.");\nConsole.WriteLine($"Precio: {precio:F2} €");',
                    paragraphs: [
                        "La interpolación utiliza el prefijo $ antes de la cadena.",
                        "Las expresiones se escriben entre llaves.",
                        "Los formatos como F2 permiten presentar números con dos decimales."
                    ]
                },
                {
                    title: "Entrada y salida",
                    code: 'Console.Write("Introduce tu nombre: ");\nstring? nombre = Console.ReadLine();\n\nConsole.WriteLine($"Hola, {nombre}");\n\nConsole.Write("Introduce tu edad: ");\nif (int.TryParse(Console.ReadLine(), out int edad))\n{\n    Console.WriteLine($"Tienes {edad} años.");\n}\nelse\n{\n    Console.WriteLine("Edad no válida.");\n}',
                    paragraphs: [
                        "Console.ReadLine() lee una línea de texto y puede devolver null si no hay más entrada.",
                        "Console.WriteLine() muestra el resultado.",
                        "Utiliza TryParse() para gestionar entradas que no tienen el formato esperado."
                    ]
                }
            ]
        },

        {
            id: "cs-operadores",
            title: "2. Operadores",

            subsections: [
                {
                    title: "Aritméticos",
                    code: 'int a = 10;\nint b = 3;\n\nConsole.WriteLine(a + b);  // 13\nConsole.WriteLine(a - b);  // 7\nConsole.WriteLine(a * b);  // 30\nConsole.WriteLine(a / b);  // 3\nConsole.WriteLine(a % b);  // 1\nConsole.WriteLine(a++);\nConsole.WriteLine(--b);',
                    paragraphs: [
                        "Los operadores aritméticos permiten sumar, restar, multiplicar, dividir y calcular el resto.",
                        "Cuando ambos operandos son enteros, la división entera descarta la parte decimal.",
                        "++ incrementa y -- decrementa una unidad."
                    ]
                },
                {
                    title: "Comparación y lógicos",
                    code: 'int edad = 20;\nbool mayor = edad >= 18;\nbool valido = edad > 0 && edad < 120;\nbool alternativo = edad < 18 || edad >= 65;\nbool contrario = !mayor;',
                    paragraphs: [
                        "Los operadores de comparación incluyen ==, !=, <, >, <= y >=.",
                        "&& representa AND, || representa OR y ! representa NOT.",
                        "Las expresiones booleanas pueden combinar varias condiciones."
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
                    title: "Operador ternario y null",
                    code: 'int edad = 20;\nstring resultado = edad >= 18 ? "Adulto" : "Menor";\n\nstring? nombre = null;\nstring mostrado = nombre ?? "Invitado";\n\nint? numero = null;\nint valor = numero ?? 0;',
                    paragraphs: [
                        "El operador ternario elige entre dos expresiones según una condición.",
                        "?? devuelve el operando izquierdo si no es null; de lo contrario, devuelve el derecho.",
                        "Los tipos anulables, como int? y string?, permiten representar la ausencia de un valor cuando corresponde."
                    ]
                }
            ]
        },

        {
            id: "cs-condiciones",
            title: "3. Condiciones y bucles",

            subsections: [
                {
                    title: "if, else if y else",
                    code: 'int nota = 7;\n\nif (nota >= 9)\n{\n    Console.WriteLine("Sobresaliente");\n}\nelse if (nota >= 5)\n{\n    Console.WriteLine("Aprobado");\n}\nelse\n{\n    Console.WriteLine("Suspenso");\n}',
                    paragraphs: [
                        "if ejecuta un bloque si se cumple una condición.",
                        "else if permite evaluar condiciones adicionales y else define el caso restante.",
                        "Las llaves delimitan los bloques de instrucciones."
                    ]
                },
                {
                    title: "switch",
                    code: 'int dia = 2;\n\nswitch (dia)\n{\n    case 1:\n        Console.WriteLine("Lunes");\n        break;\n    case 2:\n        Console.WriteLine("Martes");\n        break;\n    default:\n        Console.WriteLine("Otro día");\n        break;\n}',
                    paragraphs: [
                        "switch selecciona un bloque según el valor de una expresión.",
                        "break termina el caso actual.",
                        "default se ejecuta cuando ningún caso coincide."
                    ]
                },
                {
                    title: "Bucle for",
                    code: 'for (int i = 0; i < 5; i++)\n{\n    Console.WriteLine(i);\n}',
                    paragraphs: [
                        "for combina inicialización, condición y actualización.",
                        "Es útil cuando necesitas controlar un contador."
                    ]
                },
                {
                    title: "while y do...while",
                    code: 'int contador = 0;\n\nwhile (contador < 3)\n{\n    Console.WriteLine(contador);\n    contador++;\n}\n\ndo\n{\n    Console.WriteLine("Se ejecuta al menos una vez");\n} while (false);',
                    paragraphs: [
                        "while comprueba la condición antes de cada iteración.",
                        "do...while ejecuta el bloque al menos una vez antes de comprobar la condición."
                    ]
                },
                {
                    title: "foreach",
                    code: 'string[] nombres = { "Ana", "Luis", "Eva" };\n\nforeach (string nombre in nombres)\n{\n    Console.WriteLine(nombre);\n}',
                    paragraphs: [
                        "foreach recorre los elementos de una colección enumerable.",
                        "Es adecuado cuando necesitas procesar cada elemento sin gestionar manualmente los índices."
                    ]
                },
                {
                    title: "break y continue",
                    code: 'for (int i = 0; i < 10; i++)\n{\n    if (i == 3)\n        continue;\n\n    if (i == 7)\n        break;\n\n    Console.WriteLine(i);\n}',
                    paragraphs: [
                        "break termina el bucle.",
                        "continue omite el resto de la iteración actual."
                    ]
                }
            ]
        },

        {
            id: "cs-metodos",
            title: "4. Métodos",

            subsections: [
                {
                    title: "Declarar y llamar métodos",
                    code: 'static int Sumar(int a, int b)\n{\n    return a + b;\n}\n\nint resultado = Sumar(3, 4);\nConsole.WriteLine(resultado);',
                    paragraphs: [
                        "Un método agrupa instrucciones reutilizables.",
                        "La declaración indica el tipo de retorno, el nombre y los parámetros.",
                        "void indica que el método no devuelve un valor."
                    ]
                },
                {
                    title: "Parámetros y argumentos",
                    code: 'static void Saludar(string nombre)\n{\n    Console.WriteLine($"Hola, {nombre}");\n}\n\nSaludar("Ana");',
                    paragraphs: [
                        "Un parámetro aparece en la declaración del método.",
                        "Un argumento es el valor que se proporciona al llamar al método."
                    ]
                },
                {
                    title: "Parámetros opcionales y nombrados",
                    code: 'static void Mostrar(string nombre, int edad = 18)\n{\n    Console.WriteLine($"{nombre}: {edad}");\n}\n\nMostrar("Ana");\nMostrar(nombre: "Luis", edad: 25);',
                    paragraphs: [
                        "Los parámetros opcionales tienen valores predeterminados.",
                        "Los argumentos nombrados identifican el parámetro por su nombre.",
                        "Los parámetros opcionales deben colocarse después de los parámetros obligatorios, salvo reglas específicas de argumentos nombrados."
                    ]
                },
                {
                    title: "Sobrecarga de métodos",
                    code: 'static int Sumar(int a, int b)\n{\n    return a + b;\n}\n\nstatic double Sumar(double a, double b)\n{\n    return a + b;\n}',
                    paragraphs: [
                        "La sobrecarga permite definir varios métodos con el mismo nombre y distintas listas de parámetros.",
                        "El compilador selecciona la sobrecarga adecuada según los argumentos.",
                        "Cambiar solamente el tipo de retorno no basta para crear una sobrecarga."
                    ]
                },
                {
                    title: "ref, out e in",
                    code: 'static void Incrementar(ref int numero)\n{\n    numero++;\n}\n\nstatic bool ObtenerNumero(string texto, out int numero)\n{\n    return int.TryParse(texto, out numero);\n}\n\nint valor = 5;\nIncrementar(ref valor);',
                    paragraphs: [
                        "ref permite pasar una variable por referencia y exige que esté inicializada.",
                        "out permite devolver un valor mediante un parámetro, que debe asignarse antes de terminar normalmente el método.",
                        "in permite pasar un parámetro por referencia de solo lectura en el método.",
                        "Utiliza estos modificadores cuando aporten claridad y sean necesarios."
                    ]
                },
                {
                    title: "Métodos static",
                    code: 'class Calculadora\n{\n    public static int Duplicar(int numero)\n    {\n        return numero * 2;\n    }\n}\n\nint resultado = Calculadora.Duplicar(5);',
                    paragraphs: [
                        "Un método static pertenece al tipo, no a una instancia concreta.",
                        "Se llama utilizando el nombre de la clase cuando es accesible."
                    ]
                }
            ]
        },

        {
            id: "cs-arrays",
            title: "5. Arrays y cadenas",

            subsections: [
                {
                    title: "Crear arrays",
                    code: 'int[] numeros = { 10, 20, 30 };\nstring[] nombres = new string[3];\n\nConsole.WriteLine(numeros[0]);\nConsole.WriteLine(numeros.Length);\n\nnombres[0] = "Ana";',
                    paragraphs: [
                        "Los arrays tienen una longitud fija una vez creados.",
                        "Los índices comienzan en cero.",
                        "Length devuelve la cantidad de elementos."
                    ]
                },
                {
                    title: "Recorrer arrays",
                    code: 'int[] numeros = { 1, 2, 3, 4 };\n\nfor (int i = 0; i < numeros.Length; i++)\n{\n    Console.WriteLine(numeros[i]);\n}\n\nforeach (int numero in numeros)\n{\n    Console.WriteLine(numero);\n}',
                    paragraphs: [
                        "Utiliza for cuando necesites el índice.",
                        "Utiliza foreach cuando necesites procesar los valores."
                    ]
                },
                {
                    title: "Arrays multidimensionales",
                    code: 'int[,] matriz = {\n    { 1, 2, 3 },\n    { 4, 5, 6 }\n};\n\nConsole.WriteLine(matriz[0, 1]);\nConsole.WriteLine(matriz.GetLength(0));\nConsole.WriteLine(matriz.GetLength(1));',
                    paragraphs: [
                        "Un array multidimensional rectangular utiliza varios índices.",
                        "GetLength(dimension) devuelve la longitud de una dimensión concreta."
                    ]
                },
                {
                    title: "Arrays escalonados",
                    code: 'int[][] matriz = new int[2][];\nmatriz[0] = new int[] { 1, 2 };\nmatriz[1] = new int[] { 3, 4, 5 };\n\nConsole.WriteLine(matriz[1][2]);',
                    paragraphs: [
                        "Un array escalonado contiene arrays que pueden tener longitudes diferentes.",
                        "Se accede primero a la fila y después al elemento."
                    ]
                },
                {
                    title: "Métodos de string",
                    code: 'string texto = "  Hola Mundo  ";\n\ntexto.Length;\ntexto.Trim();\ntexto.ToUpper();\ntexto.ToLower();\ntexto.Contains("Hola");\ntexto.StartsWith("Hola");\ntexto.Replace("Mundo", "Ana");\ntexto.Split(\' \');',
                    paragraphs: [
                        "string es inmutable: sus métodos devuelven nuevas cadenas en lugar de modificar la original.",
                        "Trim() elimina espacios en los extremos.",
                        "Contains(), StartsWith() y EndsWith() permiten buscar coincidencias.",
                        "Split() divide una cadena en un array."
                    ]
                },
                {
                    title: "StringBuilder",
                    code: 'using System.Text;\n\nvar sb = new StringBuilder();\nsb.Append("Hola");\nsb.Append(" ");\nsb.AppendLine("mundo");\n\nstring resultado = sb.ToString();',
                    paragraphs: [
                        "StringBuilder resulta útil cuando se construyen cadenas mediante muchas modificaciones sucesivas.",
                        "Append() añade contenido y AppendLine() añade contenido seguido de un salto de línea."
                    ]
                }
            ]
        },

        {
            id: "cs-poo",
            title: "6. Programación orientada a objetos",

            subsections: [
                {
                    title: "Clases y objetos",
                    code: 'class Persona\n{\n    public string Nombre = "";\n    public int Edad;\n}\n\nvar persona = new Persona();\npersona.Nombre = "Ana";\npersona.Edad = 22;',
                    paragraphs: [
                        "Una clase define los miembros y el comportamiento de un tipo.",
                        "Un objeto es una instancia de una clase creada, normalmente, con new.",
                        "Los campos almacenan datos asociados al objeto."
                    ]
                },
                {
                    title: "Propiedades",
                    code: 'class Persona\n{\n    public string Nombre { get; set; } = "";\n    public int Edad { get; set; }\n}',
                    paragraphs: [
                        "Las propiedades permiten acceder a datos mediante get y set.",
                        "Autoimplementadas, como Nombre, permiten al compilador proporcionar el almacenamiento subyacente.",
                        "Las propiedades pueden incorporar validación y restringir quién puede modificarlas."
                    ]
                },
                {
                    title: "Encapsulación",
                    code: 'class CuentaBancaria\n{\n    public decimal Saldo { get; private set; }\n\n    public void Ingresar(decimal cantidad)\n    {\n        if (cantidad <= 0)\n            throw new ArgumentOutOfRangeException(nameof(cantidad));\n\n        Saldo += cantidad;\n    }\n}',
                    paragraphs: [
                        "La encapsulación protege el estado interno y expone operaciones controladas.",
                        "private limita el acceso al tipo que declara el miembro.",
                        "private set permite leer la propiedad desde fuera, pero modificarla solamente desde el ámbito autorizado."
                    ]
                },
                {
                    title: "Constructores",
                    code: 'class Persona\n{\n    public string Nombre { get; }\n    public int Edad { get; }\n\n    public Persona(string nombre, int edad)\n    {\n        Nombre = nombre;\n        Edad = edad;\n    }\n}\n\nvar persona = new Persona("Ana", 22);',
                    paragraphs: [
                        "El constructor inicializa un objeto.",
                        "Tiene el mismo nombre que la clase y no declara tipo de retorno.",
                        "Los constructores pueden sobrecargarse."
                    ]
                },
                {
                    title: "this y miembros static",
                    code: 'class Contador\n{\n    private int valor;\n    public static int TotalInstancias;\n\n    public Contador(int valor)\n    {\n        this.valor = valor;\n        TotalInstancias++;\n    }\n}',
                    paragraphs: [
                        "this hace referencia a la instancia actual.",
                        "static declara un miembro asociado al tipo en lugar de a una instancia.",
                        "Los miembros static se acceden normalmente mediante el nombre del tipo."
                    ]
                },
                {
                    title: "Modificadores de acceso",
                    code: 'public class Ejemplo\n{\n    public int A;\n    private int B;\n    protected int C;\n    internal int D;\n    protected internal int E;\n    private protected int F;\n}',
                    paragraphs: [
                        "public permite el acceso desde cualquier contexto permitido.",
                        "private limita el acceso al tipo que contiene el miembro.",
                        "protected permite el acceso desde el tipo y sus derivados.",
                        "internal limita el acceso al mismo ensamblado.",
                        "protected internal combina el acceso desde el mismo ensamblado o desde tipos derivados.",
                        "private protected permite el acceso desde tipos derivados dentro del mismo ensamblado."
                    ]
                },
                {
                    title: "Herencia",
                    code: 'class Animal\n{\n    public void Comer()\n    {\n        Console.WriteLine("Comiendo");\n    }\n}\n\nclass Perro : Animal\n{\n    public void Ladrar()\n    {\n        Console.WriteLine("Guau");\n    }\n}\n\nvar perro = new Perro();\nperro.Comer();\nperro.Ladrar();',
                    paragraphs: [
                        "La herencia permite crear clases derivadas a partir de una clase base.",
                        "C# admite herencia de una sola clase base, aunque una clase puede implementar varias interfaces.",
                        "Una clase derivada puede ampliar o especializar el comportamiento heredado."
                    ]
                },
                {
                    title: "virtual y override",
                    code: 'class Animal\n{\n    public virtual void HacerSonido()\n    {\n        Console.WriteLine("Sonido");\n    }\n}\n\nclass Perro : Animal\n{\n    public override void HacerSonido()\n    {\n        Console.WriteLine("Guau");\n    }\n}',
                    paragraphs: [
                        "virtual permite que un método pueda redefinirse en una clase derivada.",
                        "override proporciona una implementación especializada de un miembro virtual o abstracto heredado.",
                        "El polimorfismo permite invocar la implementación correspondiente al tipo real del objeto."
                    ]
                },
                {
                    title: "Clases abstractas",
                    code: 'abstract class Figura\n{\n    public abstract double CalcularArea();\n}\n\nclass Cuadrado : Figura\n{\n    public double Lado { get; }\n\n    public Cuadrado(double lado)\n    {\n        Lado = lado;\n    }\n\n    public override double CalcularArea()\n    {\n        return Lado * Lado;\n    }\n}',
                    paragraphs: [
                        "Una clase abstracta no puede instanciarse directamente.",
                        "Puede contener métodos abstractos sin implementación y miembros concretos.",
                        "Una clase derivada concreta debe implementar los miembros abstractos que le correspondan."
                    ]
                },
                {
                    title: "Composición",
                    code: 'class Motor\n{\n    public void Arrancar() => Console.WriteLine("Motor arrancado");\n}\n\nclass Coche\n{\n    private readonly Motor motor = new Motor();\n\n    public void Arrancar()\n    {\n        motor.Arrancar();\n    }\n}',
                    paragraphs: [
                        "La composición construye un objeto utilizando otros objetos.",
                        "Es una alternativa a la herencia cuando una relación de tipo es menos apropiada que una relación de uso o pertenencia."
                    ]
                }
            ]
        },

        {
            id: "cs-interfaces",
            title: "7. Interfaces, estructuras y enumeraciones",

            subsections: [
                {
                    title: "Interfaces",
                    code: 'interface INotificable\n{\n    void Enviar(string mensaje);\n}\n\nclass Correo : INotificable\n{\n    public void Enviar(string mensaje)\n    {\n        Console.WriteLine($"Correo: {mensaje}");\n    }\n}',
                    paragraphs: [
                        "Una interfaz define un contrato que los tipos pueden implementar.",
                        "Una clase puede implementar varias interfaces.",
                        "Las interfaces permiten programar contra abstracciones y facilitar pruebas y sustitución de implementaciones."
                    ]
                },
                {
                    title: "Polimorfismo con interfaces",
                    code: 'void Notificar(INotificable servicio)\n{\n    servicio.Enviar("Hola");\n}\n\nINotificable servicio = new Correo();\nNotificar(servicio);',
                    paragraphs: [
                        "Un método puede recibir una interfaz y funcionar con cualquier objeto que la implemente.",
                        "Esto reduce la dependencia de clases concretas."
                    ]
                },
                {
                    title: "struct",
                    code: 'struct Punto\n{\n    public int X { get; set; }\n    public int Y { get; set; }\n\n    public Punto(int x, int y)\n    {\n        X = x;\n        Y = y;\n    }\n}\n\nvar punto = new Punto(10, 20);',
                    paragraphs: [
                        "struct define un tipo por valor.",
                        "Las estructuras suelen ser apropiadas para valores pequeños que tienen semántica de valor.",
                        "Su comportamiento de copia es diferente del de las clases."
                    ]
                },
                {
                    title: "enum",
                    code: 'enum EstadoPedido\n{\n    Pendiente,\n    Enviado,\n    Entregado,\n    Cancelado\n}\n\nEstadoPedido estado = EstadoPedido.Pendiente;',
                    paragraphs: [
                        "enum define un conjunto de constantes con nombre.",
                        "Por defecto, los valores subyacentes son enteros y comienzan en cero, salvo que se indique lo contrario."
                    ]
                },
                {
                    title: "record",
                    code: 'public record Persona(string Nombre, int Edad);\n\nvar primera = new Persona("Ana", 22);\nvar segunda = primera with { Edad = 23 };',
                    paragraphs: [
                        "record resulta útil para modelos de datos con semántica de igualdad por valor.",
                        "La expresión with crea una copia con los cambios indicados en los miembros compatibles.",
                        "Un record class es un tipo por referencia; un record struct es un tipo por valor."
                    ]
                }
            ]
        },

        {
            id: "cs-colecciones",
            title: "8. Colecciones",

            subsections: [
                {
                    title: "List<T>",
                    code: 'using System.Collections.Generic;\n\nvar numeros = new List<int> { 10, 20, 30 };\n\nnumeros.Add(40);\nnumeros.Remove(20);\nnumeros.Contains(30);\nnumeros.Count;\nnumeros[0];',
                    paragraphs: [
                        "List<T> es una colección ordenada de tamaño dinámico.",
                        "Add() añade un elemento y Remove() intenta eliminar una coincidencia.",
                        "Count indica el número actual de elementos."
                    ]
                },
                {
                    title: "Dictionary<TKey, TValue>",
                    code: 'var edades = new Dictionary<string, int>\n{\n    ["Ana"] = 22,\n    ["Luis"] = 25\n};\n\nedades["Eva"] = 20;\n\nif (edades.TryGetValue("Ana", out int edad))\n{\n    Console.WriteLine(edad);\n}',
                    paragraphs: [
                        "Dictionary<TKey, TValue> almacena pares de clave y valor.",
                        "Las claves deben ser únicas según el comparador utilizado.",
                        "TryGetValue() permite consultar una clave sin depender de una excepción cuando no existe.",
                        "Acceder mediante una clave inexistente con el indexador provoca una excepción."
                    ]
                },
                {
                    title: "HashSet<T>",
                    code: 'var numeros = new HashSet<int> { 1, 2, 2, 3 };\n\nnumeros.Add(4);\nnumeros.Contains(3);\nnumeros.Remove(1);',
                    paragraphs: [
                        "HashSet<T> almacena elementos únicos según su comparador.",
                        "Es útil para comprobar pertenencia y eliminar duplicados."
                    ]
                },
                {
                    title: "Queue<T> y Stack<T>",
                    code: 'var cola = new Queue<string>();\ncola.Enqueue("Ana");\ncola.Enqueue("Luis");\nstring primero = cola.Dequeue();\n\nvar pila = new Stack<int>();\npila.Push(10);\npila.Push(20);\nint ultimo = pila.Pop();',
                    paragraphs: [
                        "Queue<T> funciona como una cola FIFO: primero en entrar, primero en salir.",
                        "Stack<T> funciona como una pila LIFO: último en entrar, primero en salir.",
                        "Enqueue() y Dequeue() se utilizan con colas; Push() y Pop(), con pilas."
                    ]
                },
                {
                    title: "Colecciones inmutables y arrays",
                    code: 'int[] numeros = { 1, 2, 3 };\nIReadOnlyList<int> lectura = numeros;\n\nforeach (int numero in lectura)\n{\n    Console.WriteLine(numero);\n}',
                    paragraphs: [
                        "IReadOnlyList<T> expone operaciones de lectura mediante esa interfaz, aunque no garantiza que otra referencia no modifique la colección subyacente.",
                        "Para colecciones verdaderamente inmutables existen tipos específicos en System.Collections.Immutable, disponibles según el proyecto y sus dependencias."
                    ]
                }
            ]
        },

        {
            id: "cs-genericos",
            title: "9. Genéricos y LINQ",

            subsections: [
                {
                    title: "Métodos genéricos",
                    code: 'static T Primero<T>(T[] elementos)\n{\n    return elementos[0];\n}\n\nint numero = Primero(new[] { 10, 20 });\nstring nombre = Primero(new[] { "Ana", "Luis" });',
                    paragraphs: [
                        "Los genéricos permiten escribir código reutilizable que trabaja con diferentes tipos.",
                        "T es un parámetro de tipo que se concreta al utilizar el método."
                    ]
                },
                {
                    title: "Restricciones genéricas",
                    code: 'static T Crear<T>() where T : new()\n{\n    return new T();\n}',
                    paragraphs: [
                        "Las restricciones where limitan los tipos que pueden utilizarse como argumentos genéricos.",
                        "new() exige un constructor público sin parámetros.",
                        "También existen restricciones como class, struct, notnull y restricciones basadas en clases o interfaces."
                    ]
                },
                {
                    title: "LINQ: Where y Select",
                    code: 'using System.Linq;\n\nint[] numeros = { 1, 2, 3, 4, 5, 6 };\n\nvar pares = numeros.Where(n => n % 2 == 0);\nvar dobles = numeros.Select(n => n * 2);\n\nforeach (int numero in pares)\n{\n    Console.WriteLine(numero);\n}',
                    paragraphs: [
                        "LINQ permite consultar y transformar colecciones mediante métodos como Where() y Select().",
                        "Where() filtra y Select() proyecta cada elemento a otro valor.",
                        "Muchas consultas LINQ utilizan ejecución diferida: se ejecutan al enumerarse, no necesariamente al declararse."
                    ]
                },
                {
                    title: "LINQ: First, Any y Count",
                    code: 'var numeros = new[] { 2, 4, 6, 8 };\n\nbool existenPares = numeros.Any(n => n % 2 == 0);\nint cantidad = numeros.Count();\nint primero = numeros.First();\nint? opcional = numeros.Cast<int?>().FirstOrDefault();',
                    paragraphs: [
                        "Any() comprueba si hay elementos o si alguno cumple una condición.",
                        "Count() obtiene el número de elementos que cumplen una condición o de toda la secuencia.",
                        "First() produce una excepción si la secuencia está vacía.",
                        "FirstOrDefault() devuelve el valor predeterminado cuando no hay coincidencias; distingue el resultado de la ausencia de datos según el tipo y el contexto."
                    ]
                },
                {
                    title: "LINQ: OrderBy y GroupBy",
                    code: 'var personas = new[]\n{\n    new { Nombre = "Ana", Edad = 22 },\n    new { Nombre = "Luis", Edad = 25 },\n    new { Nombre = "Eva", Edad = 22 }\n};\n\nvar ordenadas = personas.OrderBy(p => p.Edad);\nvar grupos = personas.GroupBy(p => p.Edad);',
                    paragraphs: [
                        "OrderBy() ordena ascendentemente por una clave.",
                        "OrderByDescending() ordena de forma descendente.",
                        "GroupBy() agrupa los elementos que comparten una clave."
                    ]
                }
            ]
        },

        {
            id: "cs-excepciones",
            title: "10. Excepciones",

            subsections: [
                {
                    title: "try, catch y finally",
                    code: 'try\n{\n    int numero = int.Parse("abc");\n}\ncatch (FormatException ex)\n{\n    Console.WriteLine(ex.Message);\n}\nfinally\n{\n    Console.WriteLine("Proceso terminado");\n}',
                    paragraphs: [
                        "try contiene el código que puede producir una excepción.",
                        "catch permite capturar y gestionar excepciones de tipos concretos.",
                        "finally se utiliza para ejecutar acciones de limpieza, tanto si se produce una excepción como si no."
                    ]
                },
                {
                    title: "throw",
                    code: 'static void ValidarEdad(int edad)\n{\n    if (edad < 0)\n    {\n        throw new ArgumentOutOfRangeException(nameof(edad));\n    }\n}',
                    paragraphs: [
                        "throw permite lanzar una excepción.",
                        "Utiliza excepciones específicas y mensajes útiles cuando los argumentos o el estado son inválidos."
                    ]
                },
                {
                    title: "Relanzar excepciones",
                    code: 'try\n{\n    EjecutarOperacion();\n}\ncatch (Exception)\n{\n    // Registrar el error si procede.\n    throw;\n}',
                    paragraphs: [
                        "throw; relanza la excepción actual conservando su información de traza.",
                        "throw ex; reinicia la traza desde el punto de relanzamiento y normalmente dificulta identificar el origen.",
                        "No captures excepciones generales si no puedes gestionarlas de forma útil."
                    ]
                }
            ]
        },

        {
            id: "cs-archivos",
            title: "11. Archivos y directorios",

            subsections: [
                {
                    title: "Leer y escribir texto",
                    code: 'using System.IO;\n\nFile.WriteAllText("datos.txt", "Hola");\nstring contenido = File.ReadAllText("datos.txt");\n\nFile.AppendAllText("datos.txt", "\\nNueva línea");',
                    paragraphs: [
                        "File.WriteAllText() crea o sobrescribe un archivo de texto.",
                        "File.ReadAllText() lee todo el contenido.",
                        "File.AppendAllText() añade contenido al final."
                    ]
                },
                {
                    title: "Leer líneas",
                    code: 'string[] lineas = File.ReadAllLines("datos.txt");\n\nforeach (string linea in lineas)\n{\n    Console.WriteLine(linea);\n}',
                    paragraphs: [
                        "ReadAllLines() devuelve las líneas del archivo como un array.",
                        "Para archivos grandes, considera leer línea por línea en lugar de cargarlo todo en memoria."
                    ]
                },
                {
                    title: "Comprobar y manipular archivos",
                    code: 'File.Exists("datos.txt");\nDirectory.Exists("documentos");\n\nFile.Copy("datos.txt", "copia.txt", overwrite: true);\nFile.Move("copia.txt", "nuevo.txt");\nFile.Delete("nuevo.txt");',
                    paragraphs: [
                        "File.Exists() y Directory.Exists() comprueban la existencia de archivos y directorios.",
                        "Copy(), Move() y Delete() permiten copiar, mover y eliminar archivos.",
                        "Comprueba los permisos y gestiona los errores de entrada/salida."
                    ]
                },
                {
                    title: "Rutas con Path",
                    code: 'string ruta = Path.Combine("documentos", "datos.txt");\nstring extension = Path.GetExtension(ruta);\nstring nombre = Path.GetFileName(ruta);\nstring carpeta = Path.GetDirectoryName(ruta) ?? "";',
                    paragraphs: [
                        "Path.Combine() combina segmentos de ruta utilizando el separador adecuado.",
                        "GetExtension(), GetFileName() y GetDirectoryName() extraen partes de una ruta.",
                        "Evita construir rutas concatenando separadores manualmente."
                    ]
                },
                {
                    title: "using y recursos",
                    code: 'using var lector = new StreamReader("datos.txt");\nstring? linea;\n\nwhile ((linea = lector.ReadLine()) is not null)\n{\n    Console.WriteLine(linea);\n}',
                    paragraphs: [
                        "using garantiza que un recurso compatible con IDisposable se libera al salir del ámbito.",
                        "Los streams y lectores deben cerrarse correctamente para liberar recursos del sistema."
                    ]
                }
            ]
        },

        {
            id: "cs-asincrono",
            title: "12. Programación asíncrona",

            subsections: [
                {
                    title: "async y await",
                    code: 'static async Task MostrarAsync()\n{\n    await Task.Delay(1000);\n    Console.WriteLine("Terminado");\n}\n\nawait MostrarAsync();',
                    paragraphs: [
                        "async permite utilizar await dentro de un método compatible.",
                        "await espera una operación asíncrona sin bloquear directamente el hilo mientras espera.",
                        "Task representa una operación que puede completarse en el futuro."
                    ]
                },
                {
                    title: "Task<T>",
                    code: 'static async Task<int> ObtenerNumeroAsync()\n{\n    await Task.Delay(500);\n    return 42;\n}\n\nint resultado = await ObtenerNumeroAsync();',
                    paragraphs: [
                        "Task representa una operación asíncrona sin resultado de tipo T.",
                        "Task<T> representa una operación asíncrona que produce un resultado de tipo T.",
                        "En una aplicación real, sigue las convenciones del tipo de aplicación y evita bloquear tareas con .Wait() o .Result cuando pueda producirse un bloqueo."
                    ]
                },
                {
                    title: "Ejecutar tareas en paralelo",
                    code: 'Task<int> tarea1 = ObtenerAAsync();\nTask<int> tarea2 = ObtenerBAsync();\n\nint[] resultados = await Task.WhenAll(tarea1, tarea2);',
                    paragraphs: [
                        "Task.WhenAll() espera a que todas las tareas proporcionadas terminen.",
                        "Inicia las operaciones antes de esperar cuando sea apropiado.",
                        "La asincronía mejora especialmente la gestión de esperas de red y entrada/salida; no convierte automáticamente el código en cálculo paralelo."
                    ]
                }
            ]
        },

        {
            id: "cs-delegados",
            title: "13. Delegados, lambdas y eventos",

            subsections: [
                {
                    title: "Delegados",
                    code: 'delegate int Operacion(int a, int b);\n\nstatic int Sumar(int a, int b) => a + b;\n\nOperacion operacion = Sumar;\nint resultado = operacion(2, 3);',
                    paragraphs: [
                        "Un delegado representa referencias a métodos con una firma compatible.",
                        "Permite almacenar y pasar comportamientos como valores."
                    ]
                },
                {
                    title: "Action y Func",
                    code: 'Action<string> mostrar = mensaje => Console.WriteLine(mensaje);\nFunc<int, int, int> sumar = (a, b) => a + b;\n\nmostrar("Hola");\nint resultado = sumar(2, 3);',
                    paragraphs: [
                        "Action representa un delegado que no devuelve un resultado.",
                        "Func representa un delegado que devuelve un valor; el último parámetro genérico es el tipo de retorno."
                    ]
                },
                {
                    title: "Eventos",
                    code: 'class Temporizador\n{\n    public event Action? Terminado;\n\n    public void Finalizar()\n    {\n        Terminado?.Invoke();\n    }\n}\n\nvar temporizador = new Temporizador();\ntemporizador.Terminado += () => Console.WriteLine("Finalizado");\ntemporizador.Finalizar();',
                    paragraphs: [
                        "Los eventos permiten que un objeto notifique a sus suscriptores que ha ocurrido algo.",
                        "El operador += añade un suscriptor y -= lo elimina.",
                        "El operador ?. permite invocar el delegado solo si no es null."
                    ]
                }
            ]
        },

        {
            id: "cs-jdbc-apis",
            title: "14. Bases de datos y acceso a datos",

            subsections: [
                {
                    title: "Conceptos de ADO.NET",
                    code: '// Ejemplo conceptual: requiere un proveedor de base de datos.\nusing Microsoft.Data.SqlClient;\n\nstring cadena = Environment.GetEnvironmentVariable("DB_CONNECTION")\n    ?? throw new InvalidOperationException("Falta la configuración");\n\nusing var conexion = new SqlConnection(cadena);\nawait conexion.OpenAsync();',
                    paragraphs: [
                        "ADO.NET proporciona APIs para acceder a bases de datos mediante proveedores.",
                        "Microsoft.Data.SqlClient es un proveedor para SQL Server que debe estar instalado en el proyecto.",
                        "Guarda las cadenas de conexión y credenciales en configuración protegida, variables de entorno o un gestor de secretos; no las publiques en el repositorio."
                    ]
                },
                {
                    title: "Consultas parametrizadas",
                    code: 'using var comando = new SqlCommand(\n    "SELECT Nombre FROM Usuarios WHERE Id = @id",\n    conexion\n);\n\ncomando.Parameters.AddWithValue("@id", id);\n\nusing var lector = await comando.ExecuteReaderAsync();\nwhile (await lector.ReadAsync())\n{\n    Console.WriteLine(lector["Nombre"]);\n}',
                    paragraphs: [
                        "Los parámetros separan los datos de la estructura SQL.",
                        "Evita concatenar valores de usuario directamente dentro de consultas SQL.",
                        "En aplicaciones reales, elige tipos y tamaños de parámetros adecuados para la base de datos."
                    ]
                }
            ]
        },

        {
            id: "cs-buenas-practicas",
            title: "15. Buenas prácticas",

            subsections: [
                {
                    title: "Convenciones de nombres",
                    code: 'class UsuarioService\n{\n    private readonly string nombre;\n\n    public UsuarioService(string nombre)\n    {\n        this.nombre = nombre;\n    }\n\n    public string ObtenerNombre()\n    {\n        return nombre;\n    }\n}',
                    paragraphs: [
                        "PascalCase suele utilizarse para clases, métodos y propiedades públicas.",
                        "camelCase suele utilizarse para variables locales y parámetros.",
                        "Sigue las convenciones del proyecto y mantén los nombres descriptivos."
                    ]
                },
                {
                    title: "Separación de responsabilidades",
                    paragraphs: [
                        "Divide el código en clases y métodos con responsabilidades claras.",
                        "Evita que una clase gestione simultáneamente la interfaz, las reglas de negocio, la base de datos y la configuración.",
                        "Utiliza interfaces cuando ayuden a desacoplar componentes.",
                        "Prueba los casos normales, los límites y los errores previsibles."
                    ]
                },
                {
                    title: "Null y referencias anulables",
                    code: '#nullable enable\n\nstring nombre = "Ana";\nstring? segundoNombre = null;\n\nif (segundoNombre is not null)\n{\n    Console.WriteLine(segundoNombre.Length);\n}',
                    paragraphs: [
                        "Las referencias anulables permiten expresar si una referencia puede contener null.",
                        "La anotación ? ayuda al compilador a detectar posibles accesos a null cuando las comprobaciones están habilitadas.",
                        "Estas anotaciones no cambian por sí mismas el comportamiento en tiempo de ejecución."
                    ]
                }
            ]
        }
    ]
};

console.info("Temario C# cargado correctamente.");
