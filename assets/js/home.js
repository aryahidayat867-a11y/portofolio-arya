/* beranda.js - khusus index-beranda.html */
(function () {
  'use strict';
  var links = Array.prototype.slice.call(document.querySelectorAll('.menu a[href^="#"]'));
  var map = [];
  links.forEach(function (a) {
    var el = document.getElementById(a.getAttribute('href').slice(1));
    if (el) map.push({ link: a, el: el });
  });
  if (!map.length || !('IntersectionObserver' in window)) return;

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      map.forEach(function (m) {
        m.link.classList.toggle('on', m.el === e.target);
      });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  map.forEach(function (m) { io.observe(m.el); });
})();
