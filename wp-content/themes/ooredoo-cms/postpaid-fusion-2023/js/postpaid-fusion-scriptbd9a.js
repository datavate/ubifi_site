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


    /* START :: Main Slider */
    if($('.ooredoo-main-carousel').length) {
        $('.ooredoo-main-carousel .main-slider-container').slick({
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


    /* START :: Fusion slider on mobile */
    function shahrySliderOnMobile () {
        if ($('.fusion__left-side > .row').length && $(window).width() < 768) {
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
    shahrySliderOnMobile ();
    $('.shahry-tabs [data-toggle="tab"]').on('shown.bs.tab', function (e) {
        shahrySliderOnMobile ();
    });
    /* END :: Fusion slider on mobile */
    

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
            arrows: false,
            dots: true,
            focusOnSelect: true,
            prevArrow: '<button> prev</button>',
            nextArrow: '<button> next</button>',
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



    /* START :: Toggle between the Popup, Migration and New CTA */
    if (window.location.href.indexOf("type=migration") > -1) {
        $('.fusion-card__cta, .shahry-select__cta').addClass('d-none');
        $('.fusion-card__cta.migration-cta, .shahry-select__cta.migration-cta').removeClass('d-none');
        
    } else if (window.location.href.indexOf("type=new") > -1) {
        $('.fusion-card__cta, .shahry-select__cta').addClass('d-none');
        $('.fusion-card__cta.new-cta, .shahry-select__cta.new-cta').removeClass('d-none');
    } else {
        $('.fusion-card__cta, .shahry-select__cta').addClass('d-none');
        $('.fusion-card__cta.popup-cta, .shahry-select__cta.popup-cta').removeClass('d-none');
    }
    /* END :: Toggle between the Popup, Migration and New CTA */


  


    /* START :: Scrolling down to the Qatarna/Shahry Section */
    var urlHash = location.hash;
    function scrollingToMainCards() {
        $('html, body').animate({
            scrollTop: $('.shahry-tabs').offset().top 
        });
    }
    if (urlHash === "#qatarna-slide" || urlHash === "#shahry-slide") {
        $(window).on('load', function() {
            if (urlHash === "#qatarna-slide" || "#shahry-slide") {
                scrollingToMainCards();
            }
        });
    }
    $("[href='#shahry-slide']").on('click', function(e) {
        e.preventDefault();
        if ($('body').hasClass('page-template-postpaid-fusion-2023-shahry')) {
            scrollingToMainCards();
        }
    });
    $("[href='#qatarna-slide']").on('click', function(e) {
        e.preventDefault();
        if ($('body').hasClass('page-template-postpaid-fusion-2023-qatarana')) {
            scrollingToMainCards();
        }
    });

    // Scroll To Specific Section
    $(window).on('load', function() {
        if (urlHash === "#shahry-active" || urlHash === "#shahry-max") {
            scrollingToMainCards();
        } else if (urlHash === "#shahry-select") {
            $('html, body').animate({
                scrollTop: $('.shahry-select').offset().top - 200
            });
        }
    });
    /* END :: Scrolling down to the Qatarna/Shahry Section */


    /* START :: Google Analytics */
    // dataLayer - List Items
    function listItems(el) {

        var shahryList = [];
        el.each(function() {
            var $this = $(this),
                itemID = $this.data("analytic-id"),
                itemIndex = $this.data("analytic-index"),
                itemPrice = $this.hasClass('fusion-big-card') ? $this.find('.price-label').data("analytic-price") : $this.find('.current-price').data("analytic-price"),
                itemName = $this.find('.fusion-card__title').data("analytic-name");
            
            
            shahryList.push({
                item_id: itemID,
                item_name: itemName, 
                currency: "QAR",
                index: itemIndex,
                item_brand: $('#nav-qatarna').length ? "qatarna" : "shahry", //static value
                item_category: "postpaid-plans", //static value
                price: itemPrice,
                quantity: 1
            });

            

            // CleverTap
            clevertap.event.push("view_item_list", {
                item_id: itemID,
                item_name: itemName, 
                currency: "QAR",
                index: itemIndex,
                item_brand: $('#nav-qatarna').length ? "qatarna" : "shahry", //static value
                item_category: "postpaid-plans", //static value
                price: itemPrice,
                quantity: 1
            });

        });


        window.dataLayer.push({ ecommerce: null });  // Clear the previous ecommerce object.

        window.dataLayer.push({
            event: "view_item_list",
            ecommerce:{
                items: shahryList
            }
        });
        shahryList = [];
    }
    // On Load
    $(window).on('load', function() {
        // Shahry List
        if ($("#nav-shahry .fusion-card").length) {
            listItems($(".fusion-card"));
        }

        // Shahry Select
        // if ($(".shahry-select .fusion-card").length) {
        //     listItems($(".shahry-select .fusion-card"), true);
        // }

        // Qatarna
        if ($(".qatarna-slider-wrapper .slick-slide").not('.slick-cloned').find('.fusion-card').length) {
            listItems($(".qatarna-slider-wrapper .slick-slide").not('.slick-cloned').find('.fusion-card'));
        }
    });

    // dataLayer - Select Item
    function selectItem(el, bigCard = false, journey = false, journeyType = '') {
        if (el.length) {
            el.on('click', function() { 

                window.dataLayer.push({ ecommerce: null }); // Clear the previous ecommerce object.
        
                var $this = journey ? $("[data-target='#" + $(this).parents('.fusion-modal').attr('id') + "']") : $(this),
                    mainParent = bigCard ? $('.shahry-select .fusion-card.fusion-big-card') : $this.parents('.fusion-card'),
                    itemID = mainParent.data("analytic-id"),
                    itemPrice = bigCard ? mainParent.find('.price-label').data("analytic-price") : mainParent.find('.current-price').data("analytic-price"),
                    itemName = mainParent.find('.fusion-card__title').data("analytic-name"),
                    ecommerce = {};
                
                if (journey) {

                    // CleverTap
                    clevertap.event.push("journey_type", {
                        item_id: itemID,
                        item_name: itemName, 
                        currency: "QAR",
                        item_brand: $('#nav-qatarna').length ? "qatarna" : "shahry", //static value
                        item_category: "postpaid-plans", //static value
                        price: itemPrice,
                        quantity: 1,
                        item_category2: journeyType == "buy" ? "buy new sim" : "upgrade your hala",
                        item_category3: "secondary"
                    });
                    
                    // DataLayer
                    ecommerce = {
                        event: "journey_type",
                        ecommerce:{
                        items: [
                            {
                                item_id: itemID,
                                item_name: itemName, 
                                currency: "QAR",
                                item_brand: $('#nav-qatarna').length ? "qatarna" : "shahry", //static value
                                item_category: "postpaid-plans", //static value
                                price: itemPrice,
                                quantity: 1,
                                item_category2: journeyType == "buy" ? "buy new sim" : "upgrade your hala",
                                item_category3: "secondary"
                            },
                        ]}
                    } 

                } else {

                    // CleverTap
                    clevertap.event.push("select_item", {
                        item_id: itemID,
                        item_name: itemName, 
                        currency: "QAR",
                        item_brand: $('#nav-qatarna').length ? "qatarna" : "shahry", //static value
                        item_category: "postpaid-plans", //static value
                        price: itemPrice,
                        quantity: 1,
                        item_category3: "secondary"
                    });
                    
                    // DataLayer
                    ecommerce = {
                        event: "select_item",
                        ecommerce:{
                        items: [
                            {
                                item_id: itemID,
                                item_name: itemName, 
                                currency: "QAR",
                                item_brand: $('#nav-qatarna').length ? "qatarna" : "shahry", //static value
                                item_category: "postpaid-plans", //static value
                                price: itemPrice,
                                quantity: 1,
                                item_category3: "secondary"
                                
                            },
                        ]}
                    }
                }
                    
                
                window.dataLayer.push(ecommerce);

            });
        }
    }

    /* [ SELECT_ITEM ] */
    // Shahry normal plans
    selectItem($('.fusion-card .fusion-card__cta'));
    // Shahry Select plan
    selectItem($('.shahry-select .shahry-select__cta'), true);
    

    /* [ JOURNEY_TYPE ] */
    // Shahry normal plans
    selectItem($('.fusion__left-side .selection-plan__cta.filled-bg'), false, true, 'upgrade');
    selectItem($('.fusion__left-side .selection-plan__cta:not(".filled-bg")'), false, true, 'buy');
    // Shahry Select plan
    selectItem($('.shahry-select .selection-plan__cta.filled-bg'), true, true, 'upgrade');
    selectItem($('.shahry-select .selection-plan__cta:not(".filled-bg")'), true, true, 'buy');
    /* END :: Google Analytics */


});