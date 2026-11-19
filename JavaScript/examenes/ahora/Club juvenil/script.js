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
}

function añadirActividad() {
  textoSelect = selSel.options[selSel.selectedIndex].text;
  esta = divInfo.innerHTML.indexOf(textoSelect);
  if (esta >= 0) {
    console.log("Esa actividad ya está seleccionada");
    return;
  }
  precio += Number(selSel.value);
  console.log(precio + " €");
  divInfo.innerHTML += `${textoSelect}<br>`;
  actividades++;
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
