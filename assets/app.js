document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const menu = btn.parentElement.querySelector('.lang-menu');
    menu.classList.toggle('open');
  });
});

document.addEventListener('click', (e) => {
  document.querySelectorAll('.lang-wrap').forEach((wrap) => {
    if (!wrap.contains(e.target)) {
      const menu = wrap.querySelector('.lang-menu');
      if (menu) menu.classList.remove('open');
    }
  });
});

const drawer = document.querySelector('[data-drawer]');
const openDrawer = document.querySelector('[data-open-drawer]');
const closeDrawerBtn = document.querySelector('[data-close-drawer]');
const drawerBg = document.querySelector('[data-drawer-bg]');
const focusables = 'a[href], button, input, [tabindex]:not([tabindex="-1"])';
let lastFocus;

function trapFocus(container, e) {
  const items = [...container.querySelectorAll(focusables)].filter((el) => !el.disabled);
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

function setDrawer(open) {
  if (!drawer) return;
  drawer.classList.toggle('open', open);
  document.body.classList.toggle('lock', open);
  if (open) {
    lastFocus = document.activeElement;
    const panel = drawer.querySelector('.drawer-panel');
    const first = panel.querySelector(focusables);
    if (first) first.focus();
  } else if (lastFocus) {
    lastFocus.focus();
  }
}

if (openDrawer && drawer) {
  openDrawer.addEventListener('click', () => setDrawer(true));
  closeDrawerBtn.addEventListener('click', () => setDrawer(false));
  drawerBg.addEventListener('click', () => setDrawer(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setDrawer(false);
      setModal(false);
    }
    if (e.key === 'Tab' && drawer.classList.contains('open')) {
      trapFocus(drawer.querySelector('.drawer-panel'), e);
    }
  });
}

document.querySelectorAll('.faq-item').forEach((item) => {
  item.querySelector('.faq-q').addEventListener('click', () => {
    document.querySelectorAll('.faq-item.open').forEach((open) => open !== item && open.classList.remove('open'));
    item.classList.toggle('open');
  });
});

const modal = document.querySelector('[data-modal]');
const openModal = document.querySelectorAll('[data-open-policy]');
const closeModal = document.querySelectorAll('[data-close-policy]');

function setModal(open) {
  if (!modal) return;
  modal.classList.toggle('open', open);
  document.body.classList.toggle('lock', open || drawer?.classList.contains('open'));
  if (open) {
    lastFocus = document.activeElement;
    const first = modal.querySelector(focusables);
    if (first) first.focus();
  } else if (lastFocus) {
    lastFocus.focus();
  }
}

openModal.forEach((btn) => btn.addEventListener('click', (e) => { e.preventDefault(); setModal(true); }));
closeModal.forEach((btn) => btn.addEventListener('click', () => setModal(false)));

modal?.addEventListener('click', (e) => {
  if (e.target === modal) setModal(false);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab' && modal?.classList.contains('open')) {
    trapFocus(modal.querySelector('.modal'), e);
  }
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.section').forEach((el) => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(18px)';
  el.style.transition = 'opacity .45s ease, transform .45s ease';
  observer.observe(el);
});
