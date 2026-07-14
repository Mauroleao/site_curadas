Build estático (partials + templates)
====================================

Como funciona
-------------

- Coloque os templates em `src_templates/` usando os marcadores `@@include header@@` e `@@include footer@@` onde quiser inserir os partials.
- Os partials ficam em `partials/header.html` e `partials/footer.html`.
- Rode o script `build.js` com Node.js (v12+ recomendado) para gerar os arquivos finais em `dist/`.

Comandos
--------

Instale o Node.js se necessário e rode:

```bash
node build.js
```

Isso irá gerar a pasta `dist/` com as páginas prontas e copiar `style.css` e a pasta `images/` para facilitar publicação.

Publicação
----------

Você pode publicar o conteúdo de `dist/` em qualquer host estático (GitHub Pages, Netlify, Vercel, etc.). GitHub Pages pode servir diretamente da branch `gh-pages` ou da raiz da branch `master/main` — isso é gratuito.
