const sections = document.querySelectorAll('main section[id]');
if ('IntersectionObserver' in window) {
 const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if(entry.isIntersecting) { document.querySelectorAll('.navlinks a').forEach(a => a.classList.toggle('active', a.hash === '#' + entry.target.id)); } }); }, {rootMargin:'-20% 0px -55% 0px'});
 sections.forEach(section => observer.observe(section));
}
