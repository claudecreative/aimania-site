(function(){
var rd=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');
var els=[].slice.call(document.querySelectorAll('[data-r]'));
if(rd||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px'});
els.forEach(function(e,i){var d=e.getAttribute('data-d');if(d)e.style.transitionDelay=d+'ms';io.observe(e)});
window.addEventListener('load',function(){document.body.classList.add('ld')});
var hd=document.querySelector('header');
addEventListener('scroll',function(){var y=scrollY;document.body.classList.toggle('scd',y>80)},{passive:true});
})();
