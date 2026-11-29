// Highlight the current navigation section; project details work without JavaScript.
const navLinks = [...document.querySelectorAll('.navlinks a')];
if ('IntersectionObserver' in window) {
 const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
   if (!entry.isIntersecting) continue;
   navLinks.forEach(link => {
    if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current','true');
    else link.removeAttribute('aria-current');
   });
  }
 }, {rootMargin:'-20% 0px -55% 0px'});
 navLinks.forEach(link => { const section = document.querySelector(link.hash); if(section) observer.observe(section); });
}
