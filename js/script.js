document.addEventListener("DOMContentLoaded", function () {

  /* ===================== */
  /* AJUSTE DINÂMICO DO TOPO FIXO */
  /* ===================== */
  function adjustTopPadding() {
    const top = document.querySelector(".site-top");
    if (top) {
      document.body.style.paddingTop = top.offsetHeight + "px";
    }
  }
  window.addEventListener("resize", adjustTopPadding);
  window.addEventListener("load", adjustTopPadding);

  /* ===================== */
  /* SCROLL REVEAL */
  /* ===================== */
  function initReveal() {
    const items = document.querySelectorAll(".reveal, .reveal-group");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach(el => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    items.forEach(el => io.observe(el));
  }

  /* ===================== */
  /* MENU HAMBÚRGUER (mobile) */
  /* ===================== */
  document.addEventListener("click", function (e) {
    const toggle = e.target.closest(".nav-toggle");
    if (toggle) {
      const hc = toggle.closest(".header-content");
      const open = hc.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      adjustTopPadding();
      return;
    }
    const menuLink = e.target.closest(".menu a");
    if (menuLink) {
      const hc = menuLink.closest(".header-content");
      if (hc && hc.classList.contains("open")) {
        hc.classList.remove("open");
        const t = hc.querySelector(".nav-toggle");
        if (t) { t.setAttribute("aria-expanded", "false"); t.setAttribute("aria-label", "Abrir menu"); }
        adjustTopPadding();
      }
    }
  });

  /* ===================== */
  /* FAQ ACORDEÃO */
  /* ===================== */
  function initFaqAria() {
    document.querySelectorAll(".faq-question").forEach(function (q) {
      if (!q.hasAttribute("aria-expanded")) {
        q.setAttribute("aria-expanded", q.closest(".faq-item")?.classList.contains("active") ? "true" : "false");
      }
    });
  }
  document.addEventListener("click", function (e) {
    const question = e.target.closest(".faq-question");
    if (!question) return;
    const item = question.closest(".faq-item");
    if (item) {
      const open = item.classList.toggle("active");
      question.setAttribute("aria-expanded", open ? "true" : "false");
    }
  });
  initFaqAria();

  /* ===================== */
  /* CONSENTIMENTO DE COOKIES (LGPD) + GA4 */
  /* ===================== */
  var GA4_ID = "G-R8YL1V66K3";
  var CONSENT_KEY = "pulsemd_cookie_consent";

  function loadGA4() {
    if (window.__ga4Loaded) return;
    window.__ga4Loaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA4_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA4_ID);
  }

  function initCookieConsent() {
    var choice = localStorage.getItem(CONSENT_KEY);
    if (choice === "granted") { loadGA4(); return; }
    if (choice === "denied") { return; }

    var banner = document.createElement("div");
    banner.className = "cookie-banner";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", "Aviso de cookies");
    banner.innerHTML =
      '<p>Usamos cookies para entender como você usa o site e melhorar sua experiência. ' +
      'Consulte nossa <a href="politica-de-privacidade.html">Política de Privacidade</a>.</p>' +
      '<div class="cookie-actions">' +
      '<button type="button" class="btn-ghost cookie-reject">Rejeitar</button>' +
      '<button type="button" class="btn cookie-accept">Aceitar</button>' +
      "</div>";
    document.body.appendChild(banner);

    banner.querySelector(".cookie-accept").addEventListener("click", function () {
      localStorage.setItem(CONSENT_KEY, "granted");
      loadGA4();
      banner.remove();
    });
    banner.querySelector(".cookie-reject").addEventListener("click", function () {
      localStorage.setItem(CONSENT_KEY, "denied");
      banner.remove();
    });
  }

  /* ===================== */
  /* TEMA DE DATA FESTIVA (liga e desliga sozinho pela data) */
  /* ===================== */
  var TEMAS = [
    { nome: "natal", de: "2026-12-01", ate: "2027-01-15" }
    // carnaval: { nome: "carnaval", de: "2027-01-16", ate: "2027-02-10" }
  ];
  function initTema() {
    var hoje = new Date().toLocaleDateString("sv"); // AAAA-MM-DD, hora local
    var forcado = new URLSearchParams(location.search).get("tema"); // prévia: ?tema=natal
    var tema = TEMAS.find(function (t) { return forcado ? t.nome === forcado : t.de <= hoje && hoje <= t.ate; });
    if (tema && tema.nome === "natal") temaNatal();
  }
  function temaNatal() {
    document.documentElement.classList.add("tema-natal");
    var top = document.querySelector(".site-top");
    if (top) {
      var bola = function (cor) {
        return '<svg viewBox="0 0 20 30" width="22" height="33"><line x1="10" y1="0" x2="10" y2="9" stroke="#8a6d2b"/>' +
          '<rect x="7" y="8" width="6" height="4" rx="1" fill="#c9a24a"/><circle cx="10" cy="20" r="9" fill="' + cor + '"/>' +
          '<circle cx="7" cy="17" r="2.2" fill="#fff" opacity=".45"/></svg>';
      };
      var meia = '<svg viewBox="0 0 22 34" width="24" height="37"><line x1="9" y1="0" x2="9" y2="6" stroke="#8a6d2b"/>' +
        '<path d="M3 6h12v14l5 5a4 4 0 0 1-6 6l-9-8a6 6 0 0 1-2-4z" fill="#c62f3b"/><rect x="2" y="5" width="14" height="5" rx="1.5" fill="#fff"/></svg>';
      var g = document.createElement("div");
      g.className = "tema-guirlanda";
      g.setAttribute("aria-hidden", "true");
      g.innerHTML =
        '<svg class="festao" viewBox="0 0 1200 30" preserveAspectRatio="none">' +
        '<path d="M0 3Q100 30 200 3T400 3T600 3T800 3T1000 3T1200 3" fill="none" stroke="#1f6b3a" stroke-width="9" vector-effect="non-scaling-stroke"/>' +
        '<path d="M0 3Q100 30 200 3T400 3T600 3T800 3T1000 3T1200 3" fill="none" stroke="#4cb86a" stroke-width="4" stroke-dasharray="1 4" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>' +
        '<span style="left:8.3%">' + bola("#c62f3b") + '</span>' +
        '<span style="left:41.6%">' + meia + '</span>' +
        '<span class="so-largo" style="left:75%">' + bola("#d4a83a") + '</span>';
      top.appendChild(g);
    }
    var c = document.createElement("div");
    c.className = "tema-estrelas";
    c.setAttribute("aria-hidden", "true");
    for (var i = 0; i < 16; i++) {
      var s = document.createElement("i");
      s.textContent = "✦";
      s.style.left = Math.random() * 100 + "%";
      s.style.top = Math.random() * 100 + "%";
      s.style.fontSize = 8 + Math.random() * 8 + "px";
      s.style.animationDelay = Math.random() * 4 + "s";
      c.appendChild(s);
    }
    document.body.appendChild(c);
  }

  /* start */
  initTema();
  initReveal();
  adjustTopPadding();
  initCookieConsent();
});
