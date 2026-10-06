/* // numeros = [2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048]
aparecen = [2, 2, 2, 2, 2, 2, 2, 2, 4]

matriz = Array.from({ length: 4 }, () => Array(4).fill(0));
posExepciones = []
console.log(matriz)
ponerAleatorio(matriz)


matrizAHTML(matriz)
console.log(matriz)



document.addEventListener("keydown", function (event) {

    if (event.key === "ArrowUp") {
        console.log("Arriba");
        // SUBIR
        for (f = 0; f < 3; f++) {
            for (c = 0; c < 4; c++) {
                numActual = matriz[f][c]
                console.log(`(${f},${c}): ${matriz[f][c]}`)
                siguiente = matriz[f + 1][c]
                if (numActual == 0) {
                    matriz[f][c] = siguiente
                    matriz[f + 1][c] = 0
                } else {
                    if (numActual == siguiente) {
                        matriz[f][c] = numActual * 2
                        matriz[f + 1][c] = 0
                    }
                }
            }
        }
        matrizAHTML(matriz)
        console.log(matriz)
    }

    if (event.key === "ArrowDown") {
        console.log("Abajo");
    }

    if (event.key === "ArrowLeft") {
        console.log("Izquierda");
    }

    if (event.key === "ArrowRight") {
        console.log("Derecha");
    }

});

function matrizAHTML(matriz) {
    html = ``
    for (i = 0; i < 4; i++) {
        html += `<div class="row">`
        for (j = 0; j < 4; j++) {
            num = matriz[i][j]
            claseNum = ''
            if (num == 0) {
                num = ''
            } else {
                claseNum = `num-${num}`
            }
            html += `<div class="casilla ${claseNum}">${num}</div>`
        }
        html += `</div>`
    }
    document.getElementById("game-container").innerHTML = html

}

function HTMLAMatriz(matriz) {
    contendor = document.getElementById("game-container")
    console.log(contendor)
    console.dir(contendor)
    filas = contendor.querySelectorAll(".row")
    console.log(filas)
    console.dir(filas)
    f = 0;
    filas.forEach(fila => {
        c = 0;
        casillas = fila.querySelectorAll(".casilla")
        console.log(casillas)
        console.dir(casillas)
        casillas.forEach(casilla => {
            contenido = casilla.textContent
            matriz[f][c++] = contenido == '' ? 0 : contenido
        });
        f++;
    });
}




function ponerAleatorio(matriz) {
    ceros = contarCerosEnMatriz(matriz)
    veces = ceros >= 2 ? 2 : 1;
    // Si hay 2 o más ceros → 2 veces. Si hay menos de 2 → 1 vez. 

    while (veces > 0) {
        veces--
        posAlea = Math.floor(Math.random() * 15);
        while (posExepciones.includes(posAlea)) {
            // console.log("mal! intentamos otra vez "+posAlea)
            posAlea = Math.floor(Math.random() * 15);
        }
        posExepciones.push(posAlea)
        console.log("No poner en: " + posExepciones)
        // console.log("Posicion aleatoria: " + posAlea)
        f = Math.floor(posAlea / 4);
        c = posAlea % 4

        // generar el numero aleatoriamente
        posNum = Math.floor(Math.random() * aparecen.length);
        console.log("Posicicon num: " + posNum)
        num = aparecen[posNum]
        matriz[f][c] = num

        console.log(`Agregado en (${f},${c}): ${num}`)
    }
}

function contarCerosEnMatriz(matriz) {
    // Cuenta los ceros que hay en la matriz
    let contador = 0;
    for (let i = 0; i < matriz.length; i++) {
        for (let j = 0; j < matriz[i].length; j++) {
            if (matriz[i][j] === 0) {
                contador++;
            }
        }
    }
    return contador
}

function mover(matriz, avanceF, avanceC) {
    avanceF = 1
    avanceC = 0
    for (f = 0; f < 4; f++) {

    }



}*/