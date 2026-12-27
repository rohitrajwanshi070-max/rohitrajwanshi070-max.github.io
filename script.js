const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', () => {
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', false);
});

// Skill filter
const tabs = document.querySelectorAll('.tabs button');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(t => t.classList.toggle('active', t === tab));
  const f = tab.dataset.filter;
  document.querySelectorAll('.chips li').forEach(li =>
    li.classList.toggle('hide', f !== 'all' && li.dataset.cat !== f));
}));

// Highlight current section in menu
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    nav.querySelectorAll('a').forEach(a =>
      a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('section').forEach(s => observer.observe(s));

// Contact form opens the visitor's email app
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(e.target);
  const subject = encodeURIComponent('Portfolio message from ' + data.get('name'));
  const body = encodeURIComponent(data.get('message'));
  location.href = `mailto:rohitrajwanshi070@gmail.com?subject=${subject}&body=${body}`;
});

document.getElementById('year').textContent = new Date().getFullYear();
