# Portfólio Victor Angelo (versão de teste)

Site estático em HTML, CSS e JavaScript puros. Não precisa de instalação nem de build.

## O que tem aqui

- `index.html`: versão em português (página inicial)
- `en/index.html`: versão em inglês
- `assets/css/style.css`: estilos das duas versões
- `assets/js/main.js`: interações (nome que se move com o mouse, botão flutuante, preview da lista, filtros, galeria com ampliação e pausa, copiar e-mail)
- `assets/img/`: imagens em WebP, em dois tamanhos cada
- `404.html`, `favicon.svg`, `.nojekyll`

## Google Analytics (obrigatório em toda página nova)

Toda página nova do site (home, cases, 404, versões PT e EN) e todo novo projeto inserido no portfólio deve ter a tag do Google Analytics, para ter tracking. Fluxo GA4: `G-G20MXMBR3N`.

Cole logo após o `<head>`, uma única vez por página:

```html
<script async src="https://www.googletagmanager.com/gtm.js?id=G-G20MXMBR3N"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
```

Antes de publicar, liste as páginas que ficaram sem a tag (o resultado deve ser vazio):

```
grep -L "G-G20MXMBR3N" $(find . -name "*.html")
```

Para conferir se está chegando dado: GA4 > Relatórios > Tempo real, com o site aberto em outra aba.

## Como publicar no GitHub Pages

1. Crie um repositório público no GitHub (por exemplo, `portfolio`).
2. Envie o conteúdo desta pasta para a raiz do repositório (em "Add file > Upload files", arraste os arquivos e pastas, não o .zip). Confirme com "Commit changes".
3. Vá em Settings > Pages. Em "Build and deployment", escolha "Deploy from a branch", branch `main`, pasta `/ (root)`, e salve.
4. Em alguns minutos o site abre em `https://SEUUSUARIO.github.io/portfolio/`.

Observação: o site usa caminhos relativos, então funciona dentro de `/portfolio/` e também na raiz de um domínio próprio. A página `404.html` usa caminhos absolutos (`/`), então só vai funcionar certinho quando o site estiver num domínio próprio ou num repositório chamado `SEUUSUARIO.github.io`.

## Domínio .com.br (Registro.br)

1. Em Settings > Pages > "Custom domain", digite o domínio e salve (antes de mexer no DNS).
2. No Registro.br, na zona DNS do domínio, crie:
   - 4 registros A, host `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - (opcional) 4 registros AAAA, host `@`: 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153
   - 1 registro CNAME, host `www`, apontando para `SEUUSUARIO.github.io` (sem o nome do repositório)
3. Aguarde a propagação (até 24 horas) e marque "Enforce HTTPS" em Settings > Pages.
4. Não use registros curinga (`*`).

## Depois que o domínio estiver no ar

- Adicionar em cada página as tags `<link rel="canonical">` e `<link rel="alternate" hreflang>` com a URL completa do domínio.
- Criar `sitemap.xml` e `robots.txt` com a URL do domínio.
- Colocar uma imagem de compartilhamento (`og:image`) com a URL completa.

## Ainda é placeholder

- Números "00+" do hero e as linhas Papel, Entregas e Status do projeto em destaque
- Textos do Sobre, imagens em alta resolução e a imagem "Múmia (placeholder)" da galeria
- Links "Ver case" e as linhas da lista levam para `#projetos` até existirem as páginas de case
- Currículo: aponta para arquivos no Google Drive; trocar por PDFs dentro de `assets/`
- As fontes (Schibsted Grotesk e Schibsted Grotesk) vêm do Google Fonts; para o PageSpeed, vale hospedar as fontes no próprio site

## Testar no seu computador

Dentro desta pasta, rode `python3 -m http.server 8000` e abra `http://localhost:8000`.
