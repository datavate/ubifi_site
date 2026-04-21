$(function() {
    'use strict';

    /* START :: Arrow Up/Down in the Accordion */
    $('.fine-print .accordion .card .card-header button').on('click', function() {
        $('.fine-print .accordion .card .card-header button').not($(this)).removeClass('active')
        $(this).toggleClass('active');
    });
    /* END :: Arrow Up/Down in the Accordion */


    /* START :: More Offers Slider On The Mobile */
    if ($('.more-offers__all-offers').length && $(window).width() < 992) {
        $('.more-offers__all-offers').slick({
            dots: false,
            arrows: false,
            infinite: true,
            speed: 300,
            slidesToShow: 2,
            slidesToScroll: 1,
            variableWidth: true,
            rtl: $('html').attr('dir') == "rtl" ? true : false,
        });
    }
    /* END :: More Offers Slider On The Mobile */

    $('.CMS-prepaid-plans-banner').slick({
        infinite: false,
        arrows: true,
        autoplay: true,
        autoplaySpeed:4000,
        rtl: $('html').attr('dir') == "rtl" ? true : false,
        prevArrow: '<div class="slick-prev"><i class="fa fa-angle-left" aria-hidden="true"></i></div>',
        nextArrow: '<div class="slick-next"><i class="fa fa-angle-right" aria-hidden="true"></i></div>'
    }); 

    /* START :: Change the position of more info box on the mobile */
    $('.for-more-info').each(function() {
        var $this = $(this);
        if ($(window).width() <= 820) {
        if ($this.offset().left > 196)
            $this.find('.for-more-info__text').css({ 'right': '-10px', 'left': 'auto' });
        else
            $this.find('.for-more-info__text').css({ 'left': '-10px', 'right': 'auto' });
        }
    });
    /* END :: Change the position of more info box on the mobile */

    /* START :: Live Chat in Help Section */
    jQuery('#contact-us_livechat_lets-talk').click(function () {
        window.LC_API.open_chat_window();
    })
    /* END :: Live Chat in Help Section */

});