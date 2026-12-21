/* Fades section elements in as they scroll into view. Content stays visible without JS or with reduced motion. */
(function(){
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  document.documentElement.classList.add('reveal-ready');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target);}});},{threshold:.2});
  document.querySelectorAll('[data-reveal]').forEach(function(el){io.observe(el);});
})();
