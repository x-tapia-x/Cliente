
function generarTabla() {

    tabla = crearTabla(4,4,0)
    tablaMostrar = crearTabla(4,4,"**")
    /*
    let tabla2 = new Array(tabla.length);

    for (let f = 0; f < tabla.length; f++) {
        tabla2[f] = tabla[f].slice(); // .slice() saca una fotocopia de cada fila
    }*/

    for (f = 0; f < tabla.length; f++)
        for (c = 0; c < tabla[f].length; c++)
            tabla[f][c] = numAleat(0, 9)

    mostrarTabla(tablaMostrar)
    console.log(tabla)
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
    return random = Math.floor(Math.random() * max) + min;
}