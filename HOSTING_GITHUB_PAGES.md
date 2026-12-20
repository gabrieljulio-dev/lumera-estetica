# Preparação de GitHub Pages

## Estado

Projeto estático compatível com Pages: `index.html` está na raiz; CSS, JavaScript e imagens usam caminhos relativos; fontes externas usam HTTPS. Footer e formulários identificam explicitamente que é uma demonstração fictícia. O formulário é local e não envia nem armazena dados. Não há CNAME, deploy workflow, domínio próprio, backend ou credenciais.

**Pages não está habilitado.** Não publicar sem autorização final. Em GitHub Free o repositório precisa ser público para usar Pages, e conteúdo da página será público. O domínio `github.io` serve sites com HTTPS e permite enforcement de HTTPS.

## Habilitar só após aprovação

1. Aprovar que `gabrieljulio-dev/lumera-estetica` fique público.
2. Na página do repositório: **Settings → Pages → Build and deployment → Deploy from a branch**.
3. Branch `main`, pasta `/(root)`, **Save**.
4. Quando a página ficar disponível, habilitar **Enforce HTTPS** em **Settings → Pages**.
5. Confirmar `https://gabrieljulio-dev.github.io/lumera-estetica/`, imagens, fontes, navegação e avisos. Nenhum dado real deve ser usado nos formulários.

O workflow de CI não publica páginas. Lighthouse e Playwright não devem usar formulários reais.
