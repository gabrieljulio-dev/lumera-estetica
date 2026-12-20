# Auditoria pública — lumera-estetica

## Incluído intencionalmente

- `index.html`, `styles.css`, `app.js`, `config.js` e `assets/` (favicon, PNG/WebP da imagem demonstrativa).
- Testes Playwright/axe-core, servidor local mínimo, runner Lighthouse, package manifests e um workflow CI sem segredos.
- Documentação pública da demonstração e configuração futura do Pages.

## Verificações

- Sem pasta `FREELANCER`, documentos comerciais internos, backups, clientes, propostas ou relatórios do workspace privado.
- `config.js` mantém WhatsApp vazio e endereço/horários demonstrativos; nenhuma credencial, token, e-mail pessoal ou telefone real esperado.
- Formulários só executam validação local. O site não tem backend nem APIs de envio.
- Caminhos locais relativos: CSS, scripts, favicon e imagem resolvem a partir da raiz do projeto Pages.
- Fontes do Google usam HTTPS. O CTA e os formulários não fazem agendamento.
- O texto do rodapé informa que não representa clínica real; formulários avisam que não fazem solicitação real.
- O workflow não recebe secrets e tem `contents: read`. Jobs de navegador rodam em push/PR que alteram código/testes; Lighthouse roda semanalmente ou manualmente para reduzir execuções.

## Auditoria final antes de tornar público

- Antes da mudança de visibilidade, o histórico anterior foi substituído por um commit raiz limpo com apenas os 20 caminhos listados. Isso removeu dos objetos publicáveis exemplos de contato antigos que não pertencem ao produto, ainda que fossem fictícios. Os commits seguintes mantêm apenas código, QA e documentação desta demonstração.
- Busca em conteúdo textual do histórico por formatos de tokens GitHub, chaves AWS, chaves privadas PEM, tokens Stripe e tokens Slack: nenhuma ocorrência.
- Os únicos e-mails no conteúdo são marcadores de teste em `example.invalid` e o endereço de contato vazio na interface; o autor dos commits usa somente o endereço GitHub noreply baseado no ID público da conta.
- A demonstração usa nome e endereço fictícios. Testes contêm nomes, e-mail e telefone claramente sintéticos. Nenhum formulário envia ou armazena esses valores.
- O estado de Actions contém apenas execuções de QA do site e logs sem credenciais; Playwright passou 28/28 e Lighthouse gerou os relatórios mobile e desktop.
- Nenhum arquivo de clientes, propostas, documentação comercial interna, backup, projeto irmão ou arquivo da raiz `FREELANCER` está no repositório.
- A primeira tentativa de Playwright no domínio público encontrou um detalhe de Project Pages: os testes usavam `/` e iam para a raiz do host, que retornava 404. Os casos agora navegam relativo ao `baseURL`; critérios não foram removidos. O workflow remoto no site publicado passou 28/28 em desktop e mobile.
- A ação manual `test_live_site` escolhe a URL pública; Lighthouse local é pulado nessa execução para evitar minutos redundantes. O fluxo de push segue testando o servidor local.

## Runner Lighthouse em CI

No runner GitHub Actions Ubuntu, Chrome exigiu flags de compatibilidade de sandbox somente no processo Chromium efêmero do job. Nenhuma configuração da máquina local é alterada. O job tem `contents: read`, sem secrets, e recebe só código desta demonstração.
