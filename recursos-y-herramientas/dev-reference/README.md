# Dev Reference

Biblioteca personal de consulta de programación construida con HTML, CSS y JavaScript nativo.

## Uso

1. Descomprime la carpeta `DevReference`.
2. Abre `index.html` en un navegador moderno.
3. Si el navegador restringe la carga de scripts locales, inicia un servidor estático desde esa carpeta, por ejemplo con Python: `python -m http.server 8000`, y visita `http://localhost:8000`.

## Funciones

- Temarios de HTML, CSS, JavaScript, C#, Java, Python, SQL, PHP y Git/GitHub.
- Navegación por apartados y búsqueda global en títulos, explicaciones y ejemplos.
- Favoritos guardados en `localStorage`.
- Copia de ejemplos de código.
- Resaltado discreto de términos técnicos y código en línea, generado con nodos DOM.
- Diseño adaptable, foco de teclado visible y respeto por la preferencia de movimiento reducido.

## Estructura

- `index.html`: estructura y navegación.
- `css/styles.css`: diseño y estilos adaptables.
- `js/app.js`: renderizado, búsqueda, navegación y favoritos.
- `data/`: contenido separado por tecnología.

No requiere frameworks ni dependencias externas. Los favoritos se almacenan localmente en el navegador.
