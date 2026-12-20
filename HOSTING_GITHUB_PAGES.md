# GitHub Pages — publicação da demonstração

## Estado

Projeto estático compatível com Pages: `index.html` está na raiz; CSS, JavaScript e imagens usam caminhos relativos; fontes externas usam HTTPS. Footer e formulários identificam explicitamente que é uma demonstração fictícia. O formulário é local e não envia nem armazena dados. Não há CNAME, deploy workflow, domínio próprio, backend ou credenciais.

**Publicado:** [https://gabrieljulio-dev.github.io/lumera-estetica/](https://gabrieljulio-dev.github.io/lumera-estetica/). GitHub Pages está construído a partir de `main / (root)`; HTTPS está forçado pela configuração do repositório. O acesso HTTP respondeu com redirecionamento 301 para HTTPS e a página HTTPS respondeu 200.

## Verificações de publicação

- HTML, CSS, scripts, config, favicon e imagens PNG/WebP responderam 200.
- Título e aviso “não representa uma clínica real” foram confirmados na resposta pública.
- Playwright contra a URL publicada passou 28/28 em desktop e mobile: navegação e âncoras, menu, FAQ, responsividade, axe-core, console, validação dos dois formulários e ausência de POST/armazenamento.
- Teste remoto: [workflow 50656529490](https://github.com/gabrieljulio-dev/lumera-estetica/actions/runs/50656529490).
- Os formulários continuam demonstrativos; não preencher com dados pessoais reais. Não há backend nem agendamento.

## Testar em futuras atualizações

Em **Actions → Website quality → Run workflow**, marcar **Test the published GitHub Pages site instead of the local test server**. Isso direciona Playwright para a URL pública e pula Lighthouse redundante. Sem marcar, o workflow testa localmente. O workflow de CI não publica Pages; a hospedagem publica `main / (root)` diretamente.
