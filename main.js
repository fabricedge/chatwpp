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

  const normalizeNumber = (value) => (value || '').replace(/\D/g, '');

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
    const digits = normalizeNumber(numberInput.value);
    if (!digits) {
      setStatus('Informe o número do WhatsApp (com DDI e DDD).', 'error');
      numberInput.focus();
      return null;
    }
    if (digits.length < 10 || digits.length > 15) {
      setStatus('Confira o número: use DDI + DDD + número (10 a 15 dígitos).', 'error');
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
