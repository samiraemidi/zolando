'use strict';

const searchForm = document.querySelector('#product-search');
const searchQuery = document.querySelector('#search-query');
const purchaseForm = document.querySelector('#purchase-form');
const size = document.querySelector('#taglia');
const sizeError = document.querySelector('#size-error');
const purchaseStatus = document.querySelector('#purchase-status');
const categoryNav = document.querySelector('#category-nav');
const navToggle = document.querySelector('.nav-toggle');
const siteHeader = document.querySelector('.site-header');
const dialog = document.querySelector('#site-dialog');
const dialogTitle = document.querySelector('#dialog-title');
const dialogBody = document.querySelector('#dialog-body');
const dialogStatus = document.querySelector('#dialog-status');
const siteStatus = document.querySelector('#site-status');
const modal = new bootstrap.Modal(dialog);
const mobileNav = bootstrap.Collapse.getOrCreateInstance(categoryNav, { toggle: false });

const departments = { donna: 'Donna', uomo: 'Uomo', bambini: 'Bambini' };
const groups = {
  novita: 'Novità', felpe: 'Felpe', giacche: 'Giacche', pantaloni: 'Pantaloni', saldi: 'Saldi'
};

// Reparti dimostrativi, costruiti con i sei prodotti della scheda.
const featured = {
  id: 'wolf-tree',
  title: document.querySelector('#wolf-tree').textContent.trim(),
  brand: 'Nike ACG',
  image: document.querySelector('.product-photo').getAttribute('src'),
  price: document.querySelector('.product-price').textContent.trim(),
  department: 'donna',
  groups: ['felpe', 'saldi']
};

const catalog = [featured, ...[
  ['wolf-tree-plus', 'donna', ['giacche']],
  ['extreme-pile', 'uomo', ['giacche', 'saldi']],
  ['nocta', 'uomo', ['giacche']],
  ['tech-boreas', 'uomo', ['felpe', 'novita']],
  ['giacca-a-vento', 'uomo', ['giacche', 'saldi']]
].map(([id, department, groups]) => {
  const card = document.getElementById(id);
  return {
    id,
    title: card.querySelector('.recommendation-caption').textContent.trim(),
    brand: card.querySelector('.recommendation-brand').textContent.trim(),
    image: card.querySelector('img').getAttribute('src'),
    price: card.querySelector('.recommendation-price').textContent.trim(),
    department,
    groups
  };
})];
const availableSizes = [...size.options].map(option => option.value).filter(Boolean);
const storageKey = 'zolando-prototipo-v1';

let saved = new Set();
let cart = {};
let returnFocus;
let view;

try {
  const previous = JSON.parse(localStorage.getItem(storageKey)) || {};
  saved = new Set(catalog.filter(product => Array.isArray(previous.saved) && previous.saved.includes(product.id))
    .map(product => product.id));
  for (const option of availableSizes) {
    const quantity = previous.cart?.[option];
    if (Number.isSafeInteger(quantity) && quantity > 0) cart[option] = quantity;
  }
} catch {
  // La simulazione funziona in memoria anche se il browser blocca lo storage.
}

function addElement(parent, tag, content, className) {
  const element = document.createElement(tag);
  if (content) element.textContent = content;
  if (className) element.className = className;
  parent.append(element);
  return element;
}

function viewButton(parent, text, view, className = 'btn btn-outline-dark') {
  const button = addElement(parent, 'button', text, className);
  button.type = 'button';
  button.dataset.view = view;
  return button;
}

function refreshControls() {
  const total = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  for (const [selector, label, count] of [
    ['#wishlist-toggle', 'Preferiti, lista dei desideri', saved.size],
    ['#cart-toggle', 'Carrello', total]
  ]) {
    const button = document.querySelector(selector);
    const countLabel = button.querySelector('.tool-count');
    countLabel.hidden = count === 0;
    countLabel.textContent = count;
    button.setAttribute('aria-label', count ? `${label}, ${count} ${count === 1 ? 'articolo' : 'articoli'}` : label);
  }
  for (const button of document.querySelectorAll('[data-favorite]')) {
    button.setAttribute('aria-pressed', String(saved.has(button.dataset.favorite)));
  }
}

function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ saved: [...saved], cart }));
  } catch {
    // Conserva comunque lo stato finché la pagina rimane aperta.
  }
  refreshControls();
}

function normalize(text) {
  return text.toLocaleLowerCase('it').normalize('NFD').replace(/\p{Diacritic}/gu, '');
}

function findProducts(query) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  return catalog.filter(product => {
    const description = normalize([product.title, product.brand, product.department, ...product.groups].join(' '));
    return words.every(word => description.includes(word));
  });
}

function describeDemo() {
  addElement(dialogBody, 'p', 'Simulazione del prototipo', 'dialog-kicker');
}

function productRows(products, options = {}) {
  const list = addElement(dialogBody, 'ul', '', 'result-list list-unstyled mb-0');

  for (const product of products) {
    const row = addElement(list, 'li', '', 'result-item');
    const image = addElement(row, 'img');
    image.src = product.image;
    image.alt = '';
    image.width = 64;
    image.height = 72;
    const details = addElement(row, 'div', '', 'result-details');
    const link = addElement(details, 'a', product.title, 'result-link');
    link.href = '#' + product.id;
    link.dataset.jump = product.id;
    addElement(details, 'p', options.subtitle || product.price, 'mb-2 text-body-secondary');
    const actions = addElement(details, 'div', '', 'd-flex flex-wrap gap-2');

    if (options.action === 'cart') {
      const remove = addElement(actions, 'button', 'Rimuovi', 'btn btn-outline-dark btn-sm');
      remove.type = 'button';
      remove.dataset.removeSize = options.size;
      remove.setAttribute('aria-label', 'Rimuovi Wolf Tree, taglia ' + options.size);
    } else {
      const remove = options.action === 'remove';
      const label = remove ? 'Rimuovi dai preferiti' : 'Preferito';
      const button = addElement(actions, 'button', label, 'btn btn-outline-dark btn-sm');
      button.type = 'button';
      if (remove) button.dataset.removeFavorite = product.id;
      else button.dataset.favorite = product.id;
      button.setAttribute('aria-label', `${label}: ${product.title}`);
    }
  }
}

function renderCatalog(department, group) {
  const departmentLabel = departments[department];
  dialogTitle.textContent = [groups[group], departmentLabel].filter(Boolean).join(' · ') || 'Catalogo';
  const products = catalog.filter(product => (
    (!departmentLabel || product.department === department) && (!groups[group] || product.groups.includes(group))
  ));
  if (products.length) {
    addElement(dialogBody, 'p', `${products.length} ${products.length === 1 ? 'articolo' : 'articoli'} nel catalogo dimostrativo.`);
    productRows(products);
  } else {
    addElement(dialogBody, 'p', 'In questa selezione del catalogo demo non ci sono articoli.');
    viewButton(dialogBody, 'Esplora tutto il catalogo', 'catalog:tutti');
  }
}

const info = {
  shipping: ['Spedizioni', 'La scheda mostra una consegna standard gratuita e date di esempio. In un acquisto reale, verifica tempi e costi prima di confermare l’ordine.'],
  returns: ['Come fare un reso', 'Nella scheda, il reso è gratuito entro 30 giorni. Per esercitarti, apri «I miei resi» dal menu Account, dove troveresti i resi associati ai tuoi ordini.'],
  payments: ['Metodi di pagamento', 'In un negozio online trovi i metodi disponibili durante il pagamento. Qui puoi provare il carrello senza inserire dati di pagamento.'],
  faq: ['Domande frequenti', 'Puoi salvare i prodotti nei preferiti, scegliere una taglia e aggiungere la felpa al carrello. Preferiti e carrello sono memorizzati nel browser.'],
  contact: ['Contatti', 'Nel prototipo puoi consultare le domande frequenti o provare il tracciamento di un ordine di esempio.'],
  about: ['Chi siamo', 'Zolando è un prototipo universitario progettato per studiare la navigazione e la scheda prodotto di un negozio di moda.'],
  sustainability: ['Sostenibilità', 'Per valutare il tessuto consulta composizione, tecnologia e istruzioni di lavaggio nella scheda. Il prototipo non include certificazioni o dati di impatto ambientale del prodotto.'],
  careers: ['Lavora con noi', 'Questa sezione rappresenta lo spazio dedicato alle opportunità di lavoro. Il prototipo non contiene posizioni aperte.'],
  gift: ['Carte regalo', 'Questa voce mostra dove trovare le carte regalo nel menu. Nel prototipo non sono disponibili buoni acquistabili.'],
  orders: ['I miei ordini', 'In questa sezione troveresti gli ordini del tuo account. Per provare il tracciamento, usa l’ordine di esempio accessibile senza account.'],
  'my-returns': ['I miei resi', 'Qui troveresti i resi già associati al tuo account. Per conoscere la procedura generale, apri «Come fare un reso».'],
  profile: ['Dati personali', 'Questa sezione è riservata alla gestione del profilo in un negozio reale. Il prototipo non richiede un account né raccoglie dati personali.']
};

function renderInfo(key) {
  const [title, description] = info[key];
  dialogTitle.textContent = title;
  describeDemo();
  addElement(dialogBody, 'p', description);
  if (['orders', 'faq', 'contact'].includes(key)) viewButton(dialogBody, 'Traccia un ordine senza account', 'tracking');
  if (key === 'returns') viewButton(dialogBody, 'I miei resi', 'my-returns');
  if (key === 'my-returns') viewButton(dialogBody, 'Come fare un reso', 'returns');
}

function renderTracking() {
  dialogTitle.textContent = 'Traccia un ordine senza account';
  describeDemo();
  dialogBody.insertAdjacentHTML('beforeend', `
    <p id="tracking-hint">Prova con l’ordine <strong>ZOL-1042</strong> e l’email <strong>cliente@example.com</strong>.</p>
    <form id="tracking-form" aria-describedby="tracking-hint" novalidate>
      <div class="mb-3">
        <label for="tracking-order" class="form-label fw-semibold">Numero d’ordine</label>
        <input id="tracking-order" class="form-control" autocomplete="off" required aria-describedby="tracking-order-error">
        <p id="tracking-order-error" class="field-error" hidden></p>
      </div>
      <div class="mb-3">
        <label for="tracking-email" class="form-label fw-semibold">Email dell’ordine</label>
        <input type="email" id="tracking-email" class="form-control" autocomplete="off" required aria-describedby="tracking-email-error">
        <p id="tracking-email-error" class="field-error" hidden></p>
      </div>
      <button type="submit" class="btn btn-dark">Traccia ordine</button>
    </form>
    <p id="tracking-result" class="status-message mb-0" role="status"></p>`);
}

function renderView(nextView, query) {
  view = nextView;
  dialogBody.replaceChildren();
  dialogStatus.textContent = '';

  if (view.startsWith('catalog:')) {
    const [, department, group] = view.split(':');
    renderCatalog(department, group);
  } else if (view === 'search') {
    dialogTitle.textContent = query ? `Risultati per “${query}”` : 'Catalogo';
    const products = findProducts(query);
    if (products.length) {
      addElement(dialogBody, 'p', `${products.length} ${products.length === 1 ? 'articolo' : 'articoli'} nel catalogo dimostrativo.`);
      productRows(products);
    } else {
      addElement(dialogBody, 'p', 'Nessun risultato. Prova con un termine più breve o con un marchio, per esempio “pile” o “Nike”.');
      const retry = viewButton(dialogBody, 'Modifica ricerca', 'retry-search');
      retry.classList.add('mt-1');
    }
  } else if (view.startsWith('brand:')) {
    const brand = view.slice(6);
    dialogTitle.textContent = brand;
    productRows(catalog.filter(product => product.brand === brand));
  } else if (view === 'brands') {
    dialogTitle.textContent = 'Marchi';
    const list = addElement(dialogBody, 'div', '', 'd-flex flex-wrap gap-2');
    for (const brand of new Set(catalog.map(product => product.brand))) viewButton(list, brand, 'brand:' + brand);
  } else if (view === 'wishlist') {
    dialogTitle.textContent = 'Lista dei desideri';
    describeDemo();
    const products = catalog.filter(product => saved.has(product.id));
    if (products.length) {
      productRows(products, { action: 'remove' });
    } else {
      addElement(dialogBody, 'p', 'La lista è vuota. Usa il cuore sulla scheda prodotto o il pulsante Preferito nel catalogo.');
      viewButton(dialogBody, 'Esplora il catalogo', 'catalog:tutti');
    }
  } else if (view === 'cart') {
    dialogTitle.textContent = 'Carrello';
    describeDemo();
    const options = availableSizes.filter(option => cart[option]);
    if (options.length) {
      for (const option of options) {
        productRows([featured], {
          action: 'cart',
          size: option,
          subtitle: `Taglia ${option} · Quantità ${cart[option]} · ${featured.price} ciascuno`
        });
      }
      const total = options.reduce((sum, option) => sum + cart[option], 0);
      const formatted = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(total * 7199 / 100);
      addElement(dialogBody, 'p', 'Totale prodotti: ' + formatted, 'fw-semibold mt-3 mb-1');
      addElement(dialogBody, 'p', 'Il carrello demo non prevede pagamenti.', 'mb-0');
    } else {
      addElement(dialogBody, 'p', 'Il carrello è vuoto.');
      const link = addElement(dialogBody, 'a', 'Torna alla scheda prodotto', 'btn btn-outline-dark');
      link.href = '#wolf-tree';
      link.dataset.jump = 'wolf-tree';
    }
  } else if (view === 'tracking') {
    renderTracking();
  } else {
    renderInfo(view);
  }

  dialogBody.scrollTop = 0;
  refreshControls();
}

function openView(nextView, trigger, query) {
  renderView(nextView, query);
  if (dialog.classList.contains('show')) {
    dialogTitle.focus();
    return;
  }
  const dropdown = trigger.closest('.dropdown');
  returnFocus = dropdown?.querySelector('[data-bs-toggle="dropdown"]') || trigger;
  modal.show();
}

function setError(input, messageElement, message) {
  messageElement.textContent = message;
  messageElement.hidden = !message;
  if (message) input.setAttribute('aria-invalid', 'true');
  else input.removeAttribute('aria-invalid');
}

function announceRegion(region, message) {
  if (region.textContent === message) {
    region.textContent = '';
    requestAnimationFrame(() => { region.textContent = message; });
  } else {
    region.textContent = message;
  }
}

searchForm.addEventListener('submit', event => {
  event.preventDefault();
  openView('search', searchQuery, searchQuery.value.trim());
});

purchaseForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!availableSizes.includes(size.value)) {
    setError(size, sizeError, 'Scegli una taglia per aggiungere la felpa al carrello.');
    size.focus();
    return;
  }
  cart[size.value] = (cart[size.value] || 0) + 1;
  persist();
  announceRegion(purchaseStatus, `Aggiunto al carrello: taglia ${size.value}. Quantità ${cart[size.value]}.`);
});

size.addEventListener('change', () => {
  setError(size, sizeError, '');
  purchaseStatus.textContent = '';
});

dialog.addEventListener('shown.bs.modal', () => dialogTitle.focus());
dialog.addEventListener('hidden.bs.modal', () => {
  if (returnFocus?.getClientRects().length) returnFocus.focus();
  else if (navToggle.getClientRects().length) navToggle.focus();
  view = '';
});

dialog.addEventListener('submit', event => {
  if (event.target.id !== 'tracking-form') return;
  event.preventDefault();
  const order = document.querySelector('#tracking-order');
  const email = document.querySelector('#tracking-email');
  const result = document.querySelector('#tracking-result');
  const orderValue = order.value.trim();
  const emailValue = email.value.trim();
  const orderError = orderValue ? '' : 'Inserisci il numero d’ordine.';
  const emailError = !emailValue ? 'Inserisci l’email dell’ordine.' :
    (email.validity.typeMismatch ? 'Inserisci un indirizzo email valido.' : '');
  setError(order, document.querySelector('#tracking-order-error'), orderError);
  setError(email, document.querySelector('#tracking-email-error'), emailError);
  if (orderError || emailError) {
    result.textContent = '';
    (orderError ? order : email).focus();
  } else {
    const matches = orderValue.toUpperCase() === 'ZOL-1042' && emailValue.toLowerCase() === 'cliente@example.com';
    announceRegion(result, matches
      ? 'Ordine di esempio trovato. Stato simulato: in consegna.'
      : 'Ordine di esempio non trovato. Controlla il numero e l’email o usa i dati indicati sopra.');
  }
});

dialog.addEventListener('input', event => {
  const input = event.target;
  if (input.id === 'tracking-order' || input.id === 'tracking-email') {
    setError(input, document.getElementById(input.id + '-error'), '');
    document.querySelector('#tracking-result').textContent = '';
  }
});

document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-view], [data-favorite], [data-remove-favorite], [data-remove-size], [data-jump]');
  if (!trigger) return;

  if (trigger.dataset.view === 'retry-search') {
    returnFocus = searchQuery;
    modal.hide();
  } else if (trigger.dataset.view) {
    openView(trigger.dataset.view, trigger);
  } else if (trigger.dataset.jump) {
    event.preventDefault();
    const target = document.getElementById(trigger.dataset.jump);
    dialog.addEventListener('hidden.bs.modal', () => {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start' });
    }, { once: true });
    modal.hide();
  } else if (trigger.dataset.favorite || trigger.dataset.removeFavorite) {
    const id = trigger.dataset.favorite || trigger.dataset.removeFavorite;
    const wasSaved = saved.has(id);
    if (wasSaved) saved.delete(id);
    else saved.add(id);
    persist();

    if (view === 'wishlist') {
      renderView('wishlist');
      dialogTitle.focus();
    }
    const message = (wasSaved ? 'Rimosso dai preferiti: ' : 'Salvato nei preferiti: ') +
      catalog.find(product => product.id === id).title + '.';
    announceRegion(view ? dialogStatus : siteStatus, message);
  } else if (trigger.dataset.removeSize) {
    const removedSize = trigger.dataset.removeSize;
    delete cart[removedSize];
    persist();
    renderView('cart');
    dialogTitle.focus();
    announceRegion(dialogStatus, `Taglia ${removedSize} rimossa dal carrello.`);
  }
});

categoryNav.addEventListener('hide.bs.collapse', () => {
  for (const toggle of categoryNav.querySelectorAll('[aria-expanded="true"]')) {
    bootstrap.Dropdown.getInstance(toggle)?.hide();
  }
});

const accountToggle = document.querySelector('#account-toggle');
accountToggle.addEventListener('show.bs.dropdown', () => mobileNav.hide());
categoryNav.addEventListener('shown.bs.collapse', () => {
  if (accountToggle.getAttribute('aria-expanded') === 'true') mobileNav.hide();
});
navToggle.addEventListener('click', () => bootstrap.Dropdown.getInstance(accountToggle)?.hide());

document.addEventListener('click', event => {
  if (!siteHeader.contains(event.target) && !dialog.classList.contains('show')) mobileNav.hide();
});

window.addEventListener('keydown', event => {
  // Un sottomenu aperto riceve prima Esc tramite Bootstrap.
  if (event.key === 'Escape' && categoryNav.classList.contains('show') &&
    !siteHeader.querySelector('.dropdown-menu.show') && !dialog.classList.contains('show')) {
    event.preventDefault();
    event.stopPropagation();
    mobileNav.hide();
    navToggle.focus();
  }
}, true);

matchMedia('(min-width: 992px)').addEventListener('change', () => mobileNav.hide());

refreshControls();
