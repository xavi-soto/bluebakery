/* Cabecera: aterrizaje del logo y menú móvil.
   --p = 0 arriba del todo (logo grande, barra transparente)
   --p = 1 aterrizada (logo pequeño centrado, barra --noche)
   Con prefers-reduced-motion no hay estados intermedios: salta de 0 a 1. */
(function () {
  var cab = document.getElementById('cabecera');
  var portada = document.getElementById('inicio');
  if (!cab || !portada) return;

  var reducir = window.matchMedia('(prefers-reduced-motion: reduce)');
  var escritorio = window.matchMedia('(min-width: 64rem)');
  var boton = cab.querySelector('.menu-boton');
  var menu = document.getElementById('menu-movil');
  var pendiente = false;

  // Distancia de scroll en la que el logo termina de aterrizar
  function recorrido() {
    return Math.max(160, portada.offsetHeight * 0.35);
  }

  function actualizar() {
    pendiente = false;
    var p = Math.min(1, Math.max(0, window.scrollY / recorrido()));
    if (reducir.matches) p = p >= 0.5 ? 1 : 0;
    cab.style.setProperty('--p', p.toFixed(3));
  }

  function pedir() {
    if (!pendiente) {
      pendiente = true;
      requestAnimationFrame(actualizar);
    }
  }

  window.addEventListener('scroll', pedir, { passive: true });
  window.addEventListener('resize', pedir);
  if (reducir.addEventListener) reducir.addEventListener('change', actualizar);
  actualizar();

  // ---- Menú móvil ----
  if (!boton || !menu) return;

  function abrir() {
    menu.hidden = false;
    boton.setAttribute('aria-expanded', 'true');
    cab.classList.add('menu-abierto');
    var primero = menu.querySelector('a');
    if (primero) primero.focus();
  }

  function cerrar(devolverFoco) {
    menu.hidden = true;
    boton.setAttribute('aria-expanded', 'false');
    cab.classList.remove('menu-abierto');
    if (devolverFoco) boton.focus();
  }

  boton.addEventListener('click', function () {
    if (menu.hidden) abrir(); else cerrar(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !menu.hidden) cerrar(true);
  });

  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) cerrar(false);
  });

  if (escritorio.addEventListener) {
    escritorio.addEventListener('change', function (e) {
      if (e.matches && !menu.hidden) cerrar(false);
    });
  }
})();
