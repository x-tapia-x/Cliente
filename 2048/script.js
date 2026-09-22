const FILAS = 4;
const COLUMNAS = 4;

// Crea una matriz 4x4 llena de ceros
const matriz = Array.from({ length: FILAS }, () => Array(COLUMNAS).fill(0));

num=1
for (i = 0; i < FILAS; i++) {
    for (j = 0; j < COLUMNAS; j++) {
        matriz[i][j]=num++
        console.log("F: " + i + " C:" + j+" ===> "+matriz[i][j])
    }
}

console.log(matriz);
/*
[
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0]
]
*/