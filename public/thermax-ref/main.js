(function ($) {
    if (typeof $.trim !== 'function') {
    $.trim = function (text) {
      return (text || '').toString().trim();
    };
  }
$(document).ready(function () {

gsap.registerPlugin(ScrollTrigger);

      
/* anim */
gsap.set(".anim", { y: 50, autoAlpha: 0 });

ScrollTrigger.batch(".anim", {
markers: false,
onEnter: (batch) =>
gsap.to(batch, {
autoAlpha: 1,
y: 0,
stagger: 0.2
}),
});


/* Zoom disable */
document.addEventListener("keydown", function (e) {
// Ctrl/Cmd + Plus or Minus or Zero
if ((e.ctrlKey || e.metaKey) &&
(e.key === "+" || e.key === "-" || e.key === "=" || e.key === "0")) {
e.preventDefault();
console.log("Zoom shortcut disabled");
}
});

// Optional: prevent Ctrl/Cmd + mousewheel
window.addEventListener("wheel", function (e) {
if (e.ctrlKey || e.metaKey) {
e.preventDefault();
}
}, { passive: false });

});



})(jQuery);

(function (Drupal, once) {
  Drupal.behaviors.fancyboxInit = {
    attach(context) {
      once('fancyboxInit', context.querySelectorAll('[data-fancybox]'))
        .forEach(el => {
          Fancybox.bind(el);
        });
    }
  };
})(Drupal, once);


(function ($, Drupal) {
    Drupal.behaviors.fancyboxInit = {
        attach: function (context, settings) {

            // Initialize Fancybox only once.
            if (typeof Fancybox === 'undefined') {
                console.error('Fancybox is not loaded');
                return;
            }

            Fancybox.bind('[data-fancybox]', {
                Thumbs: false,
                Toolbar: {
                    display: [
                        "close"
                    ]
                }
            });
        }
    };

})(jQuery, Drupal);