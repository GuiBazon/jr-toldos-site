// Use uma chave diferente para cada foto. A legenda e a posição do recorte são opcionais.
const fotos = {
  "foto-toldo-fixo": {
    src: "./imgs/toldofixo1.jpg",
    alt: "Cobertura translúcida entre as paredes de um corredor lateral",
    legenda: "Toldo fixo para proteger a passagem sem perder a luz natural.",
    posicao: "50% 12%",
  },
  "detalhe-toldo-fixo": {
    src: "./imgs/toldofixo2.jpg",
    alt: "Vista da estrutura preta de sustentação pelo outro lado do corredor",
    legenda: "Detalhe da estrutura metálica sobre a área de serviço.",
    posicao: "50% 0%",
  },
  "foto-toldo-cortina": { src: "", alt: "", legenda: "" },
  "foto-cobertura": { src: "", alt: "", legenda: "" },
};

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

for (const [id, { src, alt, legenda = "", posicao }] of Object.entries(fotos)) {
  if (!src) continue;

  const projeto = document.createElement("figure");
  projeto.id = id;

  const link = document.createElement("a");
  link.href = src;
  link.setAttribute("aria-label", `Ampliar foto. ${alt}`);
  link.className = "project-media";

  const foto = document.createElement("img");
  foto.alt = alt;
  foto.loading = "lazy";
  foto.decoding = "async";
  if (posicao) foto.style.objectPosition = posicao;

  foto.addEventListener("error", () => projeto.remove(), { once: true });
  link.addEventListener("click", (event) => {
    if (!ampliacao.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    exibirFoto(foto, legenda);
  });

  link.append(foto);
  projeto.append(link);
  if (legenda) {
    const descricao = document.createElement("figcaption");
    descricao.textContent = legenda;
    projeto.append(descricao);
  }

  galeria.append(projeto);
  foto.src = src;
}
