
"use strict";

window.DEV_REFERENCE_TOPICS = window.DEV_REFERENCE_TOPICS || {};

window.DEV_REFERENCE_TOPICS.python = {
    id: "python",
    title: "Python",
    category: "PROGRAMACIÓN",
    description: "Referencia de Python: fundamentos, colecciones, funciones, POO, archivos, módulos y asincronía.",

    sections: [
        {
            id: "py-fundamentos",
            title: "1. Fundamentos",

            subsections: [
                {
                    title: "Primer programa",
                    code: 'print("Hola, mundo")',
                    paragraphs: [
                        "print() muestra información por la salida estándar.",
                        "Python utiliza la indentación para delimitar bloques de código.",
                        "No es necesario terminar las instrucciones con punto y coma.",
                        "Python es un lenguaje interpretado en su uso habitual y de tipado dinámico."
                    ]
                },
                {
                    title: "Variables y asignación",
                    code: 'nombre = "Ana"\nedad = 22\naltura = 1.69\nactivo = True\n\nx = 10\nx = "Hola"',
                    paragraphs: [
                        "Una variable es un nombre asociado a un objeto.",
                        "No es necesario declarar previamente el tipo de una variable.",
                        "El mismo nombre puede asociarse a objetos de tipos diferentes.",
                        "Los nombres distinguen entre mayúsculas y minúsculas."
                    ]
                },
                {
                    title: "Tipos de datos",
                    code: 'entero = 10          # int\ndecimal = 3.14       # float\ntexto = "Hola"       # str\nactivo = True        # bool\nvacio = None         # NoneType\ncomplejo = 2 + 3j    # complex',
                    paragraphs: [
                        "int representa enteros de precisión arbitraria, limitados por los recursos disponibles.",
                        "float representa números de coma flotante.",
                        "str representa cadenas de texto Unicode.",
                        "bool representa True o False.",
                        "None representa la ausencia de un valor.",
                        "complex representa números complejos."
                    ]
                },
                {
                    title: "Comprobar tipos",
                    code: 'valor = 10\n\nprint(type(valor))\nprint(isinstance(valor, int))\nprint(isinstance(True, int))',
                    paragraphs: [
                        "type() devuelve el tipo de un objeto.",
                        "isinstance() comprueba si un objeto pertenece a un tipo o a una jerarquía de tipos.",
                        "En Python, bool es una subclase de int, por lo que isinstance(True, int) devuelve True."
                    ]
                },
                {
                    title: "Conversión de tipos",
                    code: 'numero = int("123")\ndecimal = float("12.5")\ntexto = str(100)\nactivo = bool(1)\n\nlista = list((1, 2, 3))\nconjunto = set([1, 1, 2])',
                    paragraphs: [
                        "int(), float(), str() y bool() permiten convertir o construir valores.",
                        "Una conversión incompatible puede producir ValueError o TypeError.",
                        "bool() considera falsos valores como 0, 0.0, \"\", [], {} y None.",
                        "bool() no interpreta automáticamente cadenas como 'False' en el sentido lógico: bool('False') devuelve True porque la cadena no está vacía."
                    ]
                },
                {
                    title: "Entrada y salida",
                    code: 'nombre = input("Introduce tu nombre: ")\nedad_texto = input("Introduce tu edad: ")\n\nedad = int(edad_texto)\nprint(f"Hola, {nombre}. Tienes {edad} años.")',
                    paragraphs: [
                        "input() muestra un mensaje opcional y devuelve una cadena.",
                        "Convierte el resultado si necesitas un número.",
                        "Si el usuario introduce un valor no válido, la conversión puede producir ValueError."
                    ]
                },
                {
                    title: "Comentarios y docstrings",
                    code: '# Comentario de una línea\n\n\"\"\"Documentación de un módulo o función.\"\"\"\n\ndef saludar(nombre):\n    \"\"\"Devuelve un saludo personalizado.\"\"\"\n    return f"Hola, {nombre}"',
                    paragraphs: [
                        "El carácter # inicia un comentario de una línea.",
                        "Las cadenas de documentación, o docstrings, describen módulos, clases y funciones.",
                        "Las docstrings suelen escribirse con comillas triples y pueden consultarse mediante help()."
                    ]
                },
                {
                    title: "Indentación",
                    code: 'edad = 20\n\nif edad >= 18:\n    print("Mayor de edad")\n    print("Puede continuar")\nelse:\n    print("Menor de edad")',
                    paragraphs: [
                        "La indentación define los bloques de código.",
                        "Se recomienda utilizar cuatro espacios por nivel.",
                        "Una indentación incorrecta puede provocar IndentationError."
                    ]
                }
            ]
        },

        {
            id: "py-operadores",
            title: "2. Operadores",

            subsections: [
                {
                    title: "Aritméticos",
                    code: 'a = 10\nb = 3\n\nprint(a + b)   # 13\nprint(a - b)   # 7\nprint(a * b)   # 30\nprint(a / b)   # 3.333...\nprint(a // b)  # 3\nprint(a % b)   # 1\nprint(a ** b)  # 1000',
                    paragraphs: [
                        "+ suma, - resta, * multiplica y / divide.",
                        "// realiza división hacia abajo, también con números negativos.",
                        "% devuelve el resto de la división.",
                        "** calcula una potencia."
                    ]
                },
                {
                    title: "Comparación",
                    code: 'a = 10\nb = 20\n\nprint(a == b)\nprint(a != b)\nprint(a < b)\nprint(a > b)\nprint(a <= b)\nprint(a >= b)',
                    paragraphs: [
                        "Los operadores de comparación son ==, !=, <, >, <= y >=.",
                        "Las comparaciones normalmente devuelven un booleano.",
                        "Para comparar el valor de objetos, utiliza ==; is comprueba identidad."
                    ]
                },
                {
                    title: "Operadores lógicos",
                    code: 'edad = 22\n\nprint(edad >= 18 and edad < 65)\nprint(edad < 18 or edad >= 65)\nprint(not edad < 18)',
                    paragraphs: [
                        "and devuelve un resultado basado en la evaluación lógica de ambos operandos.",
                        "or permite expresar alternativas.",
                        "not invierte el valor lógico.",
                        "and y or utilizan cortocircuito: el segundo operando puede no evaluarse."
                    ]
                },
                {
                    title: "Asignación compuesta",
                    code: 'numero = 10\n\nnumero += 5\nnumero -= 2\nnumero *= 3\nnumero /= 2\nnumero //= 2\nnumero %= 3\nnumero **= 2',
                    paragraphs: [
                        "Los operadores compuestos combinan una operación con la asignación.",
                        "Entre ellos están +=, -=, *=, /=, //=, %= y **=."
                    ]
                },
                {
                    title: "Identidad y pertenencia",
                    code: 'lista = [1, 2, 3]\na = lista\n\nprint(a is lista)\nprint(2 in lista)\nprint(5 not in lista)',
                    paragraphs: [
                        "is comprueba si dos referencias apuntan al mismo objeto.",
                        "in comprueba si un elemento pertenece a una colección o secuencia.",
                        "is not comprueba que dos referencias no sean idénticas.",
                        "Para comprobar si un valor es None, utiliza normalmente valor is None."
                    ]
                }
            ]
        },

        {
            id: "py-condiciones",
            title: "3. Condiciones y bucles",

            subsections: [
                {
                    title: "if, elif y else",
                    code: 'nota = 7\n\nif nota >= 9:\n    print("Sobresaliente")\nelif nota >= 5:\n    print("Aprobado")\nelse:\n    print("Suspenso")',
                    paragraphs: [
                        "if evalúa la primera condición.",
                        "elif permite comprobar condiciones adicionales.",
                        "else define el caso alternativo.",
                        "Los dos puntos introducen el bloque indentado."
                    ]
                },
                {
                    title: "Operador ternario",
                    code: 'edad = 20\nresultado = "Adulto" if edad >= 18 else "Menor"',
                    paragraphs: [
                        "La expresión condicional devuelve un valor según una condición.",
                        "Su forma es valor_si_verdadero if condición else valor_si_falso."
                    ]
                },
                {
                    title: "Bucle for",
                    code: 'for numero in range(5):\n    print(numero)\n\nfor numero in range(2, 10, 2):\n    print(numero)',
                    paragraphs: [
                        "for recorre los elementos de un iterable.",
                        "range(5) genera valores desde 0 hasta 4.",
                        "range(inicio, fin, paso) permite indicar el inicio, el límite exclusivo y el incremento."
                    ]
                },
                {
                    title: "Bucle while",
                    code: 'contador = 0\n\nwhile contador < 3:\n    print(contador)\n    contador += 1',
                    paragraphs: [
                        "while repite un bloque mientras la condición sea verdadera.",
                        "Asegúrate de que la condición pueda llegar a ser falsa para evitar bucles infinitos."
                    ]
                },
                {
                    title: "break y continue",
                    code: 'for numero in range(10):\n    if numero == 3:\n        continue\n\n    if numero == 7:\n        break\n\n    print(numero)',
                    paragraphs: [
                        "break termina el bucle actual.",
                        "continue omite el resto de la iteración actual y pasa a la siguiente."
                    ]
                },
                {
                    title: "else en bucles",
                    code: 'for numero in range(3):\n    print(numero)\nelse:\n    print("Bucle terminado sin break")',
                    paragraphs: [
                        "El else de un bucle se ejecuta cuando el bucle termina normalmente.",
                        "No se ejecuta si el bucle finaliza mediante break.",
                        "Puede utilizarse tanto con for como con while."
                    ]
                },
                {
                    title: "match y case",
                    code: 'comando = "inicio"\n\nmatch comando:\n    case "inicio":\n        print("Iniciando")\n    case "salir":\n        print("Saliendo")\n    case _:\n        print("Comando desconocido")',
                    paragraphs: [
                        "match compara un valor con patrones.",
                        "case _ funciona como caso general.",
                        "La sentencia match/case está disponible desde Python 3.10."
                    ]
                }
            ]
        },

        {
            id: "py-cadenas",
            title: "4. Cadenas de texto",

            subsections: [
                {
                    title: "Crear y recorrer cadenas",
                    code: 'texto = "Python"\n\nprint(texto[0])\nprint(texto[-1])\nprint(len(texto))\n\nfor letra in texto:\n    print(letra)',
                    paragraphs: [
                        "Las cadenas son secuencias inmutables de caracteres.",
                        "Los índices empiezan en cero.",
                        "Los índices negativos permiten acceder desde el final.",
                        "len() devuelve la longitud."
                    ]
                },
                {
                    title: "Slicing",
                    code: 'texto = "Programacion"\n\nprint(texto[0:7])\nprint(texto[:7])\nprint(texto[7:])\nprint(texto[::2])\nprint(texto[::-1])',
                    paragraphs: [
                        "El slicing utiliza la forma secuencia[inicio:fin:paso].",
                        "El índice final no se incluye.",
                        "Los límites omitidos utilizan los extremos de la secuencia.",
                        "Un paso negativo permite recorrer la secuencia en sentido inverso."
                    ]
                },
                {
                    title: "Métodos de cadenas",
                    code: 'texto = "  Hola Mundo  "\n\ntexto.strip()\ntexto.lower()\ntexto.upper()\ntexto.title()\ntexto.replace("Mundo", "Ana")\ntexto.startswith("Hola")\ntexto.endswith("Mundo")\ntexto.find("Mundo")',
                    paragraphs: [
                        "strip() elimina espacios en los extremos.",
                        "lower() y upper() convierten el texto a minúsculas o mayúsculas.",
                        "replace() devuelve una cadena con las sustituciones.",
                        "startswith() y endswith() comprueban prefijos y sufijos.",
                        "find() devuelve el índice de la primera coincidencia o -1."
                    ]
                },
                {
                    title: "Separar y unir",
                    code: 'texto = "Ana,Luis,Eva"\nnombres = texto.split(",")\n\nresultado = " | ".join(nombres)\nprint(nombres)\nprint(resultado)',
                    paragraphs: [
                        "split() divide una cadena y devuelve una lista.",
                        "join() une una secuencia de cadenas utilizando el separador indicado.",
                        "join() exige que los elementos de la secuencia sean cadenas."
                    ]
                },
                {
                    title: "f-strings",
                    code: 'nombre = "Ana"\nedad = 22\nprecio = 19.95\n\nprint(f"Hola, {nombre}")\nprint(f"Edad: {edad}")\nprint(f"Precio: {precio:.2f} €")\nprint(f"Resultado: {10 * 2}")',
                    paragraphs: [
                        "Las f-strings permiten insertar expresiones dentro de cadenas.",
                        "Se escriben con el prefijo f.",
                        "Los formatos como :.2f muestran dos decimales.",
                        "Las f-strings están disponibles desde Python 3.6."
                    ]
                }
            ]
        },

        {
            id: "py-colecciones",
            title: "5. Listas, tuplas, conjuntos y diccionarios",

            subsections: [
                {
                    title: "Listas",
                    code: 'numeros = [10, 20, 30]\n\nnumeros.append(40)\nnumeros.insert(1, 15)\nnumeros.remove(20)\nultimo = numeros.pop()\n\nprint(numeros)\nprint(len(numeros))',
                    paragraphs: [
                        "list es una colección ordenada y mutable.",
                        "append() añade al final.",
                        "insert() inserta en un índice.",
                        "remove() elimina la primera coincidencia.",
                        "pop() elimina y devuelve un elemento."
                    ]
                },
                {
                    title: "Ordenar y copiar listas",
                    code: 'numeros = [3, 1, 2]\n\nnumeros.sort()\nordenados = sorted(numeros, reverse=True)\n\ncopia_superficial = numeros.copy()\notra_copia = numeros[:]',
                    paragraphs: [
                        "sort() ordena la lista original y devuelve None.",
                        "sorted() devuelve una nueva lista ordenada.",
                        "reverse=True invierte el criterio de ordenación.",
                        "copy() y el slicing crean copias superficiales, no copias profundas de los objetos internos."
                    ]
                },
                {
                    title: "Tuplas",
                    code: 'coordenadas = (10, 20)\nuna = (5,)\n\nx, y = coordenadas\nprint(x)\nprint(y)',
                    paragraphs: [
                        "tuple es una secuencia ordenada e inmutable.",
                        "Una tupla de un solo elemento necesita una coma final.",
                        "El desempaquetado permite asignar elementos a varias variables."
                    ]
                },
                {
                    title: "Conjuntos",
                    code: 'numeros = {1, 2, 3, 3}\nnumeros.add(4)\nnumeros.discard(2)\n\nprint(numeros)\nprint(3 in numeros)',
                    paragraphs: [
                        "set almacena elementos únicos.",
                        "add() añade un elemento.",
                        "discard() elimina un elemento si existe sin generar error si falta.",
                        "Los conjuntos son útiles para comprobar pertenencia y realizar operaciones matemáticas entre conjuntos."
                    ]
                },
                {
                    title: "Operaciones entre conjuntos",
                    code: 'a = {1, 2, 3}\nb = {3, 4, 5}\n\nprint(a | b)\nprint(a & b)\nprint(a - b)\nprint(a ^ b)',
                    paragraphs: [
                        "| calcula la unión.",
                        "& calcula la intersección.",
                        "- calcula la diferencia.",
                        "^ calcula la diferencia simétrica."
                    ]
                },
                {
                    title: "Diccionarios",
                    code: 'persona = {\n    "nombre": "Ana",\n    "edad": 22\n}\n\npersona["ciudad"] = "Madrid"\npersona["edad"] = 23\n\nprint(persona["nombre"])\nprint(persona.get("telefono", "No disponible"))',
                    paragraphs: [
                        "dict almacena asociaciones entre claves y valores.",
                        "Las claves deben ser hashables.",
                        "get() permite consultar una clave con un valor alternativo si no existe.",
                        "La asignación mediante corchetes añade o actualiza una entrada."
                    ]
                },
                {
                    title: "Recorrer diccionarios",
                    code: 'persona = {"nombre": "Ana", "edad": 22}\n\nfor clave in persona:\n    print(clave)\n\nfor clave, valor in persona.items():\n    print(clave, valor)\n\nfor valor in persona.values():\n    print(valor)',
                    paragraphs: [
                        "items() devuelve vistas de pares clave-valor.",
                        "keys() permite recorrer las claves y values() los valores.",
                        "Los diccionarios conservan el orden de inserción en las versiones modernas de Python."
                    ]
                },
                {
                    title: "Comprensiones",
                    code: 'cuadrados = [n ** 2 for n in range(6)]\npares = [n for n in range(10) if n % 2 == 0]\nconjunto = {n * 2 for n in range(5)}\ndiccionario = {n: n ** 2 for n in range(5)}',
                    paragraphs: [
                        "Las comprensiones permiten crear colecciones a partir de iterables.",
                        "Pueden incorporar condiciones para filtrar elementos.",
                        "Existen comprensiones de listas, conjuntos y diccionarios."
                    ]
                }
            ]
        },

        {
            id: "py-funciones",
            title: "6. Funciones",

            subsections: [
                {
                    title: "Definir funciones",
                    code: 'def sumar(a, b):\n    return a + b\n\nresultado = sumar(3, 4)\nprint(resultado)',
                    paragraphs: [
                        "def declara una función.",
                        "Los parámetros reciben los argumentos de la llamada.",
                        "return devuelve un valor y termina la función.",
                        "Si no se especifica return, la función devuelve None."
                    ]
                },
                {
                    title: "Parámetros predeterminados",
                    code: 'def saludar(nombre, saludo="Hola"):\n    return f"{saludo}, {nombre}"\n\nprint(saludar("Ana"))\nprint(saludar("Luis", "Buenos días"))',
                    paragraphs: [
                        "Los parámetros pueden tener valores predeterminados.",
                        "Los parámetros obligatorios deben aparecer antes de los parámetros predeterminados.",
                        "Evita utilizar listas o diccionarios mutables como valores predeterminados."
                    ]
                },
                {
                    title: "Argumentos nombrados",
                    code: 'def presentar(nombre, edad, ciudad):\n    print(nombre, edad, ciudad)\n\npresentar("Ana", 22, "Madrid")\npresentar(edad=22, ciudad="Madrid", nombre="Ana")',
                    paragraphs: [
                        "Los argumentos posicionales se asignan por orden.",
                        "Los argumentos nombrados indican explícitamente el parámetro.",
                        "Los argumentos posicionales deben aparecer antes de los nombrados en una llamada ordinaria."
                    ]
                },
                {
                    title: "*args y **kwargs",
                    code: 'def mostrar(*args, **kwargs):\n    print(args)\n    print(kwargs)\n\nmostrar(1, 2, 3, nombre="Ana", edad=22)',
                    paragraphs: [
                        "*args reúne argumentos posicionales adicionales en una tupla.",
                        "**kwargs reúne argumentos nombrados adicionales en un diccionario.",
                        "Los nombres args y kwargs son convenciones; los asteriscos son la parte importante."
                    ]
                },
                {
                    title: "Alcance de variables",
                    code: 'contador = 10\n\ndef mostrar():\n    local = 5\n    print(contador)\n    print(local)\n\nmostrar()',
                    paragraphs: [
                        "Una variable local se define dentro de una función.",
                        "Una función puede leer variables globales si no las oculta con nombres locales.",
                        "global permite reasignar una variable global desde una función.",
                        "nonlocal permite reasignar una variable de un ámbito envolvente en funciones anidadas."
                    ]
                },
                {
                    title: "Funciones lambda",
                    code: 'doble = lambda n: n * 2\n\nprint(doble(5))\n\nnumeros = [3, 1, 2]\nordenados = sorted(numeros, key=lambda n: n)',
                    paragraphs: [
                        "lambda crea una función anónima de una sola expresión.",
                        "Es útil para operaciones cortas, por ejemplo como argumento key de sorted().",
                        "Para lógica compleja, una función def suele ser más legible."
                    ]
                },
                {
                    title: "Anotaciones de tipos",
                    code: 'def sumar(a: int, b: int) -> int:\n    return a + b\n\ndef saludar(nombre: str) -> str:\n    return f"Hola, {nombre}"',
                    paragraphs: [
                        "Las anotaciones indican los tipos esperados de parámetros y retornos.",
                        "Python no las aplica automáticamente como restricciones en tiempo de ejecución.",
                        "Herramientas de análisis estático pueden utilizarlas para detectar posibles errores."
                    ]
                },
                {
                    title: "Docstrings",
                    code: 'def calcular_area(base: float, altura: float) -> float:\n    """Calcula el área de un rectángulo.\n\n    Args:\n        base: Longitud de la base.\n        altura: Longitud de la altura.\n\n    Returns:\n        Área calculada.\n    """\n    return base * altura',
                    paragraphs: [
                        "Las docstrings documentan el propósito, los parámetros y el resultado de una función.",
                        "Se consultan mediante help() o a través del atributo __doc__."
                    ]
                }
            ]
        },

        {
            id: "py-poo",
            title: "7. Programación orientada a objetos",

            subsections: [
                {
                    title: "Clases y objetos",
                    code: 'class Persona:\n    def __init__(self, nombre, edad):\n        self.nombre = nombre\n        self.edad = edad\n\n    def saludar(self):\n        print(f"Hola, soy {self.nombre}")\n\npersona = Persona("Ana", 22)\npersona.saludar()',
                    paragraphs: [
                        "class define una clase.",
                        "__init__() inicializa la instancia cuando se crea el objeto.",
                        "self hace referencia a la instancia actual y se declara explícitamente en los métodos de instancia.",
                        "Los atributos almacenan el estado del objeto."
                    ]
                },
                {
                    title: "Atributos públicos y convenciones privadas",
                    code: 'class Cuenta:\n    def __init__(self, saldo):\n        self.saldo = saldo\n        self._moneda = "EUR"\n        self.__codigo = "ABC"\n\n    def obtener_codigo(self):\n        return self.__codigo',
                    paragraphs: [
                        "Los atributos sin prefijo especial son accesibles directamente.",
                        "Un guion bajo inicial indica por convención que un atributo es de uso interno.",
                        "Dos guiones bajos iniciales activan el name mangling, que reduce ciertas colisiones de nombres, pero no garantiza privacidad estricta."
                    ]
                },
                {
                    title: "Propiedades",
                    code: 'class Persona:\n    def __init__(self, edad):\n        self._edad = edad\n\n    @property\n    def edad(self):\n        return self._edad\n\n    @edad.setter\n    def edad(self, valor):\n        if valor < 0:\n            raise ValueError("Edad no válida")\n        self._edad = valor',
                    paragraphs: [
                        "@property permite acceder a un método como si fuera un atributo.",
                        "@edad.setter define la operación de asignación.",
                        "Las propiedades permiten validar datos sin cambiar la forma en que se utiliza la interfaz pública."
                    ]
                },
                {
                    title: "Métodos de instancia, clase y estáticos",
                    code: 'class Ejemplo:\n    total = 0\n\n    def metodo_instancia(self):\n        return "Instancia"\n\n    @classmethod\n    def metodo_clase(cls):\n        return cls.total\n\n    @staticmethod\n    def sumar(a, b):\n        return a + b',
                    paragraphs: [
                        "Los métodos de instancia reciben self.",
                        "@classmethod recibe la clase mediante cls.",
                        "@staticmethod no recibe automáticamente ni la instancia ni la clase."
                    ]
                },
                {
                    title: "Herencia y super()",
                    code: 'class Animal:\n    def __init__(self, nombre):\n        self.nombre = nombre\n\n    def hacer_sonido(self):\n        print("Sonido")\n\nclass Perro(Animal):\n    def hacer_sonido(self):\n        super().hacer_sonido()\n        print("Guau")',
                    paragraphs: [
                        "Una clase derivada hereda de otra clase.",
                        "super() permite acceder a la implementación de la clase base siguiendo el orden de resolución de métodos.",
                        "Las clases derivadas pueden añadir o redefinir comportamiento."
                    ]
                },
                {
                    title: "Polimorfismo",
                    code: 'class Gato:\n    def hablar(self):\n        print("Miau")\n\nclass Perro:\n    def hablar(self):\n        print("Guau")\n\ndef hacer_hablar(animal):\n    animal.hablar()\n\nhacer_hablar(Gato())\nhacer_hablar(Perro())',
                    paragraphs: [
                        "El polimorfismo permite utilizar objetos diferentes mediante una interfaz de comportamiento común.",
                        "Python utiliza tipado dinámico y admite duck typing: importa que el objeto ofrezca las operaciones necesarias."
                    ]
                },
                {
                    title: "Métodos especiales",
                    code: 'class Producto:\n    def __init__(self, nombre, precio):\n        self.nombre = nombre\n        self.precio = precio\n\n    def __str__(self):\n        return f"{self.nombre}: {self.precio:.2f} €"\n\nproducto = Producto("Teclado", 29.99)\nprint(producto)',
                    paragraphs: [
                        "__init__() inicializa una instancia.",
                        "__str__() define una representación legible para el usuario.",
                        "__repr__() está orientado a una representación útil para depuración.",
                        "Los métodos especiales permiten integrar objetos con operaciones del lenguaje."
                    ]
                },
                {
                    title: "Dataclasses",
                    code: 'from dataclasses import dataclass\n\n@dataclass\nclass Persona:\n    nombre: str\n    edad: int\n\npersona = Persona("Ana", 22)\nprint(persona)',
                    paragraphs: [
                        "@dataclass genera métodos habituales de clases orientadas a almacenar datos.",
                        "Por defecto, genera entre otros __init__(), __repr__() y __eq__().",
                        "Las anotaciones ayudan a describir los campos, pero no validan automáticamente todos los tipos en tiempo de ejecución."
                    ]
                }
            ]
        },

        {
            id: "py-excepciones",
            title: "8. Excepciones",

            subsections: [
                {
                    title: "try y except",
                    code: 'try:\n    numero = int(input("Introduce un número: "))\nexcept ValueError:\n    print("Debes introducir un entero válido")',
                    paragraphs: [
                        "try contiene código que puede producir una excepción.",
                        "except captura las excepciones del tipo indicado.",
                        "Captura errores específicos cuando sea posible, en lugar de interceptar indiscriminadamente todas las excepciones."
                    ]
                },
                {
                    title: "else y finally",
                    code: 'try:\n    numero = int("123")\nexcept ValueError:\n    print("Conversión incorrecta")\nelse:\n    print("Resultado:", numero)\nfinally:\n    print("Proceso finalizado")',
                    paragraphs: [
                        "else se ejecuta cuando el bloque try termina sin excepciones.",
                        "finally se ejecuta normalmente al salir del bloque, incluso si ocurre una excepción.",
                        "finally es útil para tareas de limpieza."
                    ]
                },
                {
                    title: "Lanzar excepciones",
                    code: 'def validar_edad(edad):\n    if edad < 0:\n        raise ValueError("La edad no puede ser negativa")\n    return edad',
                    paragraphs: [
                        "raise lanza una excepción.",
                        "ValueError es apropiada cuando un argumento tiene un tipo correcto pero un valor no válido.",
                        "TypeError suele indicar que se ha utilizado un tipo incompatible."
                    ]
                },
                {
                    title: "Excepciones personalizadas",
                    code: 'class SaldoInsuficienteError(Exception):\n    pass\n\ndef retirar(saldo, cantidad):\n    if cantidad > saldo:\n        raise SaldoInsuficienteError("Saldo insuficiente")\n    return saldo - cantidad',
                    paragraphs: [
                        "Las excepciones personalizadas permiten representar errores específicos del dominio.",
                        "Normalmente se crean heredando de Exception.",
                        "Sus nombres suelen terminar en Error."
                    ]
                },
                {
                    title: "Encadenamiento de excepciones",
                    code: 'try:\n    int("abc")\nexcept ValueError as error:\n    raise RuntimeError("No se pudo procesar el dato") from error',
                    paragraphs: [
                        "raise ... from permite conservar explícitamente la excepción original como causa.",
                        "El encadenamiento facilita comprender el origen de un error."
                    ]
                }
            ]
        },

        {
            id: "py-archivos",
            title: "9. Archivos",

            subsections: [
                {
                    title: "Abrir archivos",
                    code: 'with open("datos.txt", "r", encoding="utf-8") as archivo:\n    contenido = archivo.read()\n\nprint(contenido)',
                    paragraphs: [
                        "open() abre un archivo y devuelve un objeto de archivo.",
                        "with garantiza que el archivo se cierre al abandonar el bloque.",
                        "Especifica encoding=\"utf-8\" cuando trabajes con texto para evitar depender de la codificación predeterminada del sistema."
                    ]
                },
                {
                    title: "Modos de apertura",
                    code: 'open("datos.txt", "r")  # Lectura\nopen("datos.txt", "w")  # Escritura, sobrescribe\nopen("datos.txt", "a")  # Añadir al final\nopen("datos.txt", "x")  # Crear si no existe\nopen("datos.bin", "rb") # Lectura binaria',
                    paragraphs: [
                        "r abre para lectura.",
                        "w crea o sobrescribe.",
                        "a añade al final.",
                        "x crea un archivo nuevo y falla si ya existe.",
                        "b indica modo binario y puede combinarse con modos como r o w."
                    ]
                },
                {
                    title: "Escribir texto",
                    code: 'with open("datos.txt", "w", encoding="utf-8") as archivo:\n    archivo.write("Hola, mundo\\n")\n    archivo.write("Segunda línea\\n")',
                    paragraphs: [
                        "write() escribe una cadena y devuelve el número de caracteres escritos.",
                        "write() no añade automáticamente un salto de línea.",
                        "El modo w sobrescribe el contenido anterior."
                    ]
                },
                {
                    title: "Leer línea por línea",
                    code: 'with open("datos.txt", "r", encoding="utf-8") as archivo:\n    for linea in archivo:\n        print(linea.rstrip("\\n"))',
                    paragraphs: [
                        "Iterar sobre el archivo permite procesarlo línea por línea.",
                        "Es más eficiente para muchos archivos que leer todo el contenido con read().",
                        "rstrip(\"\\n\") elimina el carácter de salto de línea final cuando está presente."
                    ]
                },
                {
                    title: "Rutas con pathlib",
                    code: 'from pathlib import Path\n\nruta = Path("documentos") / "datos.txt"\n\nprint(ruta.exists())\nprint(ruta.is_file())\nprint(ruta.name)\nprint(ruta.suffix)\n\nruta.parent.mkdir(parents=True, exist_ok=True)',
                    paragraphs: [
                        "Path representa rutas de forma independiente del separador específico del sistema.",
                        "El operador / combina segmentos de ruta.",
                        "exists() e is_file() comprueban la existencia y el tipo de ruta.",
                        "mkdir() crea directorios; parents=True crea los directorios intermedios y exist_ok=True evita el error si ya existe."
                    ]
                },
                {
                    title: "Archivos JSON",
                    code: 'import json\n\npersona = {"nombre": "Ana", "edad": 22}\n\nwith open("persona.json", "w", encoding="utf-8") as archivo:\n    json.dump(persona, archivo, ensure_ascii=False, indent=4)\n\nwith open("persona.json", "r", encoding="utf-8") as archivo:\n    datos = json.load(archivo)',
                    paragraphs: [
                        "json.dump() serializa un objeto compatible en un archivo.",
                        "json.load() lee y convierte el JSON de un archivo a objetos Python.",
                        "ensure_ascii=False conserva caracteres Unicode legibles y indent controla el formato.",
                        "No cargues datos JSON de origen desconocido sin validar su estructura y contenido para el uso posterior."
                    ]
                },
                {
                    title: "Archivos CSV",
                    code: 'import csv\n\nwith open("usuarios.csv", "w", newline="", encoding="utf-8") as archivo:\n    escritor = csv.writer(archivo)\n    escritor.writerow(["nombre", "edad"])\n    escritor.writerow(["Ana", 22])\n\nwith open("usuarios.csv", "r", newline="", encoding="utf-8") as archivo:\n    lector = csv.reader(archivo)\n    for fila in lector:\n        print(fila)',
                    paragraphs: [
                        "El módulo csv facilita leer y escribir archivos delimitados.",
                        "newline=\"\" evita problemas con saltos de línea al utilizar el módulo.",
                        "DictReader y DictWriter permiten trabajar con columnas identificadas por nombre."
                    ]
                }
            ]
        },

        {
            id: "py-modulos",
            title: "10. Módulos y paquetes",

            subsections: [
                {
                    title: "Importar módulos",
                    code: 'import math\nfrom random import randint\n\nprint(math.sqrt(25))\nprint(randint(1, 10))',
                    paragraphs: [
                        "import permite utilizar módulos.",
                        "from ... import ... importa nombres concretos.",
                        "Utiliza nombres de módulos claros y evita importar todo indiscriminadamente con import *."
                    ]
                },
                {
                    title: "Crear módulos propios",
                    code: '# calculadora.py\ndef sumar(a, b):\n    return a + b\n\n# main.py\nimport calculadora\n\nprint(calculadora.sumar(2, 3))',
                    paragraphs: [
                        "Un archivo .py puede funcionar como módulo.",
                        "Al importar un módulo, sus nombres accesibles pueden utilizarse mediante el nombre del módulo.",
                        "Los módulos permiten dividir el programa en archivos reutilizables."
                    ]
                },
                {
                    title: "Punto de entrada",
                    code: 'def main():\n    print("Aplicación iniciada")\n\nif __name__ == "__main__":\n    main()',
                    paragraphs: [
                        "Cuando se ejecuta un archivo directamente, __name__ suele valer \"__main__\".",
                        "Cuando se importa como módulo, __name__ toma el nombre del módulo.",
                        "Este patrón permite separar la ejecución principal de las funciones reutilizables."
                    ]
                },
                {
                    title: "Paquetes",
                    code: 'mi_proyecto/\n    main.py\n    utilidades/\n        __init__.py\n        texto.py',
                    paragraphs: [
                        "Los paquetes organizan módulos relacionados en una estructura de directorios.",
                        "__init__.py puede utilizarse para identificar un paquete tradicional y definir su inicialización.",
                        "Python también admite paquetes de espacio de nombres sin __init__.py en determinadas condiciones."
                    ]
                },
                {
                    title: "Entornos virtuales y pip",
                    code: '# Crear entorno virtual\npython -m venv .venv\n\n# Activar en Windows PowerShell\n.venv\\Scripts\\Activate.ps1\n\n# Activar en Linux o macOS\nsource .venv/bin/activate\n\n# Instalar una dependencia\npython -m pip install requests',
                    paragraphs: [
                        "Un entorno virtual aísla las dependencias de un proyecto.",
                        "pip instala y administra paquetes de Python.",
                        "Utiliza un archivo de dependencias y versiones controladas cuando necesites reproducir el entorno."
                    ]
                }
            ]
        },

        {
            id: "py-iteradores",
            title: "11. Iteradores y generadores",

            subsections: [
                {
                    title: "Iterables e iteradores",
                    code: 'numeros = [10, 20, 30]\niterador = iter(numeros)\n\nprint(next(iterador))\nprint(next(iterador))\nprint(next(iterador))',
                    paragraphs: [
                        "Un iterable puede proporcionar un iterador.",
                        "iter() obtiene un iterador y next() solicita el siguiente elemento.",
                        "Cuando no quedan elementos, next() lanza StopIteration."
                    ]
                },
                {
                    title: "Generadores con yield",
                    code: 'def contar(limite):\n    numero = 0\n    while numero < limite:\n        yield numero\n        numero += 1\n\nfor valor in contar(5):\n    print(valor)',
                    paragraphs: [
                        "yield produce un valor y suspende temporalmente la función generadora.",
                        "La ejecución continúa desde el punto suspendido cuando se solicita otro valor.",
                        "Los generadores permiten procesar secuencias sin almacenar necesariamente todos los elementos en memoria."
                    ]
                },
                {
                    title: "Expresiones generadoras",
                    code: 'cuadrados = (n ** 2 for n in range(10))\n\nfor cuadrado in cuadrados:\n    print(cuadrado)',
                    paragraphs: [
                        "Una expresión generadora utiliza paréntesis en lugar de corchetes.",
                        "Produce los valores bajo demanda.",
                        "Una vez consumido un generador, normalmente no puede recorrerse desde el principio sin crear otro."
                    ]
                }
            ]
        },

        {
            id: "py-decoradores",
            title: "12. Decoradores",

            subsections: [
                {
                    title: "Crear un decorador",
                    code: 'def registrar(funcion):\n    def envoltura(*args, **kwargs):\n        print("Antes de ejecutar")\n        resultado = funcion(*args, **kwargs)\n        print("Después de ejecutar")\n        return resultado\n    return envoltura\n\n@registrar\ndef saludar():\n    print("Hola")\n\nsaludar()',
                    paragraphs: [
                        "Un decorador recibe una función u otro objeto y devuelve un objeto que lo modifica o envuelve.",
                        "@registrar aplica el decorador al definir la función.",
                        "La envoltura permite ejecutar lógica adicional antes o después de la función original."
                    ]
                },
                {
                    title: "functools.wraps",
                    code: 'from functools import wraps\n\ndef registrar(funcion):\n    @wraps(funcion)\n    def envoltura(*args, **kwargs):\n        return funcion(*args, **kwargs)\n    return envoltura',
                    paragraphs: [
                        "functools.wraps ayuda a conservar metadatos de la función original.",
                        "Es recomendable utilizarlo al crear decoradores que envuelven funciones."
                    ]
                },
                {
                    title: "Decoradores habituales",
                    code: 'class Persona:\n    def __init__(self, nombre):\n        self._nombre = nombre\n\n    @property\n    def nombre(self):\n        return self._nombre\n\n    @staticmethod\n    def tipo():\n        return "Persona"',
                    paragraphs: [
                        "@property crea una propiedad.",
                        "@staticmethod define un método estático.",
                        "@classmethod define un método que recibe la clase como primer argumento."
                    ]
                }
            ]
        },

        {
            id: "py-regex",
            title: "13. Expresiones regulares",

            subsections: [
                {
                    title: "Buscar coincidencias",
                    code: 'import re\n\ntexto = "Pedido 123 y pedido 456"\ncoincidencia = re.search(r"\\d+", texto)\n\nif coincidencia:\n    print(coincidencia.group())',
                    paragraphs: [
                        "El módulo re permite buscar patrones en cadenas.",
                        "search() busca la primera coincidencia en cualquier posición.",
                        "group() devuelve el texto coincidente.",
                        "El prefijo r crea una cadena raw, útil para escribir patrones con barras invertidas."
                    ]
                },
                {
                    title: "findall y sub",
                    code: 'import re\n\ntexto = "Ana tiene 22 años y Luis 25"\nnumeros = re.findall(r"\\d+", texto)\nresultado = re.sub(r"\\d+", "XX", texto)\n\nprint(numeros)\nprint(resultado)',
                    paragraphs: [
                        "findall() devuelve todas las coincidencias.",
                        "sub() sustituye las coincidencias por otro texto.",
                        "Las expresiones regulares deben diseñarse y probarse cuidadosamente para el formato que se necesita."
                    ]
                },
                {
                    title: "Validar patrones",
                    code: 'import re\n\npatron = r"^[A-Za-z]{3,10}$"\ntexto = "Python"\n\nif re.fullmatch(patron, texto):\n    print("Formato válido")',
                    paragraphs: [
                        "fullmatch() comprueba que toda la cadena coincida con el patrón.",
                        "^ y $ se utilizan como anclas, aunque fullmatch() suele expresar de forma más directa la validación de toda la cadena.",
                        "Una expresión regular no sustituye todas las reglas de validación del dominio."
                    ]
                }
            ]
        },

        {
            id: "py-asincrono",
            title: "14. Programación asíncrona",

            subsections: [
                {
                    title: "async y await",
                    code: 'import asyncio\n\nasync def saludar():\n    print("Hola")\n    await asyncio.sleep(1)\n    print("Adiós")\n\nasyncio.run(saludar())',
                    paragraphs: [
                        "async def define una corrutina.",
                        "await suspende la corrutina mientras espera una operación compatible.",
                        "asyncio.run() inicia y gestiona el bucle de eventos para ejecutar la corrutina principal.",
                        "asyncio.sleep() permite esperar sin bloquear el hilo como lo haría time.sleep()."
                    ]
                },
                {
                    title: "Ejecutar tareas concurrentes",
                    code: 'import asyncio\n\nasync def tarea(nombre):\n    await asyncio.sleep(1)\n    return f"{nombre} terminada"\n\nasync def main():\n    resultados = await asyncio.gather(\n        tarea("A"),\n        tarea("B")\n    )\n    print(resultados)\n\nasyncio.run(main())',
                    paragraphs: [
                        "asyncio.gather() permite esperar varias operaciones concurrentes.",
                        "La concurrencia asíncrona es útil para tareas con esperas de red o entrada/salida.",
                        "No convierte automáticamente el código en ejecución paralela de CPU."
                    ]
                },
                {
                    title: "Cuándo utilizar asincronía",
                    paragraphs: [
                        "Utiliza asincronía cuando las bibliotecas que necesitas ofrecen APIs asíncronas y existen muchas esperas de entrada/salida.",
                        "Para cálculos intensivos de CPU, considera procesos, extensiones optimizadas o herramientas adecuadas para paralelismo.",
                        "Evita bloquear el bucle de eventos con operaciones síncronas largas."
                    ]
                }
            ]
        },

        {
            id: "py-buenas-practicas",
            title: "15. Buenas prácticas",

            subsections: [
                {
                    title: "Convenciones de nombres",
                    code: 'nombre_usuario = "Ana"\nMAX_INTENTOS = 3\n\nclass UsuarioService:\n    def obtener_nombre(self):\n        return nombre_usuario',
                    paragraphs: [
                        "PEP 8 recoge las convenciones de estilo habituales en Python.",
                        "snake_case se utiliza normalmente para funciones y variables.",
                        "PascalCase se utiliza para clases.",
                        "MAYUSCULAS_CON_GUIONES se utiliza habitualmente para constantes."
                    ]
                },
                {
                    title: "Evitar errores frecuentes",
                    code: '# Comparar con None\nif valor is None:\n    print("Sin valor")\n\n# Copiar una lista\ncopia = lista.copy()\n\n# Valor predeterminado sin lista mutable compartida\ndef agregar(valor, elementos=None):\n    if elementos is None:\n        elementos = []\n    elementos.append(valor)\n    return elementos',
                    paragraphs: [
                        "Utiliza is None para comprobar la ausencia de valor.",
                        "No asignes una lista mutable como valor predeterminado de una función si esperas que sea nueva en cada llamada.",
                        "Recuerda que las asignaciones no copian automáticamente las listas ni los diccionarios."
                    ]
                },
                {
                    title: "Calidad y seguridad",
                    paragraphs: [
                        "Valida datos externos y controla los errores esperados.",
                        "Utiliza consultas parametrizadas al acceder a bases de datos.",
                        "No ejecutes contenido externo con eval() o exec() sin una justificación y controles adecuados.",
                        "Guarda credenciales fuera del código fuente.",
                        "Utiliza entornos virtuales y dependencias conocidas.",
                        "Escribe pruebas para los casos normales, los límites y las condiciones de error."
                    ]
                },
                {
                    title: "Herramientas del ecosistema",
                    code: '# Ejecutar un archivo\npython main.py\n\n# Ejecutar pruebas con unittest\npython -m unittest\n\n# Instalar un paquete\npython -m pip install requests',
                    paragraphs: [
                        "python ejecuta scripts utilizando el intérprete instalado.",
                        "unittest es la biblioteca de pruebas incluida en Python.",
                        "pip instala paquetes.",
                        "Herramientas como pytest, Ruff y mypy pueden ayudar con pruebas, estilo y análisis estático."
                    ]
                }
            ]
        }
    ]
};

console.info("Temario Python cargado correctamente.");
