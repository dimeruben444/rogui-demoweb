(() => {
  const initializeCatalog = () => {
    const track = document.querySelector('.catalog-track');
    const cards = track ? [...track.querySelectorAll('.catalog-card[data-category]')] : [];
    const filters = [...document.querySelectorAll('[data-catalog-filter]')];
    const progress = document.querySelector('.catalog-progress');
    const progressFill = document.querySelector('.catalog-progress__fill');
    if (!track || !cards.length) return;

    const updateProgress = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      const ratio = maxScroll > 0 ? Math.max(0, Math.min(1, track.scrollLeft / maxScroll)) : 1;
      if (progressFill) progressFill.style.transform = `scaleX(${ratio})`;
      if (progress) progress.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));
    };

    track.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();

    filters.forEach((button) => {
      button.addEventListener('click', () => {
        const category = button.dataset.catalogFilter;
        filters.forEach((filterButton) => {
          const active = filterButton === button;
          filterButton.classList.toggle('is-active', active);
          filterButton.setAttribute('aria-pressed', String(active));
        });
        cards.forEach((card) => { card.hidden = category !== 'todos' && card.dataset.category !== category; });
        track.scrollLeft = 0;
        updateProgress();
      });
    });

    const scrollTrack = (direction) => {
      const card = track.querySelector('.catalog-card:not([hidden])');
      if (!card) return;
      const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 20;
      track.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: 'smooth' });
    };
    document.querySelector('[data-catalog-prev]')?.addEventListener('click', () => scrollTrack(-1));
    document.querySelector('[data-catalog-next]')?.addEventListener('click', () => scrollTrack(1));
  };

  const initializeWhatsAppConfigurator = () => {
    const form = document.querySelector('#whatsapp-configurator');
    if (!form) return;
    const service = form.querySelector('#consulta-servicio');
    const zone = form.querySelector('#consulta-zona');
    const description = form.querySelector('#consulta-descripcion');
    const feedback = form.querySelector('#consulta-feedback');

    [service, zone].forEach((field) => {
      field.addEventListener('input', () => {
        if (field.value.trim()) field.classList.remove('is-invalid');
        feedback.textContent = '';
        feedback.classList.remove('is-success');
      });
      field.addEventListener('change', () => {
        if (field.value.trim()) field.classList.remove('is-invalid');
        feedback.textContent = '';
        feedback.classList.remove('is-success');
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const missingService = !service.value.trim();
      const missingZone = !zone.value.trim();
      service.classList.toggle('is-invalid', missingService);
      zone.classList.toggle('is-invalid', missingZone);
      service.setAttribute('aria-invalid', String(missingService));
      zone.setAttribute('aria-invalid', String(missingZone));
      if (missingService || missingZone) {
        feedback.classList.remove('is-success');
        feedback.textContent = 'Selecciona el tipo de trabajo e indica tu zona o municipio para continuar.';
        (missingService ? service : zone).focus();
        return;
      }

      const lines = [
        'Hola, quiero consultar un trabajo.',
        `Tipo de trabajo: ${service.value}`,
        `Zona / municipio: ${zone.value.trim()}`
      ];
      if (description.value.trim()) lines.push(`Descripción: ${description.value.trim()}`);
      const whatsappUrl = `https://wa.me/34610367812?text=${encodeURIComponent(lines.join('\n'))}`;
      feedback.classList.add('is-success');
      feedback.textContent = 'Consulta preparada. Se abrirá WhatsApp para que puedas revisarla y enviarla.';
      const whatsappWindow = window.open(whatsappUrl, '_blank');
      if (whatsappWindow) whatsappWindow.opener = null;
    });
  };

  const initialize = () => {
    if (window.RogiApp && typeof window.RogiApp.initPipeAnimation === 'function') window.RogiApp.initPipeAnimation();
    initializeCatalog();
    initializeWhatsAppConfigurator();
  };

  initialize();
})();
