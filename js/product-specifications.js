(() => {
  const section = document.querySelector('.product-specifications');
  const range = section.querySelector('#taglia-misure');
  const labels = [...section.querySelectorAll('.etichette-taglie span')];
  const sleeve = section.querySelector('#misura-manica');
  const length = section.querySelector('#misura-totale');
  const activeSize = section.querySelector('#taglia-scelta');
  const measurements = [[66, 57], [68, 59], [70, 61], [72, 63]];

  function updateMeasurements() {
    const index = Number(range.value);
    const [sleeveCm, lengthCm] = measurements[index];
    const label = labels[index].textContent;
    sleeve.textContent = sleeveCm;
    length.textContent = lengthCm;
    activeSize.textContent = label;
    range.setAttribute('aria-valuetext', label);
    labels.forEach((element, position) => element.classList.toggle('attiva', position === index));
  }

  range.addEventListener('input', updateMeasurements);
  updateMeasurements();

  const fabricCard = section.querySelector('#scheda-tessuto');
  const fabricOpen = section.querySelector('#apri-tessuto');
  const fabricClose = section.querySelector('#chiudi-tessuto');

  function showFabric(open) {
    fabricCard.hidden = !open;
    fabricOpen.setAttribute('aria-expanded', String(open));
    (open ? fabricClose : fabricOpen).focus();
  }

  fabricOpen.addEventListener('click', () => showFabric(true));
  fabricClose.addEventListener('click', () => showFabric(false));

  const tips = [...section.querySelectorAll('[data-bs-toggle="tooltip"]')];
  for (const element of tips) {
    new bootstrap.Tooltip(element);
    element.addEventListener('click', () => element.focus());
  }

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.defaultPrevented) return;
    if (!fabricCard.hidden) showFabric(false);
    if (section.contains(event.target)) {
      for (const element of tips) bootstrap.Tooltip.getInstance(element).hide();
    }
  });
})();
