document.addEventListener("DOMContentLoaded", () => {
  /* ---------------------------------------------------------
     Footer year
  --------------------------------------------------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------------------------------------------------
     Navbar background on scroll
  --------------------------------------------------------- */
  const navbar = document.getElementById("navbar");

  const updateNavbar = () => {
    if (window.scrollY > 12) {
      navbar.classList.add("is-scrolled");
    } else {
      navbar.classList.remove("is-scrolled");
    }
  };
  updateNavbar();
  window.addEventListener("scroll", updateNavbar, { passive: true });

  /* ---------------------------------------------------------
     Mobile hamburger menu
  --------------------------------------------------------- */
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");

  const closeMenu = () => {
    hamburger.setAttribute("aria-expanded", "false");
    mobileMenu.classList.remove("is-open");
    document.body.style.overflow = "";
  };

  const openMenu = () => {
    hamburger.setAttribute("aria-expanded", "true");
    mobileMenu.classList.add("is-open");
    document.body.style.overflow = "hidden";
  };

  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", () => {
      const isOpen = hamburger.getAttribute("aria-expanded") === "true";
      isOpen ? closeMenu() : openMenu();
    });

    mobileMenu.querySelectorAll(".mobile-link").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  /* ---------------------------------------------------------
     Active navigation link on scroll
  --------------------------------------------------------- */
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle("active-link", link.getAttribute("href") === `#${id}`);
    });
  };

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => navObserver.observe(section));
  }

  /* ---------------------------------------------------------
     Scroll reveal animation
  --------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------------------------------------------------------
     Contact form validation (frontend only, no backend)
  --------------------------------------------------------- */
  const form = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (form) {
    const fields = {
      name: { input: document.getElementById("name"), error: document.getElementById("nameError") },
      email: { input: document.getElementById("email"), error: document.getElementById("emailError") },
      message: { input: document.getElementById("message"), error: document.getElementById("messageError") },
    };

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const validateField = (key) => {
      const { input, error } = fields[key];
      const value = input.value.trim();
      let message = "";

      if (!value) {
        message = "Kolom ini wajib diisi.";
      } else if (key === "email" && !emailPattern.test(value)) {
        message = "Format email tidak valid.";
      } else if (key === "message" && value.length < 10) {
        message = "Pesan minimal 10 karakter.";
      }

      error.textContent = message;
      input.closest(".form-field").classList.toggle("has-error", Boolean(message));
      return !message;
    };

    Object.keys(fields).forEach((key) => {
      fields[key].input.addEventListener("blur", () => validateField(key));
      fields[key].input.addEventListener("input", () => {
        if (fields[key].input.closest(".form-field").classList.contains("has-error")) {
          validateField(key);
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const results = Object.keys(fields).map((key) => validateField(key));
      const isValid = results.every(Boolean);

      if (!isValid) {
        formStatus.textContent = "Mohon periksa kembali form sebelum mengirim.";
        formStatus.classList.remove("success");
        return;
      }

      // NOTE: belum ada backend/email service yang terhubung.
      // Form ini hanya melakukan validasi di sisi client.
      formStatus.textContent = "Form valid. Hubungkan layanan email (mis. Formspree/EmailJS) untuk benar-benar mengirim pesan ini.";
      formStatus.classList.add("success");
      form.reset();
    });
  }
  /* ---------------------------------------------------------
     Project image lightbox
  --------------------------------------------------------- */
  const lightbox = document.getElementById("imageLightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxClose = document.getElementById("lightboxClose");

  if (lightbox && lightboxImage && lightboxClose) {
    const closeLightbox = () => {
      lightbox.classList.remove("active");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    };

    document.querySelectorAll(".image-preview").forEach((preview) => {
      preview.addEventListener("click", () => {
        const image = preview.querySelector("img");
        if (!image) return;

        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt;
        lightbox.classList.add("active");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        lightboxClose.focus();
      });
    });

    lightboxClose.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && lightbox.classList.contains("active")) {
        closeLightbox();
      }
    });
  }

});

