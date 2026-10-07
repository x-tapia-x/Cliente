aparecen = [2, 2, 2, 2, 2, 2, 2, 2, 4]
matriz = Array.from({ length: 4 }, () => Array(4).fill(0));
posExepciones = []
const miHashMap = new Map();
crearHashMap()
console.log(miHashMap)

console.log(matriz)
ponerAleatorio(matriz)
console.log(matriz)
console.log(miHashMap)
const esperar = (ms) => new Promise(resolve => setTimeout(resolve, ms));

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
        agregarEnHTML(f, c, num)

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

function crearHashMap() {
    for (f = 1; f <= 4; f++) {
        for (c = 1; c <= 4; c++) {
            miHashMap.set(`position-${f}-${c}`, 0)
        }
    }
}

function agregarEnHTML(f, c, num) {
    if (num == 0) return
    contenedor = document.getElementById("nums-container")
    f += 1
    c += 1
    posCelda = ((f - 1) * 3) + (c % 3)
    console.log(posCelda)

    miHashMap.set(`position-${f}-${c}`, num)

    contenedor.innerHTML = contenedor.innerHTML + `<div class="casilla position-${f}-${c} num-${num}">${num}</div>`

    /*
    // 1. Seleccionamos el elemento (por ejemplo, la primera casilla)
    const casilla = document.querySelector('.gird-casilla');

    // 2. Obtenemos su rectángulo de delimitación
    const rect = casilla.getBoundingClientRect();

    // 3. Leemos el ancho y el alto
    console.log(`Ancho: ${rect.width}px`);
    console.log(`Alto: ${rect.height}px`);
    
    x = rect.width;
    y = rect.height;

    casilla.style.top = '20px';
    casilla.style.left = '50px';
    casilla.style.right = 'auto';  // Para sobrescribir si había un valor previo
    casilla.style.bottom = '10px';
*/
}

function moverCasilla(f, c, fs, cs) {
    const casilla = document.querySelector(`.position-${fs}-${c}`);

    if (casilla) {
        const rect = casilla.getBoundingClientRect();
        console.log('Top:', rect.top);   // Distancia desde la parte superior de la pantalla
        console.log('Right:', rect.right); // Distancia desde el borde izquierdo de la pantalla hasta el borde derecho del elemento
        const distancia = (106.25 + 15) * (fs - 1) - (106.25 + 15) * (f - 1);
        casilla.style.transform = `translateY(-${distancia}px)`;
    } else {
        console.log("No se ha encontrado la casilla !!!!!")
    }
}

function añadirValorCasilla(f, c, num) {
    casilla = document.querySelector(`.position-${f}-${c}`)

    console.dir(casilla)
    // 2. Si NO existe (es null), lo creamos y lo añadimos al DOM
    if (!casilla) {
        console.log(`CASILLA NO ENCONTRADA - A CREARLA - AÑADIDA (${f},${c})`)
        casilla = document.createElement('div');

        clasesCasilla = ""
        // Le asignamos sus clases
        if (num == 0) {
            clasesCasilla = `casilla position-${f}-${c}`;
            console.log(`No se que pasa en esta casilla (${f}-${c})`)
        } else {
            console.log(`En la casilla (${f}-${c}) se añade el: ${num}`)
            clasesCasilla = `casilla position-${f}-${c} num-${num}`;
        }
        casilla.className = clasesCasilla;
        casilla.textContent = num

        // Lo añadimos al contenedor padre (ej. el contenedor contenedor .row o tablero)
        const tablero = document.querySelector('#nums-container'); // O el padre que corresponda
        tablero.appendChild(casilla);
    } else {
        console.log("SI EXISTE - NO HACE FALTA AÑADIRLA")
        clasesCasilla = `position-${f}-${c} num-${num}`;
        casilla.className = `casilla ${clasesCasilla}`;
        casilla.textContent = num;
    }
}

function eliminarValorCasilla(f, c) {
    const casilla = document.querySelector(`.position-${f}-${c}`);

    if (casilla) {
        console.dir(casilla)
        casilla.remove(); // Elimina el elemento directamente del tablero / DOM
        console.log(`Eliminada (${f},${c})`)
    }
}

async function ceroNumero(f, c, num, fs, cs, numSiguiente) {
    console.log("Hay cero y encontramos uno que no es CERO, desplazamos")
    miHashMap.set(`position-${f}-${c}`, numSiguiente)
    miHashMap.set(`position-${fs}-${c}`, 0)
    moverCasilla(f, c, fs)
    await esperar(400);
    añadirValorCasilla(f, c, numSiguiente)
    casilla.textContent = numSiguiente
    console.log("Cambio aplicado: ")
    eliminarValorCasilla(fs, c, num)
    console.log(`VOLVEMOS A COMPROBAR AQUI (${f})`)
}

async function numerosIguales(f, c, num, fs, cs,) {
    console.log("Son iguales")
    miHashMap.set(`position-${f}-${c}`, num * 2)
    miHashMap.set(`position-${fs}-${c}`, 0)
    casilla = document.getElementsByClassName(`position-${f}-${c}`)
    console.dir(casilla)
    casilla.textContent = num * 2
    moverCasilla(f, c, fs)
    await esperar(400);
    añadirValorCasilla(f, c, num * 2)
    casilla = document.getElementsByClassName(`position-${fs}-${c}`)
    console.dir(casilla)
    casilla.textContent = 0
    eliminarValorCasilla(fs, c)
    console.log(`TODO APLICADO IGUALES ${f}-${c}`)
}

document.addEventListener("keydown", function (event) {

    if (event.key === "ArrowUp") {
        console.log("Arriba");
        console.log(miHashMap)
        for (c = 1; c <= 4; c++) {
            for (f = 1; f <= 4; f++) {
                num = miHashMap.get(`position-${f}-${c}`)
                console.log(`(${f},${c}): ${num}`)
                for (fs = f + 1; fs <= 4; fs++) {
                    numSiguiente = miHashMap.get(`position-${fs}-${c}`)
                    console.log(`Siguiente (${fs},${c}): ${numSiguiente}`)
                    if (num == 0) {
                        if (numSiguiente != 0) {
                            ceroNumero(f, c, num, fs, "", numSiguiente)
                            f = 0;
                            break;
                        } else {
                            console.log("Son 0 ambos, NO mover")
                        }
                    } else {
                        if (num == numSiguiente) {
                            numerosIguales(f, c, num, fs, "")
                            break;
                        } else {
                            if (num != numSiguiente) {
                                if (numSiguiente == 0) {
                                    console.log("ENCONTRADO, numero diferente del actual pero es 0, CONTINUAMOS")
                                } else {
                                    console.log("Encontrado numero diferente de 0 y el actual. TERMINAMOS")
                                    break;

                                }
                            } else {
                                console.log("Que pasa aqui????? 2")
                            }
                        }
                    }
                }
            }

        }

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



/* // numeros = [2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048]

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




function mover(matriz, avanceF, avanceC) {
    avanceF = 1
    avanceC = 0
    for (f = 0; f < 4; f++) {

    }



}*/