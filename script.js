(function () {
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var mobileMenuBreakpoint = 760;

  function initMobileMenu() {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".nav-links");
    if (!header || !toggle || !nav) return;

    function closeMenu() {
      header.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    }

    function openMenu() {
      header.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close menu");
    }

    toggle.addEventListener("click", function () {
      if (header.classList.contains("is-open")) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        closeMenu();
      });
    });

    document.addEventListener("click", function (event) {
      if (header.classList.contains("is-open") && !header.contains(event.target)) {
        closeMenu();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > mobileMenuBreakpoint) {
        closeMenu();
      }
    });
  }

  function initScrollReveal() {
    var revealSelectors = [
      ".hero__inner",
      ".hero__card",
      "#about .about__photo",
      "#about .about__body",
      "#portfolio .section__intro",
      "#portfolio .portfolio-item",
      "#contact .section__intro",
      "#contact .form-card",
      ".final-cta__band .wrap > h2",
      ".final-cta__band .wrap > p",
      ".final-cta__band .final-cta__actions"
    ];

    var revealNodes = document.querySelectorAll(revealSelectors.join(", "));
    if (!revealNodes.length) return;

    revealNodes.forEach(function (node) {
      node.classList.add("reveal");
    });

    var staggerGroups = [
      document.querySelectorAll("#portfolio .portfolio-item")
    ];

    staggerGroups.forEach(function (group) {
      group.forEach(function (node, index) {
        node.setAttribute("data-reveal-delay", String((index % 6) + 1));
      });
    });

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealNodes.forEach(function (node) {
        node.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -8% 0px"
      }
    );

    revealNodes.forEach(function (node) {
      observer.observe(node);
    });
  }

  function initHeroCardInteractive() {
    var card = document.getElementById("heroBadgeCard");
    var wrapper = document.querySelector(".hero__card-wrapper");
    if (!card || !wrapper) return;

    var isSwinging = false;

    function handleCardFlip() {
      card.classList.add("has-interacted");
      wrapper.classList.add("has-interacted");

      card.classList.toggle("is-flipped");

      wrapper.classList.remove("is-swinging");
      void wrapper.offsetWidth;
      wrapper.classList.add("is-swinging");

      if (!isSwinging) {
        isSwinging = true;
        setTimeout(function () {
          wrapper.classList.remove("is-swinging");
          isSwinging = false;
        }, 920);
      }
    }

    card.addEventListener("click", function () {
      handleCardFlip();
    });

    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleCardFlip();
      }
    });
  }

  function initHeaderScroll() {
    var header = document.querySelector(".site-header");
    if (!header) return;

    function updateHeader() {
      if (window.scrollY > 20) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    }

    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();
  }

  function initThemeToggle() {
    var toggle = document.getElementById("themeToggle");
    if (!toggle) return;

    function getTheme() {
      return document.documentElement.getAttribute("data-theme") || "dark";
    }

    function setTheme(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      try {
        localStorage.setItem("theme", theme);
      } catch (e) {}
      var isLight = theme === "light";
      toggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
      toggle.setAttribute("title", isLight ? "Switch to dark mode" : "Switch to light mode");
    }

    var current = getTheme();
    toggle.setAttribute("aria-label", current === "light" ? "Switch to dark mode" : "Switch to light mode");
    toggle.setAttribute("title", current === "light" ? "Switch to dark mode" : "Switch to light mode");

    toggle.addEventListener("click", function () {
      var activeTheme = getTheme();
      var nextTheme = activeTheme === "light" ? "dark" : "light";
      setTheme(nextTheme);
    });
  }

  function initHeroWordRotator() {
    var wordEl = document.getElementById("heroRotatorWord");
    if (!wordEl || prefersReducedMotion) return;

    var words = ["visible.", "credible.", "memorable."];
    var currentIndex = 0;
    var holdDuration = 2400;

    function nextWord() {
      wordEl.classList.remove("rotator-in");
      wordEl.classList.add("rotator-out");

      setTimeout(function () {
        currentIndex = (currentIndex + 1) % words.length;
        wordEl.textContent = words[currentIndex];
        wordEl.classList.remove("rotator-out");
        wordEl.classList.add("rotator-in");

        setTimeout(nextWord, holdDuration);
      }, 380);
    }

    setTimeout(nextWord, holdDuration);
  }

  initHeaderScroll();
  initThemeToggle();
  initMobileMenu();
  initScrollReveal();
  initHeroCardInteractive();
  initHeroWordRotator();
})();
