(() => {
  const products = {
    colector: {
      name: 'Colector de Distribución Giacomini', image: 'assets/images/prod-giacomini-colector.webp',
      description: 'Colector hidráulico para distribuir y equilibrar los circuitos de calefacción, con caudalímetros integrados y posibilidad de bypass según configuración.',
      specs: [['Modelo', 'Colector de distribución Giacomini; referencia según número de circuitos.'], ['Aplicación', 'Distribución y equilibrado hidráulico de circuitos de calefacción.'], ['Homologación CE/RITE', 'Selección e instalación conforme a ficha de producto y RITE aplicable.'], ['Garantía', 'Según condiciones vigentes del fabricante.']]
    },
    desfangador: {
      name: 'Desfangador Magnético Giacomini', image: 'assets/images/prod-giacomini-desfangador.webp',
      description: 'Separador de lodos con retención magnética de partículas férricas para ayudar a proteger el circuito y la caldera de condensación.',
      specs: [['Modelo', 'Desfangador magnético Giacomini; conexión según referencia.'], ['Aplicación', 'Filtrado y protección de circuitos cerrados de calefacción.'], ['Homologación CE/RITE', 'Características y montaje según ficha del producto y RITE aplicable.'], ['Garantía', 'Según condiciones vigentes del fabricante.']]
    },
    reductor: {
      name: 'Válvula Reductora de Presión Giacomini', image: 'assets/images/prod-giacomini-reductor.webp',
      description: 'Reductora de presión para redes domésticas, con manómetro de precisión y membrana de latón. La referencia se ajusta al caudal y presión de servicio.',
      specs: [['Modelo', 'Válvula reductora Giacomini con manómetro; referencia por medida.'], ['Aplicación', 'Control de presión en redes domésticas de agua.'], ['Homologación CE/RITE', 'Conformidad según referencia y normativa aplicable al montaje.'], ['Garantía', 'Según condiciones vigentes del fabricante.']]
    },
    'unidad-exterior': {
      name: 'Unidad Exterior Bomba de Calor Aerotermia', image: 'assets/images/prod-aerotermia-exterior.webp',
      description: 'Unidad exterior de bomba de calor con tecnología Inverter y refrigerante R32 para calefacción y refrigeración. La selección final depende del cálculo térmico.',
      specs: [['Modelo', 'Bomba de calor aerotérmica Inverter R32; capacidad según proyecto.'], ['Aplicación', 'Calefacción y refrigeración mediante sistema hidrónico compatible.'], ['Homologación CE/RITE', 'Equipo con marcado CE; diseño e instalación conforme a RITE.'], ['Garantía', 'Según fabricante, puesta en marcha y condiciones de instalación.']]
    },
    'torre-hidraulica': {
      name: 'Torre Hidráulica Interior Aerotermia', image: 'assets/images/prod-aerotermia-interior.webp',
      description: 'Módulo hidráulico interior compacto con acumulador de ACS integrado y control electrónico modulante para sistemas de aerotermia compatibles.',
      specs: [['Modelo', 'Torre hidráulica interior; compatibilidad según sistema seleccionado.'], ['Aplicación', 'Gestión hidráulica y producción de ACS en instalaciones de aerotermia.'], ['Homologación CE/RITE', 'Marcado y montaje según documentación técnica y RITE aplicable.'], ['Garantía', 'Según fabricante y condiciones de puesta en marcha.']]
    },
    'valvula-termostatica': {
      name: 'Válvula Termostática Giacomini', image: 'assets/images/prod-giacomini-valvula.webp',
      description: 'Válvula y cabezal graduado para regular la temperatura de radiadores, mejorar el control por estancia y favorecer el ahorro energético.',
      specs: [['Modelo', 'Válvula termostática Giacomini; conexión según emisor.'], ['Aplicación', 'Regulación de radiadores en circuitos de calefacción.'], ['Homologación CE/RITE', 'Selección y equilibrado de acuerdo con diseño y RITE aplicable.'], ['Garantía', 'Según condiciones vigentes del fabricante.']]
    }
  };

  const modal = document.querySelector('#modal-producto');
  if (!modal) return;
  const panel = modal.querySelector('.modal-rogi__panel');
  const closeButton = modal.querySelector('.modal-rogi__close');
  const title = modal.querySelector('#modal-producto-title');
  const image = modal.querySelector('#modal-producto-image');
  const description = modal.querySelector('#modal-producto-description');
  const specs = modal.querySelector('#modal-producto-specs');
  const cta = modal.querySelector('#modal-producto-cta');
  let previousFocus = null;

  const closeModal = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('has-open-modal');
    if (previousFocus instanceof HTMLElement) previousFocus.focus();
  };

  const openModal = (product, trigger) => {
    previousFocus = trigger;
    title.textContent = product.name;
    image.src = product.image;
    image.alt = product.name;
    description.textContent = product.description;
    specs.replaceChildren(...product.specs.map(([label, detail]) => {
      const row = document.createElement('tr');
      const heading = document.createElement('th');
      heading.scope = 'row';
      heading.textContent = label;
      const value = document.createElement('td');
      value.textContent = detail;
      row.append(heading, value);
      return row;
    }));
    cta.href = `https://wa.me/34610367812?text=${encodeURIComponent(`Hola, quiero pedir presupuesto para ${product.name}.`)}`;
    modal.hidden = false;
    document.body.classList.add('has-open-modal');
    closeButton.focus();
  };

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-modal-product]');
    if (trigger) {
      const product = products[trigger.dataset.modalProduct];
      if (product) openModal(product, trigger);
      return;
    }
    if (!modal.hidden && event.target.closest('[data-modal-close]')) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (modal.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusable = [...panel.querySelectorAll('a[href], button:not([disabled])')];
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
