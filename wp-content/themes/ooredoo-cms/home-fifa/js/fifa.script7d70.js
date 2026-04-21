$(function() {
    'use strict';

    /* START :: New Ooredoo Slider with a Simple Animation */
    if ($('.ooredoo-carousel').length) {
        $('.ooredoo-carousel > .container').not('.slick-initialized').slick({
            dots: ($(window).width() > 992) ? true : false,
            infinite: false,
            arrows: ($(window).width() > 992) ? false : true,
            prevArrow:"<button class='arrow-next'> <i class='fa fa-angle-left fa-2x'></i> </button>",
            nextArrow:"<button class='arrow-prev'> <i class='fa fa-angle-right fa-2x'></i> </button>",
            speed: 300,
            slidesToShow: 1,
            rtl: $('html').attr('dir') == "rtl" ? true : false,
        });
    
        var fadeInDirection = $('html').attr('dir') == "rtl" ? 'animated fadeInRight' : 'animated fadeInLeft';
    
        if ($('.ooredoo-carousel .slick-slide').hasClass('slick-active')) {
            $('.ooredoo-carousel__content').addClass('active');
            $('.ooredoo-carousel__title').addClass(fadeInDirection);
            $('.ooredoo-carousel__plans').addClass('animated fadeInUp');
            setTimeout(() => {    
                $('.ooredoo-carousel__desc').addClass(fadeInDirection);
                $('.ooredoo-carousel__cta').addClass('animated fadeInUp');
            }, 100);
        } else {
            $('.ooredoo-carousel__content').removeClass('active');
            $('.ooredoo-carousel__title, .ooredoo-carousel__desc').removeClass(fadeInDirection);
            $('.ooredoo-carousel__plans, .ooredoo-carousel__cta').removeClass('animated fadeInUp');
        }
    
        $(".ooredoo-carousel").on("beforeChange", function() {
            
            $('.ooredoo-carousel__title, .ooredoo-carousel__desc').removeClass(fadeInDirection).hide();
            $('.ooredoo-carousel__plans, .ooredoo-carousel__cta').removeClass('animated fadeInUp').hide();
    
            setTimeout(() => {    
                $('.ooredoo-carousel__title').addClass(fadeInDirection).show();
                $('.ooredoo-carousel__plans').addClass('animated fadeInUp').show();
                setTimeout(() => {    
                    $('.ooredoo-carousel__desc').addClass(fadeInDirection).show();
                    $('.ooredoo-carousel__cta').addClass('animated fadeInUp').show();
                }, 100);
            }, 100);
    
        });
    }
    /* END :: New Ooredoo Slider with a Simple Animation */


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
    
    
    /* START :: Latest Offers Slider */
    if ($('.ooredoo-lateset-offers__slider').length) {
        $('.ooredoo-lateset-offers__slider').not('.slick-initialized').slick({
            dots: true,
            infinite: false,
            arrows: false,
            speed: 300,
            slidesToShow: 1,
            centerMode: ($(window).width() < 768) ? false : true,
            variableWidth: true,
            rtl: $('html').attr('dir') == "rtl" ? true : false,
        });
    }
    /* END :: Latest Offers Slider */


    /* START :: Slider With Variable Width */
    function sliderWithVariableWidth(el, arrows = false, slidesToShow = 1, slidesToScroll = 1, desktop = false) {
        var isDesktop = desktop ? $(window).width() > 992 : $(window).width() < 768;
        if (el.length && isDesktop) {
            el.each(function() {
                el.not('.slick-initialized').slick({
                    dots: false,
                    arrows: arrows,
                    infinite: false,
                    speed: 300,
                    slidesToShow: slidesToShow,
                    slidesToScroll: slidesToScroll,
                    variableWidth: true,
                    rtl: $('html').attr('dir') == "rtl" ? true : false,
                });
            });
        }
    }
    /* END :: Slider With Variable Width */


    /* START :: All Sliders */
    sliderWithVariableWidth($('.ooredoo-services'), true, 3, 1); // FAN SIM Slider
    sliderWithVariableWidth($('.latest-devices .row'), false, 1, 1); // Latest Devices
    sliderWithVariableWidth($('.looking-for .tab-pane > .row'), false, 1, 1); // Looking For Slider

    // Fixing the slider appearing issue on the mobile
    $('.looking-for .nav-link').on('shown.bs.tab', function (event) {
        if ($('html').attr('dir') === "rtl" && $(window).width() < 768)
            $('.looking-for .slick-track').css('transform', 'translate3d(30px, 0px, 0px)');
    });
    /* END :: All Sliders */


    /* START :: Aside Navigation */
    if ($('.ooredoo-nav__item').length) {
        $(window).on("scroll", function () {
            $('.ooredoo-nav__item').each(function () {
                if (($('#' + $(this).data("navigate")).offset().top - 200) <= $(window).scrollTop()) {
                    $(this).addClass('active').siblings('li').removeClass('active');
                }
            });
        });
        $('.ooredoo-nav__item').on('click', function() {
            var $this = $(this);
            $('html, body').animate({
                scrollTop: $('#' + $this.data('navigate')).offset().top - 140
            })
        });
    }
    /* END :: Aside Navigation */

    /* START :: Live Chat for footer contact box items */
    jQuery("a.contact-ooredoo__link[href='#live-chat']").on('click', function () {
        window.LC_API.open_chat_window();
    })
    /* START :: Live Chat for footer contact box items */

    /* START :: CountDown */
    // let dayBox = $(".days");
    // let hrBox = $(".hours");
    // let minBox = $(".minutes");
    // let secBox = $(".seconds");
    // let endDate = new Date("November 20, 2022 19:00:00"); // You can change the date from here [ Year, Month, Day, Hour, Hour, Minute ]
    // let endTime = endDate.getTime();
    // function countdown() {
    // let todayDate = new Date();
    // let todayTime = todayDate.getTime();
    // let remainingTime = endTime - todayTime;
    // let oneMin = 60 * 1000;
    // let oneHr = 60 * oneMin;
    // let oneDay = 24 * oneHr;
    // let addZeroes = (num) => (num < 10 ? `0${num}` : num);
    // if (endTime < todayTime) {
    //     clearInterval(i);
    //     document.querySelector(".countdown").innerHTML = `<h1>Countdown Has Expired</h1>`;
    // } else {
    //     let daysLeft = Math.floor(remainingTime / oneDay);
    //     let hrsLeft = Math.floor((remainingTime % oneDay) / oneHr);
    //     let minsLeft = Math.floor((remainingTime % oneHr) / oneMin);
    //     let secsLeft = Math.floor((remainingTime % oneMin) / 1000);
    //     dayBox.text(addZeroes(daysLeft))
    //     hrBox.text(addZeroes(hrsLeft))
    //     minBox.text(addZeroes(minsLeft))
    //     secBox.text(addZeroes(secsLeft))
    // }
    // }
    // let i = setInterval(countdown, 1000);
    // countdown();
    /* END :: CountDown */

});