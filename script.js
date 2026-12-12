(function () {
  'use strict';

  var PHONE = '5592985218645';
  var MESSAGE = 'Olá! Gostaria de conhecer as experiências e montar um roteiro personalizado pela Amazônia.';
  var WA_URL = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(MESSAGE);

  // Todos os botões de contato abrem o WhatsApp com a mensagem inicial
  document.querySelectorAll('[data-wa]').forEach(function (el) {
    el.setAttribute('href', WA_URL);
  });

  // Menu mobile
  var toggle = document.getElementById('menuToggle');
  var menu = document.getElementById('menu');

  function setMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }

  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });

  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () { setMenu(false); });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth >= 860) setMenu(false);
  });
})();
