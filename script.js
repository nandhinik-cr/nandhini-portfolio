// Personalise these links before publishing.
const PROFILE = {
  email: "your.email@example.com",
  linkedin: "https://www.linkedin.com/in/your-profile/",
  github: "https://github.com/your-username"
};

document.getElementById("emailLink").href = `mailto:${PROFILE.email}`;
document.getElementById("linkedinLink").href = PROFILE.linkedin;
document.getElementById("githubLink").href = PROFILE.github;
document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});
