# Site Ximenes - HTML, CSS e JavaScript

## Site publicado

O projeto foi preparado para publicacao pelo GitHub Pages:

`https://raelsondsouza.github.io/ximenes-site/`

Os arquivos `server.js`, `start-site.cmd` e `.htaccess` existem somente para testes ou hospedagem local e nao fazem parte da versao publicada.

Este projeto � est�tico. N�o utiliza WordPress, banco de dados, plugins ou framework.

## Abrir o site localmente

1. D� dois cliques em `start-site.cmd`.
2. Acesse `http://localhost:8090/`.
3. Para encerrar, volte � janela do servidor e pressione `Ctrl+C`.

## Onde alterar cada parte

- `index.html`: textos, links, cards, formul�rio e ordem das se��es.
- `assets/css/styles.css`: cores, tamanhos, espa�amentos, responsividade e anima��es.
- `assets/js/main.js`: menu mobile, anima��o de entrada e envio para WhatsApp.
- `assets/images/`: logo e imagens do site.
- `.htaccess`: cabe�alhos e regras de seguran�a para hospedagem Apache.
- `server.js`: servidor local est�tico, sem depend�ncias, com cabe�alhos de seguran�a.

## Cores principais

As cores ficam no in�cio de `assets/css/styles.css`, dentro de `:root`.

```css
--navy-950: #06131f;
--navy-900: #061927;
--cyan-500: #27b4e8;
--cyan-300: #63d2f3;
```

Alterar uma vari�vel atualiza todos os componentes que usam aquela cor.

## Trocar a imagem da torre

Substitua `assets/images/hero-composite.png` por outra imagem com o mesmo nome. O tamanho recomendado � 400 � 574 px, com transpar�ncia fora da composi��o.

## Alterar o WhatsApp

No arquivo `assets/js/main.js`, procure por:

```js
https://wa.me/5561981590757
```

Troque somente os n�meros, mantendo o c�digo do pa�s `55` e sem espa�os ou s�mbolos.

## Seguran�a implementada

- Pol�tica de Seguran�a de Conte�do (CSP) restritiva no servidor local e na hospedagem Apache.
- Bloqueio de incorpora��o do site em frames.
- Bloqueio de detec��o incorreta de tipos de arquivo.
- Pol�tica de refer�ncia sem vazamento de URL.
- Recursos sens�veis do navegador desativados.
- Nenhuma depend�ncia externa ou script de terceiros.
- Formul�rio sem armazenamento de dados: apenas prepara a conversa no WhatsApp.
- Prote��o contra navega��o de diret�rios e acesso a arquivos internos.
- JavaScript sem `innerHTML`, `eval`, cookies ou armazenamento local.

Ao publicar com HTTPS, configure tamb�m HSTS no painel da hospedagem depois de confirmar que todo o dom�nio e seus subdom�nios funcionam exclusivamente em HTTPS.

