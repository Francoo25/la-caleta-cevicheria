(function () {
  "use strict";

  // Mobile nav toggle
  var navToggle = document.getElementById("nav-toggle");
  var mainNav = document.getElementById("main-nav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = mainNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.innerHTML = isOpen
        ? '<svg class="icon" width="24" height="24"><use href="#icon-close"></use></svg>'
        : '<svg class="icon" width="24" height="24"><use href="#icon-menu"></use></svg>';
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.innerHTML = '<svg class="icon" width="24" height="24"><use href="#icon-menu"></use></svg>';
      });
    });
  }

  // "Abierto ahora" tag based on Lima time (UTC-5, no DST), open Tue-Sun 11:00-17:00
  var openTag = document.getElementById("open-tag");
  var openText = document.getElementById("open-text");

  if (openTag && openText) {
    var nowUtc = new Date();
    var limaMs = nowUtc.getTime() + nowUtc.getTimezoneOffset() * 60000 + -5 * 3600000;
    var lima = new Date(limaMs);
    var day = lima.getDay(); // 0 = Sunday, 1 = Monday
    var hour = lima.getHours();
    var isOpenDay = day !== 1; // closed Mondays
    var isOpenHour = hour >= 11 && hour < 17;
    var isOpen = isOpenDay && isOpenHour;

    openTag.classList.add(isOpen ? "is-open" : "is-closed");
    openText.textContent = isOpen ? "Abierto ahora" : "Cerrado ahora - vuelve de 11am a 5pm";
  }

  // Scroll reveal
  var revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealEls.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // Floating WhatsApp button: appears after scrolling past the hero
  var floatBtn = document.getElementById("float-whatsapp");
  var heroSection = document.getElementById("top");
  if (floatBtn && heroSection && "IntersectionObserver" in window) {
    var heroObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          floatBtn.classList.toggle("is-visible", !entry.isIntersecting);
        });
      },
      { threshold: 0.1 }
    );
    heroObserver.observe(heroSection);
  } else if (floatBtn) {
    floatBtn.classList.add("is-visible");
  }

  // Subtle parallax on the chalk dust layer (disabled for reduced motion)
  var dust = document.getElementById("chalk-dust");
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (dust && !prefersReducedMotion) {
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          var offset = Math.min(window.scrollY * 0.08, 40);
          dust.style.transform = "translateY(" + offset + "px)";
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }
})();
