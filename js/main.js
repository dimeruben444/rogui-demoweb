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
      const ratio = maxScroll > 0 ? track.scrollLeft / maxScroll : 1;
      const value = Math.round(ratio * 100);
      if (progressFill) progressFill.style.transform = `scaleX(${ratio})`;
      if (progress) progress.setAttribute('aria-valuenow', String(value));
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
        cards.forEach((card) => {
          card.hidden = category !== 'todos' && card.dataset.category !== category;
        });
        track.scrollLeft = 0;
        updateProgress();
      });
    });

    const scrollTrack = (direction) => {
      const card = track.querySelector('.catalog-card:not([hidden])');
      if (!card) return;
      const styles = window.getComputedStyle(track);
      const gap = Number.parseFloat(styles.columnGap) || 20;
      track.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: 'smooth' });
    };

    document.querySelector('[data-catalog-prev]')?.addEventListener('click', () => scrollTrack(-1));
    document.querySelector('[data-catalog-next]')?.addEventListener('click', () => scrollTrack(1));
  };

  const initialize = () => {
    if (window.RogiApp && typeof window.RogiApp.initPipeAnimation === 'function') {
      window.RogiApp.initPipeAnimation();
    }
    initializeCatalog();
  };

  initialize();
})();
