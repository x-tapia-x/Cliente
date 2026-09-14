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
    n2 = Number(document.getElementById("n2").value)
    n3 = Number(document.getElementById("n3").value)
    oper = document.getElementById("oper").value
    errores = 0
    result = 0

    if (n2 == '' || n3 == '' || oper == '') {
        // alert("Hay almenos una caja vacía")
        console.log("n2: "+n2+"  n3:"+n3+"  oper:"+oper)
        console.log("Hay elementos vacios")
        errores++
    }

    if (isNaN(n2)) {
        // alert("El primer dato no es un Número")
        console.log("N1 no es un número")
        errores++
    }
    if (isNaN(n3)) {
        // alert("El segundo dato no es un Número")
        console.log("N2 no es un número")
        errores++
    }
    if (oper != "+" && oper != "-" && oper != "*" && oper != "/") {
        // alert("Operación incorrecta")
        console.log("operacion incorrecta")
        errores++
    }

    if (errores == 0) {
        if (oper == "+") {
            result = n2 + n3
        } else if (oper == "-") {
            result = n2 - n3
        } else if (oper == "*") {
            result = n2 * n3
        } else if (oper == "/") {
            result = n2 / n3
        }

        res = document.getElementById("res").value = result
    } else {
        alert("Hay errores. No es posible realizar la operación")
    }

}