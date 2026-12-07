const formulario = document.getElementById("form-orcamento");
const campoCidade = formulario.elements.namedItem("cidade");
const linkWhatsApp = document.getElementById("whatsapp-direto");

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
    "Olá! Quero pedir um pré-orçamento com a JR Toldos.",
    `Serviço: ${dados.get("servico")}`,
    `Cidade da instalação: ${cidade}`,
  ];
  if (medidas) mensagem.push(`Medidas aproximadas: ${medidas}`);

  const destino = new URL(linkWhatsApp.href);
  destino.searchParams.set("text", mensagem.join("\n"));
  window.location.assign(destino.href);
});

formulario.hidden = false;
