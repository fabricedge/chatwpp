(() => {
  const form = document.querySelector('[data-zap-form]');
  if (!form) return;

  const numberInput = form.elements.number;
  const messageInput = form.elements.message;
  const status = form.querySelector('[data-form-status]');
  const copyButton = form.querySelector('[data-copy-link]');
  const preview = document.querySelector('[data-link-preview]');
  const defaultNote = status ? status.textContent : '';

  const setStatus = (text, state) => {
    if (!status) return;
    status.textContent = text;
    if (state) status.dataset.state = state;
    else delete status.dataset.state;
  };

  const normalizeNumber = (value) => {
    let digits = (value || '').replace(/\D/g, '');
    if (!digits) return '';
    if (digits.startsWith('00')) digits = digits.slice(2);
    // DDI padrão: Brasil (55) quando o número vier só com DDD + número.
    if (digits.length === 10 || digits.length === 11) return `55${digits}`;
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
      setStatus('Informe o número do WhatsApp com DDD (o DDI +55 é opcional).', 'error');
      numberInput.focus();
      return null;
    }
    const digits = normalizeNumber(numberInput.value);
    if (digits.length < 12 || digits.length > 15) {
      setStatus('Confira o número: use DDD + número (o DDI +55 é adicionado automaticamente).', 'error');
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
    setStatus('Abrindo o WhatsApp com a mensagem pronta.', 'info');
    window.open(link, '_blank', 'noopener,noreferrer');
  });

  if (copyButton) {
    copyButton.addEventListener('click', async () => {
      const digits = validate();
      if (!digits) return;
      const { link } = buildLink();
      try {
        await navigator.clipboard.writeText(link);
        setStatus('Link copiado. É só colar onde quiser.', 'success');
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
        setStatus(
          ok ? 'Link copiado. É só colar onde quiser.' : 'Não deu para copiar automaticamente. Selecione o link abaixo.',
          ok ? 'success' : 'error'
        );
      }
    });
  }

  const resetStatus = () => {
    if (status && status.textContent !== defaultNote) setStatus(defaultNote);
    syncPreview();
  };

  numberInput.addEventListener('input', resetStatus);
  messageInput.addEventListener('input', resetStatus);
  syncPreview();
})();
