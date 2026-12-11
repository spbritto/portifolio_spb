# Portfólio · Samuel Britto

Site pessoal de apresentação: quem sou, como penso, os produtos autorais que construí (**FinBalance** e **Vereda**) e as experiências que moldaram minha atuação em engenharia de software. A trajetória cronológica completa fica no LinkedIn.

🔗 **https://portifoliospb.vercel.app/**

## Estrutura

```
index.html            página única (Apresentação, Produtos autorais, Experiência aplicada, Abordagem, Contato)
assets/css/style.css  tema escuro, layout e animações
assets/js/main.js     revelação das seções ao rolar, menu do celular e destaque da seção atual
assets/img/           foto e favicon
```

Site estático, sem build: HTML, CSS e um pouco de JavaScript.

## Rodar localmente

```bash
python3 -m http.server 8000   # http://localhost:8000
```

## Publicação

Hospedado na Vercel (preset **Other**, sem build). Cada push na `main` publica em produção, e os outros branches ganham um preview.
