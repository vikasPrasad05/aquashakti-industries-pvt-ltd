(function (Drupal, once) {
  Drupal.behaviors.reddAsk = {
    attach: function (context) {
      once('redd-ask', '.redd', context).forEach(function (section) {
        var mascot = section.querySelector('.mascot video');
        var form = section.querySelector('.ask');
        var input = section.querySelector('.ask input');
        var go = section.querySelector('.ask button');
        var START_DELAY = 900;

        // Cross-fade to the clip only once it is really rendering, and back to the still
        // when it ends, so neither the blank opening frame nor the closing blink shows.
        // The class goes on the pane: it fades the clip in and the still out.
        if (mascot) {
          var pane = mascot.parentElement;
          mascot.addEventListener('playing', function () { pane.classList.add('playing'); });
          mascot.addEventListener('ended', function () { pane.classList.remove('playing'); });
        }

        // Play the clip once the section is on screen, so the entrance is actually seen.
        function play() {
          var p = mascot.play();
          if (p && p.catch) p.catch(function () {});
        }
        if (mascot && !section.closest('.redd-popup') && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
          if ('IntersectionObserver' in window) {
            var started = false;
            var io = new IntersectionObserver(function (entries) {
              entries.forEach(function (e) {
                if (!e.isIntersecting || started) return;
                started = true;
                io.disconnect();
                setTimeout(play, START_DELAY);
              });
            }, { threshold: 0.4 });
            io.observe(mascot);
          } else {
            setTimeout(play, START_DELAY);
          }
        }

        // The form POSTs natively to /thermax-redd; this only blocks an empty submit.
        form.addEventListener('submit', function (e) {
          input.value = input.value.trim().slice(0, 500);
          if (!input.value) { e.preventDefault(); input.focus(); return; }
          go.disabled = true;
        });
      });
    }
  };
})(Drupal, once);
