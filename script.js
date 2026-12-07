/* ═══════════════════════════════════════════════════════════
   FrameCat — portfolio interactions
   ═══════════════════════════════════════════════════════════ */

(() => {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(pointer: fine)");

  /* ── Scroll progress + sticky header ───────────────────── */
  const header = $("#siteHeader");
  const progressBar = $("#progressBar");

  let scrollFrame = 0;

  function updateScrollUI() {
    scrollFrame = 0;
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(y / max, 1) : 0;

    header.classList.toggle("is-scrolled", y > 24);
    progressBar.style.transform = `scaleX(${progress})`;
  }

  function requestScrollUI() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollUI);
  }

  window.addEventListener("scroll", requestScrollUI, { passive: true });
  window.addEventListener("resize", requestScrollUI, { passive: true });
  updateScrollUI();

  /* ── Mobile navigation ─────────────────────────────────── */
  const navToggle = $("#navToggle");
  const nav = $("#primaryNav");

  function setNav(open) {
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
  }

  navToggle.addEventListener("click", () => {
    setNav(navToggle.getAttribute("aria-expanded") !== "true");
  });

  $$("a", nav).forEach((link) => {
    link.addEventListener("click", () => setNav(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
      setNav(false);
      navToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) setNav(false);
  });

  /* ── Active section in navigation ──────────────────────── */
  const navLinks = $$(".nav-link");
  const navSections = navLinks
    .map((link) => document.getElementById(link.hash.slice(1)))
    .filter(Boolean);

  if ("IntersectionObserver" in window && navSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.hash === `#${entry.target.id}`);
          });
        });
      },
      { rootMargin: "-42% 0px -54% 0px", threshold: 0 }
    );

    navSections.forEach((section) => navObserver.observe(section));
  }

  /* ── Reveal on scroll ──────────────────────────────────── */
  const revealItems = $$("[data-reveal]");

  revealItems.forEach((item) => {
    if (item.dataset.delay) item.style.setProperty("--reveal-delay", `${item.dataset.delay}ms`);
  });

  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  /* ── Hero parallax ─────────────────────────────────────── */
  const heroArt = $("#heroArt");

  if (heroArt && !reduceMotion.matches && finePointer.matches) {
    let parallaxFrame = 0;
    let targetX = 0;
    let targetY = 0;

    heroArt.addEventListener("pointermove", (event) => {
      const rect = heroArt.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      targetY = ((event.clientY - rect.top) / rect.height) * 2 - 1;

      if (!parallaxFrame) {
        parallaxFrame = requestAnimationFrame(() => {
          parallaxFrame = 0;
          heroArt.style.setProperty("--mx", targetX.toFixed(3));
          heroArt.style.setProperty("--my", targetY.toFixed(3));
        });
      }
    });

    const resetParallax = () => {
      heroArt.style.setProperty("--mx", "0");
      heroArt.style.setProperty("--my", "0");
    };

    heroArt.addEventListener("pointerleave", resetParallax);
  }

  /* ── Gallery + lightbox ────────────────────────────────── */
  const gallery = $("[data-gallery]");

  if (gallery) {
    const mainImage = $("#galleryImage");
    const caption = $("#galleryCaption");
    const openButton = $("[data-open-lightbox]", gallery);
    const thumbs = $$("[data-thumb]", gallery);

    const slides = thumbs.map((thumb) => ({
      src: thumb.dataset.full,
      caption: thumb.dataset.caption,
      alt: thumb.dataset.alt,
    }));

    let current = 0;
    let lightboxIndex = 0;

    const lightbox = $("#lightbox");
    const lightboxImage = $("#lightboxImage");
    const lightboxCaption = $("#lightboxCaption");
    const lightboxCount = $("#lightboxCount");

    function pad(number) {
      return String(number).padStart(2, "0");
    }

    function selectSlide(index) {
      current = index;
      const slide = slides[index];

      thumbs.forEach((thumb, thumbIndex) => {
        const active = thumbIndex === index;
        thumb.classList.toggle("is-active", active);
        thumb.setAttribute("aria-pressed", String(active));
      });

      caption.textContent = slide.caption;
      openButton.setAttribute("aria-label", `Open screenshot: ${slide.caption}`);

      if (mainImage.getAttribute("src") === slide.src) return;

      mainImage.classList.add("is-loading");
      mainImage.src = slide.src;
      mainImage.alt = slide.alt;

      const reveal = () => mainImage.classList.remove("is-loading");
      if (mainImage.complete) {
        reveal();
      } else {
        mainImage.addEventListener("load", reveal, { once: true });
      }
    }

    thumbs.forEach((thumb, index) => {
      thumb.addEventListener("click", () => selectSlide(index));
    });

    function renderLightbox() {
      const slide = slides[lightboxIndex];
      lightboxImage.src = slide.src;
      lightboxImage.alt = slide.alt;
      lightboxCaption.textContent = slide.caption;
      lightboxCount.textContent = `${pad(lightboxIndex + 1)} / ${pad(slides.length)}`;
    }

    function openLightbox(index) {
      lightboxIndex = index;
      renderLightbox();

      if (typeof lightbox.showModal === "function") {
        lightbox.showModal();
        document.body.classList.add("lb-open");
      }
    }

    function stepLightbox(direction) {
      lightboxIndex = (lightboxIndex + direction + slides.length) % slides.length;
      renderLightbox();
    }

    openButton.addEventListener("click", () => openLightbox(current));

    $("[data-lb-close]", lightbox).addEventListener("click", () => lightbox.close());
    $("[data-lb-prev]", lightbox).addEventListener("click", () => stepLightbox(-1));
    $("[data-lb-next]", lightbox).addEventListener("click", () => stepLightbox(1));

    lightbox.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepLightbox(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        stepLightbox(1);
      }
    });

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) lightbox.close();
    });

    lightbox.addEventListener("close", () => {
      document.body.classList.remove("lb-open");
    });
  }

  /* ── Copy email ────────────────────────────────────────── */
  const toast = $("#toast");
  let toastTimer = 0;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }

    return new Promise((resolve, reject) => {
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();

      const ok = document.execCommand("copy");
      field.remove();
      ok ? resolve() : reject(new Error("Copy failed"));
    });
  }

  $$("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const text = button.dataset.copy;

      try {
        await copyText(text);
        showToast("Email copied to clipboard");
      } catch {
        showToast("Couldn't copy — select the email instead");
      }
    });
  });

  /* ── Footer year ───────────────────────────────────────── */
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ── Smooth in-page anchors (respecting reduced motion) ── */
  $$('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;

      const target = document.querySelector(id);
      if (!target) return;

      event.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 78;
      window.scrollTo({ top, behavior: reduceMotion.matches ? "auto" : "smooth" });

      if (history.pushState) history.pushState(null, "", id);
    });
  });
})();
