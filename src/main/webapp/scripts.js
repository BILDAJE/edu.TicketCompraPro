class Producto {
    constructor(nombre, coste) {
        this.nombre = nombre;
        this.cantidad = 1;
        this.coste = coste;
    }

    aumentarCantidad() {
        this.cantidad = this.cantidad + 1;
    }

    obtenerTotal() {
        return this.cantidad * this.coste;
    }
}

class Carrito {
    constructor() {
        this.id = Math.trunc(Math.random() * 500) + 1;
        this.productos = [];
    }

    agregarProducto(nombre, coste) {
        let existe = false;

        for (let p of this.productos) {
            if (p.nombre === nombre) {
                p.aumentarCantidad();
                existe = true;
            }
        }

        if (existe === false) {
            let nuevo = new Producto(nombre, coste);
            this.productos.push(nuevo);
        }

        this.guardarEnMemoria();
        this.escribirCarrito();
    }

    calcularTotal() {
        let total = 0;

        for (let p of this.productos) {
            total = total + p.obtenerTotal();
        }

        return total;
    }

    escribirCarrito() {
        let tbody = document.getElementById("tbodyTicket");
        tbody.innerHTML = "";

        for (let p of this.productos) {
            tbody.innerHTML +=
                "<tr>" +
                "<td>" + p.nombre + "</td>" +
                "<td>" + p.cantidad + "</td>" +
                "<td>" + p.obtenerTotal().toFixed(2) + " €</td>" +
                "</tr>";
        }

        document.getElementById("totalFinal").innerHTML =
            this.calcularTotal().toFixed(2) + " €";
    }

    guardarEnMemoria() {
        localStorage.setItem("carrito", JSON.stringify(this.productos));
    }

    cargarDeMemoria() {
        let texto = localStorage.getItem("carrito");

        if (texto != null) {
            let datos = JSON.parse(texto);
            this.productos = [];

            for (let d of datos) {
                let p = new Producto(d.nombre, d.coste);
                p.cantidad = d.cantidad;
                this.productos.push(p);
            }

            this.escribirCarrito();
        }
    }
}

let miCarrito = new Carrito();
miCarrito.cargarDeMemoria();


let datosProductos = [
    ["Lechuga", 1.20],
    ["Zanahoria", 1.50],
    ["Cebolla", 1.10],
    ["Pimiento", 2.30],
    ["Manzana", 1.80],
    ["Pera", 1.70],
    ["Plátano", 2.10],
    ["Naranja", 2.00]
];


let botones = [
    document.getElementById("btn1"),
    document.getElementById("btn2"),
    document.getElementById("btn3"),
    document.getElementById("btn4"),
    document.getElementById("btn5"),
    document.getElementById("btn6"),
    document.getElementById("btn7"),
    document.getElementById("btn8")
];


for (let i = 0; i < botones.length; i++) {
    botones[i].dataset.nombre = datosProductos[i][0];
    botones[i].dataset.coste = datosProductos[i][1];
}


for (let i = 0; i < botones.length; i++) {
    botones[i].addEventListener("click", function(e) {
        let nombre = e.target.dataset.nombre;
        let coste = Number(e.target.dataset.coste);

        miCarrito.agregarProducto(nombre, coste);
    });
}