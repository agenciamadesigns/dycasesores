/* D&C Asesores Financieros - scripts */
/* Edita aquí los datos de contacto reales */

const CONFIG = {
  empresa: "D&C Asesores Financieros",
  email: "contacto@dcasesores.mx",
  telefono: "+52 55 0000 0000",
  whatsapp: "5255000000000",
  whatsappTxt: "+52 55 0000 0000",
  whatsapp2: "5255111111111",
  whatsapp2Txt: "+52 55 1111 1111",
  ubicacion: "Hermosillo, Sonora, México",
  horario: "Lunes a viernes, 9:00 a 18:00",
  redes: {
    facebook: "https://www.facebook.com/TU-PAGINA",
    instagram: "https://www.instagram.com/TU-USUARIO",
    linkedin: "https://www.linkedin.com/company/TU-EMPRESA",
  },
};

const page = document.body.dataset.page;
const links = [
  ["index.html", "inicio", "Inicio"],
  ["nosotros.html", "nosotros", "Nosotros"],
  ["creditos.html", "creditos", "Créditos"],
];
const tel = CONFIG.telefono.replace(/\s/g, "");

document.getElementById("site-header").innerHTML = `
<a class="skip" href="#main">Saltar al contenido</a>
<div class="topbar"><div class="container">
  <div><a href="mailto:${CONFIG.email}">${CONFIG.email}</a><a href="tel:${tel}">${CONFIG.telefono}</a></div>
  <div class="r">${CONFIG.horario}</div></div></div>
<header class="site-header"><div class="container">
  <a class="logo" href="index.html" aria-label="D&C Asesores Financieros, inicio"><img src="assets/img/logo.png" alt="D&C Asesores Financieros. Expertos en crédito"></a>
  <button class="menu-btn" aria-expanded="false" aria-controls="nav">Menú</button>
  <nav class="nav" id="nav" aria-label="Principal">
    ${links.map((n) => `<a href="${n[0]}" class="${page === n[1] ? "on" : ""}">${n[2]}</a>`).join("")}
    <a class="btn btn-navy" href="contacto.html">Contacto</a>
  </nav></div></header>`;

document.getElementById("site-footer").innerHTML = `
<footer class="site-footer"><div class="container">
  <div class="cols">
    <div><div class="fmark">D&amp;C</div><p style="margin-top:10px"><strong style="color:#fff">Asesores Financieros</strong><br>Expertos en crédito</p>
    <p>Firma especializada en créditos empresariales, PyME e hipotecarios.</p></div>
    <div><h4>Navegación</h4><a href="index.html">Inicio</a><a href="nosotros.html">Nosotros</a><a href="creditos.html">Créditos</a><a href="contacto.html">Contacto</a></div>
    <div><h4>Contacto</h4><a href="mailto:${CONFIG.email}">${CONFIG.email}</a><a href="tel:${tel}">${CONFIG.telefono}</a><a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener">WhatsApp</a><span>${CONFIG.ubicacion}</span></div>
  </div>
  <div class="copy"><span>© ${new Date().getFullYear()} ${CONFIG.empresa}. Todos los derechos reservados.</span><span>Aviso de privacidad</span></div>
</div></footer>`;

/* Datos de contacto en la página de contacto */
/* Enlaces de WhatsApp (dos números) */
document.querySelectorAll("[data-wa]").forEach((a) => {
  const txt = encodeURIComponent(
    "Hola, me gustaría recibir asesoría sobre un financiamiento.",
  );
  a.href = `https://wa.me/${CONFIG[a.dataset.wa]}?text=${txt}`;
});
document.querySelectorAll("[data-social]").forEach((a) => {
  a.href = CONFIG.redes[a.dataset.social] || "#";
});
document
  .querySelectorAll("[data-cfg]")
  .forEach((el) => (el.textContent = CONFIG[el.dataset.cfg]));

/* Menú móvil */
const mb = document.querySelector(".menu-btn"),
  nv = document.getElementById("nav");
mb.addEventListener("click", () => {
  const o = nv.classList.toggle("open");
  mb.setAttribute("aria-expanded", o);
});

/* Filtro de créditos */
document.querySelectorAll(".tab").forEach((t) =>
  t.addEventListener("click", () => {
    document
      .querySelectorAll(".tab")
      .forEach((x) => x.setAttribute("aria-pressed", x === t));
    document
      .querySelectorAll(".credit")
      .forEach(
        (el) =>
          (el.hidden = !(
            t.dataset.cat === "todos" || el.dataset.cat === t.dataset.cat
          )),
      );
  }),
);

/* Formulario: abre el correo del usuario. Para producción, conectar a un servicio de formularios o backend. */
const f = document.getElementById("form");
if (f)
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(f);
    const body = `Nombre: ${d.get("nombre")}\nEmpresa: ${d.get("empresa")}\nTeléfono: ${d.get("tel")}\nTipo de crédito: ${d.get("tipo")}\n\n${d.get("mensaje")}`;
    const m = document.getElementById("msg");
    m.style.display = "block";
    m.textContent =
      "Gracias. Se abrió tu correo con la solicitud lista para enviar.";
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Solicitud de asesoría: " + d.get("nombre"))}&body=${encodeURIComponent(body)}`;
  });
