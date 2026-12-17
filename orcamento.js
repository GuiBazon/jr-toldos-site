const formulario = document.getElementById("form-orcamento");
const campoCidade = formulario.elements.namedItem("cidade");
const campoServico = formulario.elements.namedItem("servico");
const comoMedir = document.getElementById("como-medir");
const campoVisita = formulario.elements.namedItem("visita");
const taxaVisita = document.getElementById("taxa-visita");
const linkWhatsApp = document.getElementById("whatsapp-direto");

function orientarMedicao() {
  comoMedir.hidden = !campoServico.value;
  comoMedir.textContent = campoServico.value === "Toldo cortina"
    ? "Informe a largura e a altura do vão."
    : "Informe a largura e o avanço a partir da parede.";
}

for (const link of document.querySelectorAll("[data-servico]")) {
  link.addEventListener("click", () => {
    campoServico.value = link.dataset.servico;
    orientarMedicao();
  });
}

function mostrarTaxa() {
  taxaVisita.hidden = !campoVisita.checked;
}

campoServico.addEventListener("change", orientarMedicao);
campoVisita.addEventListener("change", mostrarTaxa);
window.addEventListener("pageshow", () => {
  orientarMedicao();
  mostrarTaxa();
});
campoCidade.addEventListener("input", () => campoCidade.setCustomValidity(""));

formulario.addEventListener("submit", (event) => {
  event.preventDefault();
  const dados = new FormData(formulario);
  const cidade = campoCidade.value.trim();
  const medidas = dados.get("medidas").trim();

  if (!cidade) {
    campoCidade.setCustomValidity("Digite a cidade da instalação.");
    campoCidade.reportValidity();
    return;
  }

  const mensagem = [
    "Olá, JR Toldos! Gostaria de pedir um orçamento.",
    campoServico.value
      ? `Serviço: ${campoServico.value}`
      : "Preciso de ajuda para escolher o tipo de toldo ou cobertura.",
    `Cidade da instalação: ${cidade}`,
  ];
  if (medidas) mensagem.push(`Medidas aproximadas: ${medidas}`);
  if (campoVisita.checked) mensagem.push("Gostaria de combinar uma visita para medir o local.");

  const destino = new URL(linkWhatsApp.href);
  destino.searchParams.set("text", mensagem.join("\n"));
  window.location.assign(destino.href);
});

formulario.hidden = false;
