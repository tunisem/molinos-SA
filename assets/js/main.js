(function () {
  const config = window.SITE_CONFIG || {};

  document.querySelectorAll('[data-company-name]').forEach((el) => {
    el.textContent = config.companyName || 'Votre société';
  });

  document.querySelectorAll('[data-owner-name]').forEach((el) => {
    el.textContent = config.ownerName || 'Votre nom';
  });

  document.querySelectorAll('[data-email]').forEach((el) => {
    el.textContent = config.email || 'email@exemple.ch';
    if (el.tagName === 'A') el.href = `mailto:${config.email}`;
  });

  document.querySelectorAll('[data-phone]').forEach((el) => {
    el.textContent = config.phone || '+41 00 000 00 00';
    if (el.tagName === 'A') el.href = `tel:${(config.phone || '').replace(/\s+/g, '')}`;
  });

  document.querySelectorAll('[data-domain]').forEach((el) => {
    el.textContent = config.domain || 'https://www.exemple.ch';
    if (el.tagName === 'A') el.href = config.domain;
  });

  document.querySelectorAll('[data-address]').forEach((el) => {
    el.textContent = config.address || 'Adresse à compléter';
  });

  document.querySelectorAll('[data-uid]').forEach((el) => {
    el.textContent = config.legal?.uid || '[UID à compléter]';
  });

  document.querySelectorAll('[data-vat]').forEach((el) => {
    el.textContent = config.legal?.vat || '[TVA à compléter]';
  });

  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  const currentPath = location.pathname.replace(/index\.html$/, '').replace(/\/$/, '') || '/';
  document.querySelectorAll('[data-nav-link]').forEach((link) => {
    const href = (link.getAttribute('href') || '').replace(/index\.html$/, '').replace(/\/$/, '') || '/';
    if (href === currentPath) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    }
  });

  const menuButton = document.querySelector('[data-menu-button]');
  const mobilePanel = document.querySelector('[data-mobile-panel]');
  if (menuButton && mobilePanel) {
    menuButton.addEventListener('click', () => {
      const open = mobilePanel.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  document.querySelectorAll('[data-faq-button]').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      item?.classList.toggle('is-open');
    });
  });

  document.querySelectorAll('form[data-mailto-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const subject = form.getAttribute('data-subject') || 'Demande via le site web';
      const lines = [];

      for (const [key, value] of formData.entries()) {
        if (!String(value).trim()) continue;
        const label = form.querySelector(`[name="${CSS.escape(key)}"]`)?.getAttribute('data-label') || key;
        lines.push(`${label}: ${String(value).trim()}`);
      }

      const body = encodeURIComponent(lines.join('\n'));
      const target = encodeURIComponent(subject);
      window.location.href = `mailto:${config.email}?subject=${target}&body=${body}`;

      const success = form.querySelector('[data-form-success]');
      if (success) {
        success.hidden = false;
        success.textContent = 'Votre logiciel mail va s’ouvrir avec votre demande préremplie.';
      }
    });
  });
})();
