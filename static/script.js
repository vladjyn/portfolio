// ================= SKILLS ==================
const skills = [
  {
    category: "Frontend",
    items: [
      { name: "HTML/CSS", icon: "devicon-html5-plain colored" },
      { name: "JavaScript", icon: "devicon-javascript-plain colored" },
      { name: "TypeScript", icon: "devicon-typescript-plain colored" },
      { name: "React", icon: "devicon-react-original colored" },
      { name: "React Native", icon: "devicon-react-original colored" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Java", icon: "devicon-java-plain colored" },
      { name: "Golang", icon: "devicon-go-original-wordmark colored" },
      { name: "API REST", icon: "fa-solid fa-link" },
    ],
  },
  {
    category: "Base de données",
    items: [
      { name: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
      { name: "SQLite", icon: "devicon-sqlite-plain colored" },
      { name: "SQL", icon: "devicon-azuresqldatabase-plain colored" },
    ],
  },
  {
    category: "Outils",
    items: [
      { name: "Git", icon: "devicon-git-plain colored" },
      { name: "GitHub", icon: "devicon-github-original" },
      { name: "Docker", icon: "devicon-docker-plain colored" },
    ],
  },
];

// ================= PROJECTS =======================
const projects = [
  {
    name: "Social Network",
    image: "./img/social-network.png",
    description:
      "Réseau social complet avec messagerie et publications. Projet scolaire réalisé en groupe.",
    skills: ["TypeScript", "Go", "React", "Next.js", "Docker", "PostgreSQL"],
    githubUrl: "https://github.com/NL-Des/social-network",
  },
  {
    name: "MyTicket",
    image: "./img/myticket.png",
    description: "Application mobile de gestion de tickets. Projet personnel.",
    skills: ["TypeScript", "Go", "React Native", "SQLite"],
    githubUrl: "https://github.com/vladjyn/myticket",
  },
  {
    name: "Groupie Tracker",
    image: "./img/groupieTracker.png",
    description:
      "Site internet qui affiche une liste d'artistes et leurs concerts via des requêtes à une API REST. Projet scolaire réalisé en groupe.",
    skills: ["Go", "HTML", "CSS"],
    githubUrl: null,
  },
  {
    name: "Forum",
    image: "./img/Forum.png",
    description:
      "Forum web avec gestion des posts, commentaires, likes et filtres d'authentification. Projet scolaire réalisé en groupe.",
    skills: ["Go", "HTML/CSS", "JavaScript"],
    githubUrl: "https://github.com/Mathis-Pain/Forum",
  },
  {
    name: "GraphQL",
    image: "./img/graphql.png",
    description:
      "Création d’une application web de profil étudiant connectée à une API GraphQL sécurisée par JWT, permettant de consulter ses données personnelles et de visualiser son parcours à travers des statistiques interactives et des graphiques SVG. Projet scolaire.",
    skills: ["HTML/CSS", "JavaScript"],
    githubUrl: null,
  },
  {
    name: "Netcat",
    image: "./img/netcat.png",
    description:
      "Création d’un serveur de chat TCP en Go inspiré de Netcat, permettant des connexions multi-clients avec gestion des messages en temps réel, identification des utilisateurs et synchronisation de l’historique via goroutines et channels. Projet scolaire.",
    skills: ["HTML/CSS", "JavaScript"],
    githubUrl: null,
  },
];

// ==================== NAVIGATION ====================

const mobileToggle = document.getElementById("mobileToggle");
const navLinks = document.getElementById("navLinks");

mobileToggle.addEventListener("click", () => {
  mobileToggle.classList.toggle("active");
  navLinks.classList.toggle("active");
});

const sections = document.querySelectorAll("section");
const navLinksArray = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    if (window.pageYOffset >= sectionTop - 120) {
      current = section.getAttribute("id");
    }
  });

  navLinksArray.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active");
    }
  });

  const navbar = document.getElementById("navbar");
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

navLinksArray.forEach((link) => {
  link.addEventListener("click", () => {
    mobileToggle.classList.remove("active");
    navLinks.classList.remove("active");
  });
});

// ==================== SKILLS ====================

function generateSkills() {
  const skillsGrid = document.getElementById("skillsGrid");
  skillsGrid.innerHTML = "";

  skills.forEach((group) => {
    const section = document.createElement("div");
    section.className = "skills-section reveal";

    section.innerHTML = `
            <h3>${group.category}</h3>
            <div class="badges">
                ${group.items
                  .map(
                    (skill) => `
                    <div class="skill-badge">
                        <i class="${skill.icon}"></i>
                        <span>${skill.name}</span>
                    </div>
                `,
                  )
                  .join("")}
            </div>
        `;

    skillsGrid.appendChild(section);
  });
}

// ==================== PROJETS ====================

function generateProjects() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  grid.innerHTML = "";

  projects.forEach((project) => {
    const projectCard = document.createElement("div");
    projectCard.className = "project-card-modern reveal";

    grid.appendChild(projectCard);

    projectCard.innerHTML = `
      <div class="project-image-container">
          <img src="${project.image}" alt="${project.name}" class="project-img" loading="lazy">
      </div>
      <div class="project-info">
          <h3>${project.name}</h3>
          <p>${project.description}</p>
          <div class="project-tags">
              ${project.skills.map((skill) => `<span class="project-tag-badge">${skill}</span>`).join("")}
          </div>
          <div class="project-actions">
              ${
                project.githubUrl
                  ? `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-btn github-link-btn">
                     <svg class="btn-git-icon" viewBox="0 0 24 24" fill="currentColor">
                         <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                     </svg>
                     GitHub
                   </a>`
                  : `<span class="project-btn disabled">Indisponible sur GitHub</span>`
              }
          </div>
      </div>
    `;
  });
}

// ==================== SCROLL REVEAL ====================

function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

// ==================== FORMULAIRE CONTACT ====================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value,
  };

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      formMessage.textContent = "Message envoyé avec succès.";
      formMessage.className = "form-message success";
      contactForm.reset();
    } else {
      throw new Error("Erreur lors de l'envoi");
    }
  } catch (error) {
    formMessage.textContent =
      "Erreur lors de l'envoi du message. Veuillez réessayer.";
    formMessage.className = "form-message error";
  }

  setTimeout(() => {
    formMessage.style.display = "none";
  }, 5000);
});

// ==================== INIT ====================

document.addEventListener("DOMContentLoaded", () => {
  generateSkills();
  generateProjects();
  initScrollReveal();
});
