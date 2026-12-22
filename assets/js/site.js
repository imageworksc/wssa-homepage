/* Mockup page behaviour: header dropdowns, mobile menu toggle and inert forms. */
(() => {
  const closeMenus = (except) => {
    document.querySelectorAll('#navbar-main .dropdown-menu.show').forEach((menu) => {
      if (menu === except) return;
      menu.classList.remove('show');
      menu.previousElementSibling.setAttribute('aria-expanded', 'false');
    });
  };

  document.querySelectorAll('#navbar-main [data-bs-toggle="dropdown"]').forEach((toggle) => {
    toggle.addEventListener('click', (event) => {
      event.preventDefault();
      const menu = toggle.nextElementSibling;
      const open = !menu.classList.contains('show');
      closeMenus(menu);
      menu.classList.toggle('show', open);
      toggle.setAttribute('aria-expanded', String(open));
    });
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('#navbar-main .dropdown')) closeMenus();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenus();
  });

  const navToggle = document.querySelector('#navbar-main .navbar-toggler');
  const navPanel = document.getElementById('CollapsingNavbar');
  if (navToggle && navPanel) {
    navToggle.addEventListener('click', () => {
      const open = !navPanel.classList.contains('show');
      navPanel.classList.toggle('show', open);
      navToggle.classList.toggle('collapsed', !open);
      navToggle.setAttribute('aria-expanded', String(open));
    });
  }

  // This is a static mockup: forms never submit.
  document.querySelectorAll('form').forEach((form) => {
    form.addEventListener('submit', (event) => event.preventDefault());
  });
})();
