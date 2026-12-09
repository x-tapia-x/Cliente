let alumnos = [
    { nombre: "Ana", nota: 8.5, edad: 20 },
    { nombre: "Luis", nota: 4.5, edad: 22 },
    { nombre: "Marta", nota: 9, edad: 19 },
    { nombre: "Carlos", nota: 6, edad: 21 },
    { nombre: "Sonia", nota: 3.5, edad: 23 },
    { nombre: "Pedro", nota: 7, edad: 20 }
];

function f1() {
    let codigo = '';
    alumnos.forEach(function (alumno) {
        codigo += alumno.nombre + '<br>';
    });
    document.getElementById("resultado").innerHTML = codigo;
}

function f2() {
    let codigo = '';
    alumnos.forEach(function (alumno) {
        codigo += alumno.nombre + " - Nota: " + alumno.nota + '<br>';
    });
    document.getElementById("resultado").innerHTML = codigo;
}

function f3() {
    let codigo = '';
    alumnos.forEach(function (alumno, indice) {
        codigo += indice + ") " + alumno.nombre + " - Nota: " + alumno.nota + '<br>';
    });
    document.getElementById("resultado").innerHTML = codigo;
}

function f4() {
    nombres = []
    nombres = alumnos.map((alumno) => {
        return alumno.nombre
    })

    document.getElementById("resultado").innerHTML = nombres;
}

function f5() {
    nuevasNotas = []
    nuevasNotas = alumnos.map((alumno) => {
        return alumno.nota + 1
    })

    document.getElementById("resultado").innerHTML = nuevasNotas;
}

function f6() {
    let codigo = ""
    nuevoArray = []
    nuevoArray = alumnos.map((alumno) => {
        return {
            "nombre": alumno.nombre,
            "aprobado": alumno.nota >= 5
        }
    })

    nuevoArray.forEach((a) => {
        codigo += "nombre: " + a.nombre + " - aprobado: " + a.aprobado + "</br>"
    })

    document.getElementById("resultado").innerHTML = codigo;
}

function f7() {
    let codigo = ""
    alumnosAprobados = alumnos.filter((a) => {
        return a.nota >= 5
    })
    alumnosAprobados.forEach((a) => {
        codigo += `nombre: ${a.nombre}, nota: ${a.nota}, edad: ${a.edad} <br>`
    })
    document.getElementById("resultado").innerHTML = codigo;
}

function f8() {
    let codigo = ""
    alumnosAprobados = alumnos.filter((a) => {
        return a.nota >= 6 && a.nota <= 9
    })
    alumnosAprobados.forEach((a) => {
        codigo += `nombre: ${a.nombre}, nota: ${a.nota}, edad: ${a.edad} <br>`
    })
    document.getElementById("resultado").innerHTML = codigo;
}
function f9() {
    let codigo = ""
    nombre = prompt("Nombre a bucar: ")
    aEncontrado = alumnos.find((a) => {
        return a.nombre == nombre
    })
    if (aEncontrado) {
        codigo = `nombre: ${aEncontrado.nombre}, nota: ${aEncontrado.nota}, edad: ${aEncontrado.edad}`
    } else {
        codigo = "Alumno no encontrado"
    }

    document.getElementById("resultado").innerHTML = codigo;
}

function f10() {
    let codigo = ""
    aEncontrado = alumnos.find((a) => {
        return a.nota < 5
    })
    if (aEncontrado) {
        codigo = `nombre: ${aEncontrado.nombre}, nota: ${aEncontrado.nota}, edad: ${aEncontrado.edad}`
    } else {
        codigo = "Alumno no encontrado"
    }

    document.getElementById("resultado").innerHTML = codigo;
}

function f11() {
    sumaNotas = alumnos.reduce((acumulador, a) => {
        return acumulador + a.nota
    }, 0)
    document.getElementById("resultado").innerHTML = "Suma de notas: " + sumaNotas;
}

function f12() {
    media = alumnos.reduce((acumulador, a) => {
        return acumulador + a.nota
    }, 0) / alumnos.length
    media = Math.round(media * 100) / 100;
    document.getElementById("resultado").innerHTML = "Nota media: " + media;
}

function f13() {
    aprobados = alumnos.reduce((acumulador, a) => {
        if (a.nota >= 5) {
            return acumulador + 1
        } else {
            return acumulador
        }
    }, 0)
    document.getElementById("resultado").innerHTML = "Aprobados: " + aprobados;
}