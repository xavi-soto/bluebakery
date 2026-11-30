/* Marcadores de foto.
   Cada <figure class="foto"> lleva un <img> apuntando a img/fotos/<nombre>.jpg.
   Si el archivo no existe, se oculta la imagen y queda visible el marcador.
   Para poner la foto real: guardar el archivo en img/fotos/ con ese nombre. */
(function () {
  document.querySelectorAll('.foto img').forEach(function (img) {
    var figura = img.closest('.foto');
    function falta() { figura.classList.add('sin-foto'); }
    if (img.complete && img.naturalWidth === 0) {
      falta();
    } else {
      img.addEventListener('error', falta);
    }
  });
})();
