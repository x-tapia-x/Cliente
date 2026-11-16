
function validar() {

}
function cambiarColor(e) {
	e.style.backgroundColor = 'beige'
}
function validarNomApel(e) {
	valor = e.value
	regex = /^[a-zA-Z]{2}\w+/g
	if (!regex.test(valor))
		return false
	e.style.backgroundColor = "";
	return true
}

function validarFecha(e) {
	valor = e.value
	fecha = new Date(valor)
	hoy = new Date()
	if (isNaN(fecha)) {
		return (false)
	}
	if (fecha >= hoy) {
		return false
	}
	e.style.backgroundColor = "";
	return true
}

function calcularEdad(e) {
	textEdad = document.getElementById("edad")
	fechaNac = new Date(e.value)
	fechaHoy = new Date()
	edad = Math.floor((fechaHoy.getTime() - fechaNac.getTime()) / (365.25 * 24 * 60 * 60 * 1000));
	textEdad.value = edad
	if (edad < 18 || edad > 65) {
		alert("No puedes ser menor de edad ni superar los 65 años")
	}
}

function validarCarnet(e) {
	valor = e.value
	regex = /[0-9]{6,8}[A-Z]/
	if (!regex.test(valor))
		return false
	e.style.backgroundColor = "";
	return true
}


function calcularRenovar(e) {
	const campoRenovar = document.getElementById("renovar");
	const fechaCarnet = new Date(e.value);
	const fechaHoy = new Date();

	// Empezamos sumando 10 años a la fecha inicial
	const fechaRenovar = new Date(fechaCarnet);
	fechaRenovar.setFullYear(fechaRenovar.getFullYear() + 10);

	// Mientras la fecha de renovación ya haya pasado, sumamos otros 10 años
	while (fechaRenovar < fechaHoy) {
		fechaRenovar.setFullYear(fechaRenovar.getFullYear() + 10);
	}

	// 4. Formateamos a YYYY-MM-DD (necesario si #renovar es un <input type="date">)
	const anio = fechaRenovar.getFullYear();
	const mes = String(fechaRenovar.getMonth() + 1).padStart(2, '0');
	const dia = String(fechaRenovar.getDate()).padStart(2, '0');

	campoRenovar.value = `${dia}-${mes}-${anio}`;
}

function validar() {
	txtNom = document.getElementById("nom")
	txtApe = document.getElementById("ape")
	txtFecNac = document.getElementById("fecnac")
	txtCarnet = document.getElementById("carnet")
	txtDesde = document.getElementById("desde")
	divErrores = document.getElementById("errores")
	divErrores.innerHTML = ""
	erroresCampos = 0
	erroresCampos += campoRelleno(txtNom)
	erroresCampos += campoRelleno(txtApe)
	erroresCampos += campoRelleno(txtFecNac)
	erroresCampos += campoRelleno(txtCarnet)
	erroresCampos += campoRelleno(txtDesde)
	if (erroresCampos > 0) return false
	erroresCampos += validarNomApel(txtNom) ? 0 : 1
	erroresCampos += validarNomApel(txtApe) ? 0 : 1
	erroresCampos += validarFecha(txtFecNac) ? 0 : 1
	erroresCampos += validarCarnet(txtCarnet) ? 0 : 1
	erroresCampos += validarFecha(txtDesde) ? 0 : 1
	if (erroresCampos == 0)
		document.getElementById("todoOK").textContent = "TODO CORRECTO"
}

function campoRelleno(elemento) {
	if (!elemento.value) {
		elemento.style.backgroundColor = "orange"
		divErrores.innerHTML += `Campo ${elemento.id} no rellenado <br>`
		return 1
	}
	return 0
}