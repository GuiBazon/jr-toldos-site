const galeria = document.getElementById("galeria");
const ampliacao = document.querySelector(".photo-dialog");
const legendaAmpliada = ampliacao.querySelector("figcaption");
const fotoAmpliada = new Image();

function exibirFoto(foto, legenda) {
  fotoAmpliada.src = foto.src;
  fotoAmpliada.alt = foto.alt;
  legendaAmpliada.textContent = legenda;
  legendaAmpliada.before(fotoAmpliada);
  ampliacao.showModal();
}

ampliacao.addEventListener("click", (event) => {
  if (event.target === ampliacao) ampliacao.close();
});

for (const projeto of galeria.querySelectorAll("figure")) {
  const link = projeto.querySelector(".project-media");
  const foto = link.querySelector("img");
  const legenda = projeto.querySelector("figcaption")?.textContent ?? "";

  foto.addEventListener("error", () => projeto.remove(), { once: true });
  if (foto.complete && !foto.naturalWidth) projeto.remove();

  link.addEventListener("click", (event) => {
    if (!ampliacao.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    exibirFoto(foto, legenda);
  });
}
