const imgImagenSpa = document.getElementById("imagenSpa")
const divTextoHorarios = document.getElementById("textoHorarios")

function mostrarImagen() {
    divTextoHorarios.style.display = "none"
    imgImagenSpa.style.display = "block"
}

function mostrarHorario() {
    divTextoHorarios.style.display = "block"
    imgImagenSpa.style.display = "none"

}

function comprobar() {
    const rdTipoServicio = document.getElementsByName("tipoServicio")
    const selEst = document.getElementById("est")
    const selMas = document.getElementById("mas")
    const selSexo = document.getElementById("sexo")
    const selEdad = document.getElementById("edad")

    posRadio = radioSelecionado(rdTipoServicio)
    if (posRadio == -1) {
        alert("No has seleccionado un servicio")
        return
    }

    sexo = selSexo.value
    nivelEdad = selEdad.value

    if (sexo == "") {
        alert("No has seleccionado tu sexo")
        return
    }

    console.log(nivelEdad)
    if (nivelEdad == 0) {
        alert("No has seleccionado tu edad")
        return
    }

    precio = 0
    tipoServicio = rdTipoServicio[posRadio].value
    const divDesc = document.getElementById("desc")
    divDesc.innerHTML = `<strong>DESCUENTOS Y PRECIOS</strong><br>`
    console.log(tipoServicio)
    if (tipoServicio == "Circuito Termal") {
        precio += 40
        servicio = tipoServicio
    } else if (tipoServicio == "Estética") {
        precio += Number(selEst.value)
        servicio = selEst.options[selEst.selectedIndex].text
    } else if (tipoServicio == "Masajes") {
        precio += Number(selMas.value)
        servicio = selMas.options[selMas.selectedIndex].text
    }
    precioInicial = precio
    divDesc.innerHTML += `Servicio: ${servicio}<br>`
    divDesc.innerHTML += `Precio Inicial: ${precioInicial} €<br>`
    vale = "Sin vale adicional"
    descuentoEdad = "Sin descuento por edad"
    if (nivelEdad == 3) {
        precio -= precio * 0.2
        descuentoEdad = "Descuento por tener más de 60 años"
    } else if (nivelEdad == 1) {
        precio -= precio * 0.1
        descuentoEdad = "Descuento por tener menos de 26 años"
    }

    if (sexo == "M") {
        vale = "Vale para mujeres: -5€"
        precio -= 5
    }

    console.log(descuentoEdad)
    console.log(vale)
    if (precio != precioInicial) {
        divDesc.style.backgroundColor = "#BDBDBD"
    } else {
        divDesc.style.backgroundColor = "#fff"
    }

    divDesc.innerHTML += `${descuentoEdad}<br>`
    divDesc.innerHTML += `${vale}<br>`
    divDesc.innerHTML += "<hr>"
    divDesc.innerHTML += `<b>PRECIO FINAL: ${precio} €</b>`

    divFecha = document.getElementById("divFecha")
    divFecha.style.display = "block"
}


function comprobarSocio(elemento) {
    hoy = new Date()
    año = hoy.getFullYear()

    numSocio = elemento.value
    let re = new RegExp("^" + año + "\\d{6}$");
    if (re.test(numSocio)) {
        alert("No olvides traer tu tarjeta de socio")
    } else {
        alert("Número de socio sin obsequio")
    }
}

function comprobarRegalo(elemento) {
    codigoRegalo = elemento.value
    let re = /[A-Z]{3}\/\/[02468]{4,5}[\*&)]/;
    if (re.test(codigoRegalo)) {
        alert("El código de regalo introducido es válido y el servicio te saldrá GRATIS!!")
    } else {
        alert("El código regalo no es válido")
    }
}


function aplicarColor(elemento) {
    numSocio = elemento.value
    console.log(numSocio)
    ultimaLetra = numSocio.substr(-1, 1)
    console.log(ultimaLetra)
    if (/^\d$/.test(ultimaLetra)) {
        elemento.style.color = ""
    } else {
        elemento.style.color = "red"
    }
}










/* ====== MIS FUNCIONES ====== */
function esBlanco(valor) {
    // Maneja null, undefined, cadenas vacías o compuestas solo por espacios
    return valor === null || valor === undefined || String(valor).trim() === "";
}

function errorValidacion(elemento, mensaje) {
    elemento.focus();
    alert(mensaje);
}

function DniNieValido(dni) {
    formatoDNI = /^\d{8}[A-Z]$/;
    formatoNIE = /^[XY]\d{7}[A-Z]$/;
    return formatoDNI.test(dni) || formatoNIE.test(dni);
}

function radioSelecionado(radio) {
    for (let i = 0; i < radio.length; i++) {
        if (radio[i].checked) {
            return i;
        }
    }
    return -1; // <-- Esto es lo que faltaba si ninguno está marcado
}
