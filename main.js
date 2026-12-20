(() => {
  const i18n = {
    pt: {
      title: 'ChamaZap — Link de WhatsApp',
      metaDesc: 'Crie um link de WhatsApp com número e mensagem prontos. Abra a conversa em um clique.',
      titleA: 'Conversa no WhatsApp,',
      titleB: 'sem complicação.',
      desc: 'Digite o número, escreva a mensagem e abra o chat pronto para enviar.',
      numberLabel: 'Número do WhatsApp',
      numberPlaceholder: 'Ex.: 48 99999-9999',
      numberHint: 'Só DDD + número. O DDI do Brasil (+55) é adicionado automaticamente (se for outro país, inclua o DDI).',
      messageLabel: 'Mensagem',
      messagePlaceholder: 'Escreva a mensagem que vai aparecer na conversa',
      openBtn: 'Abrir no WhatsApp',
      copyBtn: 'Copiar link',
      statusDefault: 'O WhatsApp abre com o número e a mensagem prontos para você enviar.',
      previewLabel: 'Link gerado',
      madeBy: 'Feito por',
      serviceLink: 'Conheça nosso serviço',
      errEmpty: 'Informe o número do WhatsApp com DDD (o DDI +55 é opcional).',
      errInvalid: 'Confira o número: use DDD + número (o DDI +55 é adicionado automaticamente).',
      opening: 'Abrindo o WhatsApp com a mensagem pronta.',
      copied: 'Link copiado. É só colar onde quiser.',
      copyFail: 'Não deu para copiar automaticamente. Selecione o link abaixo.',
    },
    en: {
      title: 'ChamaZap — WhatsApp Link Generator',
      metaDesc: 'Create a WhatsApp link with the number and message ready. Open the chat in one click.',
      titleA: 'WhatsApp chat,',
      titleB: 'without the hassle.',
      desc: 'Enter the number, write your message, and open the chat ready to send.',
      numberLabel: 'WhatsApp number',
      numberPlaceholder: 'E.g.: 48 99999-9999',
      numberHint: 'Area code + number only. Brazil country code (+55) is added automatically (for other countries, include the country code).',
      messageLabel: 'Message',
      messagePlaceholder: 'Write the message that will appear in the chat',
      openBtn: 'Open in WhatsApp',
      copyBtn: 'Copy link',
      statusDefault: 'WhatsApp opens with the number and message ready for you to send.',
      previewLabel: 'Generated link',
      madeBy: 'Made by',
      serviceLink: 'Learn about our service',
      errEmpty: 'Enter the WhatsApp number with area code (+55 Brazil country code is optional).',
      errInvalid: 'Check the number: use area code + number (+55 is added automatically for Brazil).',
      opening: 'Opening WhatsApp with your message ready.',
      copied: 'Link copied. Just paste it anywhere.',
      copyFail: "Couldn't copy automatically. Select the link below.",
    },
  };

  const form = document.querySelector('[data-zap-form]');
  if (!form) return;

  const numberInput = form.elements.number;
  const messageInput = form.elements.message;
  const status = form.querySelector('[data-form-status]');
  const copyButton = form.querySelector('[data-copy-link]');
  const preview = document.querySelector('[data-link-preview]');
  const langButtons = Array.from(document.querySelectorAll('[data-lang]'));

  const detectLang = () => {
    const saved = localStorage.getItem('chamazap-lang');
    if (saved === 'pt' || saved === 'en') return saved;
    const langs = [...(navigator.languages || []), navigator.language || ''];
    return langs.some((l) => String(l).toLowerCase().startsWith('pt')) ? 'pt' : 'en';
  };

  let lang = detectLang();
  let statusKey = 'statusDefault';
  let statusState = null;

  const t = (key) => (i18n[lang] && i18n[lang][key]) || i18n.pt[key] || '';

  const setStatus = (key, state) => {
    statusKey = key;
    statusState = state || null;
    if (!status) return;
    status.textContent = t(key);
    if (statusState) status.dataset.state = statusState;
    else delete status.dataset.state;
  };

  const applyLang = () => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title = t('title');
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', t('metaDesc'));
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', t('title'));
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', t('metaDesc'));
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', t('title'));
    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', t('metaDesc'));
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute('content', lang === 'pt' ? 'pt_BR' : 'en_US');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && t(key)) el.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key && t(key)) el.setAttribute('placeholder', t(key));
    });

    langButtons.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    // refresh current status message in the new language
    if (status) {
      status.textContent = t(statusKey);
      if (statusState) status.dataset.state = statusState;
      else delete status.dataset.state;
    }
  };

  const normalizeNumber = (value) => {
    const raw = String(value || '').trim();
    let digits = raw.replace(/\D/g, '');
    if (!digits) return '';
    const explicitIntl = raw.startsWith('+') || raw.startsWith('00');
    if (digits.startsWith('00')) digits = digits.slice(2);
    // DDI padrão: Brasil (55) quando o número vier só com DDD + número.
    // Se o usuário informou +/00, mantém o número internacional como está.
    if (!explicitIntl && (digits.length === 10 || digits.length === 11)) return `55${digits}`;
    return digits;
  };

  const buildLink = () => {
    const digits = normalizeNumber(numberInput.value);
    const text = (messageInput.value || '').trim();
    const base = 'https://wa.me/';
    if (!digits) return { digits, link: base };
    const query = text ? `?text=${encodeURIComponent(text)}` : '';
    return { digits, link: `${base}${digits}${query}` };
  };

  const syncPreview = () => {
    const { link } = buildLink();
    if (preview) preview.textContent = link;
  };

  const validate = () => {
    const raw = (numberInput.value || '').replace(/\D/g, '');
    if (!raw) {
      setStatus('errEmpty', 'error');
      numberInput.focus();
      return null;
    }
    const digits = normalizeNumber(numberInput.value);
    if (digits.length < 10 || digits.length > 15) {
      setStatus('errInvalid', 'error');
      numberInput.focus();
      return null;
    }
    return digits;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const digits = validate();
    if (!digits) return;
    const { link } = buildLink();
    setStatus('opening', 'info');
    window.open(link, '_blank', 'noopener,noreferrer');
  });

  if (copyButton) {
    copyButton.addEventListener('click', async () => {
      const digits = validate();
      if (!digits) return;
      const { link } = buildLink();
      try {
        await navigator.clipboard.writeText(link);
        setStatus('copied', 'success');
      } catch {
        const area = document.createElement('textarea');
        area.value = link;
        area.setAttribute('readonly', '');
        area.style.position = 'absolute';
        area.style.left = '-9999px';
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(area);
        setStatus(ok ? 'copied' : 'copyFail', ok ? 'success' : 'error');
      }
    });
  }

  const resetStatus = () => {
    if (statusKey !== 'statusDefault') setStatus('statusDefault');
    syncPreview();
  };

  numberInput.addEventListener('input', resetStatus);
  messageInput.addEventListener('input', resetStatus);

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-lang');
      if (next !== 'pt' && next !== 'en') return;
      lang = next;
      try { localStorage.setItem('chamazap-lang', lang); } catch {}
      applyLang();
    });
  });

  applyLang();
  syncPreview();
})();
