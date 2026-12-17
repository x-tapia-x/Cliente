jugadores = 0
dados = 0
numeros = []
/*
numeros = crearTabla(filas, columnas)
mostrarTabla(numeros)*/
function lanzarDatos() {
    jugadores = document.getElementById("jug").value
    dados = document.getElementById("dados").value
    numeros = crearTabla(dados, jugadores)
    mostrarTabla(numeros)
}

function mostrarTabla(tabla, num = 0) {
    let codigo = `<table>`;
    codigo += "<tr>";
    totales = []
    for (let c = 0; c < jugadores; c++) {
        totales[c] = 0
        codigo += `<td class="jugador"> Jugador ${c + 1} </td>`;
        for (let f = 0; f < dados; f++) {
            totales[c] += numeros[f][c]
        }
    }
    codigo += "</tr>";
    for (let f = 0; f < tabla.length; f++) {
        codigo += "<tr>";
        for (let c = 0; c < tabla[f].length; c++) {
            if (tabla[f][c] == num) {
                codigo += "<td class='resaltado' onclick='buscarNum(this)'>" + tabla[f][c] + "</td>";
            } else {
                codigo += "<td class='num' onclick='buscarNum(this)'>" + tabla[f][c] + "</td>";
            }
        }
        codigo += "<tr>";
    }
    codigo += "<tr>";
    ganador = 0
    totalGanador = 0
    for (let i = 0; i < totales.length; i++) {
        codigo += `<td class="total"> Total: ${totales[i]} </td>`;
        if (totales[i] > totalGanador) {
            totalGanador = totales[i]
            ganador = i
        }
    }
    codigo += "</tr>";
    codigo += "</table>";
    document.getElementById("principal").innerHTML = codigo;
    document.getElementById("ganador").innerHTML = `Gana Jugador ${ganador + 1} con ${totalGanador} puntos`
}

function buscarNum(elemento) {
    num = elemento.textContent
    mostrarTabla(numeros, num)
}

/* MIS FUNCIONES */
function crearTabla(filas, cols) {
    nuevaTabla = new Array(filas)
    for (let f = 0; f < filas; f++) {
        nuevaTabla[f] = new Array(cols)
        for (let c = 0; c < cols; c++) {
            nuevaTabla[f][c] = numAleat(1, 6)
        }
    }
    return nuevaTabla;
}

function numAleat(min = 0, max) {
    return (random = Math.floor(Math.random() * max) + min);
}
