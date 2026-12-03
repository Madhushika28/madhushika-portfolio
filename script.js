
/* =========================================
   MADHUSHIKA PORTFOLIO — SCRIPT.JS
   ========================================= */

const root = document.documentElement;

const nav = document.querySelector("#nav-links");
const menuToggle = document.querySelector("#menu-toggle");
const themeToggle = document.querySelector("#theme-toggle");


/* =========================================
   1. MOBILE NAVIGATION
   ========================================= */

function closeMenu() {
  if (!nav || !menuToggle) return;

  nav.classList.remove("open");

  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");

  menuToggle.textContent = "☰";
}

if (nav && menuToggle) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
  });
}

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});


/* =========================================
   2. DARK / LIGHT THEME
   ========================================= */

function setTheme(theme) {
  root.dataset.theme = theme;

  if (!themeToggle) return;

  if (theme === "dark") {
    themeToggle.innerHTML = '☼ <span>Light</span>';

    themeToggle.setAttribute(
      "aria-label",
      "Switch to light theme"
    );
  } else {
    themeToggle.innerHTML = '☾ <span>Dark</span>';

    themeToggle.setAttribute(
      "aria-label",
      "Switch to dark theme"
    );
  }
}

// Load saved theme
let savedTheme = root.dataset.theme || "dark";

try {
  const storedTheme = localStorage.getItem(
    "mi-portfolio-theme"
  );

  if (
    storedTheme === "dark" ||
    storedTheme === "light"
  ) {
    savedTheme = storedTheme;
  }
} catch (error) {
  // Website still works if localStorage is unavailable.
}

setTheme(savedTheme);

// Theme toggle button
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const newTheme =
      root.dataset.theme === "dark"
        ? "light"
        : "dark";

    setTheme(newTheme);

    try {
      localStorage.setItem(
        "mi-portfolio-theme",
        newTheme
      );
    } catch (error) {
      // Ignore storage restrictions.
    }
  });
}


/* =========================================
   3. PROFILE PHOTO LOADING
   HOME + ABOUT
   ========================================= */

document.querySelectorAll("img.user-photo").forEach((img) => {
  const fallback = img.parentElement.querySelector(
    ".initials-fallback, .about-photo-fallback"
  );

  function showPhoto() {
    img.hidden = false;

    if (fallback) {
      fallback.style.display = "none";
    }

    const heroArt = img.closest(".hero-art");

    if (heroArt) {
      heroArt.setAttribute(
        "aria-label",
        "Portrait of Madhushika Ireshamali"
      );
    }
  }

  function showFallback() {
    img.hidden = true;

    if (fallback) {
      fallback.style.display = "";
    }
  }

  img.addEventListener("load", showPhoto);
  img.addEventListener("error", showFallback);

  // Handle already loaded or cached images
  if (img.complete) {
    if (img.naturalWidth > 0) {
      showPhoto();
    } else {
      showFallback();
    }
  }
});


/* =========================================
   4. ACTIVE NAVIGATION HIGHLIGHT
   ========================================= */

const navigationLinks = document.querySelectorAll(
  ".nav-link"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navigationLinks.forEach((link) => {
          const isActive =
            link.getAttribute("href") ===
            "#" + entry.target.id;

          link.classList.toggle("active", isActive);
        });
      });
    },
    {
      rootMargin: "-27% 0px -62% 0px",
      threshold: 0
    }
  );

  document.querySelectorAll("main section[id]").forEach(
    (section) => observer.observe(section)
  );
}


/* =========================================
   5. AUTOMATIC COPYRIGHT YEAR
   ========================================= */

const yearElement = document.querySelector("#year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
