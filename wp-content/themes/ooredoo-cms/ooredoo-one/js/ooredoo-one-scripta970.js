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
    if ($('.fine-print .accordion .card').length) {
        $('.fine-print .accordion .card .card-header button').on('click', function() {
            $('.fine-print .accordion .card .card-header button').not($(this)).removeClass('active')
            $(this).toggleClass('active');
        });
    }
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


    /* START :: Ooredoo Plans Slider */
    if ($('.ooredoo-plans__card').length) {
        $('.ooredoo-plans__tabs .nav-link').on('click', function(e) {
            e.preventDefault();
            $(this).addClass('active').parent().siblings('li').find('a').removeClass('active');
            $('.ooredoo-plans__content .row').slick('slickGoTo', $(this).data('slide'));
        });
        $('.ooredoo-plans__content > .row').slick({
            slidesToShow: 2,
            arrows: false,
            dots: false,
            infinite: false,
            // swipe: false,
            rtl: $('html').attr('dir') == "rtl" ? true : false,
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
                      initialSlide: 0,
                      centerMode: false,
                  }
                },
            ]
        });

        // Adding active class on the navs btn once the user swiping
        $('.ooredoo-plans__content > .row').on('swipe', function(event, slick, direction) {
            $('.ooredoo-plans__tabs .nav-item .nav-link').removeClass('active');
            var currentSlide = $('.ooredoo-plans__content > .row').slick('slickCurrentSlide');
            $('.ooredoo-plans__tabs .nav-item').eq(currentSlide).find('.nav-link').addClass('active');
        });

        // Remove the last slide (Empty one) on the Mobile only
        if ($(window).width() < 820) {
            var slideCount = $('.ooredoo-plans__content > .row .slick-slide').length;
            $('.ooredoo-plans__content > .row').slick('slickRemove', slideCount - 1);
        }

    }
    /* END :: Ooredoo Plans Slider */


    /* START :: Ooredoo Plans Hover */
    if($('.ooredoo-plans__card').length) {
        $('.ooredoo-plans__card').hover(function() {
            $(this).find('.ooredoo-plans__device.front-face').hide();
            if ($(window).width() > 820) {
                $(this).find('.ooredoo-plans__device.back-face').fadeIn();
            } else {
                $(this).find('.ooredoo-plans__device.back-face').css('display', 'flex');
            }
        }, function() {
            if ($(window).width() > 820) {
                $(this).find('.ooredoo-plans__device.front-face').fadeIn();
            } else {
                $(this).find('.ooredoo-plans__device.front-face').css('display', 'flex');
            }
            $(this).find('.ooredoo-plans__device.back-face').hide();
        });    
    }
    /* END :: Ooredoo Plans Hover */


    /* START :: How To Buy Popup */
    function howToBuy(el, topVal) {
        $(el).on('click', function(e) {
            e.preventDefault()
            $(".movie-info__popup").css('top', topVal);
        });
    }
    howToBuy('.movie-info__how-to-buy', '0');
    howToBuy('.movie-info__popup-btn', '110%');
    /* END :: How To Buy Popup */


    /* START :: Marquee */
    if ($('div.marquee > a > img').length) {
        $('div.marquee > a > img').on("click", function() {
            $('div.marquee > a > img').removeClass('active');
            $(this).addClass('active')
            $('.movie-img img').attr('src', $(this).attr('src'));
        });
    }
    /* END :: Marquee */


    /* START :: Ooredoo TV Expanded Box */
    $('.ooredoo-tv-sec__btn').on("click", function(e) {
        e.preventDefault();
        $(this).toggleClass('active');
        $('.ooredoo-tv-sec__box').slideToggle();
    });
    /* END :: Ooredoo TV Expanded Box */


    /* START :: Scrolling function */
    function scrollTopFunc(clickedEl, scrolledSec) {
        $(clickedEl).on('click', function(e) {
            e.preventDefault()
            $('html, body').animate({
                scrollTop: $(scrolledSec).offset().top - 130 
            });
        });
    }
    scrollTopFunc('.entertainment-details__get-oo', '.ooredoo-plans');
    scrollTopFunc('.ooredoo-plans__details-credits .credits-brief', '.ooredoo-entertainment');
    /* END :: Scrolling function */


    /* START :: T & C Popup */
    // $('.oo-form .checkbox-row label a').on('click', function() {
    //     $('.terms-and-conditions-popup').fadeIn();
    //     $('.terms-and-conditions-wrapper').addClass('active');
    //     return false;
    // });
    // $('.terms-and-conditions-popup__heading img').on('click', function() {
    //     $('.terms-and-conditions-popup').fadeOut();
    //     $('.terms-and-conditions-wrapper').removeClass('active');
    // });
    // $('.terms-and-conditions-popup').on('click', function() {
    //     $(this).fadeOut();
    //     $('.terms-and-conditions-wrapper').removeClass('active');
    // });
    // $('.terms-and-conditions-wrapper').on('click', function(e) {
    //     e.stopPropagation()
    // });
    /* END :: T & C Popup */


    /* START :: Navigation links */
    $('.entertainment-navs__list li').on('click', function() {
        var $this = $(this);
        if ($($this.data('tabclick')).length) {
            $('html, body').animate({
                scrollTop: $('.' + $this.data('nav')).offset().top - 150
            });
           $($this.data('tabclick')).click();
        } else {
            $('html, body').animate({
                scrollTop: $('.' + $this.data('nav')).offset().top - 150
            });
        }
    });
    /* END :: Navigation links */


    /* START :: Go To T&C */
    if ($('.fine-print').length) {
        var termsHash = window.location.hash;
        if (termsHash === "#terms-and-conditions") {
            setTimeout(function() {
                $('body, html').animate({
                    scrollTop: $('.fine-print').offset().top - 200
                });
            });
        }
    }
    /* END :: Go To T&C */

    
    /* START :: Get the ref num */
    if ($('.thanks-content').length) {
        var url_string = location.href,
            url = new URL(url_string),
            referenceParam = url.searchParams.get("reference");
        if (referenceParam) {
            $('.order-num').text(referenceParam)
        }
    }
    /* END :: Get the ref num */


    /* START :: Entertainment Slider on the Mobile */
    if ($(window).width() < 820 && $('.explore-entertainment .container .row > div').length) {
        var divs = $('.explore-entertainment .container .row > div');
        for (var i = 0; i < divs.length; i += 2) {
            divs.slice(i, i + 2).wrapAll('<div class="explore-entertainment__wrapper"></div>');
        }

        $('.explore-entertainment .container .row').slick({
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
    /* END :: Entertainment Slider on the Mobile */
    
    
    /* START :: scroll down to the T & C */
    $('.ooredoo-plans__details-terms').on('click', (e)=> {
        e.preventDefault();
        $('html, body').animate({scrollTop: $(".need-to-help-section").offset().top});
    });
    /* END :: scroll down to the T & C */



    /* START :: Google Analytics */
    // Plans List - On Load - Home+ Landing Page
    $(window).on('load', function() {
        var plansList = [];
        if($('.ooredoo-plans__card').length) {
            $('.ooredoo-plans__card').each(function(index) {
                var $this = $(this),
                    itemID = $(this).data('id').toString(),
                    itemIndex = index,
                    itemPrice = +($this.find('.current-price').text().trim().replace(/,/g, '')),
                    itemName = $this.data('name').toString();
    
                // Global Array
                plansList.push({
                    item_id: itemID,
                    item_name: itemName, 
                    currency: "QAR",
                    index: itemIndex,
                    item_brand: "Home+", //static value
                    item_category: "postpaid-plans", //static value
                    item_category2: "new_plan",
                    price: itemPrice,
                });
    
                // CleverTap
                clevertap.event.push("view_item_list", {
                    item_id: itemID,
                    item_name: itemName, 
                    currency: "QAR",
                    index: itemIndex,
                    item_brand: "Home+", //static value
                    item_category: "postpaid-plans", //static value
                    item_category2: "new_plan",
                    price: itemPrice,
                });
    
            });
    
            // GTM
            window.dataLayer.push({ ecommerce: null });  // Clear the previous ecommerce object.
            window.dataLayer.push({
                event: "view_item_list",
                ecommerce:{
                    items: plansList
                }
            });
            plansList = [];
        }

    });


    // Select Item - On Click - Home+ Landing Page
    if ($('.ooredoo-plans__details-cta a').length) {
        $('.ooredoo-plans__details-cta a').on('click', function() {
            var $this = $(this),
                itemID = $this.parents('.ooredoo-plans__card').data('id').toString(),
                itemIndex = $this.parents('.ooredoo-plans__card').data('index'),
                itemPrice = +($this.parents('.ooredoo-plans__card').find('.current-price').text().trim().replace(/,/g, '')),
                itemName = $this.parents('.ooredoo-plans__card').data('name').toString();
            
            // CleverTap
            clevertap.event.push("select_item", {
                item_id: itemID,
                item_name: itemName, 
                currency: "QAR",
                index: itemIndex,
                item_brand: "Home+", //static value
                item_category: "postpaid-plans", //static value
                item_category2: "new_plan",
                price: itemPrice,
            });
    
            // GTM
            window.dataLayer.push({ ecommerce: null });  // Clear the previous ecommerce object.
            window.dataLayer.push({
                event: "select_item",
                ecommerce:{
                    items: [
                        {
                            item_id: itemID,
                            item_name: itemName, 
                            currency: "QAR",
                            index: itemIndex,
                            item_brand: "Home+", //static value
                            item_category: "postpaid-plans", //static value
                            item_category2: "new_plan",
                            price: itemPrice,
                        }
                    ]
                }
            });
    
        });
    }


    // View Item - On Load - Apply Now Page
    $(window).on('load', function() {
        if ($('.oo-apply').length) {
            var mainUrl = location.href,
                newUrl = new URL(mainUrl),
                planId = newUrl.searchParams.get("planid");
            if (planId) {
                var itemID = $(".order-details:not('.d-none')").data('planid').toString(),
                    itemPrice = +$(".order-details:not('.d-none')").data('planprice'),
                    itemName = $(".order-details:not('.d-none')").data('planname').trim();
                
                // CleverTap
                clevertap.event.push("view_item", {
                    item_id: itemID,
                    item_name: itemName, 
                    currency: "QAR",
                    item_brand: "Home+", //static value
                    item_category: "postpaid-plans", //static value
                    item_category2: "new_plan",
                    price: itemPrice,
                });

                // GTM
                window.dataLayer.push({ ecommerce: null });  // Clear the previous ecommerce object.
                window.dataLayer.push({
                    event: "view_item",
                    ecommerce:{
                        items: [
                            {
                                item_id: itemID,
                                item_name: itemName, 
                                currency: "QAR",
                                item_brand: "Home+", //static value
                                item_category: "postpaid-plans", //static value
                                item_category2: "new_plan",
                                price: itemPrice,
                            }
                        ]
                    }
                });
            }
        }
    });

    
    // Add Shipping Info - On Submit - Apply Now Page
    $('.oo-form .submit-btns .submit-btn').on('click', function() {
        if ($('.oo-apply').length) {
            var mainUrl = location.href,
                newUrl = new URL(mainUrl),
                planId = newUrl.searchParams.get("planid");
            if (planId) {
                var itemID = $(".order-details:not('.d-none')").data('planid').toString(),
                    itemPrice = +$(".order-details:not('.d-none')").data('planprice'),
                    itemName = $(".order-details:not('.d-none')").data('planname').trim();
                
                // CleverTap
                clevertap.event.push("add_shipping_info", {
                    item_id: itemID,
                    item_name: itemName, 
                    currency: "QAR",
                    item_brand: "Home+", //static value
                    item_category: "postpaid-plans", //static value
                    item_category2: "new_plan",
                    price: itemPrice,
                    phone_num: $('#contactNumber').val().trim()
                });

                // GTM
                window.dataLayer.push({ ecommerce: null });  // Clear the previous ecommerce object.
                window.dataLayer.push({
                    event: "add_shipping_info",
                    ecommerce:{
                        value: itemPrice,
                        items: [
                            {
                                item_id: itemID,
                                item_name: itemName, 
                                currency: "QAR",
                                item_brand: "Home+", //static value
                                item_category: "postpaid-plans", //static value
                                item_category2: "new_plan",
                                price: itemPrice,
                            }
                        ],
                        phone_num: $('#contactNumber').val().trim()
                    }
                });
            }
        }
    });


    // Purchase - On Load - Success Page
    $(window).on('load', function() {
        if ($('.thanks-content').length && window.location.href.indexOf('fibre-to-the-room-success') == -1) {
            var url_string = location.href,
                url = new URL(url_string),
                referenceParam = url.searchParams.get("reference"),
                idParam = url.searchParams.get("planid").toString(),
                nameParam = url.searchParams.get("planname").toString().trim(),
                priceParam = +url.searchParams.get("planprice");

            if (referenceParam && idParam && nameParam && priceParam) {
                // CleverTap
                clevertap.event.push("purchase", {
                    transaction_id: referenceParam,
                    item_id: idParam,
                    item_name: nameParam, 
                    currency: "QAR",
                    item_brand: "Home+", //static value
                    item_category: "postpaid-plans", //static value
                    item_category2: "new_plan",
                    price: priceParam,
                });

                // GTM
                window.dataLayer.push({ ecommerce: null });  // Clear the previous ecommerce object.
                window.dataLayer.push({
                    event: "purchase",
                    ecommerce:{
                        transaction_id: referenceParam,
                        value: priceParam,
                        items: [
                            {
                                item_id: idParam,
                                item_name: nameParam, 
                                currency: "QAR",
                                item_brand: "Home+", //static value
                                item_category: "postpaid-plans", //static value
                                item_category2: "new_plan",
                                price: priceParam,
                            }
                        ]
                    }
                });
            }
        }

        if ($('.thanks-content').length && window.location.href.indexOf('fibre-to-the-room-success') > 0) {
            var url_string = location.href,
                url = new URL(url_string),
                referenceParam = url.searchParams.get("reference");

            if (referenceParam) {
                // CleverTap
                clevertap.event.push("purchase", {
                    transaction_id: referenceParam,
                    item_id: "Fibre+",
                    item_name: "Fibre+", 
                    currency: "QAR",
                    index: 0,
                    item_brand: "FTTR", //static value
                    item_category: "postpaid-plans", //static value
                    price: 0.00
                });

                // GTM
                window.dataLayer.push({ ecommerce: null });  // Clear the previous ecommerce object.
                window.dataLayer.push({
                    event: "purchase",
                    ecommerce:{
                        transaction_id: referenceParam,
                        value: 0.00,
                        items: [
                            {
                                item_id: "Fibre+",
                                item_name: "Fibre+", 
                                currency: "QAR",
                                index: 0,
                                item_brand: "FTTR", //static value
                                item_category: "postpaid-plans", //static value
                                price: 0.00
                            }
                        ]
                    }
                });
            }
        }
    });
    /* END :: Google Analytics */

});






