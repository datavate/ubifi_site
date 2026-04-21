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
            autoplay: true,
            autoplaySpeed: 3000,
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


    /* START :: Stores API */
    // function gettingStores() {
    //     var dataAPI = { operation: "StoreLocations", language: $('html').attr('dir') == "rtl" ? "ARABIC" : "ENGLISH", },
    //         storesArr = [];
    //     // SSMLocations
        
    //     $.post("https://www.ooredoo.qa/webgate-dg/api", JSON.stringify(dataAPI)).done(function (result) {
    //         var reqResult = JSON.parse(result);
    //         if (reqResult.result == true) {
    //             storesArr = reqResult.ooredooStores;
    //             storesArr.sort(function(a, b) { // Sort array by name alphabetically
    //                 if(a.name < b.name) { return -1; }
    //                 if(a.name > b.name) { return 1; }
    //                 return 0;
    //             })
    //             $.each(storesArr, function(index, item) {
    //                 $("#showAllLocations select.form-control").append('<option>'+ item.name +'</option>')
    //             });
    //         }
    //         // else{
    //         //     console.log(reqResult.alertMessage);
    //         // }
    //     }).fail(function (result) {});
    // }  
    // gettingStores();
    /* END :: Stores API */


    if ($('.need-to-help-section .modal').length) {
        $('.need-to-help-section .modal').on('hide.bs.modal', function (e) {
            $('body').css('overflow', 'auto')
        })
        $('.need-to-help-section .modal').on('show.bs.modal', function (e) {
            $('body').css('overflow', 'hidden')
        })
    }

    /* START :: Open/Close Popup */
    if ($('.recharge-popup').length) {
    $('.need-to-help-section a').on('click', function(e) {
      e.preventDefault();
      var $this = $(this),
          nextItem = $this.next('.recharge-popup');
      $('body').addClass('no-scrolling');
      nextItem.fadeIn(100, function() {
        nextItem.find('.recharge-popup__body').css('bottom', '0');
      });
  
    });
  
    $('.recharge-popup__close').on('click', function() {
      $(this).parents('.recharge-popup__body').css('bottom', '-100%');
      $(this).parents('.recharge-popup').fadeOut(100);
      $('body').removeClass('no-scrolling');
    });
  
    $('.recharge-popup__body').on('click', function(e) { e.stopPropagation() });
  
    $('.recharge-popup').on('click', function() {
      $(this).find('.recharge-popup__body').css('bottom', '-100%');
      $(this).fadeOut(100);
      $('body').removeClass('no-scrolling');
    });
    }
    /* END :: Open/Close Popup */

});