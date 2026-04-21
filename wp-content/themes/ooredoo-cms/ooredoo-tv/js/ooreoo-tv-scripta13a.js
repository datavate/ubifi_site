$(function() {
    'use strict';


    /* START :: Arrow Up/Down in the Accordion */
    if ($('.fine-print .accordion .card').length) {
        $('.fine-print .accordion .card .card-header button').on('click', function() {
            $('.fine-print .accordion .card .card-header button').not($(this)).removeClass('active')
            $(this).toggleClass('active');
        });
    }
    /* END :: Arrow Up/Down in the Accordion */
    

    /* START :: Quick Tutorials */
    $('.quick-tutorials .nav-tabs .quick-tutorials__cta').on('click', function() {
        if ($(this).hasClass('active')) {
            setTimeout(function() {
                $('.quick-tutorials .nav-tabs .quick-tutorials__cta').removeClass('active show');
            });
            $('.quick-tutorials__tab-content').slideUp();
        } else {
            $('.quick-tutorials .nav-tabs .quick-tutorials__cta').not($(this)).removeClass('active show');
            $('.quick-tutorials__tab-content').show();
        }
    });

    // Slider on Mobile
    if ($('.quick-tutorials .container > .row').length && $(window).width() < 992) {
        $('.quick-tutorials .container > .row').not('.slick-initialized').slick({
            dots: false,
            infinite: false,
            arrows: false,
            speed: 300,
            slidesToShow: 1,
            variableWidth: true,
            rtl: $('html').attr('dir') == "rtl" ? true : false,
        });
    }
    /* START :: Quick Tutorials */

    /* START :: Open/Close Popup */
    if ($('.recharge-popup').length) {
        $('.need-to-help-section a').on('click', function(e) {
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


    /* START :: Live Chat */
    $('#Clicks_Contact_Live_Chat').click(function () {
        window.LC_API.open_chat_window();
    })
    /* END :: Live Chat */
    
});