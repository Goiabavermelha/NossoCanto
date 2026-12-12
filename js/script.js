// NOSSO CANTINHO — interações
const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

const menuToggle = $(".menu-toggle");
const nav = $(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

$$(".main-nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Entrada suave dos elementos durante a rolagem.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

$$(".reveal").forEach(element => revealObserver.observe(element));

// Corações flutuantes.
const heartsLayer = $(".floating-hearts");
function createHeart(x = Math.random() * 100) {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = Math.random() > 0.35 ? "♡" : "♥";
  heart.style.left = `${x}%`;
  heart.style.fontSize = `${14 + Math.random() * 19}px`;
  heart.style.animationDuration = `${3 + Math.random() * 2}s`;
  heartsLayer.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove());
}
let heartTimer = setInterval(() => createHeart(), 1250);

function heartBurst(amount = 14) {
  for (let i = 0; i < amount; i++) {
    setTimeout(() => createHeart(20 + Math.random() * 60), i * 90);
  }
}

// Cartinha.
const letterModal = $("#letter-modal");
const envelope = $("#envelope");
function openLetter() {
  envelope.classList.add("is-open");
  letterModal.hidden = false;
  document.body.style.overflow = "hidden";
  heartBurst(12);
}
function closeLetter() {
  letterModal.hidden = true;
  document.body.style.overflow = "";
}
envelope.addEventListener("click", openLetter);
$$("[data-close]").forEach(element => element.addEventListener("click", closeLetter));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !letterModal.hidden) closeLetter();
});

// Motivos para amar.
const reasonResult = $("#reason-result");
$$(".reason-heart").forEach(button => {
  button.addEventListener("click", () => {
    reasonResult.textContent = button.dataset.reason;
    heartBurst(5);
  });
});

// Surpresas.
const toast = $("#toast");
let toastTimeout;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 3200);
}
$("#surprise-button").addEventListener("click", () => {
  document.querySelector("#surpresa").scrollIntoView({ behavior: "smooth" });
  heartBurst(18);
});
// Revelação final em tela cheia.
const grandReveal = $("#grand-reveal");
const closeGrandReveal = $("#close-grand-reveal");
let grandParticleTimer;

function createGrandParticle() {
  if (!grandReveal || grandReveal.hidden) return;
  const particle = document.createElement("span");
  particle.className = "grand-particle";
  particle.textContent = Math.random() > 0.35 ? "♡" : "✦";
  particle.style.left = `${Math.random() * 100}%`;
  particle.style.fontSize = `${14 + Math.random() * 24}px`;
  particle.style.animationDuration = `${4 + Math.random() * 4}s`;
  grandReveal.appendChild(particle);
  particle.addEventListener("animationend", () => particle.remove());
}

function openGrandReveal() {
  grandReveal.hidden = false;
  document.body.classList.add("grand-open");
  heartBurst(30);
  for (let i = 0; i < 22; i++) {
    setTimeout(createGrandParticle, i * 100);
  }
  grandParticleTimer = setInterval(createGrandParticle, 450);
  closeGrandReveal.focus();
}

function closeGrandRevealModal() {
  grandReveal.hidden = true;
  document.body.classList.remove("grand-open");
  clearInterval(grandParticleTimer);
  $("#final-surprise").focus();
}

$("#final-surprise").addEventListener("click", openGrandReveal);
closeGrandReveal.addEventListener("click", closeGrandRevealModal);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !grandReveal.hidden) closeGrandRevealModal();
});

// Contagem desde o dia em que Eduardo pediu o Instagram da Gabi.
function updateRelationshipCounter() {
  const firstInstagramDay = new Date(2026, 8, 20); // 20 de setembro de 2026
  const today = new Date();
  const start = new Date(firstInstagramDay.getFullYear(), firstInstagramDay.getMonth(), firstInstagramDay.getDate());
  const current = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const days = Math.max(0, Math.floor((current - start) / 86400000));
  const counter = $("#relationship-counter");
  if (counter) counter.textContent = `${days} dias desde aquele primeiro passo ♡`;
}
updateRelationshipCounter();

// Fecha o menu se a tela for redimensionada para desktop.
window.addEventListener("resize", () => {
  if (window.innerWidth > 800) {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  }
});
