"use strict";

// La lógica de la tienda vive dentro de iniciar para evitar variables globales.
function iniciar() {
  const productos = [
    {
      id: 1,
      nombre: "Gorra New Era MLB",
      categoria: "Béisbol",
      precio: 1500,
      stock: 7,
      color: "#263a52",
      luz: "#607b9f",
      sombra: "#152338",
      logo: "NY",
      suave: "#c7d3e2"
    },
    {
      id: 2,
      nombre: "Gorra New Era NFL",
      categoria: "Fútbol americano",
      precio: 2000,
      stock: 5,
      color: "#304633",
      luz: "#64865f",
      sombra: "#1a2a1d",
      logo: "NFL",
      suave: "#cbd8c4"
    },
    {
      id: 3,
      nombre: "Gorra New Era NBA",
      categoria: "Básquetbol",
      precio: 1800,
      stock: 10,
      color: "#392b48",
      luz: "#79618c",
      sombra: "#241b2e",
      logo: "NBA",
      suave: "#d7cce0"
    },
    {
      id: 4,
      nombre: "Gorra Mitchell & Ness NBA Retro",
      categoria: "Básquetbol",
      precio: 2500,
      stock: 9,
      color: "#77362f",
      luz: "#b26b5e",
      sombra: "#47201d",
      logo: "M&N",
      suave: "#e4c7bc"
    },
    {
      id: 5,
      nombre: "Gorra Adidas Formula 1",
      categoria: "Automovilismo",
      precio: 2000,
      stock: 6,
      color: "#762c2b",
      luz: "#b8534e",
      sombra: "#481a1a",
      logo: "F1",
      suave: "#e5c6c3"
    },
    {
      id: 6,
      nombre: "Gorra Adidas Real Madrid",
      categoria: "Fútbol",
      precio: 1500,
      stock: 8,
      color: "#333c4d",
      luz: "#69788e",
      sombra: "#202633",
      logo: "RM",
      suave: "#cbd2dd"
    },
    {
      id: 7,
      nombre: "Gorra Nike Barcelona",
      categoria: "Fútbol",
      precio: 1200,
      stock: 4,
      color: "#283b60",
      luz: "#6178a8",
      sombra: "#17233b",
      logo: "FCB",
      suave: "#c8d2e3"
    },
    {
      id: 8,
      nombre: "Gorra deportiva negra",
      categoria: "Deportiva",
      precio: 500,
      stock: 12,
      color: "#252927",
      luz: "#585e59",
      sombra: "#101311",
      logo: "✦",
      suave: "#d2d3cd"
    }
  ];

  const carrito = [];
  const codigosUsados = [];
  //Guarda referencias de los elementos HTML para cada vez que los necesite.
  const elementos = {
    catalogo: document.querySelector("#rejilla-productos"),
    busqueda: document.querySelector("#busqueda"),
    categoria: document.querySelector("#categoria"),
    resultados: document.querySelector("#cantidad-resultados"),
    sinResultados: document.querySelector("#sin-resultados"),
    lineasCarrito: document.querySelector("#lineas-carrito"),
    mensajeCarrito: document.querySelector("#mensaje-carrito"),
    mensajeCupon: document.querySelector("#mensaje-cupon"),
    codigoCupon: document.querySelector("#codigo-cupon"),
    total: document.querySelector("#total"),
    detalleDescuento: document.querySelector("#detalle-descuento"),
    contador: document.querySelector("#contador"),
    unidades: document.querySelector("#unidades"),
    mensajePedido: document.querySelector("#mensaje-pedido"),
    resumen: document.querySelector("#resumen"),
    ultimoCodigo: document.querySelector("#ultimo-codigo")
  };

  // Devuelve un formateador de dinero para la moneda mexicana sin decimales.
  const formatoDinero = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0
  });
  let porcentajeDescuento = 0;

  // Devuelve los productos que coinciden con la búsqueda y la categoría.
  function filtrarProductos(lista, texto, categoria = "todas") {
    const busqueda = texto.trim().toLowerCase();
    return lista.filter((producto) => {
      const coincideTexto = producto.nombre.toLowerCase().includes(busqueda)
        || producto.categoria.toLowerCase().includes(busqueda);
      return coincideTexto && (categoria === "todas" || producto.categoria === categoria);
    });
  }

  function calcularTotal(lineas, descuento = 0) {
    const subtotal = lineas.reduce((suma, linea) => {
      return suma + linea.producto.precio * linea.cantidad;
    }, 0);
    return subtotal * (1 - descuento / 100);
  }

  function descuentoPorCupon(codigo) {
    switch (codigo.trim().toUpperCase()) {
      case "VISERA10": return 10;
      case "ESTILO15": return 15;
      case "GOL20": return 20;
      default: return 0;
    }
  }

  // Crea los botones quitar, aregar y quitar.
  function crearBoton(accion, texto) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.dataset.accion = accion;
    boton.textContent = texto;
    return boton;
  }

  // Crea una tarjeta de producto usando nodos del DOM.
  function crearTarjeta(producto) {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("tarjeta");
    tarjeta.dataset.id = producto.id;

    const escena = document.createElement("div");
    escena.classList.add("imagen-gorra");
    escena.style.setProperty("--suave", producto.suave);
    const etiquetaStock = document.createElement("span");
    etiquetaStock.classList.add("stock-tag");
    etiquetaStock.textContent = producto.stock + " disponibles";

    const dibujoGorra = document.createElement("div");
    dibujoGorra.classList.add("dibujo-gorra");
    dibujoGorra.style.setProperty("--color", producto.color);
    dibujoGorra.style.setProperty("--luz", producto.luz);
    dibujoGorra.style.setProperty("--sombra", producto.sombra);
    const logo = document.createElement("span");
    logo.classList.add("emblema");
    logo.textContent = producto.logo;
    dibujoGorra.append(logo);
    escena.append(etiquetaStock, dibujoGorra);

    const detalle = document.createElement("div");
    detalle.classList.add("detalle");
    const categoria = document.createElement("p");
    categoria.classList.add("tipo");
    categoria.textContent = producto.categoria;
    const nombre = document.createElement("h3");
    nombre.textContent = producto.nombre;
    const precio = document.createElement("strong");
    precio.classList.add("precio");
    precio.textContent = formatoDinero.format(producto.precio);
    const stock = document.createElement("p");
    stock.classList.add("stock");
    stock.textContent = "Quedan " + producto.stock + " en existencia";

    const acciones = document.createElement("div");
    acciones.classList.add("acciones");
    const agregar = crearBoton("agregar", "Agregar");
    agregar.disabled = producto.stock === 0;
    acciones.append(agregar, crearBoton("quitar", "Quitar"));
    detalle.append(categoria, nombre, precio, stock, acciones);
    tarjeta.append(escena, detalle);
    return tarjeta;
  }

  // Dibuja en pantalla los productos que recibe, y el mensaje de "no existe".
  function mostrarProductos(lista) {
    const fragmento = document.createDocumentFragment();
    lista.forEach((producto) => fragmento.append(crearTarjeta(producto)));
    elementos.catalogo.replaceChildren(fragmento);
    elementos.sinResultados.hidden = lista.length > 0;
    elementos.sinResultados.textContent = lista.length > 0
      ? ""
      : "No encontramos gorras. Prueba otra búsqueda o categoría.";
    elementos.resultados.textContent = lista.length + " productos";
  }
// Vuelve a dibujar las tarjetas de productos según lo que haya en la búsqueda y en el menú de categoría. Lee ambos valores, se los pasa a filtrarProductos y muestra el resultado con mostrarProductos.
  function actualizarCatalogo() {
    const encontrados = filtrarProductos(
      productos,
      elementos.busqueda.value,
      elementos.categoria.value
    );
    mostrarProductos(encontrados);
  }

  function mostrarMensaje(elemento, texto, tipo) {
    elemento.textContent = texto;
    elemento.classList.remove("error", "ok");
    if (tipo) elemento.classList.add(tipo);
  }

// Construye una fila del carrito con createElement
  function crearLineaCarrito(linea) {
    const fila = document.createElement("div");
    fila.classList.add("linea");
    fila.dataset.id = linea.producto.id;
    const informacion = document.createElement("div");
    const nombre = document.createElement("strong");
    nombre.textContent = linea.producto.nombre;
    const cantidad = document.createElement("small");
    cantidad.textContent = linea.cantidad + " × " + formatoDinero.format(linea.producto.precio);
    informacion.append(nombre, cantidad);
    const subtotal = document.createElement("span");
    subtotal.classList.add("sub");
    subtotal.textContent = formatoDinero.format(linea.producto.precio * linea.cantidad);
    fila.append(informacion, subtotal, crearBoton("quitar", "Quitar"));
    return fila;
  }

//Recorre los productos del arreglo carrito, suma las unidades y crea una fila por cada uno, usando un DocumentFragment. Si no hay unidades, muestra "Tu carrito está vacío"
  function actualizarCarrito() {
    const fragmento = document.createDocumentFragment();
    let totalUnidades = 0;
    carrito.forEach((linea) => {
      totalUnidades += linea.cantidad;
      fragmento.append(crearLineaCarrito(linea));
    });
    if (totalUnidades === 0) {
      const aviso = document.createElement("p");
      aviso.textContent = "Tu carrito está vacío. Agrega una gorra para comenzar.";
      fragmento.append(aviso);
    }

    elementos.lineasCarrito.replaceChildren(fragmento);
    elementos.total.textContent = formatoDinero.format(
      calcularTotal(carrito, porcentajeDescuento)
    );
    elementos.contador.textContent = totalUnidades;
    elementos.unidades.textContent = totalUnidades + " artículos";
    elementos.detalleDescuento.hidden = porcentajeDescuento === 0;
    elementos.detalleDescuento.textContent = porcentajeDescuento > 0
      ? "Descuento aplicado: " + porcentajeDescuento + "%"
      : "";
  }

  function cambiarCarrito(id, accion) {
    const producto = productos.find((item) => item.id === id);
    const linea = carrito.find((item) => item.producto.id === id);

    if (accion === "agregar") {
      if (linea && linea.cantidad >= producto.stock) {
        mostrarMensaje(
          elementos.mensajeCarrito,
          "No puedes agregar más: solo hay " + producto.stock + " unidades.",
          "error"
        );
        return;
      }
      if (linea) linea.cantidad += 1;
      else carrito.push({ producto, cantidad: 1 });
      mostrarMensaje(elementos.mensajeCarrito, producto.nombre + " se agregó al carrito.", "ok");
    } else if (linea) {
      if (linea.cantidad === 1) carrito.splice(carrito.indexOf(linea), 1);
      else linea.cantidad -= 1;
      mostrarMensaje(elementos.mensajeCarrito, "Se quitó una unidad de " + producto.nombre + ".", "ok");
      if (carrito.length === 0) porcentajeDescuento = 0;
    } else {
      mostrarMensaje(elementos.mensajeCarrito, "Esa gorra todavía no está en el carrito.", "error");
      return;
    }

    actualizarCarrito();
    actualizarCatalogo();
  }

  // Un único listener delegado,checa todos los clicks que hace la página y verifica que tipo de acción o no ejecuto .Se conecta con la ultima función conectarEventos. 
  function manejarClick(evento) {
    const boton = evento.target.closest("button[data-accion]");
    if (!boton) return;
    const fila = boton.closest("[data-id]");
    if (!fila) return;
    if (boton.dataset.accion === "quitar" && fila.classList.contains("linea")) {
      fila.remove();
    }
    cambiarCarrito(Number(fila.dataset.id), boton.dataset.accion);
  }

  function aplicarCupon() {
    const codigo = elementos.codigoCupon.value.trim().toUpperCase();
    const descuento = descuentoPorCupon(codigo);
    if (!codigo || descuento === 0) {
      porcentajeDescuento = 0;
      mostrarMensaje(elementos.mensajeCupon, "Cupón vacío o no válido. Revisa el código.", "error");
    } else {
      porcentajeDescuento = descuento;
      mostrarMensaje(
        elementos.mensajeCupon,
        "¡Cupón " + codigo + " aplicado! Ahorras " + descuento + "%.",
        "ok"
      );
    }
    actualizarCarrito();
  }

  function generarCodigoPedido() {
    let codigo;
    let numero;
    do {
      numero = Math.floor(Math.random() * 10000);
      codigo = "PED-" + String(numero).padStart(4, "0");
    } while (codigosUsados.includes(codigo));
    codigosUsados.push(codigo);
    return codigo;
  }

  function crearResumen(lineas) {
    const categorias = [...new Set(lineas.map((linea) => linea.producto.categoria))];
    const fragmento = document.createDocumentFragment();
    categorias.forEach((categoria) => {
      let unidades = 0;
      let subtotal = 0;
      lineas.forEach((linea) => {
        if (linea.producto.categoria === categoria) {
          unidades += linea.cantidad;
          subtotal += linea.producto.precio * linea.cantidad;
        }
      });

      const fila = document.createElement("tr");
      [categoria, String(unidades), formatoDinero.format(subtotal)].forEach((valor) => {
        const celda = document.createElement("td");
        celda.textContent = valor;
        fila.append(celda);
      });
      fragmento.append(fila);
    });
    elementos.resumen.replaceChildren(fragmento);
  }

  function vaciarCarrito() {
    while (carrito.length > 0) carrito.pop();
    porcentajeDescuento = 0;
    elementos.codigoCupon.value = "";
    actualizarCarrito();
  }

  function finalizarPedido() {
    if (carrito.length === 0) {
      mostrarMensaje(
        elementos.mensajePedido,
        "Agrega al menos una gorra antes de finalizar.",
        "error"
      );
      return;
    }

    const compra = carrito.map((linea) => ({
      producto: linea.producto,
      cantidad: linea.cantidad
    }));
    const codigo = generarCodigoPedido();
    const total = formatoDinero.format(calcularTotal(compra, porcentajeDescuento));
    crearResumen(compra);
    elementos.ultimoCodigo.textContent = codigo;
    mostrarMensaje(
      elementos.mensajePedido,
      "¡Pedido confirmado! Código " + codigo + ". Total: " + total + ".",
      "ok"
    );
    mostrarMensaje(elementos.mensajeCarrito, "", "");
    mostrarMensaje(elementos.mensajeCupon, "", "");
    vaciarCarrito();
    actualizarCatalogo();
  }

  function llenarCategorias() {
    const categorias = [...new Set(productos.map((producto) => producto.categoria))];
    categorias.forEach((categoria) => {
      const opcion = document.createElement("option");
      opcion.value = categoria;
      opcion.textContent = categoria;
      elementos.categoria.append(opcion);
    });
  }

  function conectarEventos() {
    elementos.busqueda.addEventListener("input", actualizarCatalogo);
    elementos.categoria.addEventListener("change", actualizarCatalogo);
    document.addEventListener("click", manejarClick);
    document.querySelector("#aplicar-cupon").addEventListener("click", aplicarCupon);
    elementos.codigoCupon.addEventListener("keydown", (evento) => {
      if (evento.key === "Enter") aplicarCupon();
    });
    document.querySelector("#finalizar").addEventListener("click", finalizarPedido);
  }

  llenarCategorias();
  conectarEventos();
  mostrarProductos(productos);
  actualizarCarrito();
}

iniciar();

/* document.querySelector Es un método que busca en la página el primer elemento HTML que coincida con un selector CSS 
y te lo devuelve para poder usarlo en JavaScript. Si no encuentra nada, devuelve null.Además aquí se guarda los elementos para solo buscar una vez.

classList es una propiedad que devuelve una colección de las clases CSS de un elemento HTML.

Pop sirve para eliminar el último elemento de un array y devolver ese valor. 
Math.floor() redondea hacia abajo al entero más próximo.
Un DocumentFragment en JavaScript es un contenedor ligero en memoria que sirve para agrupar varios nodos del DOM y insertarlos en la página de una sola vez.
El método reduce() en JavaScript recorre un array de izquierda a derecha y combina todos sus elementos para devolver un único valor 
(como un número, un string, un objeto o un nuevo array). No modifica el array original.
*/