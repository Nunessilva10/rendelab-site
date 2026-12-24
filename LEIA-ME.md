# Site da Rendelab (rendelab.com)

Site em **Astro + Tailwind**, com a identidade da Rendelab (verde #2BE38A, Space Grotesk + Inter). **Versão 4 (24/12/2026)**: home com seções alternadas, aplicativos, blog e política de privacidade.

## Páginas
- `/` início · `/servicos/` lista · `/servicos/sites/`, `/aplicativos/`, `/ads/`, `/local/`, `/whatsapp/`, `/social/` (uma página por serviço, geradas a partir de `src/data/servicos.ts`)
- `/como-funciona/` · `/planos/` (com tabela comparativa) · `/cases/` (em produção) · `/lab/` · `/contato/` (formulário que abre o WhatsApp com a mensagem pronta) · página 404

## Como o site vai pro ar
1. O código fica no GitHub: `Nunessilva10/rendelab-site` (branch `main`).
2. A cada mudança enviada pro `main`, o GitHub monta o site sozinho (aba **Actions**) e coloca o resultado na branch `deploy`.
3. A VPS da Hostinger confere a branch `deploy` a cada 2 minutos e atualiza o site em https://rendelab.com.

Ou seja: mudou e subiu no GitHub, em uns 3 minutos está no ar.

## O que trocar com mais frequência
- **WhatsApp, Instagram e cidade:** `src/config.ts` (número só com dígitos, ex.: `5581999999999`). Vazio = botões levam pro Instagram.
- **Textos dos serviços, passos, planos e nichos da faixa:** `src/data/servicos.ts` (um lugar só, vale pra todas as páginas).
- **Menu e rodapé:** `src/layouts/Base.astro`.
- **Cores e fontes:** `src/styles/global.css` (identidade nova no fim do arquivo).
- **Foto, CNPJ e envio do diagnóstico por e-mail:** `src/config.ts`.
- **Blog:** um arquivo `.md` por texto em `src/pages/blog/` (somar o link no `sitemap.xml.ts`).

## Testar no PC (opcional)
No **Prompt de Comando (cmd)**, dentro desta pasta: `npm.cmd install` e depois `npm.cmd run dev`. Abre em http://localhost:4321.
(No PowerShell o `npm` é bloqueado pela política de scripts do Windows; por isso usar o cmd ou `npm.cmd`.)
