// Commit 1: Conexión
console.log("script.js conectado correctamente");

// Commit 2: Cambiar color del header al hacer scroll
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Commit 3: Botón interactivo
const boton = document.getElementById("btnAccion");
if (boton) {
  boton.addEventListener("click", () => {
    alert("¡Gracias por visitar nuestro sitio!");
  });
}

// Commit 4: Validación de formulario simple
const form = document.getElementById("form-contacto");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();

    if (nombre === "" || email === "") {
      alert("Por favor completa los campos obligatorios.");
      return;
    }

    alert("Formulario enviado correctamente. ¡Gracias!");
    form.reset();
  });
}

// Mostrar año actual
document.getElementById("anio").textContent = new Date().getFullYear();
