const productNames = [
  'Pinza hemostática recta', 'Aplicadores veterinarios', 'Pinza de disección', 'Detector de celo Monta Plus',
  'Jeringa automática para tuberculina', 'Señalador de orejas', 'Pinza de sujeción veterinaria', 'Kit de tatuaje animal',
  'Instrumental veterinario de precisión', 'Pinza para manejo veterinario', 'Accesorio de identificación animal', 'Aplicador manual veterinario',
  'Instrumental de acero inoxidable', 'Pinza de uso profesional', 'Elemento para manejo animal', 'Accesorio para trabajo rural',
  'Instrumental veterinario recto', 'Pinza de precisión reforzada', 'Herramienta para identificación', 'Aplicador para uso ganadero',
  'Instrumental de sujeción', 'Pinza veterinaria profesional', 'Accesorio metálico veterinario', 'Herramienta de manejo ganadero',
  'Instrumental para atención animal', 'Pinza de acero inoxidable', 'Aplicador para uso profesional', 'Accesorio para identificación',
  'Herramienta veterinaria manual', 'Instrumental para trabajo rural', 'Pinza de uso ganadero', 'Accesorio veterinario reforzado',
  'Elemento de aplicación manual', 'Instrumental de precisión animal', 'Pinza profesional de manejo', 'Herramienta veterinaria metálica',
  'Accesorio para manejo animal', 'Instrumental veterinario seleccionado', 'Herramienta profesional de campo'
];

const descriptions = [
  'Instrumental metálico de cierre, pensado para tareas veterinarias de precisión.',
  'Aplicadores en presentación individual para procedimientos de manejo animal.',
  'Pinza metálica recta, práctica para trabajo profesional y tareas de precisión.',
  'Parches detectores de celo para acompañar el control reproductivo del rodeo.',
  'Jeringa automática de 3 cc para aplicaciones veterinarias controladas.',
  'Herramienta manual para señalamiento e identificación de animales.',
  'Pinza metálica de acción rápida para sujeción en procedimientos veterinarios.',
  'Set para identificación mediante tatuaje, con pinza y tinta de uso veterinario.'
];

const catalog = document.querySelector('#product-catalog');

if (catalog) {
  productNames.forEach((name, index) => {
    const number = String(index + 1).padStart(2, '0');
    const description = descriptions[index] || 'Artículo para uso veterinario y rural. Consultá características, presentación y disponibilidad.';
    const message = `Hola Frágata, quisiera consultar por el artículo ${number}: ${name}.`;
    const card = document.createElement('article');
    card.className = 'catalog-card fade-in';
    card.innerHTML = `
      <a class="catalog-image" href="assets/productos/producto-${number}.jpg" target="_blank" aria-label="Ampliar foto de ${name}">
        <img src="assets/productos/producto-${number}.jpg" alt="${name}" loading="lazy">
        <span><i class="fa-solid fa-up-right-and-down-left-from-center"></i> Ver foto</span>
      </a>
      <div class="catalog-card-body">
        <span class="product-code">Artículo ${number}</span>
        <h3>${name}</h3>
        <p>${description}</p>
        <a class="product-whatsapp" href="https://wa.me/?text=${encodeURIComponent(message)}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> Consultar por WhatsApp</a>
      </div>`;
    catalog.appendChild(card);
  });

  const cards = catalog.querySelectorAll('.fade-in');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px' });
    cards.forEach((card, index) => {
      card.style.transitionDelay = `${(index % 4) * 55}ms`;
      observer.observe(card);
    });
  } else {
    cards.forEach((card) => card.classList.add('is-visible'));
  }
}
