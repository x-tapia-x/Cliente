let productos = [
    { id: 1, nombre: "Portátil", categoria: "Informática", precio: 850, descuento: 0, stock: 5, imagen: "portatil.png" },
    { id: 2, nombre: "Ratón", categoria: "Informática", precio: 25, descuento: 0, stock: 20, imagen: "raton.png" },
    { id: 3, nombre: "Teclado", categoria: "Informática", precio: 45, descuento: 0, stock: 0, imagen: "teclado.png" },
    { id: 4, nombre: "Monitor", categoria: "Informática", precio: 190, descuento: 0, stock: 8, imagen: "monitor.png" },
    { id: 5, nombre: "Auriculares", categoria: "Sonido", precio: 65, descuento: 0, stock: 12, imagen: "auriculares.png" },
    { id: 6, nombre: "Altavoz", categoria: "Sonido", precio: 90, descuento: 0, stock: 3, imagen: "altavoz.png" },
    { id: 7, nombre: "Webcam", categoria: "Informática", precio: 55, descuento: 0, stock: 0, imagen: "webcam.png" }
];

function cargarProductos() {
    let codigo = ``
    productos.forEach(p => {
        codigo += htmlProductos(p)
    });
    document.getElementById("products-container").innerHTML = codigo
}

let sinExistencias = []
function sinStock() {
    sinExistencias = productos.filter(p => {
        return p.stock <= 0
    });
    console.log(sinExistencias)
}

function mostrarSinStock() {
    let codigo = ``
    sinExistencias.forEach(pse => {
        codigo += htmlProductos(pse)
    });
    if (codigo == "") {
        codigo = `No se han encontrado productos sin stock`
    }
    document.getElementById("products-container").innerHTML = codigo
}

let soloCategoria = []
function categoria(categoria) {
    soloCategoria = productos.filter(p => {
        return p.categoria == categoria
    })
}

function mostrarCategoria() {
    codigo = ""
    soloCategoria.forEach(p => {
        codigo += htmlProductos(p)
    })
    if (codigo == "") {
        codigo = `No se han encontrado productos de la categoria`
    }
    document.getElementById("products-container").innerHTML = codigo
}

function entreOrdenados(min, max) {
    estos = productos.filter(p => {
        return p.precio >= min && p.precio <= max
    });

    estos = estos.sort((a, b) => a.precio- b.precio)

    console.log(estos)

    codigo = ""
    estos.forEach(p => {
        codigo += htmlProductos(p)
    });
    console.log(estos)
    if (codigo == "") {
        codigo = `No se han encontrado productos entre ${min}€ y ${max}€`
    }
    document.getElementById("products-container").innerHTML = codigo
}

function aplicarDescuentoCategoria(descuento, categoria) {

    productos = productos.map((p) => {
        if (p.categoria == categoria) {
            return { id: p.id, nombre: p.nombre, categoria: p.categoria, precio: p.precio, descuento: descuento, stock: p.stock, imagen: p.imagen }
        }
        return { id: p.id, nombre: p.nombre, categoria: p.categoria, precio: p.precio, descuento: p.descuento, stock: p.stock, imagen: p.imagen }
    })

    codigo = ""
    productos.forEach(p => {
        codigo += htmlProductos(p)
    });
    if (codigo == "") {
        codigo = `No se han encontrado productos de la categoria ${categoria}`
    }
    document.getElementById("products-container").innerHTML = codigo
}

function htmlProductos(p) {
    codigo = ``
    clasesArticulo = `product-card`
    if (p.descuento > 0) {
        clasesArticulo += ` has-discount`
    }
    if (p.stock <= 0) {
        clasesArticulo += ` out-of-stock`
    }
    codigo += `
            <article class="${clasesArticulo}" data-id="${p.id}">
                <div class="card-top">
                    <span class="id-badge">ID #${String(p.id).padStart(2, '0')}</span>
                    <span class="cat-badge">${p.categoria}</span>
                </div>
                `
    if (p.descuento > 0) {
        codigo += `<div class="discount-ribbon">-${p.descuento}% DTO</div>`
    }
    codigo += `
                <div class="img-container">
                    <img src="images/${p.imagen}" alt="${p.nombre}"
                        onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                    <div class="img-fallback">💻</div>
                </div>
                <div class="card-body">
                    <h3>${p.nombre}</h3>
                    <div class="price-row">
                        <div class="price-group">
                `
    if (p.descuento > 0) {
        codigo += `
                <span class="price old-price">${p.precio - (p.precio * p.descuento) / 100} €</span>
                <span class="price">${p.precio} €</span>
            `
    } else {
        codigo += `<span class="price">${p.precio} €</span>`
    }
    codigo += `</div>`
    if (p.stock <= 0) {
        codigo += `<span class="stock empty">✕ Agotado (${p.stock})</span>`
    } else if (p.stock <= 5) {
        codigo += `<span class="stock low">● ${p.stock} uds.</span>`
    } else {
        codigo += `<span class="stock ok">● ${p.stock} uds.</span>`
    }
    codigo += `
                    </div>
                    <div class="subtotal">Valor stock: ${p.precio * p.stock} €</div>
                </div>
            </article>
        `
    return codigo
}