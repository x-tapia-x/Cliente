function validarDatos() {
  const txtNom = document.getElementById("nom");
  const txtEdad = document.getElementById("edad");
  const txtDni = document.getElementById("dni");
  const txtDniT = document.getElementById("dniT");
  const txtTelefono = document.getElementById("telefono");
  const chkFamNumerosa = document.getElementById("famNumerosa");
  const rdDelCole = document.getElementsByName("delCole");
  const txtCod = document.getElementById("cod");
  const selSel = document.getElementById("sel");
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
  if (edad >= 12 && esBlanco(dni)) {
    errorValidacion(txtDni, "El DNI es obligatorio para mayores de 11 años");
    return;
  }
  dniT = txtDniT.value;
  if (edad < 18 && esBlanco(dniT)) {
    errorValidacion(
      txtDniT,
      "El DNI del Tutor es obligatorio para menores de 18 años",
    );
    return;
  }

  if (!DniNieValido(dni)) {
    errorValidacion(txtDni, "El Formato del dni no es correcto");
    return;
  }

  if (!DniNieValido(dniT)) {
    errorValidacion(txtDniT, "El Formato del DNI del Tutor no es correcto");
    return;
  }

  telefono = txtTelefono.value;
  if (esBlanco(telefono)) {
    errorValidacion(txtTelefono, "Telefono obligatorio!");
    return;
  }

  formatoTel = /^[67]\d{2} \d{2} \d{2} \d{2}$/;
  if (formatoTel.test(telefono)) {
    errorValidacion(txtTelefono, "Formato de Telefono Erroneo!");
    return;
  }

  posRadio = radioSelecionado(rdDelCole);
  if (posRadio < 0) {
    alert("No dices si eres del cole o no!");
    return;
  }
  esDelCole = rdDelCole[posRadio].value;
  if (esDelCole) {
    cod = txtCod.value;
    formatoCod = /\$([A-Z]{2,3}\d)+\$$/;
    if (formatoCod.test(cod)) {
      alert("Ese codigo no me gusta");
      return;
    }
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
  for (i = 0; i < radio.length; i++) {
    if (radio[i].checked) {
      return i;
    }
  }
}
