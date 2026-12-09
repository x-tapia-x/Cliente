function conectar() {
    if (this.estado == "offline") {
        this.estado = "online"
        this.fecha_ult_conexion = new Date()
        this.accesos++;
        return true
    }
    return false
}

function desconectar() {
    if (this.estado == "online") {
        this.estado = "offline"
        this.tiempo_total_conectado += calcularTiempoPasado(this.fecha_ult_conexion, new Date)
        return true
    }
    return false
}

function Usuario(usuario, contraseña) {
    this.usuario = usuario
    this.contraseña = contraseña
    this.estado = "offline"
    this.fecha_ult_conexion = ""
    this.tiempo_total_conectado = 0
    this.accesos = 0
    this.conectar = conectar
    this.desconectar = desconectar
}

usuarios = []
user = new Usuario("alicia", "al12345")
usuarios.push(user)
user = new Usuario("gio", "gio1234.")
usuarios.push(user)
user = new Usuario("aaron", "aa12345")
usuarios.push(user)



mostrarUsuarios()
function crearUsuario() {
    usuario = document.getElementById("alta-usuario").value
    password = document.getElementById("alta-password").value
    if (esBlanco(usuario)) {
        alert("Introduce un usuario")
        return
    }
    if (esBlanco(password)) {
        alert("Introduce una contraseña")
        return
    }
    u = new Usuario(usuario, password)
    if (buscarUsuario(u.usuario) == -1) {
        if (password.length < 6) {
            alert("Contraseña debe tener al menos 6 caracteres")
            return false
        }
        usuarios.push(u)
        console.log(usuarios[usuarios.length - 1])
        alert("Usuario creado")
        mostrarUsuarios()
    } else {
        alert("Ya existe ese usuario")
        return false
    }
}

function buscarUsuario(user) {
    for (i = 0; i < usuarios.length; i++) {
        if (usuarios[i].usuario == user)
            return i
    }
    return -1
}

function intentarConectar() {
    usuario = document.getElementById("login-usuario").value
    password = document.getElementById("login-password").value
    if (esBlanco(usuario)) {
        alert("Introduce un usuario")
        return
    }
    if (esBlanco(password)) {
        alert("Introduce una contraseña")
        return
    }

    pos = buscarUsuario(usuario)
    if (pos == -1) {
        alert("Usuario no existe")
        return
    }
    if (!usuarios[pos].conectar()) {
        alert("No se pudo conectar")
        return
    }
    alert("Conectado con éxito")

    mostrarUsuarios()
}

function intentarDesconectar() {
    usuario = document.getElementById("login-usuario").value
    password = document.getElementById("login-password").value
    if (esBlanco(usuario)) {
        alert("Introduce un usuario")
        return
    }
    if (esBlanco(password)) {
        alert("Introduce una contraseña")
        return
    }
    pos = buscarUsuario(usuario)
    if (pos == -1) {
        alert("Usuario no existe")
        return
    }
    if (!usuarios[pos].desconectar()) {
        alert("No se pudo Desconectar")
        return
    }
    alert("Desconectado con éxito")

    mostrarUsuarios()
}

function eliminarUsuario() {
    usuario = document.getElementById("baja-usuario").value
    if (esBlanco(usuario)) {
        alert("Introduce un usuario")
        return
    }
    pos = buscarUsuario(usuario)
    if (pos == -1) {
        alert("Usuario no encontrado")
        return false
    }
    usuarios.splice(pos, 1)
    alert("Eliminado con exito")
    mostrarUsuarios()
}

function mostrarUsuarios() {
    codigo = `<tr>`
    // id = String(numero).padStart(2, "0");

    for (i in usuarios) {
        u = usuarios[i]
        fecha_formateada = formatearFecha(u.fecha_ult_conexion)
        codigo += `<tr>
                    <td><span class="user-handle">${u.usuario}</span></td>
                    <td><span class="badge-estado badge-${u.estado}">${u.estado}</span></td>
                    <td><span>${fecha_formateada}</span></td>
                    <td><span>${u.tiempo_total_conectado}</span></td>
                    <td><span>${u.accesos}</span></td>
                </tr>`
    }
    document.getElementById("cuerpo-tabla-usuarios").innerHTML = codigo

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


function calcularTiempoPasado(f1, f2) {
    return Math.floor((f2.getTime() - f1.getTime()) / (1000))
}

function formatearFecha(fecha) {
    if (!fecha) return "—"; // Por si el usuario nunca se ha conectado (null)

    const diaMesAnio = fecha.toLocaleDateString("es-ES", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    });

    const hora = fecha.toLocaleTimeString("es-ES", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    return `${diaMesAnio}  ${hora}`;
}