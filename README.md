# JR Toldos e Coberturas

Site da JR Toldos e Coberturas, de Franca–SP. A página usa HTML, CSS e JavaScript e pode ser servida diretamente por uma hospedagem estática, como o GitHub Pages.

## Adicionar as fotos

1. Coloque as fotos em `imgs/projetos/`. Prefira arquivos WebP ou JPG com nomes sem espaços, como `toldo-fixo.jpg`.
2. Em [fotos.js](fotos.js), preencha `src` com o caminho da foto e `alt` com uma descrição curta do que aparece na imagem. Em `legenda`, conte o que foi instalado e qual necessidade o projeto atendeu. A legenda é opcional. Exemplo para o primeiro espaço:

   ```js
   "foto-toldo-fixo": {
     src: "./imgs/projetos/toldo-fixo.jpg",
     alt: "Toldo fixo instalado na entrada de uma casa",
     legenda: "Toldo fixo para proteger a porta de entrada da chuva.",
   },
   ```

3. Repita para `foto-toldo-cortina` e `foto-cobertura`. Os espaços ainda sem foto continuam exibindo os desenhos. O aviso “Fotos em breve” desaparece quando a primeira foto é exibida.

## Visualizar localmente

Execute `python3 -m http.server 3000` na raiz do repositório e abra `http://localhost:3000`. Nenhuma instalação ou etapa de build é necessária.

O contato usa o WhatsApp **(16) 99124‑4837** e o Instagram **@toldos_jr_coberturas**, que constam no material da empresa no repositório.
