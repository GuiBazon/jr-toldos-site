// Preencha os dados dos projetos quando receber as fotos. Veja o README.
const fotos = {
  "foto-toldo-fixo": { src: "", alt: "", legenda: "" },
  "foto-toldo-cortina": { src: "", alt: "", legenda: "" },
  "foto-cobertura": { src: "", alt: "", legenda: "" },
};

for (const [id, { src, alt, legenda }] of Object.entries(fotos)) {
  if (!src) continue;

  const media = document.getElementById(id);
  const foto = document.createElement("img");
  foto.alt = alt;
  foto.loading = "lazy";
  foto.decoding = "async";
  foto.className = "project-photo";
  foto.addEventListener("load", () => {
    media.classList.add("has-photo");
    document.getElementById("fotos-em-breve").hidden = true;
    if (legenda?.trim()) {
      const descricao = media.closest("figure").querySelector(".project-caption");
      descricao.textContent = legenda;
      descricao.hidden = false;
    }
  }, { once: true });
  foto.addEventListener("error", () => foto.remove(), { once: true });
  media.append(foto);
  foto.src = src;
}
