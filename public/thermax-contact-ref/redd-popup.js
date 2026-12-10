(function (Drupal, once) {
  Drupal.behaviors.reddPopup = {
    attach: function (context) {
      once('redd-popup', '#redd-popup', context).forEach(function (popup) {
        // Move to <body> so position:fixed is not trapped by a transformed header ancestor.
        document.body.appendChild(popup);

        var input = popup.querySelector('.ask input');
        var video = popup.querySelector('.mascot video');
        var reduceMotion = matchMedia('(prefers-reduced-motion:reduce)').matches;
        var lastFocus = null;
        var timer = null;

        function open() {
          lastFocus = document.activeElement;
          popup.hidden = false;
          document.documentElement.classList.add('redd-popup-open');
          if (video && !reduceMotion) {
            video.currentTime = 0;
            clearTimeout(timer);
            timer = setTimeout(function () {
              var p = video.play();
              if (p && p.catch) p.catch(function () {});
            }, 500);
          }
          setTimeout(function () { input.focus(); }, 50);
        }

        function close() {
          popup.hidden = true;
          document.documentElement.classList.remove('redd-popup-open');
          clearTimeout(timer);
          if (video) { video.pause(); video.parentElement.classList.remove('playing'); }
          if (lastFocus && lastFocus.focus) lastFocus.focus();
        }

        document.addEventListener('click', function (e) {
          var t = e.target.closest('.redd-popup-trigger');
          if (t) { e.preventDefault(); open(); }
        });
        popup.addEventListener('click', function (e) {
          if (e.target === popup || e.target.closest('.redd-popup__close')) close();
        });
        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape' && !popup.hidden) close();
        });
      });
    }
  };
})(Drupal, once);
