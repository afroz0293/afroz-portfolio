// Theme Toggle (persisted in localStorage)
const htmlEl = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("afroz-theme");

if (savedTheme === "light" || savedTheme === "dark") {
  htmlEl.setAttribute("data-theme", savedTheme);
}

themeToggle?.addEventListener("click", () => {
  const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
  htmlEl.setAttribute("data-theme", next);
  localStorage.setItem("afroz-theme", next);
});

// Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

// Interactive Resume Modal & PDF Print
const resumeModal = document.getElementById("resumeModal");
const closeResumeBtn = document.getElementById("closeResume");

function openResume() {
  if (!resumeModal) return;
  resumeModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeResume() {
  if (!resumeModal) return;
  resumeModal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-open-resume]").forEach((btn) => {
  btn.addEventListener("click", openResume);
});

closeResumeBtn?.addEventListener("click", closeResume);

resumeModal?.addEventListener("click", (event) => {
  if (event.target === resumeModal) {
    closeResume();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && resumeModal && !resumeModal.hidden) {
    closeResume();
  }
});

document.querySelectorAll("[data-download-pdf]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const wasHidden = resumeModal ? resumeModal.hidden : true;
    if (resumeModal && wasHidden) {
      resumeModal.hidden = false;
      const restore = () => {
        resumeModal.hidden = true;
      };
      window.addEventListener("afterprint", restore, { once: true });
    }
    window.print();
  });
});

// Copy Email Helper + Toast
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const value = btn.getAttribute("data-copy") || "";
    try {
      await navigator.clipboard.writeText(value);
      showToast("Email copied to clipboard");
    } catch {
      showToast(value);
    }
  });
});

// Scroll Reveal Animation
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.04, rootMargin: "0px 0px 40px 0px" }
  );

  revealItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight + 40) {
      item.classList.add("is-visible");
    } else {
      observer.observe(item);
    }
  });
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Active Nav Link Highlight on Scroll
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener(
  "scroll",
  () => {
    let current = "";
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute("id") || "";
      }
    });

    navItems.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
    });
  },
  { passive: true }
);

// Dynamic Footer Year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
