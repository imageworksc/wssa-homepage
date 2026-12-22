/* Option 2: milestone viewer. The arrows and the year list change the photo and caption. */
(() => {
  const root = document.querySelector('#home-anniversary-2 [data-explorer]');
  if (!root) return;

  const images = root.querySelectorAll('.ex-frame img');
  const buttons = root.querySelectorAll('.ex-rail button');
  const rail = root.querySelector('.ex-rail');
  const yearEl = root.querySelector('.ex-year');
  const titleEl = root.querySelector('.ex-title');
  const total = buttons.length;
  let current = 0;

  const show = (index) => {
    current = (index + total) % total;
    const button = buttons[current];

    images.forEach((img, i) => img.classList.toggle('is-active', i === current));
    buttons.forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === current)));
    yearEl.textContent = button.dataset.year;
    titleEl.textContent = button.dataset.title;

    // On mobile the year list scrolls: keep the active year in view.
    if (rail.scrollWidth > rail.clientWidth) {
      const item = button.parentElement;
      rail.scrollTo({ left: item.offsetLeft - (rail.clientWidth - item.offsetWidth) / 2 });
    }
  };

  buttons.forEach((button, i) => button.addEventListener('click', () => show(i)));
  root.querySelector('[data-prev]').addEventListener('click', () => show(current - 1));
  root.querySelector('[data-next]').addEventListener('click', () => show(current + 1));
})();
