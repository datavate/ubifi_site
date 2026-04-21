$(function() {
    'use strict';

    /* START :: Main Slider */
    if ($('.ooredoo-main-carousel').length) {
        $('.ooredoo-main-carousel').slick({
            slidesToShow: 1,
            arrows: true,
            prevArrow:"<button class='arrow-next'> <i class='fa fa-chevron-right fa-2x'></i> </button>",
            nextArrow:"<button class='arrow-prev'> <i class='fa fa-chevron-left fa-2x'></i> </button>",
            dots: true,
            infinite: true,
            rtl: $('html').attr('dir') == "rtl" ? true : false,
        });
    }
    /* END :: Main Slider */


    /* START :: Arrow Up/Down in the Accordion */
    $('.fine-print .accordion .card .card-header button').on('click', function() {
        $('.fine-print .accordion .card .card-header button').not($(this)).removeClass('active')
        $(this).toggleClass('active');
    });
    /* END :: Arrow Up/Down in the Accordion */


    /* START :: Contact popup */
    if ($('.contact-ooredoo__link.with-popup').length) {
        $('.contact-ooredoo__link.with-popup').on('click', function(e) {
            e.preventDefault();
            $(this).next('.contact-popup').addClass('active');
        });
        $('.contact-popup-top img').on('click', function() {
            $(this).parents('.contact-popup').removeClass('active');
        });
    }
    /* END :: Contact popup */


    /* START :: Slider With Variable Width */
    $('.looking-for .tab-pane > .row').each(function() {
        if ($(this).length && $(window).width() < 820) {
            $('.looking-for .tab-pane > .row').not('.slick-initialized').slick({
                dots: false,
                arrows: false,
                infinite: false,
                speed: 300,
                slidesToShow: 1,
                slidesToScroll: 1,
                variableWidth: true,
                rtl: $('html').attr('dir') == "rtl" ? true : false,
            });
        }
    });
    
    // Fixing the slider appearing issue on the mobile
    $('.looking-for .nav-link').on('shown.bs.tab', function (event) {
        if ($('html').attr('dir') === "rtl" && $(window).width() < 820)
            $('.looking-for .slick-track').css('transform', 'translate3d(0, 0px, 0px)');
    });
    /* END :: Slider With Variable Width */


    /* START :: Scrolling down to any section */
    function scrollingToSection(clickedEl, sectionEl) {
        if(sectionEl.length) {
            $(clickedEl).on('click', function() {
                $('html, body').animate({
                    scrollTop: $(sectionEl).offset().top - 160
                })
            });
        }
        return false;
    }
    scrollingToSection('.sticky-get-esim', '.looking-for');
    scrollingToSection('.get-esim__cta', '.how-esim-work');
    scrollingToSection('.go-to-device-compatibility', '.device-compatibility');
    scrollingToSection('.go-to-plans', '.looking-for');
    /* END :: Scrolling down to any section */


    /* START :: Open/Close Popup */
    if ($('.recharge-popup').length) {
        $('.need-to-help-section .need-to-help__links a').on('click', function(e) {
            e.preventDefault();
            var $this = $(this),
                nextItem = $this.next('.recharge-popup');
            nextItem.fadeIn(100, function() {
                nextItem.find('.recharge-popup__body').css('bottom', '0');
            });
            
        });

        $('.recharge-popup__close').on('click', function() {
            $(this).parents('.recharge-popup__body').css('bottom', '-100%');
            $(this).parents('.recharge-popup').fadeOut(100);
        });

        $('.recharge-popup__body').on('click', function(e) { e.stopPropagation() });

        $('.recharge-popup').on('click', function() {
            $(this).find('.recharge-popup__body').css('bottom', '-100%');
            $(this).fadeOut(100);
        });
    }
    /* END :: Open/Close Popup */

});