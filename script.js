const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + window.innerHeight * 0.7;
  sections.forEach(sec => {
    if (scrollY > sec.offsetTop) sec.classList.add('visible');
  });
});
