// Preencha src e alt quando receber as fotos. Veja o README para um exemplo.
const fotos = {
  "foto-toldo-fixo": { src: "", alt: "" },
  "foto-toldo-cortina": { src: "", alt: "" },
  "foto-cobertura": { src: "", alt: "" },
};

for (const [id, { src, alt }] of Object.entries(fotos)) {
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
  }, { once: true });
  foto.addEventListener("error", () => foto.remove(), { once: true });
  media.append(foto);
  foto.src = src;
}
