# LITTA — Portfolio 3.2

Abra index.html no Chrome. Não precisa instalar bibliotecas nem compilar.

## Publicar
1. Crie o repositório público `Polittaa.github.io` no GitHub.
2. Envie todos os arquivos desta pasta (extraídos, não o ZIP), com index.html na raiz.
3. Em Settings > Pages > Build and deployment, escolha Deploy from a branch, main, /(root), Save.
4. O GitHub Pages informará o endereço https://polittaa.github.io/ quando a publicação estiver pronta.

## Atualizar projetos
Edite projects-data.js. Os cartões da aba Projects são gerados automaticamente e traduzidos pelo seletor PT/EN. Cada objeto contém id único, name, status, technologies, description (pt/en), details (pt/en), github (URL do repositório). Para concluir Vestigia, altere seu status de development para completed, atualize as descrições e acrescente a URL real. Para outro projeto, siga o exemplo comentado no arquivo. Não altere o CSS ou o código de animação. No GitHub, clique no lápis para editar o arquivo e em Commit changes para publicar. O mesmo endereço do site continua válido.

## Arquivos
- index.html: estrutura e páginas
- style.css: estilo e adaptação mobile
- locale-data.js: textos PT/EN
- projects-data.js: cadastro de projetos
- script.js: navegação, idioma, filtros e digital interativa
- .nojekyll: site estático sem processamento Jekyll

A digital é uma ilustração sintética, desenhada com partículas em Canvas, não uma impressão biométrica real. A resolução se adapta à tela (até 3x densidade); não há imagem raster para ampliar. Sem dependências externas. A preferência de idioma é armazenada localmente quando disponível. Revise informações públicas e projetos antes de publicar.

## Arte da página inicial (v3.3)
O fundo é uma ilustração de investigação fictícia em WebP, com enquadramento separado para celular. Não representa um caso real. Os arquivos estão em `assets/`.
