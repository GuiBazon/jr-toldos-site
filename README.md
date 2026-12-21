# JR Toldos e Coberturas

Site da JR Toldos e Coberturas, de Franca–SP. A página usa HTML, CSS e JavaScript e pode ser servida diretamente por uma hospedagem estática, como o GitHub Pages.

## Adicionar as fotos

1. Coloque as fotos em `imgs/projetos/`. Prefira arquivos WebP ou JPG com nomes sem espaços, como `toldo-fixo.jpg`.
2. Em [index.html](index.html), procure `id="galeria"` e adicione um bloco `<figure>` para cada projeto. Use o caminho da foto em `href` e em `src` e descreva a imagem em `alt`. A legenda é opcional. Por exemplo:

   ```html
   <figure>
     <a class="project-media" href="./imgs/projetos/toldo-fixo.jpg"
        aria-label="Ver foto. Toldo fixo instalado na entrada de uma casa">
       <img src="./imgs/projetos/toldo-fixo.jpg"
            alt="Toldo fixo instalado na entrada de uma casa"
            loading="lazy" decoding="async">
     </a>
     <figcaption>Toldo fixo para proteger a porta de entrada da chuva.</figcaption>
   </figure>
   ```

3. Para mudar o recorte na página, acrescente `style="object-position: 50% 15%"` à tag `<img>`. O primeiro valor ajusta a posição horizontal e o segundo, a vertical. O visitante pode abrir a foto inteira.
4. Confira se os caminhos apontam para arquivos existentes. Se uma foto não carregar, o site oculta o respectivo projeto quando o JavaScript está disponível.

## Visualizar localmente

Execute `python3 -m http.server 3000` na raiz do repositório e abra `http://localhost:3000`. Nenhuma instalação ou etapa de build é necessária.

O contato usa o WhatsApp **(16) 99124‑4837** e o Instagram **@toldos_jr_coberturas**, que constam no material da empresa no repositório.
