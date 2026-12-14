/* Peluking — interacciones mínimas */
(function () {
  "use strict";

  var head = document.getElementById("siteHead");
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("primaryNav");
  var year = document.getElementById("year");

  if (year) year.textContent = String(new Date().getFullYear());

  /* preloader: mínimo agradable, máximo por seguridad, y fuera con menos movimiento */
  var pre = document.getElementById("preloader");
  if (pre) {
    var salePre = false;
    var menosMovimiento = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var reloj = function () {
      return (window.performance && performance.now) ? performance.now() : Date.now();
    };
    var inicioPre = reloj();

    var quitarPre = function () {
      if (salePre) return;
      salePre = true;
      if (menosMovimiento) {
        if (pre.parentNode) pre.parentNode.removeChild(pre);
        return;
      }
      pre.classList.add("preloader--fuera");
      var fin = function () {
        if (pre && pre.parentNode) pre.parentNode.removeChild(pre);
      };
      pre.addEventListener("transitionend", fin, { once: true });
      setTimeout(fin, 900);
    };

    if (menosMovimiento) {
      quitarPre();
    } else {
      var cerrarPre = function () {
        setTimeout(quitarPre, Math.max(0, 1400 - (reloj() - inicioPre)));
      };
      if (document.readyState === "complete") cerrarPre();
      else window.addEventListener("load", cerrarPre);
      setTimeout(quitarPre, 3200);
    }
  }

  /* cabecera sólida al hacer scroll */
  var onScroll = function () {
    if (!head) return;
    head.classList.toggle("is-stuck", window.scrollY > 12);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* menú móvil */
  var setOpen = function (open, devolverFoco) {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-abierto", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    if (open) {
      nav.focus({ preventScroll: true });
    } else if (devolverFoco) {
      toggle.focus({ preventScroll: true });
    }
  };

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });

    /* cierra al pulsar cualquier enlace (aunque el clic caiga en el punto o la flecha) */
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false, true);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 720 && nav.classList.contains("is-open")) setOpen(false);
    });
  }

  /* revelado suave */
  var items = document.querySelectorAll("[data-reveal]");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!("IntersectionObserver" in window) || reduce) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
  );

  items.forEach(function (el) { io.observe(el); });

  /* Red de seguridad: si algo falla (o el navegador no dispara el observer),
     el contenido no se queda nunca oculto. */
  window.setTimeout(function () {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }, 5000);
})();
