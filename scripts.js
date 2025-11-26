
$(document).ready(function() {


  let $slides = $('#banner-wrapper .banner-img');
  let current = 0;
  $slides.eq(current).addClass('active');

  setInterval(function() {
    $slides.eq(current).removeClass('active');
    current = (current + 1) % $slides.length;
    $slides.eq(current).addClass('active');
  }, 4000);

  
  $('#subscribe-form').on('submit', function(e) {
    e.preventDefault();
    const nombre = $('#nombre').val() || 'Amigo';
    const email = $('#email').val() || 'tu@correo.com';
    alert('Gracias ' + nombre + '! Nos pondremos en contacto al correo: ' + email);
    $(this).trigger('reset');
  });

});
