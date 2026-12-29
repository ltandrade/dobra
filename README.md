# Dobra

Painel de distorções de imagem em loop. Abre uma imagem, aplica um de doze efeitos (onda, derreter, fatias, RGB, esticar, ordenar, pontilhado, dobra, rasgo, linhas, redemoinho, mosaico), ajusta força, tamanho e ângulo e gera um GIF animado que fecha o loop.

## Como abrir

Abra `index.html` no navegador. Não precisa instalar nada. As fontes vêm do Google Fonts, então a tipografia certa só aparece com internet.

## Arquivos

- `index.html` e `dobra.css`: o painel.
- `main.js`: a interface e as ações (prévia, aplicar, salvar GIF).
- `engine.js`: o motor das distorções, em C compilado para WebAssembly, com a mesma coisa em JavaScript para quando o WebAssembly não existe.
- `gif.js`: o codificador de GIF.

## O que saber

- O painel foi escrito para rodar também dentro do Photoshop, como plugin. Aqui estão só os arquivos da prévia no navegador: o manifesto do plugin e o código-fonte em C do motor não fazem parte deste repositório.
- No navegador, "Aplicar na camada" gera um PNG para baixar e "Montar vídeo" não aparece, porque depende do Photoshop.
- Os arquivos são uma cópia do artifact "Dobra — distorções em loop", feito no Claude.
