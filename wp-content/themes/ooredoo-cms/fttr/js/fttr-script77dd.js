$(function() {
    'use strict';
    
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


    /* START :: Fiber Slider on the Mobile */
    if ($(window).width() < 820 && $('.fiber-cards .row > div').length) {
        var divs = $('.fiber-cards .row > div');
        for (var i = 0; i < divs.length; i += 2) {
            divs.slice(i, i + 2).wrapAll('<div class=".fiber-card__wrapper"></div>');
        }
        $('.fiber-cards .row').slick({
            infinite: false,
            dots: true,
            infinite: false,
            arrows: false,
            speed: 300,
            slidesToShow: 1,
            variableWidth: true,
            initialSlide: 0,
            centerMode: false,
            rtl: $('html').attr('dir') == "rtl" ? true : false,
        });
    }
    /* END :: Fiber Slider on the Mobile */
});