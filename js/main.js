document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.querySelectorAll(".nav-menu a");
  const projectGrid = document.getElementById("project-grid");
  const yearLabel = document.getElementById("year");

  if (yearLabel) {
    yearLabel.textContent = new Date().getFullYear();
  }

  if (navToggle) {
    navToggle.addEventListener("change", () => {
      document.body.classList.toggle("menu-open", navToggle.checked);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.checked = false;
        document.body.classList.remove("menu-open");
      });
    });
  }

  const projects = [
    {
      title: "Portfolio Website",
      description: "A polished one-page personal website with a strong visual hierarchy and responsive layout.",
      tags: ["HTML", "CSS", "JavaScript"],
    },
    {
      title: "Landing Page Refresh",
      description: "A clean marketing page designed to present services and connect visitors to the next step.",
      tags: ["Responsive", "UX", "Design"],
    },
    {
      title: "Frontend Prototype",
      description: "A simple but refined interface concept focused on clarity, accessibility, and speed.",
      tags: ["UI", "Accessibility", "Performance"],
    },
  ];

  if (projectGrid) {
    projectGrid.innerHTML = projects
      .map(
        (project) => `
          <article class="project-card">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-tags">
              ${project.tags.map((tag) => `<span>${tag}</span>`).join("")}
            </div>
          </article>
        `
      )
      .join("");
  }
});
