// Mobile menu
const header = document.querySelector('header');
const toggle = document.getElementById('menu-toggle');
function setMenu(open) {
  header.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
  toggle.textContent = open ? '×' : '☰';
  toggle.setAttribute('aria-expanded', open);
}
toggle.addEventListener('click', () => setMenu(!header.classList.contains('open')));
document.querySelectorAll('#menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// Contact form: opens the visitor's mail app (address assembled here to limit spam)
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target.elements;
  const to = ['yan.kevin', 'aims.ac.rw'].join('@');
  location.href = `mailto:${to}?subject=${encodeURIComponent(f.subject.value)}&body=${encodeURIComponent(f.message.value)}`;
});
