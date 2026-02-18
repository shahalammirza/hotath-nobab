(function ($) {
    "use strict";

    $(window).on('load', function(){
        //===== Prealoder
        $("#preloader").delay(1800).fadeOut("slow");

        //02. Isotope Initialize
        function isotopeInit() {
            $('.project_items').isotope({
                itemSelector: '.item',
                masonry: {
                    columnWidth: '.item'
                }
            });
            $('.project_filter_menu ul li').on('click', function () {
                $('.project_filter_menu ul li').removeClass('active');
                $(this).addClass('active');
                var selector = $(this).attr('data-filter');
                $('.project_items').isotope({
                    filter: selector
                });
                return false;
            });
        }
        isotopeInit();
    });

    $(document).ready(function () {
        //05. sticky header
        function sticky_header(){
            var wind = $(window);
            var sticky = $('header');
            wind.on('scroll', function () {
                var scroll = wind.scrollTop();
                if (scroll < 100) {
                    sticky.removeClass('sticky');
                } else {
                    sticky.addClass('sticky');
                }
            });
        }
        sticky_header();
        //===== Back to top

        // Show or hide the sticky footer button
        $(window).on('scroll', function () {
            if ($(this).scrollTop() > 600) {
                $('.back-to-top').fadeIn(200)
            } else {
                $('.back-to-top').fadeOut(200)
            }
        });

        //Animate the scroll to yop
        $('.back-to-top').on('click', function (event) {
            event.preventDefault();

            $('html, body').animate({
                scrollTop: 0,
            }, 1500);
        });

        // Hamburger-menu
        $('.hamburger-menu').on('click', function () {
            $('.hamburger-menu .line-top, .ofcavas-menu').toggleClass('current');
            $('.hamburger-menu .line-center').toggleClass('current');
            $('.hamburger-menu .line-bottom').toggleClass('current');
        });


        // vegas js
        $('.hero_vegas').vegas({
            overlay: false,
            animation: 'random',
            transitionDuration: 4000,
            delay: 10000,
            slides: [
                { src: 'img/bg1.png' },
                { src: 'img/bg2.png' }
            ]
        });


 function hero_carouselInit() {
  $('.owl-carousel.hero_carousel').owlCarousel({
    loop: true,
    margin: 30,
    items: 1,

    autoplay: true,
    autoplayTimeout: 2500,   // কত সময় পর পর slide বদলাবে
    smartSpeed: 800,         // slide change animation smooth

    autoplayHoverPause: false,

    nav: false,
    dots: false,

    responsive: {
      0: { items: 1 },
      390: { items: 1 },
      575: { items: 1 },
      768: { items: 1 },
      992: { items: 1 }
    }
  });
}

hero_carouselInit();




        //06. magnific Popup Initialize
        function magnificPopupInit() {
            $('.content a').magnificPopup({
                type: 'image',
                gallery: {
                    enabled: true
                }
            });
        }
        magnificPopupInit();

        //10. Client Slider Initialize
 
 function client_carouselInit() {
  $('.owl-carousel.arrival_slider').owlCarousel({
    loop: true,
    margin: 30,
    items: 4,

    autoplay: true,
    autoplayTimeout: 2500,   // কত সময় পর পর slide বদলাবে
    smartSpeed: 800,         // slide change animation smooth

    autoplayHoverPause: false,

    nav: false,
    dots: false,

    responsive: {
      0: { items: 1 },
      390: { items: 2 },
      575: { items: 3 },
      768: { items: 4 },
      992: { items: 4 }
    }
  });
}

client_carouselInit();



        //11. Video Popup Initialize
        function videoPopupInit() {
            $('#play-video').magnificPopup({
                type: 'iframe',
                iframe: {
                    patterns: {
                        youtube: {
                          index: 'youtube.com/', 

                          id: 'v=',
                          src: 'https://www.youtube.com/embed/%id%?autoplay=1'
                        },
                    },

                  srcAction: 'iframe_src',
                }
            });
        }
        videoPopupInit();
    });

})(jQuery);