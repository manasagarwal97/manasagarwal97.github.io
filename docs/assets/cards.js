for (const card of document.querySelectorAll('[data-card]')) {
  const button = card.querySelector('.card-hint');
  button.hidden = false;
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!open));
    card.classList.toggle('card-open', !open);
  });
  card.addEventListener('keydown', event => {
    if (event.key === 'Escape' && card.classList.contains('card-open')) {
      button.setAttribute('aria-expanded', 'false');
      card.classList.remove('card-open');
      button.focus();
    }
  });
}
