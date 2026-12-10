(function ($) {

$(window).on('scroll', function () {
const $el = $('#InneraboutBanner2');

const elementTop = $el.offset().top + 400;
const elementBottom = elementTop + $el.outerHeight();

const viewportTop = $(window).scrollTop();
const viewportBottom = viewportTop + $(window).height();

// Check if element is in viewport
if (elementBottom > viewportTop && elementTop < viewportBottom) {
$el.addClass('fullscreen-banner2');
} else {
$el.removeClass('fullscreen-banner2');
}
});

/*  */


  const video = $('#bgvid')[0];
  const section = document.getElementById('wearthermax');

  /* ---------------- PLAY BUTTON ---------------- */
  $('.playbt').on('click', function () {
    video.play();
  });

  /* ---------------- CLICK VIDEO TO PAUSE ---------------- */
  $('#bgvid').on('click', function () {
    video.pause();
  });

  /* ---------------- VIDEO EVENTS ---------------- */
  $(video).on('play', function () {
    $('.playbt').fadeOut();
  });

  $(video).on('pause ended', function () {
    $('.playbt').fadeIn();
  });

  /* ---------------- AUTOPLAY + STOP ON SCROLL ---------------- */
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(entry => {

        if (entry.isIntersecting) {
          // AUTOPLAY when visible
          video.play().catch(() => {
            // autoplay blocked by browser
          });
        } else {
          // PAUSE when out
          video.pause();
        }

      });
    },
    {
      threshold: 0.5   // play when 50% visible
    }
  );

  observer.observe(section);






/* bod */

function toggleFixedElementVisibility(visible) {
const fixedElement = document.querySelector('.infoSlide');
if(visible) {
// fixedElement.style.display = 'block'; // Show the fixed element
//smoother.paused(true); // Pause ScrollSmoother
document.body.style.overflow = 'hidden'; // Disable body scroll as a backup
} else {
// fixedElement.style.display = 'none'; // Hide the fixed element
//smoother.paused(false); // Resume ScrollSmoother
document.body.style.overflow = ''; // Restore body scroll
}
}
const expandos = document.querySelectorAll('.teamCards');
const closeInfoSlides = document.querySelectorAll('.closeInfoSlide');
const infoSlides = document.querySelectorAll('.infoSlide');
const overLay = document.querySelectorAll('.overlay');
expandos.forEach(expando => {
expando.addEventListener('click', () => {
const id = expando.getAttribute('data-id');
console.log(id);
const overlay = document.querySelector('.overlay');
overlay.classList.add('show');
const infoSlide = document.querySelector(`#${id}`);
infoSlide.classList.add('open');
toggleFixedElementVisibility(true);
});
});
closeInfoSlides.forEach(closeInfoSlide => {
closeInfoSlide.addEventListener('click', () => {
const overlay = document.querySelector('.overlay');
overlay.classList.remove('show');
infoSlides.forEach(infoSlide => {
infoSlide.classList.remove('open');
})
toggleFixedElementVisibility(false);
});
});
overLay.forEach(overLay => {
overLay.addEventListener('click', () => {
const overlay = document.querySelector('.overlay');
overlay.classList.remove('show');
infoSlides.forEach(infoSlide => {
infoSlide.classList.remove('open');
})
toggleFixedElementVisibility(false);
});
});


gsap.registerPlugin(ScrollTrigger,SplitText);

if (
  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent,
  )
) {


let paraTexts2 = new SplitText('#vision .visionText', {
type: 'words',
wordsClass: 'para-word',
});
let t5 = gsap.timeline({
scrollTrigger: {
trigger: '#vision',
start: "0px top",
end: "+=10%",
scrub: 1,
},
});
t5.from(paraTexts2.words, { opacity: 0.1, y: 10, stagger: 0.1 });
/*  */

  //code here
} else {

    document.addEventListener('DOMContentLoaded', function () {
    const section = document.getElementById('wearthermax');

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            section.classList.add('in-view');
          } else {
            section.classList.remove('in-view'); // remove if you want reverse
          }
        });
      },
      {
        threshold: 0.5
      }
    );

    observer.observe(section);
  });

    let paraTexts2 = new SplitText('#vision .visionText', {
type: 'words',
wordsClass: 'para-word',
});
let t5 = gsap.timeline({
scrollTrigger: {
trigger: '#vision',
start: "0px top",
end: "+=50%",
scrub: 1,
},
});
t5.from(paraTexts2.words, { opacity: 0.1, y: 10, stagger: 0.1 });
/*  */

/* core value */
document.addEventListener('DOMContentLoaded', function() {
    const coreCards = document.querySelectorAll('.coreCards');
    const cardsBg = document.querySelector('.CardsBg');
    
    // Remove the static image from CardsBg since we'll set it dynamically
    const staticImg = cardsBg.querySelector('img');
    if (staticImg) {
        staticImg.remove();
    }
    
    // Preload all background images for smooth hover
    const imageUrls = [];
    coreCards.forEach(card => {
        const src = card.getAttribute('data-src');
        if (src && !imageUrls.includes(src)) {
            imageUrls.push(src);
            // Preload the image
            const img = new Image();
            img.src = src;
        }
    });
    
    // Add hover event listeners to each card
    coreCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const imageSrc = this.getAttribute('data-src');
            if (imageSrc) {
                // Set the background image and fade it in
                cardsBg.style.backgroundImage = `url('${imageSrc}')`;
                cardsBg.classList.add('active');
            }
        });
        
        card.addEventListener('mouseleave', function() {
            // Fade out the background
            cardsBg.classList.remove('active');
        });
    });
    
    // Optional: Set initial background image from first card
    const firstImage = coreCards[0].getAttribute('data-src');
    if (firstImage) {
        cardsBg.style.backgroundImage = `url('${firstImage}')`;
        //cardsBg.classList.add('active');
    }
});


}

var missionSlider = new Swiper(".missionSlider", {
navigation: {
nextEl: ".missionSlider-next",
prevEl: ".missionSlider-prev",
},    
spaceBetween: 30,
breakpoints: {
320: {
slidesPerView: 1,
spaceBetween: 20,
},
768: {
slidesPerView: 2,
spaceBetween: 40,
},
1024: {
slidesPerView: 3,
spaceBetween: 50,
},
},
});

var coreValueSlider = new Swiper(".coreValueSlider", {
pagination: {
el: ".coreValueSlider-pagination",
clickable: true,
},  
spaceBetween: 30,
breakpoints: {
320: {
slidesPerView: 1,
spaceBetween: 20,
},
768: {
slidesPerView: 2,
spaceBetween: 30,
},
1024: {
slidesPerView: 2,
spaceBetween: 30,
},
1200: {
slidesPerView: 4,
spaceBetween: 50,
},
},
});

var latestAwardsSlider = new Swiper(".latestAwardsSlider", {
spaceBetween: 30,
pagination: {
el: ".latestAwardsSlider-pagination",
clickable: true,
},
breakpoints: {
320: {
slidesPerView: 1,
spaceBetween: 20,
},
768: {
slidesPerView: 2,
spaceBetween: 40,
},
1024: {
slidesPerView: 5,
spaceBetween: 30,
},
},
});

$(window).on('load', function() {
setTimeout(function() {
$('#inner-Product-banner').addClass('banner_active');
}, 800); // 3000 milliseconds = 3 seconds

});




})(jQuery);
