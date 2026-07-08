# FlySafe — Website de Agência de Viagens

Este projeto é um website estático para a FlySafe, uma agência de viagens com foco em reservas de voos, hotéis, pacotes turísticos e seguro de viagem.

## Funcionalidades

- Página inicial com hero section e imagens
- Página de serviços
- Página de galeria de destinos
- Página de contactos com mapa interativo
- Formulários com validação JavaScript
- Menu responsivo
- Dark mode
- Botão voltar ao topo
- Carrosséis e integração com redes sociais
- Páginas de privacidade e termos

## Estrutura do projeto

- `index.html` — página inicial
- `paginas/` — páginas internas
- `css/` — estilos do site
- `js/` — scripts JavaScript
- `imagens/` — imagens e assets

## Como visualizar localmente

1. Abra a pasta do projeto no seu editor.
2. Abra o ficheiro `index.html` no navegador.
3. Ou use um servidor simples, por exemplo:

```bash
cd c:/Users/us/Downloads/Nova pasta
python -m http.server 8000
```

Depois abra:

```text
http://localhost:8000
```

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie o projeto para o repositório.
3. No GitHub, vá a `Settings` > `Pages`.
4. Escolha `Deploy from a branch`.
5. Selecione a branch `main` e a pasta `/root`.
6. Aguarde alguns minutos e aceda ao link gerado.

## Nota

O ficheiro `.nojekyll` foi incluído para evitar problemas com a publicação em GitHub Pages.
