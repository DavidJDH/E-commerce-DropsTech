// PRODUCTOS
const productos = [
    // Torres
    {
        id: "Torre-01",
        titulo: "Torre 01",
        imagen: "../img/Gabinete/g01.png",
        categoria: {
            nombre: "Torres",
            id: "Torres"
        },
        precio: 500
    },
    {
        id: "Torre-02",
        titulo: "Torre 02",
        imagen: "../img/Gabinete/g02.png",
        categoria: {
            nombre: "Torres",
            id: "Torres"
        },
        precio: 1000
    },
    {
        id: "Torre-03",
        titulo: "Torre 03",
        imagen: "../img/Gabinete/g03.png",
        categoria: {
            nombre: "Torres",
            id: "Torres"
        },
        precio: 1000
    },
    {
        id: "Torre-04",
        titulo: "Torre 04",
        imagen: "../img/Gabinete/g04.png",
        categoria: {
            nombre: "Torres",
            id: "Torres"
        },
        precio: 1000
    },
    {
        id: "Torre-05",
        titulo: "Torre 05",
        imagen: "../img/Gabinete/g05.png",
        categoria: {
            nombre: "Torres",
            id: "Torres"
        },
        precio: 1000
    },

        // Tarjetas
    {
        id: "Tarjeta-1",
        titulo: "Tarjeta 01",
        imagen: "../img/Tarjetas/T01.png",
        categoria: {
            nombre: "Tarjetas",
            id: "Tarjetas"
        },
        precio: 600
    },
    {
        id: "Tarjeta-2",
        titulo: "Tarjeta 02",
        imagen: "../img/Tarjetas/T02.png",
        categoria: {
            nombre: "Tarjetas",
            id: "Tarjetas"
        },
        precio: 800
    },
    {
        id: "Tarjeta-3",
        titulo: "Tarjeta 03",
        imagen: "../img/Tarjetas/T03.png",
        categoria: {
            nombre: "Tarjetas",
            id: "Tarjetas"
        },
        precio: 900
    },
    {
        id: "Tarjeta-4",
        titulo: "Tarjeta 04",
        imagen: "../img/Tarjetas/T04.png",
        categoria: {
            nombre: "Tarjetas",
            id: "Tarjetas"
        },
        precio: 1200
    },
    {
        id: "Tarjeta-5",
        titulo: "Tarjeta 05",
        imagen: "../img/Tarjetas/T05.png",
        categoria: {
            nombre: "Tarjetas",
            id: "Tarjetas"
        },
        precio: 300
    },
        // Laptos
    {
        id: "Lapto-1",
        titulo: "Lapto 01",
        imagen: "../img/Laptop/L01.png",
        categoria: {
            nombre: "Laptos",
            id: "Laptos"
        },
        precio: 200
    },
    {
        id: "Lapto-2",
        titulo: "Lapto 02",
        imagen: "../img/Laptop/L02.png",
        categoria: {
            nombre: "Laptos",
            id: "Laptos"
        },
        precio: 400
    },
    {
        id: "Lapto-3",
        titulo: "Lapto 03",
        imagen: "../img/Laptop/L03.png",
        categoria: {
            nombre: "Laptos",
            id: "Laptos"
        },
        precio: 1400
    },
    {
        id: "Lapto-4",
        titulo: "Lapto 04",
        imagen: "../img/Laptop/L04.png",
        categoria: {
            nombre: "Laptos",
            id: "Laptos"
        },
        precio: 500
    },
    {
        id: "Lapto-5",
        titulo: "Lapto 05",
        imagen: "../img/Laptop/L05.png",
        categoria: {
            nombre: "Laptos",
            id: "Laptos"
        },
        precio: 600
    },
];

const contenedorProductos = document.querySelector("#contenedor-productos");
const botonesCategorias = document.querySelectorAll(".boton-categoria");
const tituloPrincipal = document.querySelector("#titulo-principal");
let botonesAgregar = document.querySelectorAll(".prodcuto-agregar");
const numerito = document.querySelector("#numerito");

function cagarProductos(productosElegidos) {
    
    contenedorProductos.innerHTML = "";

    productosElegidos.forEach(producto => {
        const div = document.createElement("div");
        div.classList.add("producto");
        div.innerHTML =  `
                        <img class="producto-imagen" src="${producto.imagen}" alt="${producto.titulo}">
                        <div class="producto-detalles">
                            <h3 class="producto-titulo">${producto.titulo}</h3>
                            <p class="producto-precio">$${producto.precio}</p>
                            <button class="producto-agregar" id="${producto.id}">Agregar</button>
                        </div>
                        `;

            contenedorProductos.append(div);         
    }) 
    actualizarBotonesAgregar();

}

cagarProductos(productos);


botonesCategorias.forEach(boton => {
    boton.addEventListener("click", (e) => {
        botonesCategorias.forEach (boton => boton.classList.remove("active"));
        e.currentTarget.classList.add("active");     

        if (e.currentTarget.id != "todos"){
            const productoCategoria = productos.find(producto => producto.categoria.id === e.currentTarget.id);
            tituloPrincipal.innerHTML = productoCategoria.categoria.nombre

            const productosBoton = productos.filter(producto => producto.categoria.id === e.currentTarget.id);
            cagarProductos(productosBoton);
        }else {
            tituloPrincipal.innerHTML= "Todos los productos"
            cagarProductos(productos);
        }

    })
});


function actualizarBotonesAgregar () {
    botonesAgregar = document.querySelectorAll(".producto-agregar");

    botonesAgregar.forEach(boton => {
        boton.addEventListener("click", agregarCarrito);
    });

}

let productosEnCarrito;

let productosEnCarritoLS = localStorage.getItem("productos-en-carrito");

if(productosEnCarritoLS){
    productosEnCarrito = JSON.parse(productosEnCarritoLS);
    actualizarNumerito();
}else {
    productosEnCarrito = [];
}


function agregarCarrito(e){
    const idboton = e.currentTarget.id;
    const productoAgregado = productos.find(producto => producto.id ===idboton);
    if(productosEnCarrito.some(producto => producto.id === idboton)){
        const index = productosEnCarrito.findIndex(prodcuto => prodcuto.id ===idboton);
        productosEnCarrito[index].cantidad++;
    }else{
        productoAgregado.cantidad = 1; 
        productosEnCarrito.push(productoAgregado);

    }

    actualizarNumerito();

    localStorage.setItem("productos-en-carrito",JSON.stringify(productosEnCarrito));
}


function actualizarNumerito() {
    let nuevoNumerito = productosEnCarrito.reduce((acc, producto) => acc + producto.cantidad, 0);
    numerito.innerHTML = nuevoNumerito;
}

