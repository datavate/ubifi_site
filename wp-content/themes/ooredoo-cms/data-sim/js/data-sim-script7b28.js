$(function() {
    'use strict';
    
    /* START :: Arrow Up/Down in the Accordion */
    if ($('.fine-print .accordion .card .card-header button').length) {
        $('.fine-print .accordion .card .card-header button').on('click', function() {
            $('.fine-print .accordion .card .card-header button').not($(this)).removeClass('active')
            $(this).toggleClass('active');
        });
    }
    /* END :: Arrow Up/Down in the Accordion */


    /* START :: Main Slider */
    if($('.ooredoo-main-carousel').length) {
        $('.ooredoo-main-carousel .main-slider-container').slick({
            slidesToShow: 1,
            arrows: true,
            prevArrow:"<button class='arrow-next'> <i class='fa fa-chevron-right fa-2x'></i> </button>",
            nextArrow:"<button class='arrow-prev'> <i class='fa fa-chevron-left fa-2x'></i> </button>",
            dots: true,
            autoplay: true,
            autoplaySpeed: 3000,
            infinite: true,
            rtl: $('html').attr('dir') == "rtl" ? true : false,
        });
    }
    /* END :: Main Slider */
    

    /* START :: Scrolling to T&C Section */
    if ($('.scroll-to-terms-section').length) {
        $('.scroll-to-terms-section').on('click', function(e) {
            e.preventDefault();
            $('html, body').animate({
                scrollTop: $('.fine-print').offset().top - 160
            })
        });
    }
    /* END :: Scrolling to T&C Section */


    /* START :: Shahry Scrolling Down */
    if ($('[data-shahry-scrolldown]').length) {
        $('[data-shahry-scrolldown]').on('click', function() {
            $('html, body').animate({
                scrollTop: $($(this).data("shahry-scrolldown")).offset().top - 160
            });
            if ($($(this).data("shahry-scrolldown")).parents('#accordionFaq').hasClass('accordion')) {
                if (!$($(this).data("shahry-scrolldown")).next("div").hasClass('show')) {
                    $($(this).data("shahry-scrolldown")).find('button.btn-link').click();
                }
            }
        });
    }
    /* END :: Shahry Scrolling Down */


    /* START :: Switch between tabs */
    if (document.location.hash) {
        var hashText = document.location.hash;
        if (hashText == "#other") {
            $('#others-tab').tab('show')
        } else {
            $('#unlimited-tab').tab('show')
        }
    }
    /* END :: Switch between tabs */


    /* START :: 3D Fusion Slider */
    if ($('.qatarna-slider-wrapper .rev_slider').length) {
        var rev = $('.qatarna-slider-wrapper .rev_slider');

        if ($(window).width() > 992) {
            rev.on('init', function(event, slick, currentSlide) {
                var cur = $(slick.$slides[slick.currentSlide]),
                    next = cur.next(),
                    // next2 = cur.next().next(),
                    prev = cur.prev();
                    // prev2 = cur.prev().prev();
                prev.addClass('slick-sprev');
                next.addClass('slick-snext');  
                //   prev2.addClass('slick-sprev2');
                //   next2.addClass('slick-snext2');  
                //   cur.removeClass('slick-snext').removeClass('slick-sprev').removeClass('slick-snext2').removeClass('slick-sprev2');
                cur.removeClass('slick-snext').removeClass('slick-sprev');
                slick.$prev = prev;
                slick.$next = next;
            }).on('beforeChange', function(event, slick, currentSlide, nextSlide) {
                // console.log('beforeChange');
                var cur = $(slick.$slides[nextSlide]);
                // console.log(slick.$prev, slick.$next);
                slick.$prev.removeClass('slick-sprev');
                slick.$next.removeClass('slick-snext');
                //   slick.$prev.prev().removeClass('slick-sprev2');
                //   slick.$next.next().removeClass('slick-snext2');
                var next = cur.next(),  
                prev = cur.prev();
                //prev2.prev().prev();
                //next2.next().next();
                prev.addClass('slick-sprev');
                next.addClass('slick-snext');
                //   prev.prev().addClass('slick-sprev2');
                //   next.next().addClass('slick-snext2');
                slick.$prev = prev;
                slick.$next = next;
                //   cur.removeClass('slick-next').removeClass('slick-sprev').removeClass('slick-next2').removeClass('slick-sprev2');
                cur.removeClass('slick-next').removeClass('slick-sprev');
            });
        }
        
        
        rev.slick({
            speed: 1000,
            arrows: true,
            dots: true,
            focusOnSelect: true,
            prevArrow: '<button class="arrow-prev"> prev</button>',
            nextArrow: '<button class="arrow-next"> next</button>',
            infinite: true,
            centerMode: true,
            slidesPerRow: 1,
            slidesToShow: 1,
            slidesToScroll: 1,
            centerPadding: '0',
            swipe: true,
            initialSlide: 1,
            customPaging: function(slider, i) {
                return '';
            },
            responsive: [
              {
                breakpoint: 992,
                settings: {
                    dots: false,
                    infinite: false,
                    arrows: false,
                    speed: 300,
                    slidesToShow: 1,
                    variableWidth: true,
                    rtl: $('html').attr('dir') == "rtl" ? true : false,
                    initialSlide: 0,
                    centerMode: false,
                }
              },
            ]
        });
    }

    // make the slides equal each other.
    if ($('.qatarna-slider-wrapper .fusion-card').length && $(window).width() > 820) {
        var largestHeight = 0;
        $('.qatarna-slider-wrapper .fusion-card').each(function() {
            if ($(this).innerHeight() > largestHeight) {
                largestHeight = $(this).innerHeight();
            }
            $('.qatarna-slider-wrapper .fusion-card').css('min-height', largestHeight);
        });
    }
    /* END :: 3D Fusion Slider */ 


    /* START :: Fusion slider on mobile */
    function shahrySliderOnMobile () {
        if ($('.fusion__left-side > .row').length && $(window).width() < 820) {
            $('.fusion__left-side > .row').not('.slick-initialized').slick({
                dots: false,
                infinite: false,
                arrows: false,
                speed: 300,
                slidesToShow: 1,
                variableWidth: true,
                rtl: $('html').attr('dir') == "rtl" ? true : false,
            });
        }
    }
    shahrySliderOnMobile();
    
    $('.shahry-tabs [data-toggle="tab"]').on('shown.bs.tab', function(e) {
        $('.fusion__left-side > .row').slick('refresh');
    });
    /* END :: Fusion slider on mobile */


    
});