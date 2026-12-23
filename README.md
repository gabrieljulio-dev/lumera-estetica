# Luméra Estética — demonstração de portfólio

Landing page conceitual para uma clínica fictícia. O projeto não representa uma clínica real e não faz atendimento, envio de mensagens ou agendamentos.

## Estrutura

- `index.html`, `styles.css`, `app.js`: página e interações.
- `config.js`: serviços, FAQ, horários, endereço e contato demonstrativos.
- `assets/brand/`, `assets/fonts/`: identidade SVG/PNG e tipografia local com licenças.
- `assets/*.webp`: fotografias responsivas; a imagem principal oferece o tamanho intermediário de 768 px e os cartões têm variantes compactas.
- `IDENTIDADE_VISUAL.md`, `MATERIAIS_COMERCIAIS.md`: guia visual e pacote comercial.
- `PROGRESSO.md`, `RELATORIO_TESTES.md`, `ENTREGA_FINAL.md`: andamento e evidências.

## Executar e personalizar

Abra `index.html` em Chrome ou sirva a pasta por HTTP local. Atualize `config.js` para serviços, FAQs e dados de contato aprovados; substitua as imagens apenas quando houver licença/autorização; edite o conteúdo e metadados em `index.html`. Não use informações pessoais reais nos formulários demonstrativos.

Os dois formulários validam no navegador, interceptam o envio e mostram uma confirmação fictícia. Nenhum dado é transmitido ou armazenado. Para integrar agenda, CRM ou endpoint, primeiro defina o destino, segurança, retenção, consentimento e custo; depois implemente uma integração real autorizada e teste novamente.

Os SVGs são as fontes da identidade. Os PNGs foram exportados deles em alta resolução e incluem transparência nas versões horizontais e nos monogramas.

## Tecnologias

HTML5 semântico, CSS moderno, JavaScript nativo, Playwright Test, Chromium, axe-core e Lighthouse. Não há framework, build ou dependências de runtime no site.

## Verificações locais

No diretório do workspace Freelancer, `TESTAR_WEB.cmd` roda verificações do projeto, Playwright e Lighthouse. Para verificações rápidas do projeto:

```powershell
node --check PROJETOS_DEMONSTRATIVOS/01_LUMERA_ESTETICA/app.js
node --check PROJETOS_DEMONSTRATIVOS/01_LUMERA_ESTETICA/config.js
node PROJETOS_DEMONSTRATIVOS/01_LUMERA_ESTETICA/scripts/verify-static.mjs
node PROJETOS_DEMONSTRATIVOS/01_LUMERA_ESTETICA/scripts/test-behavior.mjs
```

Consulte `RELATORIO_TESTES.md` para resultados observados e limitações desta etapa.

## Publicação

Esta demonstração está publicada em [https://gabrieljulio-dev.github.io/lumera-estetica/](https://gabrieljulio-dev.github.io/lumera-estetica/), com HTTPS forçado pelo GitHub Pages. O conteúdo da versão Luméra 2.1 corresponde ao checkpoint `fc5f23ea080b9e4032ab5fafdce5a7fa1176b4b0`.

Em produção, a suíte Playwright passou 28/28 em Chromium desktop e mobile; o teste também confirma que os dois formulários continuam locais. Consulte `HOSTING_GITHUB_PAGES.md` para a verificação detalhada e o comando de regressão.
