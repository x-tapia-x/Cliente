let tabla;
let tablaMostrar;
div2 = document.getElementById("div2");
fallos = 0;
descubiertos = 0;
numFilas = 4;
numColumnas = 4;
fallosTope = 5;
function buscar(num) {
  num = Number(num);
  if (fallos == fallosTope || descubiertos == numFilas * numColumnas) return;
  let posF = -1;
  let posC = -1;

  for (let f = 0; f < tabla.length; f++) {
    let columna = tabla[f].indexOf(num);
    if (columna !== -1) {
      posF = f;
      posC = columna;
      break; // Detiene el bucle en cuanto lo encuentra
    }
  }

  if (posF != -1 && posF != -1) {
    tabla[posF][posC] = -1;
    tablaMostrar[posF][posC] = num;
    mostrarTabla(tablaMostrar);
    descubiertos++
    // se recomienda llevar un contador o verificar si la tabla tiene todos -1?
    if (descubiertos == (numFilas * numColumnas)) {
      div2.innerHTML = `Has ganado!`;
    }
  } else {
    fallos++;
    if (fallos == fallosTope) {
      div2.innerHTML = `GAME OVER! Has perdido`;
    } else {
      div2.innerHTML = `Llevas ${fallos} fallos`;
    }
  }

  console.log("Fila:", posF);
  console.log("Columna:", posC);
}

function generarTabla() {
  tabla = crearTabla(numFilas, numColumnas, 0);
  tablaMostrar = crearTabla(numFilas, numColumnas, "**");
  /*
    let tabla2 = new Array(tabla.length);

    for (let f = 0; f < tabla.length; f++) {
        tabla2[f] = tabla[f].slice(); // .slice() saca una fotocopia de cada fila
    }*/

  for (f = 0; f < tabla.length; f++)
    for (c = 0; c < tabla[f].length; c++) tabla[f][c] = numAleat(0, 9);

  mostrarTabla(tablaMostrar);
  console.log(tabla);
}

function mostrarTabla(tabla) {
  let codigo = "<table>";
  for (let f = 0; f < tabla.length; f++) {
    codigo += "<tr>";
    for (let c = 0; c < tabla[f].length; c++) {
      codigo += "<td>" + tabla[f][c] + "</td>";
    }
    codigo += "</tr>";
  }
  codigo += "</table>";
  document.getElementById("div1").innerHTML = codigo;
}

/* MIS FUNCIONES */
function crearTabla(filas, cols, valor = "") {
  let nuevaTabla = new Array(filas);
  for (let f = 0; f < filas; f++) {
    nuevaTabla[f] = new Array(cols).fill(valor);
  }
  return nuevaTabla;
}

function numAleat(min = 0, max) {
  return (random = Math.floor(Math.random() * max) + min);
}
