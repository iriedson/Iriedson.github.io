# my-site

Site pessoal de Iriedson Vilar, publicado em
https://iriedsonsouto.github.io/my-site/

A página inicial é uma mesa de escritório em 3D; cada objeto abre uma seção.
Todo o site está em português e inglês.

Feito com React 19, React Router 7, three.js e Vite.

## Rodando localmente

Requer Node.js 22.12 ou mais novo.

```bash
npm install
npm run dev        # servidor de desenvolvimento
npm run build      # gera o site em dist/
npm run preview    # serve o build localmente
```

## Deploy

Cada push na branch `main` dispara o workflow
`.github/workflows/deploy.yml`, que gera o build e publica no GitHub Pages
pelas actions oficiais (`actions/upload-pages-artifact` e
`actions/deploy-pages`).

Em **Settings → Pages** do repositório, a opção **Source** precisa estar em
**GitHub Actions**.

## Atualizando o conteúdo

Os textos ficam em `src/data/`. Campos no formato `{ pt, en }` precisam das
duas versões.

- `profile.js`: apresentação, cargos e contatos
- `cv.js`: currículo completo, em português e em inglês
- `publications.js`: artigos e registros de software
- `projects.js`: sites no ar e projetos antigos
- `strings.js`: textos da interface

O currículo abre em `/my-site/sobre?cv`, e o botão "baixar PDF" usa a impressão
do navegador. Para abrir o site em um idioma específico, use `?lang=pt` ou
`?lang=en`.
