# Luméra Estética — demonstração fictícia

Landing page estática de portfólio para uma clínica fictícia de estética. **Não representa um negócio real.** Endereço, horários e contatos são demonstrativos. Formulários não enviam nem armazenam dados e não realizam agendamentos.

Esta pasta é o repositório independente pretendido `gabrieljulio-dev/lumera-estetica`. Ela não contém a pasta `FREELANCER`, clientes, propostas, documentos internos ou backups.

## Testes

Em alterações de site, assets ou testes, GitHub Actions executará os 28 testes Playwright nos projetos Chromium desktop e mobile. Os cenários incluem responsividade, navegação, formulários, interações, axe-core e console. Para reduzir consumo, Lighthouse desktop/mobile executa semanalmente e ao iniciar o workflow manualmente.

Para executar localmente:

```powershell
npm ci
npx playwright install chromium
npm run test:browser
```

Para Lighthouse:

```powershell
npm run test:lighthouse
```

O runner grava relatório separado e manifesto por modo, inclusive erro/motivo se mobile ou desktop falhar. Artefatos não são versionados.

## GitHub Pages

Os arquivos estáticos na raiz são compatíveis com Project Pages em `https://gabrieljulio-dev.github.io/lumera-estetica/`; referências a CSS, scripts e imagens são relativas. Google Fonts são carregadas por HTTPS. O footer e os formulários deixam o caráter fictício explícito.

**Publicação ainda desativada.** GitHub Pages no plano Free exige repositório público; quando habilitado, o site será público. Veja `HOSTING_GITHUB_PAGES.md`. O workflow atual não publica o site.
