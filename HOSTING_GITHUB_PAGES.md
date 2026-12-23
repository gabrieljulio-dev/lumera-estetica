# GitHub Pages — publicação da demonstração

## Estado

Projeto estático compatível com Pages: `index.html` está na raiz; CSS, JavaScript e imagens usam caminhos relativos; fontes externas usam HTTPS. Footer e formulários identificam explicitamente que é uma demonstração fictícia. O formulário é local e não envia nem armazena dados. Não há CNAME, deploy workflow, domínio próprio, backend ou credenciais.

**Publicado:** [https://gabrieljulio-dev.github.io/lumera-estetica/](https://gabrieljulio-dev.github.io/lumera-estetica/). GitHub Pages está construído a partir de `main / (root)`; HTTPS está forçado pela configuração do repositório. O acesso HTTP respondeu com redirecionamento 301 para HTTPS e a página HTTPS respondeu 200.

## Verificações de publicação — 23/12/2026

- HTTPS público respondeu 200. O conteúdo do site veio do checkpoint `fc5f23ea080b9e4032ab5fafdce5a7fa1176b4b0`; commits posteriores atualizam documentação e infraestrutura de teste sem alterar o site.
- Playwright contra a URL publicada passou **28/28** em Chromium desktop e mobile. Cobriu conteúdo e CTA do hero, navegação/âncoras, menu, FAQ, 11 larguras, formulários, estado local, axe-core e console.
- Verificação adicional nos dois perfis confirmou 10 imagens decodificadas, Manrope e Cormorant Garamond carregadas, zero âncoras quebradas, zero violações axe, zero erros de console e zero requisições de envio. Os formulários exibiram as confirmações demonstrativas sem transmissão.
- A suíte foi ajustada para os rótulos e o conteúdo aprovados na versão 2.1; o teste de imagem aguarda `decode()` antes de avaliar. O servidor de QA mantém uma allowlist explícita para os arquivos atuais da marca, fontes e imagens, evitando 404 no runner local da nuvem. Critérios funcionais e de acessibilidade foram preservados.
- GitHub Actions passou no commit `838fd8a4073964cc063423bd1eb7215f5da7c3e1`: [workflow Website quality](https://github.com/gabrieljulio-dev/lumera-estetica/actions/runs/51345509871). O Pages também concluiu o deploy da branch `main`: [workflow de publicação](https://github.com/gabrieljulio-dev/lumera-estetica/actions/runs/51345879103). A aplicação publicada corresponde ao checkpoint `fc5f23e`; os commits posteriores só atualizam testes e documentação.
- Os formulários continuam demonstrativos; não preencher com dados pessoais reais. Não há backend nem agendamento.

## Testar em futuras atualizações

Em **Actions → Website quality → Run workflow**, marcar **Test the published GitHub Pages site instead of the local test server**. Isso direciona Playwright para a URL pública e pula Lighthouse redundante. Sem marcar, o workflow testa localmente. O workflow de CI não publica Pages; a hospedagem publica `main / (root)` diretamente.
