(() => {
  const products = {
    colector: {
      name: 'Colector de Distribución Giacomini', image: 'assets/images/prod-giacomini-colector.webp',
      description: 'Colector hidráulico para distribuir y equilibrar los circuitos de calefacción, con caudalímetros integrados y bypass de presión según la configuración.',
      specs: [['Modelo', 'Colector de distribución Giacomini; referencia según número de circuitos.'], ['Aplicación', 'Distribución y equilibrado hidráulico de calefacción.'], ['Homologación CE/RITE', 'Según ficha del producto y RITE aplicable.'], ['Garantía', 'Según condiciones vigentes del fabricante.']]
    },
    desfangador: {
      name: 'Desfangador Magnético Giacomini', image: 'assets/images/prod-giacomini-desfangador.webp',
      description: 'Separador de lodos con retención magnética de partículas férricas para ayudar a proteger el circuito y la caldera de condensación.',
      specs: [['Modelo', 'Desfangador magnético Giacomini; conexión según referencia.'], ['Aplicación', 'Protección de circuitos cerrados de calefacción.'], ['Homologación CE/RITE', 'Según ficha del producto y RITE aplicable.'], ['Garantía', 'Según condiciones vigentes del fabricante.']]
    },
    reductor: {
      name: 'Válvula Reductora de Presión Giacomini', image: 'assets/images/prod-giacomini-reductor.webp',
      description: 'Reductora de presión para redes domésticas, con manómetro de precisión y membrana de latón. La referencia se ajusta al caudal y presión de servicio.',
      specs: [['Modelo', 'Válvula reductora Giacomini con manómetro; medida según instalación.'], ['Aplicación', 'Control de presión en redes domésticas de agua.'], ['Homologación CE/RITE', 'Según referencia y normativa aplicable al montaje.'], ['Garantía', 'Según condiciones vigentes del fabricante.']]
    },
    'unidad-exterior': {
      name: 'Unidad Exterior Bomba de Calor Aerotermia', image: 'assets/images/prod-aerotermia-exterior.webp',
      description: 'Unidad exterior de bomba de calor con tecnología Inverter y refrigerante R32 para calefacción y refrigeración. La selección final depende del cálculo térmico.',
      specs: [['Modelo', 'Bomba de calor aerotérmica Inverter R32; capacidad según proyecto.'], ['Aplicación', 'Calefacción y refrigeración mediante sistema compatible.'], ['Homologación CE/RITE', 'Marcado CE; diseño e instalación conforme a RITE.'], ['Garantía', 'Según fabricante, puesta en marcha y condiciones de instalación.']]
    },
    'torre-hidraulica': {
      name: 'Torre Hidráulica Interior Aerotermia', image: 'assets/images/prod-aerotermia-interior.webp',
      description: 'Módulo hidráulico interior compacto con acumulador de ACS integrado y control electrónico modulante para sistemas de aerotermia compatibles.',
      specs: [['Modelo', 'Torre hidráulica interior; compatibilidad según sistema.'], ['Aplicación', 'Gestión hidráulica y producción de ACS en aerotermia.'], ['Homologación CE/RITE', 'Según documentación técnica y RITE aplicable.'], ['Garantía', 'Según fabricante y condiciones de puesta en marcha.']]
    },
    'valvula-termostatica': {
      name: 'Válvula Termostática Giacomini', image: 'assets/images/prod-giacomini-valvula.webp',
      description: 'Válvula y cabezal graduado para regular la temperatura de radiadores, mejorar el control por estancia y favorecer el ahorro energético.',
      specs: [['Modelo', 'Válvula termostática Giacomini; conexión según emisor.'], ['Aplicación', 'Regulación de radiadores en circuitos de calefacción.'], ['Homologación CE/RITE', 'Selección y equilibrado conforme al diseño y RITE.'], ['Garantía', 'Según condiciones vigentes del fabricante.']]
    }
  };

  let activeModal = null;
  let previousFocus = null;

  const closeModal = () => {
    if (!activeModal) return;
    activeModal.hidden = true;
    activeModal = null;
    document.body.classList.remove('has-open-modal');
    if (previousFocus instanceof HTMLElement) previousFocus.focus();
  };

  const openModal = (modal, trigger) => {
    if (!modal) return;
    if (activeModal) closeModal();
    previousFocus = trigger;
    activeModal = modal;
    modal.hidden = false;
    document.body.classList.add('has-open-modal');
    modal.querySelector('.modal-rogi__close')?.focus();
  };

  const openProductModal = (product, trigger) => {
    const modal = document.querySelector('#modal-producto');
    if (!modal) return;
    modal.querySelector('#modal-producto-title').textContent = product.name;
    const image = modal.querySelector('#modal-producto-image');
    image.src = product.image;
    image.alt = product.name;
    modal.querySelector('#modal-producto-description').textContent = product.description;
    const tableBody = modal.querySelector('#modal-producto-specs');
    tableBody.replaceChildren(...product.specs.map(([label, detail]) => {
      const row = document.createElement('tr');
      const heading = document.createElement('th');
      heading.scope = 'row';
      heading.textContent = label;
      const value = document.createElement('td');
      value.textContent = detail;
      row.append(heading, value);
      return row;
    }));
    modal.querySelector('#modal-producto-cta').href = `https://wa.me/34610367812?text=${encodeURIComponent(`Hola, quiero pedir presupuesto para ${product.name}.`)}`;
    openModal(modal, trigger);
  };

  document.addEventListener('click', (event) => {
    const productTrigger = event.target.closest('[data-modal-product]');
    if (productTrigger) {
      const product = products[productTrigger.dataset.modalProduct];
      if (product) openProductModal(product, productTrigger);
      return;
    }
    const openTrigger = event.target.closest('[data-modal-open]');
    if (openTrigger) {
      openModal(document.getElementById(openTrigger.dataset.modalOpen), openTrigger);
      return;
    }
    const closeTrigger = event.target.closest('[data-modal-close]');
    if (activeModal && closeTrigger && closeTrigger.closest('.modal-rogi') === activeModal) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (!activeModal) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusable = [...activeModal.querySelectorAll('a[href], button:not([disabled])')];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
})();
