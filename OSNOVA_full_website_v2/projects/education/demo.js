(() => {
  const toggle = document.querySelector('.demo-menu-toggle');
  const nav = document.querySelector('.demo-nav');

  const closeMenu = () => {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  };

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      nav.classList.toggle('is-open', !isOpen);
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
    document.addEventListener('click', (event) => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
    });
  }

  document.querySelectorAll('.demo-form').forEach((form) => {
    const submitButton = form.querySelector('[data-demo-submit]');
    if (!submitButton) return;
    submitButton.addEventListener('click', () => {
      if (!form.reportValidity()) return;
      const status = form.querySelector('.form-status');
      if (status) {
        status.textContent = 'Это демонстрация: сообщение не отправлено, введённые данные не сохраняются.';
      }
      form.reset();
    });
  });
})();
