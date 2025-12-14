// Alternar tema claro/escuro
const themeButton = document.getElementById("themeButton");
const body = document.body;

// Verifica se já existe preferência salva
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  body.classList.add("dark");
  themeButton.textContent = "☀️ Modo claro";
} else {
  themeButton.textContent = "🌙 Modo escuro";
}

themeButton.addEventListener("click", () => {
  body.classList.toggle("dark");

  const isDark = body.classList.contains("dark");
  themeButton.textContent = isDark ? "☀️ Modo claro" : "🌙 Modo escuro";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// Lógica dos botões "Sim" e "Não"
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const message = document.getElementById("message");

yesButton.addEventListener("click", () => {
  message.textContent = "Sabia! Agora você é oficialmente minha namorada 💕";
  message.style.color = "#d6336c";

  // Animação simples no botão "Sim"
  yesButton.style.transform = "scale(1.05)";
  setTimeout(() => {
    yesButton.style.transform = "scale(1)";
  }, 200);
});

noButton.addEventListener("click", () => {
  message.textContent = "Tem certeza? Porque meu coração já escolheu você... 🥺";
  message.style.color = "#e67700";

  // Fazer o botão "Não" “fugir” no mobile/desktop
  const randomX = Math.floor(Math.random() * 120) - 60; // -60 a 60
  const randomY = Math.floor(Math.random() * 60) - 30;  // -30 a 30

  noButton.style.position = "relative";
  noButton.style.left = randomX + "px";
  noButton.style.top = randomY + "px";
});