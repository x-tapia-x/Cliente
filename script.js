function ejercicio1() {
    alert("I am = I'm\nI do not = I don't")
}

function ejercicio2() {
    numero = document.getElementById("n1").value

    console.log("Numero: " + numero)
    console.log(isNaN(numero))

    if (isNaN(numero) || numero == '' || numero == ' ') {
        alert("No es un número! -_-")
    } else if (numero % 2 == 0) {
        alert("Felicitaciones!! es par!")
    } else {
        alert("Eso no es par!")
    }
}

function ejercicio3() {
    n1 = document.getElementById("n1").value
    n2 = document.getElementById("n2").value
    oper = document.getElementById("oper").value
    errores = 0
    result=0

    if (n1 == '' || n2 == '' || oper == '') {
        alert("Hay almenos una caja vacía")
        errores++
    }

    if (isNaN(n1)) {
        alert("El primer dato no es un Número")
        errores++
    }
    if (isNaN(n2)) {
        alert("El segundo dato no es un Número")
        errores++
    }
    if (oper == "+" || oper == "-" || oper == "*" || oper == "/") {
        alert("Operación incorrecta")
        errores++
    }

    if (oper == "+") {
        result = n1 + n2
    } else if (oper == "-") {
        result = n1 - n2
    } else if (oper == "*") {
        result = n1 * n2
    } else if (oper == "/") {
        result = n1 / n2
    }

    res = document.getElementById("res").value = result

}