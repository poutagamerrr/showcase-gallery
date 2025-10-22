// ======== THEME TOGGLE FUNCTIONALITY ======== //
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

// Check saved theme in localStorage
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
  themeToggle.textContent = "☀️ Light Mode";
}

// Toggle theme on click
themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    themeToggle.textContent = "☀️ Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.textContent = "🌙 Dark Mode";
    localStorage.setItem("theme", "light");
  }
});

// ======== SMOOTH FADE-IN ON LOAD ======== //
window.addEventListener("load", () => {
  document.querySelectorAll(".fade-in").forEach((card, index) => {
    card.style.animationDelay = `${index * 0.2}s`; // staggered fade
  });
});
