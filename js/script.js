/* ==========================================================================
   Star Bem Estética e Podologia — script principal
   Vanilla JS. Sem dependências. Todo o conteúdo já existe no HTML estático;
   este arquivo só adiciona comportamento (menu, ano dinâmico, conversão).
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- Menu mobile ---------- */
  var navToggle = document.querySelector("[data-nav-toggle]");
  var siteNav = document.getElementById("site-nav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
        navToggle.focus();
      }
    });
  }

  /* ---------- Acordeão de FAQ (aria-expanded em <details>/<summary>) ---------- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var summary = item.querySelector("summary");
    if (!summary) return;
    var syncState = function () {
      summary.setAttribute("aria-expanded", String(item.open));
    };
    syncState();
    item.addEventListener("toggle", syncState);
  });

  /* ---------- Ano dinâmico no footer ---------- */
  var yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* O rastreamento de conversão do WhatsApp (Google Ads) é feito pelo atributo
     onclick="return gtag_report_conversion(this.href)" em cada link, definido
     no <head> do index.html — não duplicar aqui (evitaria contar a conversão
     duas vezes). */
})();
