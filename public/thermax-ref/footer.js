(function ($) {
if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
/* footer */


document.querySelectorAll('.footer-wrp .footer_top_links .footer_card .h2').forEach(header => {
  header.addEventListener('click', function () {
    const relatedCvrId = this.getAttribute('rel');
    const targetCvr = document.getElementById(relatedCvrId);

    const isAlreadyOpen = this.classList.contains('open_ttle');

    // Close all .cvr and remove open_ttle from all h2s
    document.querySelectorAll('.footer-wrp .footer_top_links .footer_card .cvr').forEach(cvr => {
      cvr.classList.remove('open');
    });

    document.querySelectorAll('.footer-wrp .footer_top_links .footer_card .h2').forEach(h2 => {
      h2.classList.remove('open_ttle');
    });

    // If not already open, open it
    if (!isAlreadyOpen) {
      this.classList.add('open_ttle');
      if (targetCvr) {
        targetCvr.classList.add('open');
      }
    }
    // If already open, leave everything closed
  });
});

/* end */


} else {

}

})(jQuery);


