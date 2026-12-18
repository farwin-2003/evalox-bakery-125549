document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    }));
  }

  document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const isOpen = item.classList.toggle('open');
      button.setAttribute('aria-expanded', String(isOpen));
      const icon = button.querySelector('span:last-child');
      if (icon) icon.textContent = isOpen ? '−' : '+';
    });
  });

  const form = document.querySelector('#enquiry-form');
  if (form) {
    const success = document.querySelector('#form-success');
    form.addEventListener('submit', event => {
      event.preventDefault();
      let valid = true;
      const rules = [
        ['name', value => value.trim().length >= 2, 'Please enter your name.'],
        ['email', value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), 'Please enter a valid email.'],
        ['phone', value => /^[0-9+\-\s()]{7,}$/.test(value), 'Please enter a valid phone number.'],
        ['service', value => value !== '', 'Please choose a service.'],
        ['message', value => value.trim().length >= 10, 'Please add at least 10 characters.']
      ];
      rules.forEach(([id, test, message]) => {
        const input = form.elements[id];
        const error = document.querySelector(`#${id}-error`);
        if (!test(input.value)) { valid = false; error.textContent = message; input.setAttribute('aria-invalid', 'true'); }
        else { error.textContent = ''; input.setAttribute('aria-invalid', 'false'); }
      });
      if (valid) {
        success.classList.add('show');
        form.reset();
        success.focus();
      } else {
        success.classList.remove('show');
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
      }
    });
  }
});
