// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");
  });
});

// Dark mode
const themeToggle = document.getElementById("themeToggle");

function setTheme(mode) {
  if (mode === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";
    localStorage.setItem("portfolio-theme", "dark");
  } else {
    document.body.classList.remove("dark-mode");
    themeToggle.textContent = "🌙";
    localStorage.setItem("portfolio-theme", "light");
  }
}

themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.contains("dark-mode");
  setTheme(isDark ? "light" : "dark");
});

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
  setTheme("dark");
}

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Achievements data
const achievements = [
  {
    title: "Panabo Legislative Environmental Complaint Documentation and Tracking System",
    description:
      "Developed a system to support the documentation and tracking of environmental complaints in the City of Panabo. The system helps organize complaint records, manage user access, and improve monitoring of complaint-related processes.",
    problem:
      "Environmental complaints can be difficult to manage when reports, documents, and updates are handled manually or through scattered records.",
    solution:
      "I designed and developed a structured digital system with user selection, documentation workflow, and tracking functionality to improve organization, access, and monitoring.",
    category: "project",
    image: "assets/panabo-system.png",
    icon: "💻",
    date: "System Development Project",
    link: "",
    linkText: ""
  },
  {
    title: "Cisco Networking Academy: CCNA Introduction to Networks",
    description:
      "Earned a Cisco Networking Academy certificate for completing the CCNA: Introduction to Networks course. This achievement strengthened my knowledge of networking fundamentals, IP addressing, routers, switches, and basic network troubleshooting.",
    problem:
      "Understanding networking is important for Information System students because many systems depend on secure, stable, and reliable network communication.",
    solution:
      "I completed the CCNA Introduction to Networks course to build foundational knowledge in configuring network devices, Ethernet operation, IPv4 and IPv6 addressing, OSI model layers, and small network troubleshooting.",
    category: "certificate",
    image: "assets/cisco-badge.png",
    icon: "🌐",
    date: "Issued: Dec. 01, 2025",
    link: "assets/cisco-certificate.pdf",
    linkText: "View Certificate"
  },
  {
    title: "Top 1 Best Oral Presenter",
    description:
      "Recognized as Top 1 Best Oral Presenter during the IS223 - Quantitative Methods Public Research Colloquium.",
    problem:
      "The research explored the need to understand how ICT skill proficiency relates to the work readiness of BSIS fourth-year students.",
    solution:
      "I presented the study titled “Investigating the Correlation Between ICT Skill Proficiency and Work Readiness Among BSIS Fourth-Year Students at Davao del Norte State College.”",
    category: "academic",
    image: "assets/oral-presenter.jfif",
    icon: "🎤",
    date: "IS223 Research Colloquium",
    link: "",
    linkText: ""
  }
];

const achievementGrid = document.getElementById("achievementGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderAchievements(filter = "all") {
  achievementGrid.innerHTML = "";

  const filteredAchievements =
    filter === "all"
      ? achievements
      : achievements.filter(achievement => achievement.category === filter);

  filteredAchievements.forEach((achievement, index) => {
    const card = document.createElement("article");
    card.className = "achievement-card tilt-card reveal visible";
    card.style.transitionDelay = `${index * 80}ms`;

    const imageContent = achievement.image
      ? `<img src="${achievement.image}" alt="${achievement.title}">`
      : `<div class="achievement-placeholder">${achievement.icon}</div>`;

    const linkContent = achievement.link
      ? `<a href="${achievement.link}" target="_blank" class="achievement-link" onclick="event.stopPropagation()">${achievement.linkText}</a>`
      : "";

    card.innerHTML = `
      <div class="achievement-media">
        ${imageContent}
      </div>

      <div class="achievement-body">
        <div class="achievement-top">
          <span class="badge">${achievement.category}</span>
          <span class="achievement-date">${achievement.date}</span>
        </div>

        <h3>${achievement.title}</h3>
        <p>${achievement.description}</p>

        <button class="details-btn">View Details</button>
        ${linkContent}
      </div>
    `;

    card.addEventListener("click", () => openModal(achievement));
    achievementGrid.appendChild(card);
  });
}

renderAchievements();

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    button.classList.add("active");

    const filter = button.getAttribute("data-filter");
    renderAchievements(filter);
    revealOnScroll();
  });
});

// Modal
const modal = document.getElementById("achievementModal");
const modalClose = document.getElementById("modalClose");
const modalBody = document.getElementById("modalBody");

function openModal(achievement) {
  const imageContent = achievement.image
    ? `<img src="${achievement.image}" alt="${achievement.title}">`
    : `<div class="achievement-placeholder">${achievement.icon}</div>`;

  const linkContent = achievement.link
    ? `<a href="${achievement.link}" target="_blank" class="achievement-link">${achievement.linkText}</a>`
    : "";

  modalBody.innerHTML = `
    <div class="modal-image">
      ${imageContent}
    </div>

    <span class="badge">${achievement.category}</span>
    <h3>${achievement.title}</h3>
    <p><strong>${achievement.date}</strong></p>
    <p>${achievement.description}</p>

    <h4>Problem</h4>
    <p>${achievement.problem}</p>

    <h4>Design Solution</h4>
    <p>${achievement.solution}</p>

    ${linkContent}
  `;

  modal.classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("show");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", event => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal();
  }
});

// Scroll reveal animation
function revealOnScroll() {
  const revealElements = document.querySelectorAll(".reveal");

  revealElements.forEach(element => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const revealPoint = 110;

    if (elementTop < windowHeight - revealPoint) {
      element.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Active navigation link
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function updateActiveLink() {
  let currentSection = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", updateActiveLink);

// Scroll progress
const scrollProgress = document.getElementById("scrollProgress");

function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = documentHeight > 0 ? (scrollTop / documentHeight) * 100 : 0;

  scrollProgress.style.width = `${progress}%`;
}

window.addEventListener("scroll", updateScrollProgress);

// Scroll to top button
const scrollTopBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// 3D tilt hover effect
const tiltCards = document.querySelectorAll(".tilt-card");

tiltCards.forEach(card => {
  card.addEventListener("mousemove", event => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});