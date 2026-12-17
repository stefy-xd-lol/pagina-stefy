// Cada fila contiene nombre, categoría, descripción y ficha técnica simulada.
const productos = [
  [
    "Termotanques solares",
    "Agua caliente",
    "Almacená agua caliente para las duchas de toda la familia.",
    "200 litros · 20 tubos de vacío · Tanque aislado",
  ],
  [
    "Paneles solares",
    "Electricidad",
    "Convertí la luz del sol en electricidad para tu hogar.",
    "550 W por panel · Celdas monocristalinas · Marco de aluminio",
  ],
  [
    "Baterías solares",
    "Electricidad",
    "Guardá energía durante el día para usarla de noche.",
    "Litio LiFePO₄ · 12,8 V · 100 Ah",
  ],
  [
    "Inversores solares",
    "Electricidad",
    "Transformá la corriente continua en alterna para tus electrodomésticos.",
    "Híbrido · 5 kW · Salida de 220 V",
  ],
  [
    "Kits de energía solar",
    "Electricidad",
    "Generá energía en tu cabaña con un conjunto de equipos compatibles.",
    "2 paneles de 450 W · Inversor de 1 kW · Batería de 24 V y cableado",
  ],
  [
    "Reflectores solares",
    "Iluminación",
    "Iluminá patios y entradas sin cableado a la red.",
    "LED · Sensor de luz · Panel orientable · Protección IP65",
  ],
  [
    "Calefones solares",
    "Agua caliente",
    "Calentá agua con un colector plano para la cocina o el baño.",
    "120 litros · Colector de placa plana · Circuito cerrado",
  ],
  [
    "Bombas de agua solares",
    "Bombeo",
    "Extraé agua de un pozo para regar o llenar un tanque.",
    "Bomba sumergible · 48 V · 400 W · Controlador solar",
  ],
];
const buscar = (selector) => document.querySelector(selector);
const filtro = buscar("select");
const ficha = buscar("dialog");
const consulta = buscar("textarea");

function mostrarProductos() {
  const lista = buscar("#lista");
  lista.replaceChildren();
  productos.forEach(([nombre, categoria, descripcion, datos], i) => {
    if (filtro.selectedIndex && filtro.value !== categoria) return;
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";
    tarjeta.innerHTML = `<img loading="lazy" src="recursos/p${i}.webp" alt="${nombre}"><h3>${nombre}</h3><p>${descripcion}</p><button aria-label="Más información sobre ${nombre}">Más información</button>`;
    tarjeta.querySelector("button").onclick = () => {
      ficha.querySelector("img").src = tarjeta.querySelector("img").src;
      buscar("#nombre").textContent = nombre;
      ficha.querySelector("p").textContent = descripcion;
      ficha.querySelector("strong").textContent = datos;
      ficha.showModal();
    };
    lista.append(tarjeta);
  });
}
filtro.onchange = mostrarProductos;
mostrarProductos();
buscar("#cerrar").onclick = () => ficha.close();
buscar("#consultar").onclick = () => {
  ficha.close();
  consulta.value =
    "Me interesa recibir información sobre " +
    buscar("#nombre").textContent.toLowerCase() +
    ".";
  location.hash = "contacto";
  buscar("#contacto").scrollIntoView();
};

// Navegación fija e indicador de la sección que se está leyendo.
const menu = buscar("nav");
function abrirMenu(estado) {
  menu.classList.toggle("visible", estado);
  buscar("#abrir").setAttribute("aria-expanded", estado);
}
buscar("#abrir").onclick = () => abrirMenu(!menu.classList.contains("visible"));
document.addEventListener("click", (e) => {
  if (!e.target.closest("#abrir")) abrirMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") abrirMenu(false);
});
function marcarSeccion() {
  const actual = [...document.querySelectorAll("main section")]
    .filter((s) => s.getBoundingClientRect().top <= 110)
    .pop();
  menu
    .querySelectorAll("a")
    .forEach((a) => a.classList.toggle("activo", a.hash === "#" + actual?.id));
}
window.addEventListener("scroll", marcarSeccion);
marcarSeccion();

// El carrusel cambia solamente cuando lo solicita el visitante.
const fotos = ["portada", "parque", "red"];
let indice = 0;
function cambiarFoto(n) {
  indice = (n + fotos.length) % fotos.length;
  buscar("#inicio").style.backgroundImage =
    `linear-gradient(90deg,#031833ed,#031a3788 48%,#031a3711 80%),url(recursos/${fotos[indice]}.webp)`;
  document
    .querySelectorAll("#puntos button")
    .forEach((b, i) => b.classList.toggle("actual", i === indice));
}
fotos.forEach((foto, i) => {
  const punto = document.createElement("button");
  punto.setAttribute("aria-label", "Imagen " + (i + 1));
  if (!i) punto.className = "actual";
  punto.onclick = () => cambiarFoto(i);
  buscar("#puntos").append(punto);
});
const flechas = document.querySelectorAll(".controles div:last-child button");
flechas[0].onclick = () => cambiarFoto(indice - 1);
flechas[1].onclick = () => cambiarFoto(indice + 1);

// WhatsApp usa el número internacional sin espacios ni signo más.
const formulario = buscar("form");
const telefono = buscar("[type=tel]");
formulario.oninput = () => {
  telefono.setCustomValidity(
    telefono.value.replace(/\D/g, "").length < 7
      ? "Ingresá al menos siete dígitos."
      : "",
  );
  consulta.setCustomValidity(
    consulta.value.trim() ? "" : "Escribí una consulta.",
  );
};
function abrirWhatsApp(mensaje) {
  const destino = "5493543200347";
  const enlace = "https://wa.me/" + destino + "?text=" + encodeURIComponent(mensaje);
  window.open(enlace, "_blank", "noopener,noreferrer");
}

formulario.onsubmit = (evento) => {
  evento.preventDefault();
  const mensaje = [
    "¡Hola, SolarStef!",
    "Nombre: " + formulario.querySelector("input").value.trim(),
    "Correo: " + buscar("[type=email]").value.trim(),
    "Teléfono: " + telefono.value.trim(),
    "Consulta: " + consulta.value.trim(),
  ].join("\n");
  abrirWhatsApp(mensaje);
};

buscar("#wsp").onclick = () => {
  abrirWhatsApp(consulta.value.trim() || "¡Hola, SolarStef! Quisiera hacer una consulta.");
};
