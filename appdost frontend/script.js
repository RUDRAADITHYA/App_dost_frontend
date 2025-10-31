// basic interactions: nav toggle, modal open/close, form submit, smooth scroll

// DOM helpers
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

// set year
document.getElementById('year').textContent = new Date().getFullYear();

// hamburger mobile nav
const hamburger = $('#hamburger');
const nav = $('#nav');
hamburger?.addEventListener('click', () => {
  nav.classList.toggle('nav-open');
  hamburger.classList.toggle('is-active');
});

// close mobile nav when clicking a link
$$('#nav a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('nav-open');
  hamburger.classList.remove('is-active');
}));

// smooth scroll for internal links
$$('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (href.length > 1) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

// modal logic
const modal = $('#modal');
const modalClose = $('#modalClose');
const modalCancel = $('#modalCancel');
const applyBtns = $$('.apply-btn');
const modalTitle = $('#modalTitle');
const applyForm = $('#applyForm');
const formNote = $('#formNote');

// open modal and set title dynamically
applyBtns.forEach(btn => btn.addEventListener('click', (e) => {
  const card = e.currentTarget.closest('.job-card') || e.currentTarget.closest('.card-preview');
  const titleEl = card?.querySelector('h3') || card?.querySelector('.card-title');
  const role = titleEl ? titleEl.textContent.trim() : 'Role';
  modalTitle.textContent = `Apply for: ${role}`;
  modal.style.display = 'flex';
  modal.setAttribute('aria-hidden', 'false');
  formNote.textContent = '';
  document.getElementById('appName').focus();
}));

// close helpers
const closeModal = () => {
  modal.style.display = 'none';
  modal.setAttribute('aria-hidden', 'true');
  applyForm.reset();
};
modalClose?.addEventListener('click', closeModal);
modalCancel?.addEventListener('click', closeModal);

// close on backdrop click
modal?.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

// handle form submit (demo)
applyForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('appName').value.trim();
  const email = document.getElementById('appEmail').value.trim();
  const repo = document.getElementById('appRepo').value.trim();

  // simple validation
  if (!name || !email || !repo) {
    formNote.textContent = 'Please fill required fields.';
    return;
  }

  // Fake submit: show success then close
  formNote.textContent = 'Submitting your application...';
  setTimeout(() => {
    formNote.textContent = 'Success! Application submitted. We will contact you soon.';
    setTimeout(closeModal, 1400);
  }, 900);
});

// preview button (just quick scroll and pulse effect)
$('#previewBtn')?.addEventListener('click', (e) => {
  e.preventDefault();
  const preview = document.querySelector('.card-preview');
  preview?.scrollIntoView({behavior:'smooth'});
  preview?.classList.add('pulse');
  setTimeout(()=> preview?.classList.remove('pulse'),800);
});
