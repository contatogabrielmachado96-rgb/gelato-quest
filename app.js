// Planta de Pote — interações leves do site estático.
(function () {
  "use strict";

  // Ano atual no rodapé
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Menu de navegação (mobile)
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  if (toggle && links) {
    var closeMenu = function () {
      toggle.setAttribute("aria-expanded", "false");
      links.classList.remove("is-open");
    };
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      links.classList.toggle("is-open", !open);
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") closeMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  // Validação simples de formulários com feedback acessível
  document.querySelectorAll("form[novalidate]").forEach(function (form) {
    var feedback = form.querySelector(".form-feedback");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var invalid = form.querySelector(":invalid");
      if (invalid) {
        invalid.focus();
        showFeedback(feedback, "Confira os campos destacados antes de enviar.", false);
        return;
      }
      showFeedback(feedback, "Recebido! Entraremos em contato em breve.", true);
      form.reset();
    });
  });

  function showFeedback(el, message, ok) {
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    el.classList.toggle("is-error", !ok);
    el.classList.toggle("is-ok", ok);
  }

  // "Adicionar ao carrinho" — demonstração com toast
  var toast = document.querySelector(".toast");
  var toastTimer;
  document.querySelectorAll("[data-add-to-cart]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (!toast) return;
      toast.textContent = btn.getAttribute("data-add-to-cart") + " adicionado ao carrinho.";
      toast.hidden = false;
      toast.classList.add("is-visible");
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(function () {
        toast.classList.remove("is-visible");
      }, 2400);
    });
  });
})();
