// Hamburger menü
(function () {
  var dugme = document.querySelector('.menu-dugme');
  var panel = document.getElementById('menu');
  var perde = document.querySelector('.menu-perde');
  if (!dugme || !panel) return;

  function ayarla(ac) {
    document.body.classList.toggle('menu-acik', ac);
    dugme.setAttribute('aria-expanded', ac ? 'true' : 'false');
    dugme.setAttribute('aria-label', ac ? 'Menüyü kapat' : 'Menüyü aç');
  }

  dugme.addEventListener('click', function () {
    ayarla(!document.body.classList.contains('menu-acik'));
  });
  perde.addEventListener('click', function () { ayarla(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') ayarla(false);
  });
  panel.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { ayarla(false); });
  });
})();
