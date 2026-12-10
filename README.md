# Portfólio · Samuel Britto

Site pessoal de apresentação: quem sou, meus projetos em produção (**Fin Balance** e **Vereda**) e minha trajetória como analista de sistemas e desenvolvedor.

🔗 **https://portifoliospb.vercel.app/**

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

Hospedado na Vercel (preset **Other**, sem build). Cada push na `main` publica em produção, e os outros branches ganham um preview.
