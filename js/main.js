/* =========================================================
   Perfil laboral - interacciones
   ========================================================= */

/* ---------- 1. Efecto de escritura en el hero ---------- */
const roles = ["desarrollador web", "programador de software", "analista de sistemas"];
const typed = document.getElementById("typed");
let rolIndex = 0;
let letraIndex = 0;
let borrando = false;

function escribir() {
  const rol = roles[rolIndex];
  typed.textContent = rol.substring(0, letraIndex);

  if (!borrando && letraIndex < rol.length) {
    letraIndex++;
    setTimeout(escribir, 90);
  } else if (!borrando) {
    borrando = true;
    setTimeout(escribir, 1400);
  } else if (letraIndex > 0) {
    letraIndex--;
    setTimeout(escribir, 45);
  } else {
    borrando = false;
    rolIndex = (rolIndex + 1) % roles.length;
    setTimeout(escribir, 300);
  }
}
escribir();

/* ---------- 2. Modo claro / oscuro (se recuerda al volver) ---------- */
const html = document.documentElement;
const btnTema = document.getElementById("btnTema");

function aplicarTema(tema) {
  html.setAttribute("data-bs-theme", tema);
  btnTema.innerHTML = tema === "dark"
    ? '<i class="bi bi-sun-fill"></i>'
    : '<i class="bi bi-moon-stars-fill"></i>';
}

let temaGuardado = null;
try { temaGuardado = localStorage.getItem("tema"); } catch (e) { /* sin almacenamiento */ }
aplicarTema(temaGuardado || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

btnTema.addEventListener("click", () => {
  const nuevo = html.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
  aplicarTema(nuevo);
  try { localStorage.setItem("tema", nuevo); } catch (e) { /* sin almacenamiento */ }
});

/* ---------- 3. Animaciones al llegar a cada sección ---------- */
// Barras de habilidades
const barras = document.querySelectorAll(".progress-bar");
function llenarBarras() {
  barras.forEach((b) => { b.style.width = b.dataset.nivel + "%"; });
}

// Contadores
function animarContador(el) {
  const meta = Number(el.dataset.meta);
  let actual = 0;
  const paso = setInterval(() => {
    actual++;
    el.textContent = actual;
    if (actual >= meta) clearInterval(paso);
  }, 250);
}

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (!entrada.isIntersecting) return;
    if (entrada.target.id === "habilidades") llenarBarras();
    if (entrada.target.id === "sobre-mi") document.querySelectorAll(".contador").forEach(animarContador);
    observador.unobserve(entrada.target);
  });
}, { threshold: 0.3 });

observador.observe(document.getElementById("habilidades"));
observador.observe(document.getElementById("sobre-mi"));

/* ---------- 4. Filtro de habilidades ---------- */
const botonesFiltro = document.querySelectorAll("[data-filtro]");
const habilidades = document.querySelectorAll(".habilidad");

botonesFiltro.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesFiltro.forEach((b) => b.classList.remove("active"));
    boton.classList.add("active");
    const filtro = boton.dataset.filtro;
    habilidades.forEach((h) => {
      h.classList.toggle("oculta", filtro !== "todas" && h.dataset.tipo !== filtro);
    });
  });
});

/* ---------- 5. Modal de proyectos ---------- */
const modalProyecto = document.getElementById("modalProyecto");
modalProyecto.addEventListener("show.bs.modal", (evento) => {
  const boton = evento.relatedTarget;
  document.getElementById("modalTitulo").textContent = boton.dataset.titulo;
  document.getElementById("modalDetalle").textContent = boton.dataset.detalle;

  const contenedor = document.getElementById("modalTec");
  contenedor.innerHTML = "";
  boton.dataset.tec.split(",").forEach((tec) => {
    const etiqueta = document.createElement("span");
    etiqueta.className = "badge text-bg-secondary";
    etiqueta.textContent = tec.trim();
    contenedor.appendChild(etiqueta);
  });
});

/* ---------- 6. Formulario: contador de letras y validación ---------- */
const formulario = document.getElementById("formContacto");
const mensaje = document.getElementById("mensaje");
const conteo = document.getElementById("conteo");

mensaje.addEventListener("input", () => { conteo.textContent = mensaje.value.length; });

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (!formulario.checkValidity()) {
    formulario.classList.add("was-validated");
    return;
  }
  // Aquí iría el envío real a un servidor; por ahora solo mostramos el aviso.
  bootstrap.Toast.getOrCreateInstance(document.getElementById("toastEnviado")).show();
  formulario.reset();
  formulario.classList.remove("was-validated");
  conteo.textContent = "0";
});

/* ---------- 7. Botón volver arriba ---------- */
const btnArriba = document.getElementById("btnArriba");
window.addEventListener("scroll", () => {
  btnArriba.classList.toggle("visible", window.scrollY > 400);
});
btnArriba.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---------- 8. Año del pie de página ---------- */
document.getElementById("anio").textContent = new Date().getFullYear();
