# ChamaZap

Static landing page that generates WhatsApp (`wa.me`) chat links with a pre-filled number and message.

Landing page estática para gerar links de conversa no WhatsApp (`wa.me`) com número e mensagem já preenchidos.

**Live / Produção:** https://chamazap.elafi.store/ · https://chatwpp.elafi.store/

---

## English

### Overview

ChamaZap is a lightweight, no-friction page: enter a WhatsApp number, type a message (optional), and open the chat in one click — no need to save the contact first.

100% static (HTML + CSS + JS), no build, no dependencies, no backend.

### Features

- **`wa.me` link generation**: builds `https://wa.me/<number>?text=<message>` automatically with safe message encoding (`encodeURIComponent`).
- **Brazil country code (+55) by default**: if the number is entered with area code + number only (10 or 11 digits), `55` is added automatically. For other countries, include the country code in the number.
- **Accepts masked input**: pasted/typed numbers with `+`, spaces, parentheses and dashes are normalized to digits (also strips the `00` international prefix).
- **Optional message**: the text is pre-filled in the WhatsApp chat; if left blank, the link opens the chat with the number only.
- **Open in WhatsApp**: primary button opens the link in a new tab (`noopener,noreferrer`).
- **Copy link**: copies the generated link to the clipboard (with fallback for browsers without the Clipboard API).
- **Real-time preview**: the generated link is shown and updated as the user types.
- **Validation with feedback**: validates empty/incomplete numbers and shows clear error/success messages.
- **PT/EN language toggle**: interface available in Portuguese and English (auto-detects browser language, with manual switch).
- **Responsive**: works on mobile and desktop.
- **Accessible baseline**: labels tied to inputs, `aria-live` feedback, visible focus, and readable contrast.
- **Secure by default**: security headers in `_headers` (strict CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).

### How it works

1. The user types the number (e.g. `48 99999-9999`).
2. The script strips non-numeric characters.
3. If the number has 10 or 11 digits (area code + number), the Brazil country code `55` is prepended automatically.
4. If there is a message, it is encoded and appended as `?text=...`.
5. The result is a ready-to-use `https://wa.me/` link.

#### Input examples

| Input | Number used in the link |
|---|---|
| `48 99999-9999` | `5548999999999` (Brazil +55 added) |
| `(11) 3333-4444` | `551133334444` (Brazil +55 added) |
| `+55 48 99999-9999` | `5548999999999` |
| `1 415 555 2671` | `14155552671` (international, kept as-is) |

> Note: the default rule assumes Brazil (+55) when the number has 10/11 digits. For international numbers, include the full country code.

---

## Português

### Visão geral

O ChamaZap é uma página leve e direta: a pessoa informa o número do WhatsApp, escreve uma mensagem (opcional) e abre a conversa em um clique — sem precisar salvar contato antes.

Projeto 100% estático (HTML + CSS + JS), sem build, sem dependências e sem backend.

### Funcionalidades

- **Geração de link `wa.me`**: monta `https://wa.me/<numero>?text=<mensagem>` com codificação segura da mensagem (`encodeURIComponent`).
- **DDI do Brasil (+55) por padrão**: se o número for informado só com DDD + número (10 ou 11 dígitos), o `55` é adicionado automaticamente. Para outros países, inclua o DDI.
- **Aceita número com máscara**: números com `+`, espaços, parênteses e traços são normalizados (também remove prefixo `00`).
- **Mensagem opcional**: texto pré-preenchido na conversa; se vazio, abre só o chat com o número.
- **Abrir no WhatsApp**: abre o link em nova aba (`noopener,noreferrer`).
- **Copiar link**: copia o link gerado (com fallback para navegadores sem Clipboard API).
- **Preview em tempo real**: o link é atualizado conforme o usuário digita.
- **Validação com feedback**: valida número vazio/incompleto e mostra mensagens claras.
- **Alternância PT/EN**: interface em português e inglês (detecta o idioma do navegador, com troca manual).
- **Responsivo** e com base de **acessibilidade** (labels, `aria-live`, foco visível).
- **Seguro por padrão**: headers em `_headers` (CSP restrita, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).

---

## Project structure / Estrutura

```text
.
├── index.html   # Page markup / marcação da página
├── styles.css   # Styles (modern green theme) / estilos (tema verde)
├── main.js      # Number normalization, validation, link generation, i18n
├── _headers     # Security headers (Cloudflare Pages/Netlify)
└── README.md
```

## Run locally / Executar localmente

```bash
python3 -m http.server 8765
# open http://127.0.0.1:8765/
```

## Deploy

Any static hosting works (Cloudflare Pages, Vercel, Netlify, GitHub Pages, S3, etc.). The `_headers` file is applied automatically on Cloudflare Pages/Netlify.

## Customize / Personalização

- **Default country code**: change the rule in `normalizeNumber()` in `main.js` (currently `55`).
- **Texts/translations**: edit the `i18n` object in `main.js` and the default content in `index.html`.
- **Colors/theme**: adjust CSS variables in `:root` in `styles.css`.
- **Domain/SEO**: update `canonical` / `og:url` in `index.html`.

## Service / Serviço

Made by [elafi.store](https://elafi.store/).
