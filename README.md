# Portfólio — Otavio Martins

Portfólio pessoal de Otavio Martins, desenvolvedor full stack em Jaú, SP. O site apresenta
projetos reais, stack por camada, trajetória e formas de contato, em português e inglês.

## Funcionalidades

- Layout responsivo de 320px a telas largas.
- Temas claro e escuro, com preferência salva e respeito ao sistema.
- Alternância de idioma PT/EN instantânea, sem recarregar a página.
- Navegação mobile em drawer, links ativos, animações de entrada e cópia de e-mail.
- Conteúdo em HTML semântico, com foco visível, skip link e suporte a redução de movimento.

## Tecnologias

- HTML5, CSS3 e JavaScript vanilla.
- Tokens de design documentados em `DESIGN.md`.
- Tipografia Bricolage Grotesque, Inter e Instrument Serif via Google Fonts.
- Imagens otimizadas em WebP.

Sem framework, sem build e sem dependências de runtime.

## Estrutura

```
index.html          página principal
Css/style.css       estilos e tokens
js/translations.js  textos PT/EN
js/i18n.js          troca de idioma
js/main.js          tema, menu, reveal e cópia de e-mail
img/                imagens, currículo, favicon e OG image
```

## Como executar

Abra `index.html` no navegador ou sirva a pasta localmente:

```bash
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Contato

- E-mail: otaviomficho@gmail.com
- LinkedIn: [linkedin.com/in/otavio-martins2004](https://linkedin.com/in/otavio-martins2004)
- GitHub: [github.com/TavossX](https://github.com/TavossX)
