document.addEventListener("DOMContentLoaded", () => {
  console.log("Portfólio carregado com sucesso 🚀");

  // Menu mobile (futuro)
  const menuButton = document.querySelector("button.lg\\:hidden");
  const nav = document.querySelector("nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      nav.classList.toggle("hidden");
    });
  }
});
