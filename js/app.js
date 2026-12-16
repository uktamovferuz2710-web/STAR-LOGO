
/* ==========================================
   STAR LOGO — APPLICATION ENGINE
   Main JavaScript
========================================== */

"use strict";

/* ---------- APP CONFIG ---------- */

const STAR_LOGO = {
  name: "STAR LOGO",
  version: "1.0.0",
  storageKey: "star-logo-projects",
  themeKey: "star-logo-theme"
};

/* ---------- DOM HELPERS ---------- */

const $ = (selector, parent = document) =>
  parent.querySelector(selector);

const $$ = (selector, parent = document) =>
  [...parent.querySelectorAll(selector)];

/* ---------- NOTIFICATION SYSTEM ---------- */

function notify(message, type = "info") {
  let container = $("#toast-container");

  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";

    Object.assign(container.style, {
      position: "fixed",
      right: "20px",
      bottom: "20px",
      zIndex: "99999",
      display: "flex",
      flexDirection: "column",
      gap: "10px"
    });

    document.body.appendChild(container);
  }

  const toast = document.createElement("div");

  const colors = {
    success: "#168653",
    error: "#d94141",
    info: "#2864e8"
  };

  toast.textContent = message;

  Object.assign(toast.style, {
    padding: "14px 20px",
    color: "white",
    background: colors[type] || colors.info,
    borderRadius: "12px",
    boxShadow: "0 8px 25px rgba(0,0,0,.15)",
    fontSize: "14px",
    fontWeight: "700",
    opacity: "0",
    transform: "translateY(12px)",
    transition: ".25s"
  });

  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateY(0)";
  });

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(12px)";

    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/* ---------- NAVIGATION ---------- */

function showPage(pageName) {
  const pages = $$(".page");

  if (!pages.length) {
    notify("Sahifalar HTML ichiga hali qo‘shilmagan.", "info");
    return;
  }

  const target = $("#" + pageName);

  if (!target) {
    notify("Bu sahifa hali yaratilmagan.", "info");
    return;
  }

  pages.forEach(page => {
    page.classList.toggle("active", page === target);
    page.hidden = page !== target;
  });

  $$(".nav-links a").forEach(link => {
    link.classList.toggle(
      "active",
      link.dataset.page === pageName
    );
  });

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  closeMobileMenu();
}

/* ---------- MOBILE MENU ---------- */

function toggleMobileMenu() {
  const menu = $("#mobile-menu");

  if (!menu) return;

  menu.classList.toggle("open");
}

function closeMobileMenu() {
  const menu = $("#mobile-menu");

  if (menu) {
    menu.classList.remove("open");
  }
}

/* ---------- PROJECT STORAGE ---------- */

function getProjects() {
  try {
    const data = localStorage.getItem(STAR_LOGO.storageKey);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Projects loading error:", error);
    return [];
  }
}

function saveProjects(projects) {
  try {
    localStorage.setItem(
      STAR_LOGO.storageKey,
      JSON.stringify(projects)
    );

    return true;
  } catch (error) {
    console.error("Projects saving error:", error);
    notify("Loyihani saqlashda xatolik yuz berdi.", "error");
    return false;
  }
}

/* ---------- SAVE PROJECT ---------- */

function saveProject(project) {
  if (!project || typeof project !== "object") {
    notify("Saqlash uchun loyiha topilmadi.", "error");
    return false;
  }

  const projects = getProjects();

  const newProject = {
    id: project.id || crypto.randomUUID(),
    name: project.name || "Yangi logo",
    svg: project.svg || "",
    updatedAt: new Date().toISOString()
  };

  const index = projects.findIndex(
    item => item.id === newProject.id
  );

  if (index >= 0) {
    projects[index] = newProject;
  } else {
    projects.unshift(newProject);
  }

  const saved = saveProjects(projects);

  if (saved) {
    notify("Loyiha muvaffaqiyatli saqlandi!", "success");
  }

  return saved;
}

/* ---------- DELETE PROJECT ---------- */

function deleteProject(projectId) {
  const confirmed = confirm(
    "Bu loyihani o‘chirishni xohlaysizmi?"
  );

  if (!confirmed) return;

  const projects = getProjects().filter(
    project => project.id !== projectId
  );

  saveProjects(projects);
  renderProjects();

  notify("Loyiha o‘chirildi.", "success");
}

/* ---------- RENDER PROJECTS ---------- */

function renderProjects() {
  const container = $("#projects-list");

  if (!container) return;

  const projects = getProjects();

  container.replaceChildren();

  if (!projects.length) {
    const empty = document.createElement("p");
    empty.textContent = "Hozircha saqlangan logolar yo‘q.";
    container.appendChild(empty);
    return;
  }

  projects.forEach(project => {
    const card = document.createElement("article");
    card.className = "card project-card";

    const title = document.createElement("h3");
    title.textContent = project.name;

    const preview = document.createElement("div");
    preview.className = "project-preview";

    if (project.svg) {
      const image = document.createElement("img");
      image.src = "data:image/svg+xml;charset=utf-8," +
        encodeURIComponent(project.svg);
      image.alt = project.name;
      image.style.maxWidth = "100%";
      image.style.maxHeight = "180px";
      preview.appendChild(image);
    }

    const openButton = document.createElement("button");
    openButton.className = "btn btn-primary";
    openButton.textContent = "Ochish";
    openButton.addEventListener("click", () => {
      if (typeof window.openProject === "function") {
        window.openProject(project);
      } else {
        notify("Logo muharriri hali ulanmagan.");
      }
    });

    const deleteButton = document.createElement("button");
    deleteButton.className = "btn btn-outline";
    deleteButton.textContent = "O‘chirish";
    deleteButton.addEventListener("click", () => {
      deleteProject(project.id);
    });

    card.append(preview, title, openButton, deleteButton);
    container.appendChild(card);
  });
}

/* ---------- SCROLL ANIMATIONS ---------- */

function initRevealAnimations() {
  const elements = $$(".reveal");

  if (!("IntersectionObserver" in window)) {
    elements.forEach(element => {
      element.classList.add("visible");
    });
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  elements.forEach(element => observer.observe(element));
}

/* ---------- ACTIVE NAVIGATION ---------- */

function initNavigation() {
  $$("[data-page]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      showPage(link.dataset.page);
    });
  });
}

/* ---------- BUTTON ACTIONS ---------- */

function initButtons() {
  $$("[data-action]").forEach(button => {
    button.addEventListener("click", () => {
      const action = button.dataset.action;

      switch (action) {
        case "home":
          showPage("home");
          break;

        case "editor":
          showPage("editor");
          break;

        case "templates":
          showPage("templates");
          break;

        case "projects":
          showPage("projects");
          renderProjects();
          break;

        case "mobile-menu":
          toggleMobileMenu();
          break;

        default:
          notify("Bu funksiya keyingi bosqichda qo‘shiladi.");
      }
    });
  });
}

/* ---------- THEME ---------- */

function initTheme() {
  const savedTheme = localStorage.getItem(STAR_LOGO.themeKey);

  if (savedTheme === "dark") {
    document.documentElement.dataset.theme = "dark";
  }
}

/* ---------- GLOBAL API ---------- */

window.STAR_LOGO = STAR_LOGO;
window.showPage = showPage;
window.notify = notify;
window.getProjects = getProjects;
window.saveProject = saveProject;
window.deleteProject = deleteProject;
window.renderProjects = renderProjects;
window.toggleMobileMenu = toggleMobileMenu;

/* ---------- START APPLICATION ---------- */

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavigation();
  initButtons();
  initRevealAnimations();
  renderProjects();

  console.log(
    `%c STAR LOGO v${STAR_LOGO.version} `,
    "background:#2864e8;color:white;padding:8px;border-radius:8px;font-weight:bold"
  );
});
