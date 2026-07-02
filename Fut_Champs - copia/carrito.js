    function agregarAlCarrito(nombre, precio, imagen) {
        var productoExistente = carrito.find(function(producto) {
            return producto.nombre === nombre;
        });

        if (productoExistente) {
            productoExistente.cantidad++;
        } else {
            carrito.push({nombre: nombre, precio: parseFloat(precio), imagen: imagen, cantidad: 1});
        }
        
        mostrarCarrito();
    }

    function eliminarDelCarrito(nombre) {
        var producto = carrito.find(function(producto) {
            return producto.nombre === nombre;
        });

        if (producto.cantidad > 1) {
            producto.cantidad--;
        } else {
            carrito = carrito.filter(function(producto) {
                return producto.nombre !== nombre;
            });
        }
        
        mostrarCarrito();
    }


    function mostrarCarrito() {
        var carritoElement = document.getElementById("carrito");
        var totalElement = document.getElementById("totalAmount");
        var total = 0;

        carritoElement.innerHTML = ""; 

        carrito.forEach(function(producto) {
            var productoHTML = document.createElement("div");
            productoHTML.classList.add("col", "producto"); 
            productoHTML.innerHTML = `
                <div>
                    <img src="${producto.imagen}" alt="${producto.nombre}" style="max-width: 100px;">
                    ${producto.nombre} - $${producto.precio.toFixed(2)} (Cantidad: ${producto.cantidad})
                    <button class="btn btn-outline-dark btn-sm me-2" onclick="agregarCantidad('${producto.nombre}')">+</button>
                    <button class="btn btn-outline-dark btn-sm" onclick="eliminarDelCarrito('${producto.nombre}')">-</button>
                </div>
            `;
            carritoElement.appendChild(productoHTML);
            total += producto.precio * producto.cantidad;
        });

        totalElement.textContent = total.toFixed(2);
    }

    function agregarCantidad(nombre) {
        var producto = carrito.find(function(producto) {
            return producto.nombre === nombre;
        });

        if (producto) {
            producto.cantidad++;
            mostrarCarrito();
        }
    }


    function pagar() {
        document.getElementById("mensajeExito").style.display = "block";

        setTimeout(function() {
            document.getElementById("mensajeExito").style.display = "none";

            var productos = document.querySelectorAll(".producto");
            productos.forEach(function(producto, index) {
                setTimeout(function() {
                    producto.classList.add("oculto");
                }, index * 2000); 
            });

            setTimeout(function() {
                carrito = [];
                mostrarCarrito(); 
            }, productos.length * 2000 + 2000); 
        }, 3000); 
    }

    var carrito = [];

    var botonesComprar = document.querySelectorAll(".btn-primary");
    botonesComprar.forEach(function(boton) {
        boton.addEventListener("click", function() {
            var cardBody = this.parentElement;
            var nombre = cardBody.querySelector(".card-title").textContent;
            var precio = cardBody.querySelector(".card-text").textContent.replace("Precio: $", "").trim();
            var imagen = cardBody.parentElement.querySelector(".card-img-top").getAttribute("src");
            agregarAlCarrito(nombre, precio, imagen);
        });
    });