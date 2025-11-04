
document.documentElement.lang = 'ru';
// small enhancement: add active link based on URL
(function(){
  const path = location.pathname.split('/').pop();
  document.querySelectorAll('header.site nav a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
})();
// demo: smooth scroll handle for internal links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth'}); }
  });
});
