# Site Ximenes — HTML, CSS e JavaScript

## Site publicado

O projeto foi preparado para publicacao pelo GitHub Pages:

`https://raelsondsouza.github.io/ximenes-site/`

Os arquivos `server.js`, `start-site.cmd` e `.htaccess` existem somente para testes ou hospedagem local e nao fazem parte da versao publicada.

Este projeto é estático. Não utiliza WordPress, banco de dados, plugins ou framework.

## Abrir o site localmente

1. Dê dois cliques em `start-site.cmd`.
2. Acesse `http://localhost:8090/`.
3. Para encerrar, volte à janela do servidor e pressione `Ctrl+C`.

## Onde alterar cada parte

- `index.html`: textos, links, cards, formulário e ordem das seções.
- `assets/css/styles.css`: cores, tamanhos, espaçamentos, responsividade e animações.
- `assets/js/main.js`: menu mobile, animação de entrada e envio para WhatsApp.
- `assets/images/`: logo e imagens do site.
- `.htaccess`: cabeçalhos e regras de segurança para hospedagem Apache.
- `server.js`: servidor local estático, sem dependências, com cabeçalhos de segurança.

## Cores principais

As cores ficam no início de `assets/css/styles.css`, dentro de `:root`.

```css
--navy-950: #06131f;
--navy-900: #061927;
--cyan-500: #27b4e8;
--cyan-300: #63d2f3;
```

Alterar uma variável atualiza todos os componentes que usam aquela cor.

## Trocar a imagem da torre

Substitua `assets/images/hero-composite.png` por outra imagem com o mesmo nome. O tamanho recomendado é 400 × 574 px, com transparência fora da composição.

## Alterar o WhatsApp

No arquivo `assets/js/main.js`, procure por:

```js
https://wa.me/5561981590757
```

Troque somente os números, mantendo o código do país `55` e sem espaços ou símbolos.

## Segurança implementada

- Política de Segurança de Conteúdo (CSP) restritiva no servidor local e na hospedagem Apache.
- Bloqueio de incorporação do site em frames.
- Bloqueio de detecção incorreta de tipos de arquivo.
- Política de referência sem vazamento de URL.
- Recursos sensíveis do navegador desativados.
- Nenhuma dependência externa ou script de terceiros.
- Formulário sem armazenamento de dados: apenas prepara a conversa no WhatsApp.
- Proteção contra navegação de diretórios e acesso a arquivos internos.
- JavaScript sem `innerHTML`, `eval`, cookies ou armazenamento local.

Ao publicar com HTTPS, configure também HSTS no painel da hospedagem depois de confirmar que todo o domínio e seus subdomínios funcionam exclusivamente em HTTPS.
