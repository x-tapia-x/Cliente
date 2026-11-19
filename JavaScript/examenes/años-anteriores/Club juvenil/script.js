actividades = 0;
precio = 0;
const divInfo = document.getElementById("info");
const selSel = document.getElementById("sel");

function validarDatos() {
  const txtNom = document.getElementById("nom");
  const txtEdad = document.getElementById("edad");
  const txtDni = document.getElementById("dni");
  const txtDniT = document.getElementById("dniT");
  const txtTelefono = document.getElementById("telefono");
  const chkFamNumerosa = document.getElementById("famNumerosa");
  const rdDelCole = document.getElementsByName("delCole");
  const txtCod = document.getElementById("cod");

  nombre = txtNom.value;
  if (esBlanco(nombre)) {
    errorValidacion(txtNom, "Nombre no puede estar vacio");
    return;
  }
  edad = txtEdad.value;
  if (esBlanco(edad) || isNaN(edad)) {
    errorValidacion(txtEdad, "Edad no es un número");
    return;
  }
  dni = txtDni.value;
  if (edad >= 12) {
    if (esBlanco(dni)) {
      errorValidacion(txtDni, "El DNI es obligatorio para mayores de 11 años");
      return;
    }
    if (!DniNieValido(dni)) {
      errorValidacion(txtDni, "El Formato del dni no es correcto");
      return;
    }
  }
  dniT = txtDniT.value;
  if (edad < 18) {
    if (esBlanco(dniT)) {
      errorValidacion(
        txtDniT,
        "El DNI del Tutor es obligatorio para menores de 18 años",
      );
      return;
    }

    if (!DniNieValido(dniT)) {
      errorValidacion(txtDniT, "El Formato del DNI del Tutor no es correcto");
      return;
    }
  }

  telefono = txtTelefono.value;
  if (esBlanco(telefono)) {
    errorValidacion(txtTelefono, "Telefono obligatorio!");
    return;
  }

  formatoTel = /^[67]\d{2} \d{2} \d{2} \d{2}$/;
  if (!formatoTel.test(telefono)) {
    errorValidacion(txtTelefono, "Formato de Telefono Erroneo!");
    return;
  }

  posRadio = radioSelecionado(rdDelCole);
  if (posRadio == -1) {
    alert("No dices si eres del cole o no!");
    return;
  }

  esDelCole = (rdDelCole[posRadio].value === "true");
  if (esDelCole) {
    cod = txtCod.value;
    formatoCod = /\$([A-Z]{2,3}\d)+\$$/;
    if (!formatoCod.test(cod)) {
      alert("Ese codigo no me gusta");
      return;
    }
  }
  if (actividades < 1) {
    errorValidacion(selSel, "Agrega alguna actividad, anda!");
    return;
  }

  divInfo.innerHTML+=`TOTAL: ${precio}€<br>`
  if (esDelCole) {
    desc = precio / 2
    precio -= desc
    divInfo.innerHTML += `Por ser del cole: ${desc}€<br>`
  }

  if (chkFamNumerosa.checked) {
    desc = 20
    precio -= (precio * 20) / 100
    divInfo.innerHTML += `Por ser Familia numerosa -${desc}%: ${precio}€<br>`
  }

  const boton1 = document.getElementById("b1")
  const boton2 = document.getElementById("b2")
  // 2. Deshabilitarlo
  boton1.disabled = true;
  boton2.disabled = true;
}

function añadirActividad() {
  textoSelect = selSel.options[selSel.selectedIndex].text;
  esta = divInfo.innerHTML.indexOf(textoSelect);
  if (esta >= 0) {
    alert("Esa actividad ya está seleccionada")
    return;
  }
  precio += Number(selSel.value);
  console.log(precio + " €");
  divInfo.innerHTML += `${textoSelect}<br>`;
  actividades++;
}


function agrandar(elemento) {
  elemento.style.backgroundColor = "green"
  elemento.style.fontSize = "20px"
}

function anular(elemento) {
  elemento.style.backgroundColor = "white"
  elemento.style.fontSize = "14px"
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
