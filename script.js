const btn = document.querySelector('nav button');
btn.addEventListener('click', () => {
  const open = document.querySelector('.links').classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
if (matchMedia('(prefers-reduced-motion: reduce)').matches)
  document.querySelectorAll('video').forEach(v => { v.removeAttribute('autoplay'); v.pause(); });
