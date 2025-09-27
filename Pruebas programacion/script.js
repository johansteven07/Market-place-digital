// ========================
// BUSCADOR
// ========================
const searchInput = document.getElementById("search");
const productosSection = document.getElementById("productos");

searchInput.addEventListener("keyup", () => {
  let filtro = searchInput.value.toLowerCase();
  const productos = document.querySelectorAll(".card");
  productos.forEach(prod => {
    let nombre = prod.querySelector("h3").textContent.toLowerCase();
    prod.style.display = nombre.includes(filtro) ? "block" : "none";
  });
});

// ========================
// CARRITO
// ========================
const listaCarrito = document.getElementById("lista-carrito");
const total = document.getElementById("total");
const btnVaciar = document.getElementById("vaciar-carrito");

let carrito = [];
let totalPrecio = 0;

function actualizarCarrito() {
  listaCarrito.innerHTML = "";

  carrito.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `${item.nombre} - $${item.precio}`;

    // Botón eliminar individual
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "❌";
    btnEliminar.style.marginLeft = "10px";
    btnEliminar.style.background = "red";
    btnEliminar.style.color = "white";
    btnEliminar.style.border = "none";
    btnEliminar.style.cursor = "pointer";

    btnEliminar.addEventListener("click", () => {
      totalPrecio -= item.precio;
      carrito.splice(index, 1);
      actualizarCarrito();
    });

    li.appendChild(btnEliminar);
    listaCarrito.appendChild(li);
  });

  total.textContent = `$${totalPrecio}`;
}

function agregarAlCarrito(nombre, precio) {
  carrito.push({ nombre, precio });
  totalPrecio += precio;
  actualizarCarrito();
}

// Evento para botones del carrito y eliminar producto
productosSection.addEventListener("click", e => {
  if (e.target.classList.contains("btn-carrito")) {
    const card = e.target.parentElement;
    const nombre = card.querySelector("h3").textContent;
    const precio = parseFloat(card.querySelector("p").textContent.replace("$", ""));
    agregarAlCarrito(nombre, precio);
  }

  if (e.target.classList.contains("btn-eliminar")) {
    e.target.parentElement.remove(); // eliminar el producto del marketplace
  }
});

// Vaciar todo el carrito
btnVaciar.addEventListener("click", () => {
  carrito = [];
  totalPrecio = 0;
  actualizarCarrito();
});

// ========================
// PUBLICAR PRODUCTOS
// ========================
const form = document.getElementById("form-producto");

form.addEventListener("submit", e => {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const precio = parseFloat(document.getElementById("precio").value);
  const imagen = document.getElementById("imagen").value || "img/default.jpg";

  // Crear tarjeta del nuevo producto
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <img src="${imagen}" alt="${nombre}">
    <h3>${nombre}</h3>
    <p>$${precio}</p>
    <button class="btn-carrito">Agregar al carrito</button>
    <button class="btn-eliminar">❌ Eliminar</button>
  `;

  productosSection.appendChild(card);

  form.reset();
});




