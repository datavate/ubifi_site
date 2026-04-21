$(function() {
    'use strict';
    
    /* START :: Arrow Up/Down in the Accordion */
    $('.fine-print .accordion .card .card-header button').on('click', function() {
        $('.fine-print .accordion .card .card-header button').not($(this)).removeClass('active')
        $(this).toggleClass('active');
    });
    /* END :: Arrow Up/Down in the Accordion */


    /* START :: Countdown */
    // if ($('.afc-countdown').length) {
    //     const __days = document.querySelector("#days")
    //     const __hours = document.querySelector("#hours")
    //     const __minutes = document.querySelector("#minutes")
    //     const __seconds  = document.querySelector("#seconds")

    //     // Change the of this variable.
    //     // ex: May 22 2024 18:00:00
    //     // May 22, 2024 at 6PM

    //     const newYearEnd = 'Jan 12 2024 19:00:00';
    //     function countdown(){
    //         const newYearEndDate = new Date(newYearEnd);
    //         const currentDate = new Date();
        
    //         const totalSeconds = (newYearEndDate-currentDate)/1000;
    //         const days = Math.floor(totalSeconds / 3600 / 24);
    //         const hours = Math.floor(totalSeconds / 3600 ) % 24;
    //         const minutes = Math.floor(totalSeconds / 60 ) % 60;
    //         const seconds = Math.floor(totalSeconds % 60);
            
            
    //        __days.innerHTML =  (days <= 0) ? "00" : formatTime(days);
    //        __hours.innerHTML = (hours <= 0) ? "00" : formatTime(hours);
    //        __minutes.innerHTML = (minutes <= 0) ? "00" : formatTime(minutes);
    //        __seconds.innerHTML = (seconds <= 0) ? "00" : formatTime(seconds);
            
    //     }
    //     countdown();
        
    //     function formatTime(time){
    //         return time < 10 ? `0${time}` : time;
    //     }
    //     setInterval(countdown,1000);
    // }
    /* END :: Countdown */


    /* START :: More Reasons Functionality */
    if ($('.more-reasons .row').length && $(window).width() < 820) {
        $('.more-reasons .row').not('.slick-initialized').slick({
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
    /* END :: More Reasons Functionality */


    /* START :: Sticky Order SIM */
    if ($('.sticky-order-sim').length) {
        // Show Order-SIM Banner
        $(window).on('scroll', function() {
            if ($(window).scrollTop() > 112) {
                $('.sticky-order-sim').addClass('fixed-order-sim');
            } else {
                $('.sticky-order-sim').removeClass('fixed-order-sim');
            }
        });

        // Go to Plans Section
        $('.sticky-order-sim__content a').on('click', function(e) {
            e.preventDefault();
            $('html, body').animate({
                scrollTop: $('.getting-sim').offset().top - 200
            });
        });
    }
    /* END :: Sticky Order SIM */


    /* START :: Google Analytics */
    // dataLayer - List Items
    function listItems(el) {
        var VisitorSimList = [];
        el.each(function() {
            var $this = $(this),
                itemID = $this.data("analytic-id"),
                itemIndex = $this.data("analytic-index"),
                itemPrice = $this.data("analytic-price"),
                itemName = $this.data("analytic-name");
            VisitorSimList.push({
                item_id: itemID,
                item_name: itemName, 
                currency: "QAR",
                index: itemIndex,
                item_brand: "visitor_sim", //static value
                item_category: "prepaid-plans", //static value
                price: itemPrice,
                quantity: 1
            });
        });

        window.dataLayer.push({ ecommerce: null });  // Clear the previous ecommerce object.
        window.dataLayer.push({
            event: "view_item_list",
            ecommerce:{
                items: VisitorSimList
            }
        });
        VisitorSimList = [];
    }
    // On Load
    $(window).on('load', function() {
        if ($(".getting-sim__card").length) {
            listItems($(".getting-sim__card"));
        }
    });

    // Visitor SIM - OnClick
    function VisitorOnClick(el) {
        el.on("click", function() {
            var $parentOfThis = $(this).parents('[data-analytic-id]');
            window.dataLayer.push({ ecommerce: null });  // Clear the previous ecommerce object.
            window.dataLayer.push({
                event: "select_item",
                ecommerce:{
                    items: [
                        {
                            item_id: $parentOfThis.data('analytic-id'),
                            item_name: $parentOfThis.data('analytic-name'),
                            currency: "QAR",
                            index: $parentOfThis.data('analytic-index'),
                            item_brand: "visitor_sim", //static value
                            item_category: "prepaid-plans", //static value
                            price: $parentOfThis.data('analytic-price'),
                            quantity: 1
                        }
                    ]
                }
            });
        });
    }
    // On Click
    if ($('.getting-sim__card').length) {
        VisitorOnClick($('.getting-sim__card .getting-sim__buy-cta'));
    }
    /* END :: Google Analytics */
});