numFilas = 3;
numColumnas = 3;
function generarTabla() {
  numFilas = document.getElementById("tamano").value;
  numColumnas = document.getElementById("tamano").value;
  console.log("Num Filas: " + numFilas);
  console.log("Num Columnas: " + numColumnas);
  tabla = crearTabla(numFilas, numColumnas, 0);
  console.log(tabla);
  agregados = [];
  for (f = 0; f < tabla.length; f++)
    for (c = 0; c < tabla[f].length; c++) {
      let num;
      do {
        num = numAleat(1, 9);
      } while (agregados.includes(num)); // preguntar por esta funcion (agregados.indexOf(num) != -1)
      agregados.push(num);
      tabla[f][c] = num;
    }

  mostrarTabla(tabla);
  console.log(tabla);
}

function mostrarTabla(tabla) {
  let codigo = "<table>";
  for (let f = 0; f < tabla.length; f++) {
    codigo += "<tr>";
    for (let c = 0; c < tabla[f].length; c++) {
      codigo += `<td onclick=celdaPulsada(${f},${c})> ${tabla[f][c]} </td>`;
    }
    codigo += "</tr>";
  }
  codigo += "</table>";
  document.getElementById("div1").innerHTML = codigo;
}

function celdaPulsada(fila, columna) {
  console.log("Pulsaste la fila:", fila, "columna:", columna);
  console.log("Valor:", tabla[fila][columna]);
}
/* MIS FUNCIONES */
function crearTabla(filas, cols, valor = "") {
  let nuevaTabla = new Array(filas);
  for (let f = 0; f < filas; f++) {
    nuevaTabla[f] = new Array(cols).fill(valor);
    console.log(nuevaTabla)
  }
  return nuevaTabla;
}

function numAleat(min = 0, max) {
  return (random = Math.floor(Math.random() * max) + min);
}
