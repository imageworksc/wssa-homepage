/* Option 2: milestone explorer.
   Auto-advances every few seconds; pauses on hover, on focus and while off screen.
   No autoplay when the user prefers reduced motion. */
(() => {
  const root = document.querySelector('#home-anniversary-2 [data-explorer]');
  if (!root) return;

  const INTERVAL = 5000;
  const SWAP_DELAY = 300;
  const images = root.querySelectorAll('.ex-frame img');
  const buttons = root.querySelectorAll('.ex-rail button');
  const rail = root.querySelector('.ex-rail');
  const caption = root.querySelector('.ex-caption');
  const yearEl = caption.querySelector('.ex-year');
  const catEl = caption.querySelector('.ex-cat');
  const titleEl = caption.querySelector('.ex-title');
  const countEl = caption.querySelector('.ex-count');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const total = buttons.length;

  // The rail's progress lives in a stylesheet rule, not in an inline style attribute.
  const railSheet = new CSSStyleSheet();
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, railSheet];
  const setFill = (percent) => {
    railSheet.replaceSync(`#home-anniversary-2 .ex-rail { --fill: ${percent}%; }`);
  };

  let current = 0;
  let timer = null;
  let paused = false;
  let visible = false;

  const pad = (n) => String(n).padStart(2, '0');

  const updateCaption = (button, index) => {
    yearEl.textContent = button.dataset.year;
    catEl.textContent = button.dataset.cat;
    titleEl.textContent = button.dataset.title;
    countEl.textContent = `${pad(index + 1)} / ${pad(total)}`;
    caption.classList.remove('is-swapping');
  };

  const show = (index, immediate = false) => {
    current = (index + total) % total;
    const button = buttons[current];
    const item = button.parentElement;

    images.forEach((img, i) => img.classList.toggle('is-active', i === current));
    buttons.forEach((btn, i) => {
      btn.setAttribute('aria-pressed', String(i === current));
      btn.classList.toggle('is-past', i < current);
    });

    const center = item.offsetLeft + button.offsetWidth / 2;
    setFill((center / rail.offsetWidth) * 100);

    if (immediate || reduceMotion) {
      updateCaption(button, current);
    } else {
      caption.classList.add('is-swapping');
      setTimeout(() => updateCaption(button, current), SWAP_DELAY);
    }

    if (rail.scrollWidth > rail.clientWidth) {
      rail.scrollTo({
        left: center - rail.clientWidth / 2,
        behavior: reduceMotion ? 'auto' : 'smooth',
      });
    }
  };

  const restart = () => {
    clearInterval(timer);
    timer = setInterval(() => {
      if (!paused && visible && !reduceMotion) show(current + 1);
    }, INTERVAL);
  };

  const go = (index) => {
    show(index);
    restart();
  };

  buttons.forEach((button, i) => button.addEventListener('click', () => go(i)));
  root.querySelector('[data-prev]').addEventListener('click', () => go(current - 1));
  root.querySelector('[data-next]').addEventListener('click', () => go(current + 1));

  root.addEventListener('mouseenter', () => { paused = true; });
  root.addEventListener('mouseleave', () => { paused = false; });
  root.addEventListener('focusin', () => { paused = true; });
  root.addEventListener('focusout', () => { paused = false; });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.35 })
      .observe(root);
  } else {
    visible = true;
  }

  window.addEventListener('resize', () => show(current, true));

  show(0, true);
  restart();
})();
