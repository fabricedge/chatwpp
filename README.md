# ChamaZap

Landing page estática para gerar links de conversa no WhatsApp (`wa.me`) com número e mensagem já preenchidos.

**Produção:** https://chamazap.elafi.store/

## Visão geral

O ChamaZap é uma página leve e direta: a pessoa informa o número do WhatsApp, escreve uma mensagem (opcional) e abre a conversa em um clique — sem precisar salvar contato antes.

Projeto 100% estático (HTML + CSS + JS), sem build, sem dependências e sem backend.

## Funcionalidades

- **Geração de link `wa.me`**: monta automaticamente `https://wa.me/<numero>?text=<mensagem>` com codificação segura da mensagem (`encodeURIComponent`).
- **DDI do Brasil (+55) por padrão**: se o número for informado só com DDD + número (10 ou 11 dígitos), o `55` é adicionado automaticamente. Para outros países, basta informar o DDI junto com o número.
- **Aceita número com máscara**: cola/entrada com `+`, espaços, parênteses e traços são normalizados para apenas dígitos (também remove prefixo internacional `00`).
- **Mensagem opcional**: o texto é pré-preenchido na conversa do WhatsApp; se ficar em branco, o link abre só o chat com o número.
- **Abrir no WhatsApp**: botão principal abre o link em nova aba (`noopener,noreferrer`).
- **Copiar link**: copia o link gerado para a área de transferência (com fallback para navegadores sem Clipboard API).
- **Preview em tempo real**: o link gerado é exibido e atualizado conforme o usuário digita.
- **Validação com feedback**: valida número vazio/incompleto e exibe mensagens claras de erro/sucesso.
- **Responsivo**: layout adaptado para mobile e desktop.
- **Acessível na base**: rótulos associados aos campos, `aria-live` para feedback, foco visível e contraste adequado.
- **Seguro por padrão**: headers de segurança em `_headers` (CSP restrita, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).

## Como funciona

1. O usuário digita o número (ex.: `48 99999-9999`).
2. O script remove caracteres não numéricos.
3. Se o número tiver 10 ou 11 dígitos (DDD + número), o DDI `55` é prefixado automaticamente.
4. Se houver mensagem, ela é codificada e adicionada como `?text=...`.
5. O resultado é um link `https://wa.me/` pronto para abrir ou copiar.

### Exemplos de entrada

| Entrada | Número usado no link |
|---|---|
| `48 99999-9999` | `5548999999999` |
| `(11) 3333-4444` | `551133334444` |
| `+55 48 99999-9999` | `5548999999999` |
| `1 415 555 2671` | `14155552671` (informe o DDI do país) |

> Observação: a regra padrão assume Brasil (+55) quando o número tem 10/11 dígitos. Para números internacionais, informe o DDI completo.

## Estrutura

```text
.
├── index.html   # Marcações da página
├── styles.css   # Estilos (tema verde moderno)
├── main.js      # Normalização, validação e geração do link
├── _headers     # Headers de segurança (Cloudflare Pages/Netlify)
└── README.md
```

## Executar localmente

Por ser estático, basta servir a pasta:

```bash
python3 -m http.server 8765
# abra http://127.0.0.1:8765/
```

Ou simplesmente abrir o `index.html` no navegador.

## Deploy

Qualquer hospedagem de site estático funciona (Cloudflare Pages, Vercel, Netlify, GitHub Pages, S3, etc.).

Exemplo com Cloudflare Workers/Pages (assets estáticos):

```bash
npx wrangler deploy
```

O arquivo `_headers` é aplicado automaticamente em Cloudflare Pages/Netlify.

## Personalização

- **DDI padrão**: altere a regra em `normalizeNumber()` no `main.js` (atualmente `55`).
- **Textos**: edite o conteúdo em `index.html`.
- **Cores/tema**: ajuste as variáveis CSS em `:root` no `styles.css`.
- **Domínio/SEO**: atualize `canonical`/`og:url` em `index.html`.

## Licença

Uso interno/projeto Elafi. Ajuste conforme a necessidade do repositório.
