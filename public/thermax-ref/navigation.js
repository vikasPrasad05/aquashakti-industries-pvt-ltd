(function ($) {

  // Assign a stable unique ID to every MegaMenuContainer on page load
  $('.MegaMenuContainer').each(function (i) {
    $(this).attr('data-uid', 'mmc-' + i);
  });

  // Store original parents keyed by data-uid (set once, never changes)
  var originalParents = {};
  $('.MegaMenuContainer').each(function () {
    var uid = $(this).attr('data-uid');
    originalParents[uid] = $(this).parent();
  });

  /* ---- helper: collapse & restore a single container ---- */
  function collapseContainer($c, instantly) {
    if (instantly) {
      $c.find('.menu-list').hide();
      $c.removeClass('accordion-inline accordion-open');
      var uid = $c.attr('data-uid');
      if (uid && originalParents[uid]) {
        originalParents[uid].append($c);
      }
      $c.css('display', '');
    } else {
      $c.find('.menu-list').slideUp(200, function () {
        $c.removeClass('accordion-inline accordion-open');
        var uid = $c.attr('data-uid');
        if (uid && originalParents[uid]) {
          originalParents[uid].append($c);
        }
        $c.css('display', '');
      });
    }
  }

  /* ---- collapse all open accordions ---- */
  function collapseAll(instantly) {
    $('.MegaMenuContainer.accordion-inline').each(function () {
      collapseContainer($(this), instantly);
    });
    $('.myTag').removeClass('ActiveLink');
  }


      $('.myTag').on('click', function () {
      var target = $(this).attr('rel');
      if (!target) return;

      var $subMenu   = $(this).closest('.sub-menu');
      var $container = $subMenu.find('.' + target);
      var isOpen     = $(this).hasClass('ActiveLink');

      collapseAll(false);

      if (!isOpen) {
        $container = $subMenu.find('.' + target);

        $(this).addClass('ActiveLink');

        $container.find('.menu-list').hide();

        var $li = $(this).closest('li');
        $container
          .addClass('accordion-inline accordion-open')
          .insertAfter($li);

        $container.find('.menu-list').slideDown(250);
      }
    });

  if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {

    /* ---------------- MOBILE: Level 3 = Accordion ---------------- */
    // $('.myTag').on('click', function () {
    //   var target = $(this).attr('rel');
    //   if (!target) return;

    //   var $subMenu   = $(this).closest('.sub-menu');
    //   var $container = $subMenu.find('.' + target);
    //   var isOpen     = $(this).hasClass('ActiveLink');

    //   collapseAll(false);

    //   if (!isOpen) {
    //     $container = $subMenu.find('.' + target);

    //     $(this).addClass('ActiveLink');

    //     $container.find('.menu-list').hide();

    //     var $li = $(this).closest('li');
    //     $container
    //       .addClass('accordion-inline accordion-open')
    //       .insertAfter($li);

    //     $container.find('.menu-list').slideDown(250);
    //   }
    // });


    



  } else {

    /* ---------------- DESKTOP: original slide-in panel ---------------- */
    $('.myTag').mouseenter(function () {
      var target   = $(this).attr('rel');
      var $subMenu = $(this).closest('.sub-menu');

      $subMenu.find('.MegaMenuContainer').removeClass('MegaMenuActive').hide();
      $('.myTag').removeClass('ActiveLink');
      $(this).addClass('ActiveLink');

      if (target) {
        $subMenu.find('.' + target).fadeIn(200).addClass('MegaMenuActive');
        $subMenu.find('.stanalon_img').fadeOut(200);
      } else {
        $subMenu.find('.stanalon_img').fadeIn(200);
      }
    });

    $('.nav_panel__right').mouseleave(function () {
      var $subMenu = $(this).closest('.sub-menu');
      $subMenu.find('.MegaMenuContainer').removeClass('MegaMenuActive').hide();
      $('.myTag').removeClass('ActiveLink');
      $subMenu.find('.stanalon_img').fadeIn(200);
    });

    $('.menu-item-has-children').mouseenter(function () {
      $(this).find('.sub-menu').stop(true, true).fadeIn(200);
    });
    
    $('.menu-item-has-children').mouseleave(function () {
      $(this).find('.sub-menu').stop(true, true).fadeOut(200);
    });
  }


  if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {

      $('.RightNavLink').on('click', function () {
$('.RightNavBts .menu-item-has-children .sub-menu').toggleClass('active');
$('.menu-overlay').removeClass('active');
$('#SearchOvelay').removeClass('SearchActive');
$('.menu').removeClass('active');
$('.header-item.item-left').fadeOut('fast');
});


  }else{

  }


$('.mobile-menu-close2').on('click', function () {
$('.RightNavBts .menu-item-has-children .sub-menu').removeClass('active');
$('.header-item.item-left').fadeIn('fast');
});

  /* ---------------- MOBILE MENU (shared) ---------------- */
  const menu        = $('.menu');
  const menuMain    = $('.menu-main');
  const goBack      = $('.go-back');
  const menuTrigger = $('.mobile-menu-trigger');
  const closeMenu   = $('.mobile-menu-close');
  let subMenu;

  menuMain.on('click', '.menu-item-has-children', function () {
    if (!menu.hasClass('active')) return;
    subMenu = $(this).children('.sub-menu');
    showSubMenu($(this));
  });

    menuTrigger.on('click',function () {
       $('#SearchOvelay').removeClass('SearchActive');
  });

  goBack.on('click', hideSubMenu);
  menuTrigger.on('click', toggleMenu);
  closeMenu.on('click', toggleMenu);
  $('.menu-overlay').on('click', toggleMenu);

  function toggleMenu() {
    // Always reset accordions and submenus when opening/closing the mobile menu
    collapseAll(true);
    if (subMenu) {
      subMenu.removeClass('active');
      subMenu = null;
    }
    $('.current-menu-title').text('');
    $('.mobile-menu-head').removeClass('active');

    menu.toggleClass('active');
    $('.menu-overlay').toggleClass('active');
    $('body').toggleClass('overflow');
  }

  function showSubMenu(item) {
    subMenu = item.children('.sub-menu');
    subMenu.addClass('active').css('animation', 'slideLeft 0.5s ease forwards');
    $('.current-menu-title').text($.trim(item.children('a').text()));
    $('.mobile-menu-head').addClass('active');
  }

  function hideSubMenu() {
    if (!subMenu) return;
    collapseAll(true);
    subMenu.css('animation', 'slideRight 0.5s ease forwards');
    setTimeout(() => { subMenu.removeClass('active'); }, 500);
    $('.current-menu-title').text('');
    $('.mobile-menu-head').removeClass('active');
  }

  $(window).on('resize', function () {
    if ($(window).width() > 991 && menu.hasClass('active')) {
      toggleMenu();
    }
  });





  /* ---------------- SEARCH ---------------- */
  $('.searchBt').on('click', function () {
    $('.searchBt').removeClass('showsearch');
    $(this).addClass('showsearch');
    $('#SearchOvelay').addClass('SearchActive');
  });

  $('.SearchClose').on('click', function () {
    $('.searchBt').removeClass('showsearch');
    $('#SearchOvelay').removeClass('SearchActive');
  });


  /* ---------------- HEADER SCROLL ---------------- */
  let lastScrollTop  = 0;
  const delta        = 5;
  const navbarHeight = $('.header_full_wrp').outerHeight();

  $(window).on('scroll', function () {
    let st = $(this).scrollTop();
    if (Math.abs(lastScrollTop - st) <= delta) return;
    if (st > lastScrollTop && st > navbarHeight) {
      $('.header_full_wrp').removeClass('nav-down').addClass('nav-up');
    } else {
      if (st + $(window).height() < $(document).height()) {
        $('.header_full_wrp').removeClass('nav-up').addClass('nav-down');
      }
    }
    lastScrollTop = st;
  });




$(document)
  .on('click', '.mobile-menu-head2 .go-back2', function () {
    $('.MegaMenuContainer').removeClass('MegaMenuActive');
  })

  

$(document)
  .on('mouseenter', '.ro-item--sea-trigger, .SoutheastAsiaList', function () {
    clearTimeout(seaLeaveTimer);
    $('.SoutheastAsiaList').css('display', 'block');
    $('.ro-item--sea-trigger').addClass('sea-hover');
  })
  .on('mouseleave', '.ro-item--sea-trigger, .SoutheastAsiaList', function () {
    seaLeaveTimer = setTimeout(function () {
      $('.SoutheastAsiaList').css('display', 'none');
      $('.ro-item--sea-trigger').removeClass('sea-hover');
    }, 120);
  });

  /* ---- Active page highlight ---- */
  
/* ---- Active page highlight ---- */
function setActiveNavLink() {
  var currentPath = window.location.pathname.replace(/\/$/, '');
  var matched = false;

  // Clear all active classes first
  $('.menu-main > .menu-item-has-children > a').removeClass('active-nav-link');
  $('.menu-main > li > a').removeClass('active-nav-link');

  // Check all top-level navigation links (both dropdown parents and direct links)
  $('.menu-main > li > a').each(function() {
    var $link = $(this);
    var href = $link.attr('href');
    
    if (!href || href === '#' || href === 'javascript:;') return;
    
    var linkPath = href.replace(/^https?:\/\/[^/]+/, '').replace(/\/$/, '');
    if (!linkPath) return;
    
    if (currentPath === linkPath) {
      $link.addClass('active-nav-link');
      matched = true;
      return false; // break the loop
    }
  });

  // If no direct match found, check sub-menu links (for dropdown items)
  if (!matched) {
    $('.menu-main > .menu-item-has-children').each(function() {
      var $topNavItem = $(this);
      var found = false;

      $topNavItem.find('.sub-menu a').each(function() {
        var href = $(this).attr('href');
        if (!href || href === '#' || href === 'javascript:;') return;

        var linkPath = href.replace(/^https?:\/\/[^/]+/, '').replace(/\/$/, '');
        if (!linkPath) return;

        if (currentPath === linkPath) {
          $topNavItem.find('> a').addClass('active-nav-link');
          found = true;
          return false; // break inner .each()
        }
      });

      if (found) return false; // break outer .each()
    });
  }
}

setActiveNavLink();



})(jQuery);