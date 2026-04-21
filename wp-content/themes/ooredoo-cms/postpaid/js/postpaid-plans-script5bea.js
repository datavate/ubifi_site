$(function() {
    'use strict';


    /* START :: Arrow Up/Down in the Accordion */
    $('.fine-print .accordion .card .card-header button').on('click', function() {
        $('.fine-print .accordion .card .card-header button').not($(this)).removeClass('active')
        $(this).toggleClass('active');
    });
    /* END :: Arrow Up/Down in the Accordion */
    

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


    /* START :: Fusion slider on mobile */
    $('.shahry-tabs [data-toggle="tab"]').on('shown.bs.tab', function (e) {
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
    })
    /* END :: Fusion slider on mobile */


    /* START :: Toggle between the normal and migration CTA */
    if (window.location.href.indexOf("type=migration") > -1) {
        $('.shared-cta.migration-cta').removeClass('d-none').prev('.shared-cta').addClass('d-none');
    }
    /* END :: Toggle between the normal and migration CTA */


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

    // DON'T REMOVE THIS CODE, AS MAYBE WE WILL USE IT IN THE FUTURE
    // make the slides equal each other.
    // var largestHeight = 0;
    // $('.qatarna-slider-wrapper .fusion-card').each(function() {
    //     if ($(this).innerHeight() > largestHeight) {
    //         largestHeight = $(this).innerHeight();
    //     }
    //     $('.qatarna-slider-wrapper .fusion-card').css('min-height', largestHeight);
    // });
    /* END :: 3D Fusion Slider */ 


    /* START :: Show/Hide the details of fusion card */
    if ($('.ooredoo-fusion-wrappeer .fusion-card__extended-label').length) {
        $('.fusion-card__extended-label').on('click', function() {
            var $this = $(this);
            $this.toggleClass('extended').next('.fusion-card__extended-sec').slideToggle();
            $this.find('.fusion-card__min-channels').fadeToggle();
            $this.parents('.fusion-card__wrapper').toggleClass('extended');
        });
    }
    /* END :: Show/Hide the details of fusion card */


    /* START :: Fusion Offers Slider */
    if ($('.fusion-offers.row').length) {
        $('.fusion-offers.row').slick({
            dots: true,
            infinite: true,
            arrows: false,
            speed: 300,
            slidesToShow: 2,
            // variableWidth: true,
            rtl: $('html').attr('dir') == "rtl" ? true : false,
            centerMode: false,
            responsive: [
              {
                breakpoint: 992,
                settings: {
                    speed: 300,
                    slidesToShow: 1,
                    variableWidth: true,
                }
              },
            ]
        });
    }
    /* END :: Fusion Offers Slider */


    /* START :: Call me Back */
    // Get the call back form
    if ($('#call-back').length) {
    const form = document.getElementById("call-back");

    form.addEventListener("submit", (event) => {
        // Stop the default behavior for the form
        event.preventDefault();

        $(".call-back__form-group button").attr("disabled", true).addClass("submiting");
        $(".call-back__form-group button:disabled .submiting").fadeIn();

        // Initialize Cloud Firestore through Firebase
        firebase.initializeApp({
            apiKey: "AIzaSyB12CDPkmvdG_IaIFdksHpqM5GKwxUJEYA",
            authDomain: "ooredoo-app-2-ios.firebaseapp.com",
            databaseURL: "https://oq-rating.firebaseio.com/",
            projectId: "ooredoo-app-2---ios",
            messagingSenderId: "411477818849",
            appId: "1:411477818849:web:f0e4ae8b16022c0712a6a0",
            measurementId: "G-BEM4CR52GQ",
        });

        // Auth to Firebase
        firebase.auth().signInAnonymously().then(() => {
            var db = firebase.firestore(), // Conect with DB
                fullname = form.elements["fullname"].value, // name field
                mobileNum = form.elements["contactNumber"].value;

            // Add the data to firbase
            db.collection("call-back-uat").add({
                contactNumber: mobileNum,
                name: fullname,
                datetime: firebase.firestore.Timestamp.now(),
                status: "action-needed",
            }).then((docRef) => { // Success
                // console.log("Document written with ID: ", docRef.id);
                $(".call-back-widget_form--alert").fadeIn();
            }).catch((error) => { // Error
                console.error(error);
            });
        });
    });

    // Hide/Show call back form
    $(".call-back-widget__btn").on("click", function (e) {
        e.preventDefault()
        $(".call-back-widget").css('display', 'flex');
    });

    // Hide call back form
    $(".call-back-widget_form--close, .call-back-widget_form--alert > div button").on("click", function () {
        $(".call-back-widget").fadeOut();
    });
    $('.call-back-widget').on('click', function() {
        $(this).fadeOut();
    })
    $('.call-back-widget_form').on('click', function(e) {
        e.stopPropagation();
    })

    // Check if the form is vaild or not
    $('#call-back input[type="text"]').on("keyup", function () {
        if ($("#call-back")[0].checkValidity() && form.elements["contactNumber"].value.length == 8) {
            $(".call-back__form-group button").attr("disabled", false);
        } else {
            $(".call-back__form-group button").attr("disabled", true);
        }
    });
    }
    /* END :: Call me Back */


    /* START :: Google Analytics */

    // dataLayer - Select Item
    $('.fusion-card .fusion-card__cta').on('click', function() {

        window.dataLayer.push({ ecommerce: null }); // Clear the previous ecommerce object.

        var $this = $(this),
            mainParent = $this.parents('.fusion-card'),
            itemID = mainParent.data("analytic-id"),
            itemPrice = mainParent.find('.price-label').data("analytic-price"),
            itemName = mainParent.find('.fusion-card__title').data("analytic-name"),
            ecommerce = {
                event: "select_item",
                ecommerce:{
                items: [
                    {
                        item_id: itemID,
                        item_name: itemName, 
                        currency: "QAR",
                        item_brand: $('.shahry-tabs .nav-tabs').length ? "shahry" : "qatarna", //static value
                        item_category: "postpaid-plans", //static value
                        price: itemPrice,
                        quantity: 1
                        
                    },

                ]}
            };
        
        window.dataLayer.push(ecommerce);
        
    });


    // dataLayer - List Items
    function listItems(el) {

        var shahryList = [];
        el.each(function() {
            var $this = $(this),
                itemID = $this.data("analytic-id"),
                itemIndex = $this.data("analytic-index"),
                itemPrice = $this.find('.price-label').data("analytic-price"),
                itemName = $this.find('.fusion-card__title').data("analytic-name");
            shahryList.push({
                item_id: itemID,
                item_name: itemName, 
                currency: "QAR",
                index: itemIndex,
                item_brand: $('.shahry-tabs .nav-tabs').length ? "shahry" : "qatarna", //static value
                item_category: "postpaid-plans", //static value
                price: itemPrice,
                quantity: 1
            })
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
        if ($("#nav-shahry-select .fusion-card").length) {
            listItems($("#nav-shahry-select .fusion-card"));
        }
        if ($("#nav-shahry-plus .fusion-card").length) {
            listItems($("#nav-shahry-plus .fusion-card"));
        }
        if ($(".qatarna-slider-wrapper .slick-slide").not('.slick-cloned').find('.fusion-card').length) {
            listItems($(".qatarna-slider-wrapper .slick-slide").not('.slick-cloned').find('.fusion-card'));
        }
    });

    // When user navigate between the tabs
    if ($('.ooredoo-fusion-wrappeer').length) {
        $('.shahry-tabs a[data-toggle="tab"]').on('shown.bs.tab', function (e) {
            listItems($("#" + $(this).attr("aria-controls") + " .fusion-card"));
        });
    }

    // On Postpaid Page
    function postpaidGA(el) {

        el.on("click", function() {

            var $parentOfThis = $(this).parents('[data-analytic-id]');

            window.dataLayer.push({ ecommerce: null });  // Clear the previous ecommerce object.

            window.dataLayer.push({
                event: "postpaid_home_cta",
                ecommerce:{
                    items: [
                        {
                            item_id: $parentOfThis.data('analytic-id'), //"postpaidhome",
                            item_name: $parentOfThis.data('analytic-name'), //"shahry_cta", // available values shahry_cta/qatarna_cta/switch_to_ooredoo_cta/5g_datasim_cta
                            currency: "QAR",
                            item_brand: $parentOfThis.data('analytic-brand'), //"shahry / qatarna / data-sim / switch-to-ooredoo ", //static value
                            item_category: "postpaid-plans", //static value
                        }
                    ]
                }
            });
        });
        
    }

    if ($('.postpaid-wrappeer').length) {
        // Shahry/Qatarna CTA 
        postpaidGA($('.postpaid-wrappeer .shahry-tabs__view-plans a'));

        // Switch to Ooredoo
        postpaidGA($('.switch-to-ooredoo img'));

        // Postpaid Plan Cards
        postpaidGA($('.fusion-plans__cta a'));
    }
    
    /* END :: Google Analytics */



    /* START :: Steps slider */
    if ( $(window).width() < 767) { 
        // Steps slider
        $('.steps-wrap .steps').slick({
            centerMode: false,
            centerPadding: '30px',
            prevArrow: false,
            nextArrow: false,
            dots: false,
            infinite: false,
            variableWidth: true,
            slidesToShow: 2,
            slidesToScroll: 1,
            autoplay: false,
            autoplaySpeed: 1500,
            rtl: $('html').attr('dir') == "rtl" ? true : false,
        });  
    }

    setTimeout(function () {
        $('.steps-wrap .slick-track').css('height','120px');
    }, 1000);   
    /* END :: Steps slider */


    /* START :: Fusion slider on mobile */
    function fusionMobileSlider() {
        if ($('.postpaid-wrappeer .shahry-tabs .tab-pane > .row').length && $(window).width() < 820) {
            $('.postpaid-wrappeer .shahry-tabs .tab-pane > .row').not('.slick-initialized').slick({
                dots: false,
                infinite: false,
                arrows: false,
                speed: 300,
                slidesToShow: 1,
                rtl: $('html').attr('dir') == "rtl" ? true : false,
                variableWidth: true,
            });
        }
    };
    fusionMobileSlider();

    $('.postpaid-wrappeer .shahry-tabs [data-toggle="tab"]').on('shown.bs.tab', function (e) {
        // if ($('.postpaid-wrappeer .shahry-tabs .tab-pane > .row').length) {
        //     $('.postpaid-wrappeer .shahry-tabs .tab-pane > .row').slick('refresh'); // To fixing the RTL issue in the second tab
        // }
        fusionMobileSlider();
    })
    /* END :: Fusion slider on mobile */



    /* START :: Main Slider */
    if ($('.ooredoo-main-carousel').length) {
        $('.ooredoo-main-carousel').slick({
            slidesToShow: 1,
            arrows: true,
            prevArrow:"<button class='arrow-next'> <i class='fa fa-chevron-right fa-2x'></i> </button>",
            nextArrow:"<button class='arrow-prev'> <i class='fa fa-chevron-left fa-2x'></i> </button>",
            dots: false,
            infinite: true,
            rtl: $('html').attr('dir') == "rtl" ? true : false,
        });
    }
    /* END :: Main Slider */

    
    /* START :: Shahry Scrolling Down */
    if ($('[data-shahry-scrolldown]').length) {
        $('[data-shahry-scrolldown]').on('click', function() {
            $('html, body').animate({
                scrollTop: $($(this).data("shahry-scrolldown")).offset().top - 160
            });
            if ($($(this).data("shahry-scrolldown")).parents('#accordionFaq').hasClass('accordion')) {
                $($(this).data("shahry-scrolldown")).find('button.btn-link').click();
            }
        });
    }
    /* END :: Shahry Scrolling Down */




    /* START :: Google Analytics */
    // dataLayer - List Items
    function listItems(el, type) {

        var shahryList = [];
        el.each(function() {
            var $this = $(this),
                itemID = $this.data("analytic-id"),
                itemIndex = $this.data("analytic-index"),
                itemPrice = $this.find('.price-label').data("analytic-price"),
                itemName = $this.find('.fusion-card__title').data("analytic-name");
            
            
            shahryList.push({
                item_id: itemID,
                item_name: itemName, 
                currency: "QAR",
                index: itemIndex,
                item_brand: type, //static value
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
                item_brand: type, //static value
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
        if ($(".page-template-postpaid-landing-page #nav-shahry .fusion-card").length) {
            listItems($("#nav-shahry .fusion-card"), "shahry");
        }

        // Qatarna List && Shahry List
        $('a[data-toggle="tab"]').on('shown.bs.tab', function (e) {
            if ($('[href="#nav-qatarna"]').hasClass('active')) {
                if ($(".page-template-postpaid-landing-page #nav-qatarna .fusion-card").length) {
                    listItems($("#nav-qatarna .fusion-card"), "qatarna");
                }
            } else {
                if ($(".page-template-postpaid-landing-page #nav-shahry .fusion-card").length) {
                    listItems($("#nav-shahry .fusion-card"), "shahry");
                }
            }
        });
        
    });

    // dataLayer - Select Item
    function selectItem(el, learnMore = false, journey = false, journeyType = '') {
        if (el.length) {
            el.on('click', function() { 

                window.dataLayer.push({ ecommerce: null }); // Clear the previous ecommerce object.
        
                var $this = journey ? $("[data-target='#" + $(this).parents('.fusion-modal').attr('id') + "']") : $(this),
                    mainParent = $this.parents('.fusion-card'),
                    itemID = mainParent.data("analytic-id"),
                    itemPrice = mainParent.find('.price-label').data("analytic-price"),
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
                        item_category3: "primary"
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
                                item_brand: $('[href="#nav-qatarna"]').hasClass('active') ? "qatarna" : "shahry", //static value
                                item_category: "postpaid-plans", //static value
                                price: itemPrice,
                                quantity: 1,
                                item_category2: journeyType == "buy" ? "buy new sim" : "upgrade your hala",
                                item_category3: "primary"
                            },
                        ]}
                    } 

                } else if (learnMore) {

                    // CleverTap
                    clevertap.event.push("learn_more", {
                        item_id: itemID,
                        item_name: itemName, 
                        currency: "QAR",
                        item_brand: $('[href="#nav-qatarna"]').hasClass('active') ? "qatarna" : "shahry", //static value
                        item_category: "postpaid-plans", //static value
                        price: itemPrice,
                        quantity: 1
                    });
                    
                    // DataLayer
                    ecommerce = {
                        event: "learn_more",
                        ecommerce:{
                        items: [
                            {
                                item_id: itemID,
                                item_name: itemName, 
                                currency: "QAR",
                                item_brand: $('[href="#nav-qatarna"]').hasClass('active') ? "qatarna" : "shahry", //static value
                                item_category: "postpaid-plans", //static value
                                price: itemPrice,
                                quantity: 1
                                
                            },
                        ]}
                    }
                } else {

                    // CleverTap
                    clevertap.event.push("select_item", {
                        item_id: itemID,
                        item_name: itemName, 
                        currency: "QAR",
                        item_brand: $('[href="#nav-qatarna"]').hasClass('active') ? "qatarna" : "shahry", //static value
                        item_category: "postpaid-plans", //static value
                        price: itemPrice,
                        quantity: 1,
                        item_category3: "primary"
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
                                item_brand: $('[href="#nav-qatarna"]').hasClass('active') ? "qatarna" : "shahry", //static value
                                item_category: "postpaid-plans", //static value
                                price: itemPrice,
                                quantity: 1,
                                item_category3: "primary"
                                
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
    selectItem($('.fusion-card .buy-now'));
    

    /* [ JOURNEY_TYPE ] */
    // Shahry normal plans
    selectItem($('.selection-plan__cta.filled-bg'), false, true, 'upgrade');
    selectItem($('.selection-plan__cta:not(".filled-bg")'), false, true, 'buy');

    /* Learn More */
    selectItem($('.fusion-card__bottom-ctas .laern-more'), true);
    /* END :: Google Analytics */

    

    /* START :: Fire Tooltip */
    try {
        if (jQuery('[data-toggle="tooltip"]').length) {
            jQuery('[data-toggle="tooltip"]').tooltip()
        }
    } 
    catch (error) { console.log(error) }
    /* END :: Fire Tooltip */

});