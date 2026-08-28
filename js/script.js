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

  /* ---------- Rastreamento de conversão do Google Ads (WhatsApp) ----------
     Regra crítica: o clique nunca pode esperar o Google responder para abrir
     o WhatsApp. Usamos um listener delegado + transport_type "beacon", que
     dispara o evento em paralelo e deixa a navegação nativa do <a href>
     seguir seu curso imediatamente. Nunca usar preventDefault/return false/
     setTimeout aqui — isso atrasaria ou bloquearia a abertura do WhatsApp. */
  document.addEventListener("click", function (event) {
    var link = event.target.closest('a[href^="https://wa.me/"]');
    if (!link) return;

    if (typeof window.gtag === "function") {
      window.gtag("event", "conversion", {
        send_to: "AW-XXXXXXXXX/XXXXXXXXXXXXXX", // TODO: substituir pelo ID real do Google Ads
        transport_type: "beacon"
      });
    }
    // Nenhum preventDefault/return false: a navegação do <a href> continua normalmente.
  });
})();
