// Rellena el nombre y el contacto desde config.js. Sin dependencias.
(function () {
  var c = window.LANDING || {};
  var nombre = c.nombre || "la plataforma";
  document.querySelectorAll("[data-nombre]").forEach(function (el) { el.textContent = nombre; });
  document.querySelectorAll("[data-inicial]").forEach(function (el) { el.textContent = nombre.charAt(0).toUpperCase(); });
  document.title = nombre + " · Gestión de permisos en Chile";
  var anio = document.querySelector("[data-anio]"); if (anio) anio.textContent = new Date().getFullYear();

  var correo = c.contactoCorreo;
  var caja = document.getElementById("contacto-dato");
  if (caja) {
    if (correo) {
      var a = document.createElement("a"); a.href = "mailto:" + correo; a.textContent = correo;
      caja.textContent = "Escríbenos a "; caja.appendChild(a);
      var p = document.getElementById("contacto-prov"); if (p) p.hidden = true;
    } else {
      caja.textContent = "Escríbenos a [por definir]";
    }
  }
})();

// Animación de entrada (se omite con prefers-reduced-motion) y pestañas del agente.
(function () {
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var els = document.querySelectorAll(".rv");
  if (reduce || !("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); }
  else {
    var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }); }, { threshold: .12, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  document.querySelectorAll(".consola").forEach(function (box) {
    var tabs = Array.prototype.slice.call(box.querySelectorAll("[role=tab]"));
    function ir(t, foco) {
      tabs.forEach(function (b) {
        var on = b === t; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1;
        document.getElementById(b.getAttribute("aria-controls")).hidden = !on;
      });
      if (foco) t.focus();
    }
    tabs.forEach(function (b, i) {
      b.addEventListener("click", function () { ir(b); });
      b.addEventListener("keydown", function (e) {
        var j = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : null;
        if (j === null) return; e.preventDefault(); ir(tabs[(j + tabs.length) % tabs.length], true);
      });
    });
  });
})();
