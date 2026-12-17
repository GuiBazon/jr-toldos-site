const botaoMenu = document.querySelector(".menu-toggle");
const navegacao = document.getElementById("navegacao");
const telaPequena = window.matchMedia("(max-width: 55rem)");

function exibirMenu(aberto) {
  botaoMenu.setAttribute("aria-expanded", String(aberto));
  navegacao.hidden = telaPequena.matches && !aberto;
}

function ajustarNavegacao() {
  botaoMenu.hidden = !telaPequena.matches;
  exibirMenu(false);
}

botaoMenu.addEventListener("click", () => exibirMenu(navegacao.hidden));
navegacao.addEventListener("click", (event) => {
  if (event.target.closest("a")) exibirMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && telaPequena.matches && !navegacao.hidden) {
    exibirMenu(false);
    botaoMenu.focus();
  }
});

telaPequena.addEventListener("change", ajustarNavegacao);
ajustarNavegacao();
