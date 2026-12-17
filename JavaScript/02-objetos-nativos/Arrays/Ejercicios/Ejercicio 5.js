numFilas = 3;
numColumnas = 3;
arrayOrdenado = []
errores = 0
function generarTabla() {
  hecho = false
  errores = 0
  numFilas = document.getElementById("tamano").value;
  numColumnas = document.getElementById("tamano").value;
  tabla = crearTabla(numFilas, numColumnas, 0);
  agregados = [];
  for (f = 0; f < tabla.length; f++)
    for (c = 0; c < tabla[f].length; c++) {
      let num;
      do {
        num = numAleat(1, numFilas * numColumnas);
      } while (agregados.includes(num)); // preguntar por esta funcion (agregados.indexOf(num) != -1)
      agregados.push(num);
      tabla[f][c] = num;
    }

  arrayOrdenado = new Array(numFilas * numColumnas)
  for (i = 0; i < arrayOrdenado.length; i++)
    arrayOrdenado[i] = i + 1

  console.log(arrayOrdenado)
  mostrarTabla(tabla);
}

function mostrarTabla(tabla) {
  let codigo = "<table>";
  for (let f = 0; f < tabla.length; f++) {
    codigo += "<tr>";
    for (let c = 0; c < tabla[f].length; c++) {
      codigo += `<td onclick=celdaPulsada(this)> ${tabla[f][c]} </td>`;
    }
    codigo += "</tr>";
  }
  codigo += "</table>";
  document.getElementById("div1").innerHTML = codigo;
}

hecho = false
function celdaPulsada(elemento) {
  if (hecho) return
  const pulsado = elemento.textContent.trim();
  console.log("Valor:", pulsado);

  const primero = arrayOrdenado[0];
  console.log("Debe ser: " + primero);

  if (pulsado == primero) {
    limpiarErrores()
    elemento.classList.add("correcto");
    arrayOrdenado.shift(); // Avanza al siguiente elemento

    if (arrayOrdenado.length === 0) {
      hecho = true
      alert("¡Felicidades, has ganado!")
      alert("Errores: " + errores)
    }
  } else {
    elemento.classList.add("incorrecto");
    errores++
  }
}

function limpiarErrores() {
  const elementos = document.querySelectorAll(".incorrecto");
  for (let e = 0; e < elementos.length; e++) {
    elementos[e].classList.remove("incorrecto");
  }
}

/* MIS FUNCIONES */
function crearTabla(filas, columnas, valorInicial = "") {
  let matriz = [];
  for (let f = 0; f < filas; f++) {
    let fila = [];
    for (let c = 0; c < columnas; c++) {
      fila.push(valorInicial); // Se ejecuta 'columnas' veces (3 veces)
    }
    matriz.push(fila);
  }
  return matriz;
}

function numAleat(min = 0, max) {
  return (random = Math.floor(Math.random() * max) + min);
}

