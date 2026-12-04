// 1. Booking modal
const modal = document.getElementById('modal');
const openBtns = document.querySelectorAll('[data-open-modal]');
const closeBtn = modal.querySelector('.modal__close');
const modalForm = document.getElementById('modalForm');
const okMsg = modal.querySelector('.modal__ok');

function openModal() {
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  modal.querySelector('input').focus();
}
function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

openBtns.forEach((btn) => btn.addEventListener('click', openModal));
closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

modalForm.addEventListener('submit', (e) => {
  e.preventDefault();
  modalForm.hidden = true;
  okMsg.hidden = false;
  setTimeout(() => {
    closeModal();
    modalForm.reset();
    modalForm.hidden = false;
    okMsg.hidden = true;
  }, 2000);
});

// 2. Back-to-top button
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  toTop.classList.toggle('show', window.scrollY > 300);
});
toTop.addEventListener('click', () =>
  window.scrollTo({ top: 0, behavior: 'smooth' })
);

// Mobile menu
const burger = document.querySelector('.burger');
const menu = document.querySelector('.menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
menu
  .querySelectorAll('a')
  .forEach((a) =>
    a.addEventListener('click', () => menu.classList.remove('open'))
  );

// Contact form
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thank you! We will contact you shortly.');
  e.target.reset();
});
