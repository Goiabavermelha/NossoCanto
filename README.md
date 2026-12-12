# Nosso Cantinho ♡

Site romântico feito por Eduardo para Gabi, usando HTML, CSS e JavaScript puro.

## Como abrir
1. Extraia o arquivo ZIP.
2. Abra a pasta `nosso-cantinho`.
3. Dê dois cliques em `index.html` para abrir no navegador.

Não precisa instalar nada.

## Como adicionar suas fotos
As áreas de foto são espaços reservados. Para colocar suas imagens:
1. Copie as fotos para `assets/fotos/`.
2. Abra `index.html`.
3. Encontre os blocos `photo-placeholder` e `memory-placeholder`.
4. Substitua cada bloco interno por uma imagem, por exemplo:

```html
<img src="assets/fotos/nossa-foto.jpg" alt="Eduardo e Gabi juntos">
```

Para a imagem principal, use a classe `hero-image`:
```html
<img class="hero-image" src="assets/fotos/nossa-foto.jpg" alt="Eduardo e Gabi">
```

Depois, adicione ao final de `css/style.css`:
```css
.hero-photo { overflow: hidden; }
.hero-image {
  display: block;
  width: 100%;
  height: 320px;
  object-fit: cover;
}
.memory-placeholder img {
  width: 100%;
  height: 100%;
  min-height: 190px;
  object-fit: cover;
}
```

## Personalização
- Nome dela, seu nome e textos: `index.html`.
- Cores, fontes e aparência: `css/style.css`.
- Interações e animações: `js/script.js`.
- Data de namoro: atualmente definida como 20/09/2026 em `js/script.js`.

## Música
A música ainda não está configurada. Se quiser adicionar uma música que você tenha direito de usar, coloque o arquivo em `assets/musicas/` e podemos incluir um botão de play/pause. Navegadores normalmente exigem que a pessoa clique antes de iniciar áudio.

## Publicar gratuitamente
Você pode publicar a pasta em serviços como GitHub Pages ou Netlify. Mantenha a estrutura de pastas ao enviar.


## Fotos adicionadas
As cinco fotos enviadas já estão organizadas em `assets/fotos` e aparecem na página:
1. Primeiro selinho
2. Comemoração de dois meses
3. Aniversário do sobrinho
4. Primeira vez na casa dela
5. Primeira vez na academia juntos

Para trocar alguma foto no futuro, mantenha o nome do arquivo correspondente ou atualize o caminho no `index.html`.
