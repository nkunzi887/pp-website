/* HAMBURGER */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
hamburger.onclick = () => navLinks.classList.toggle("show");

/* THEME */
const toggle = document.getElementById("themeToggle");
const body = document.body;

if (localStorage.getItem("theme") === "light") {
  body.classList.add("light-theme");
  toggle.textContent = "☀️";
}

toggle.onclick = () => {
  body.classList.toggle("light-theme");
  const light = body.classList.contains("light-theme");
  toggle.textContent = light ? "☀️" : "🌙";
  localStorage.setItem("theme", light ? "light" : "dark");
};

/* PROJECT FILTER */
document.querySelectorAll(".filters button").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".filters button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    document.querySelectorAll(".project-card").forEach(card => {
      card.style.display = filter === "all" || card.dataset.tech === filter ? "block" : "none";
    });
  };
});

/* MINI GAME */
const box = document.getElementById("gameBox");
const result = document.getElementById("gameResult");
let startTime;

function startGame() {
  box.textContent = "WAIT...";
  box.style.background = "#ef4444";
  result.textContent = "";

  setTimeout(() => {
    startTime = Date.now();
    box.textContent = "CLICK!";
    box.style.background = "#22c55e";
  }, Math.random() * 3000 + 1000);
}

box.onclick = () => {
  if (!startTime) return;
  const time = Date.now() - startTime;
  result.textContent = `Your reaction time: ${time} ms`;
  startTime = null;
};

startGame();

/* GSAP ANIMATIONS */
gsap.from(".hero-title", { y: 60, opacity: 0, duration: 1 });
gsap.from(".hero-sub", { y: 40, opacity: 0, delay: 0.3 });

gsap.utils.toArray(".section").forEach(section => {
  gsap.from(section, {
    scrollTrigger: section,
    y: 60,
    opacity: 0,
    duration: 1
  });
});

