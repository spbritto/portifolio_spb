# Portfólio · Samuel Britto

Site pessoal de apresentação: quem sou, meus projetos em produção (**Fin Balance** e **Vereda**) e minha trajetória como analista de sistemas e desenvolvedor.

🔗 **https://spbritto.github.io/portifolio_spb/**

## Estrutura

```
index.html            página única (Projetos, Sobre, Carreira, Contato)
assets/css/style.css  tema escuro, layout e animações
assets/js/main.js     revelação das seções ao rolar
assets/img/           foto e favicon
```

Site estático, sem build: HTML, CSS e um pouco de JavaScript.

## Rodar localmente

```bash
python3 -m http.server 8000   # http://localhost:8000
```

## Publicação

Cada push na `main` publica o site no GitHub Pages pelo workflow `.github/workflows/pages.yml`.
