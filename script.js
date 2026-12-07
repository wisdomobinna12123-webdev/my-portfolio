(() => {
  "use strict";

  /*
   * PROJECT CONTENT MANAGER
   * Add, edit or remove projects in this array.
   * Each project supports: title, category, description, stack, demo, repo,
   * accent, visual, featured, and filters.
   * Use only verified URLs. Leave repo as an empty string when no public
   * project-specific repository URL is available.
   */
  const projects = [
    {
      title: "Ghost Tools",
      category: "DEVELOPER TOOLKIT",
      description: "A browser-based collection of developer utilities designed to make everyday tasks faster. It brings focused tools into one responsive workspace, with local-first processing for supported utilities.",
      stack: ["React 18", "Vite 5", "React Router", "JavaScript", "JSZip", "CSS"],
      demo: "https://ghosttools-101.vercel.app",
      repo: "",
      visual: "ghost",
      featured: true,
      filters: ["react", "tools"]
    },
    {
      title: "Atmos Weather",
      category: "WEATHER DASHBOARD",
      description: "A dark-premium weather dashboard built around location search and clear forecast information, including current conditions, hourly outlooks and multi-day weather views.",
      stack: ["React", "Vite", "JavaScript", "CSS", "Weather API"],
      demo: "https://atmosweather-101.vercel.app",
      repo: "",
      visual: "atmos",
      featured: true,
      filters: ["react", "frontend"]
    },
    {
      title: "GitSeek",
      category: "DEVELOPER DISCOVERY",
      description: "A GitHub profile finder that uses the GitHub API to retrieve public developer profiles and present account information in a focused, easy-to-scan interface.",
      stack: ["JavaScript", "GitHub API", "HTML", "CSS", "LocalStorage"],
      demo: "https://gitseek-gitfinder.vercel.app",
      repo: "",
      visual: "gitseek",
      featured: false,
      filters: ["frontend", "tools"]
    },
    {
      title: "G-store Boutique",
      category: "E-COMMERCE STOREFRONT",
      description: "A men's fashion boutique storefront with a premium visual direction, structured product categories and a responsive shopping-oriented browsing experience.",
      stack: ["HTML", "CSS", "JavaScript", "Responsive Design"],
      demo: "https://gstoreboutique.vercel.app",
      repo: "",
      visual: "gstore",
      featured: false,
      filters: ["frontend"]
    },
    {
      title: "Savour",
      category: "RESTAURANT WEBSITE",
      description: "A restaurant website concept designed to introduce the dining experience and present menu information through a clear, inviting interface.",
      stack: ["HTML", "CSS", "JavaScript", "Responsive Design"],
      demo: "https://restsavour.vercel.app",
      repo: "",
      visual: "savour",
      featured: false,
      filters: ["frontend"]
    }
  ];

  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("site-nav");
  const projectGrid = document.getElementById("project-grid");
  const projectCount = document.getElementById("project-count");
  const year = document.getElementById("current-year");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const safeExternalLink = (url, label, className = "") => {
    if (!url) return "";
    return `<a class="${className}" href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  };

  function projectMarkup(project, index) {
    const stack = project.stack.map(item => `<span>${item}</span>`).join("");
    const repoLink = project.repo
      ? safeExternalLink(project.repo, "Source code ↗", "project-source")
      : "";
    const visualLabels = {
      ghost: ["GHOST", "TOOLS", "20+ UTILITIES"],
      atmos: ["ATMOS", "WEATHER", "FORECAST / INSIGHTS"],
      gitseek: ["GIT", "SEEK", "DEVELOPER PROFILE"],
      gstore: ["G.", "STORE", "DEFINED BY DETAIL"],
      savour: ["S", "SAVOUR", "GOOD FOOD. GOOD MOMENTS."]
    };
    const visual = visualLabels[project.visual] || ["WO", "PROJECT", "SELECTED WORK"];

    return `
      <article class="project-card ${project.featured ? "project-featured" : ""}" data-reveal data-project-index="${index}">
        <a class="project-visual visual-${project.visual}" href="${project.demo}" target="_blank" rel="noopener noreferrer" aria-label="Open ${project.title} live project">
          <span class="visual-no">0${index + 1}</span>
          <span class="visual-art" aria-hidden="true">
            <span class="visual-kicker">${visual[2]}</span>
            <strong>${visual[0]}<i>${visual[1]}</i></strong>
            <span class="visual-rule"></span>
            <span class="visual-foot">${project.category}</span>
          </span>
          <span class="visual-open" aria-hidden="true">↗</span>
        </a>
        <div class="project-content">
          <div class="project-meta"><span>${project.category}</span><span>0${index + 1} / 0${projects.length}</span></div>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="project-stack" aria-label="Technology stack">${stack}</div>
          <div class="project-actions">
            ${safeExternalLink(project.demo, "View live project ↗", "project-demo")}
            ${repoLink}
          </div>
        </div>
      </article>`;
  }

  function renderProjects(filter = "all") {
    if (!projectGrid) return;
    const filtered = projects.filter(project => filter === "all" || project.filters.includes(filter));
    projectGrid.innerHTML = filtered.map(project => projectMarkup(project, projects.indexOf(project))).join("");
    if (projectCount) projectCount.textContent = `PROJECTS — ${String(filtered.length).padStart(2, "0")}`;
    observeReveals(projectGrid.querySelectorAll("[data-reveal]"));
  }

  function updateThemeButton() {
    const isDark = root.dataset.theme === "dark";
    themeToggle?.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    themeToggle?.setAttribute("aria-pressed", String(isDark));
  }

  themeToggle?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("portfolio-theme", next); } catch (_) {}
    updateThemeButton();
  });
  updateThemeButton();

  function closeMenu() {
    nav?.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation");
  }

  menuToggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
  window.matchMedia("(min-width: 761px)").addEventListener?.("change", closeMenu);

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter || "all";
      filterButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      renderProjects(filter);
    });
  });

  function observeReveals(elements = document.querySelectorAll("[data-reveal]")) {
    if (reducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach(element => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });

    elements.forEach(element => {
      if (!element.classList.contains("is-visible")) observer.observe(element);
    });
  }

  // Header state and active navigation
  const header = document.querySelector(".header");
  window.addEventListener("scroll", () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 12);
  }, { passive: true });

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = nav?.querySelectorAll('a[href^="#"]') || [];
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("is-current", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
    sections.forEach(section => sectionObserver.observe(section));
  }

  if (year) year.textContent = new Date().getFullYear();
  renderProjects();
  observeReveals();
})();