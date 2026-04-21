$(function() {
    'use strict';
    /* Top Banner */
    $('.CMS-prepaid-recharge-banner').slick({
        infinite: false,
        arrows: true,
        autoplay: true,
        autoplaySpeed:4000,
        rtl: $('html').attr('dir') == "rtl" ? true : false,
        prevArrow: '<div class="slick-prev"><i class="fa fa-angle-left" aria-hidden="true"></i></div>',
        nextArrow: '<div class="slick-next"><i class="fa fa-angle-right" aria-hidden="true"></i></div>'
    }); 

    /* START :: Arrow Up/Down in the Accordion */
    if ($('.fine-print').length) {
        $('.fine-print .accordion .card .card-header button').on('click', function() {
            $('.fine-print .accordion .card .card-header button').not($(this)).removeClass('active')
            $(this).toggleClass('active');
            console.log($(this).text());
        });
    }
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


    /* START ::Recharge Slider */
    if ($('.recharge-slider').length) {
        $('.recharge-slider').slick({
            dots: true,
            arrows: false,
            infinite: true,
            speed: 300,
            slidesToShow: 2,
            focusOnSelect: true,
            variableWidth: true,
            rtl: $('html').attr('dir') == "rtl" ? true : false,
            responsive: [
                {
                breakpoint: 992,
                    settings: {
                        arrows: false,
                        infinite: true,
                        variableWidth: true,
                        centerMode: true,
                        slidesToShow: 3
                    }
                },
                {
                breakpoint: 460,
                    settings: {
                        arrows: false,
                        slidesToShow: 1,
                        centerMode: true,
                        infinite: false,
                    }
                }
            ]
        });
    }
    /* END ::Recharge Slider */


    /* START :: Slider range - Change background bar */
    var progress = $('.slider-range');
    if(progress.length) {
        progress.on('input', function() {
            var sliderVal = $(this).val(),
                maxVal = $(this).attr('max'),
                minVal = $(this).attr('min'),
                percentVal = (sliderVal/maxVal) * 100,
                newValue = Number( (sliderVal - minVal) * 100 / (maxVal - minVal) ),
                newPosition = 16 - (newValue * 0.32);
            if ($('html').attr('dir') == "rtl") {
                $(this).css('background', `linear-gradient(to left, #ED1C24 0%, #ED1C24 ${percentVal}%, #EEEEEE ${percentVal}%, #EEEEEE 100%)`);
                $(this).next('.slider-cur-val').css('right', `calc(${newValue}% + ${newPosition}px - 17px)`).text(sliderVal);
                $(this).next('.slider-cur-val').next('.slider-cur-val.tooltip-mobile').css('right', `calc(${newValue}% + ${newPosition}px - 17px)`).text(sliderVal);
            } else {
                $(this).css('background', `linear-gradient(to right, #ED1C24 0%, #ED1C24 ${percentVal}%, #EEEEEE ${percentVal}%, #EEEEEE 100%)`);
                $(this).next('.slider-cur-val').css('left', `calc(${newValue}% + ${newPosition}px - 17px)`).text(sliderVal);
                $(this).next('.slider-cur-val').next('.slider-cur-val.tooltip-mobile').css('left', `calc(${newValue}% + ${newPosition}px - 17px)`).text(sliderVal);
            }
            
        });
    }



    /* START :: Add value popup for the range slidedrs */
    $('.slider-range').on('input', function() {
        $(this).next('.slider-cur-val').next('.slider-cur-val.tooltip-mobile').css('display', 'flex');
    });

    $('.slider-range').on('change', function() {
        $(this).next('.slider-cur-val').next('.slider-cur-val.tooltip-mobile').css('display', 'none');
    });
    /* END :: Add value popup for the range slidedrs */



    $('.recharge-filter__reset').on('click', function() {
        if ($('html').attr('dir') == "rtl") {
            $('[type="range"]').css('background', `linear-gradient(to right, #ed1c24 0%, #ed1c24 100%, #eeeeee 100%, #eeeeee 100%)`);
            $('.slider-cur-val').css('right', 'calc(100% - 34px');
        } else {
            $('[type="range"]').css('background', `linear-gradient(to right, #ed1c24 0%, #ed1c24 100%, #eeeeee 100%, #eeeeee 100%)`);
            $('.slider-cur-val').css('left', 'calc(100% - 34px');
        }
        $('.slider-range').each(function() {
            $(this).next('.slider-cur-val').text($(this).attr('max'));
        });
    });

    /* END :: Slider range - Change background bar */


    /* START :: International Packs Dropdown */
    if ($('.inter-packs-accordion__label').length) {
        $('.inter-packs-accordion__label').on('click', function() {
            var $this = $(this);
            $this.toggleClass('active').next('.inter-packs-accordion__menu').slideToggle()
        });
        $('.inter-packs-accordion__menu button').on('click', function() {
            var $this = $(this);
            $('.inter-packs-accordion__label').removeClass('active').html(`<div class="d-flex align-items-center">${$this.html()}</div>`);
            $('.inter-packs-accordion__menu').slideUp();
        });
    }
    /* END :: International Packs Dropdown */


    /* START :: Change the main text of sort dropdown based on the selected item */
    if ($('.sort-by-dropdown > .dropdown-menu button').length) {
        $('.sort-by-dropdown > .dropdown-menu button').on('click', function() {
            $('.sort-by-dropdown > button').text($(this).text());    
        });
    }
    /* END :: Change the main text of sort dropdown based on the selected item */


    /* START :: Filter & Sort actions on the mobile */
    if ($('.filter-and-sort-container').length) {
        $('.filter-and-sort-container .filter-btn').on('click', function() {
            $('.recharge-filter').fadeIn();
        });
        $('.close-filter-in-mobile, .apply-filter-on-mobile button').on('click', function() {
            $('.recharge-filter').fadeOut();
        });
        
        $('.filter-and-sort-container button.sort-by-btn').on('click', function() {
            $('.sort-by-dropdown > .dropdown-menu').toggleClass('show');
        });
        $('.sort-by__mobile .sort-by-close-btn, .sort-by-dropdown > .dropdown-menu button').on('click', function() {
            $('.sort-by-dropdown > .dropdown-menu').removeClass('show');
        });
    }
    /* END :: Filter & Sort actions on the mobile */


    /* START :: Trigger Select2 */
    if ($('.with-select2').length) {
        $('.with-select2').select2({
            language: {
                noResults: function () {
                    return $('html').attr('dir') == "rtl" ? "لا يوجد نتائج!" : "No results found!";
                }
            }
        });
    }
    /* END :: Trigger Select2 */


    /* START :: Toggle active class between recharge types && Handle the hash on the URL */
    if ($('.recharges-types > ul button').length) {

        var allCategories = []

        $('.recharges-types > ul button').on('click', function() {

            if ($(this).hasClass('active')) {

                // prevent the click event on All button if it is selected already.
                if ($(this).data('deep-link') === "all") {
                    return;
                }

                $(this).removeClass('active');
                allCategories = allCategories.filter(item => {
                    return item !== $(this).data('deep-link');
                });
            } else {
                $(this).addClass('active');
                if ($(this).data('deep-link') === "all") {
                    $('.recharges-types > ul button').not('[data-deep-link="all"]').removeClass('active');
                    allCategories = [''];
                } else {
                    $('.recharges-types > ul button[data-deep-link="all"]').removeClass('active');
                    const index = allCategories.indexOf('all');
                    if (index > -1) {
                        allCategories.splice(index, 1);
                    }
                    allCategories.push($(this).data('deep-link'));
                }
            }

            // Change the url hash
            window.location.hash = allCategories.join("&");
        });

        // click on selected recharge type
        var typeHash = window.location.hash;
        if (typeHash) {
            var categoriesHash = typeHash.indexOf('&') > -1 ? typeHash.substring(1).split('&') : [typeHash.substring(1)];
            $.each(categoriesHash, function(index, val) {
                $(`[data-deep-link="${val}"]`).click();
            });
        } else {
            $('.recharges-types > ul button[data-deep-link="all"]').click();
        }

    }
    /* END :: Toggle active class between recharge types && Handle the hash on the URL */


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


    /* START :: Recharge Search Toggler */
    if ($(window).width() > 820) {
        $('.recharge-search__toggler').on('click', function() {
            $(this).toggleClass('active').prev('input').toggleClass('extended');
            if ($(this).hasClass('active')) {
                $(this).prev('input').focus();
            } else {
                $(this).prev('input').blur();
            }
        });
    }
    /* END :: Recharge Search Toggler */


    /* START :: fireDatalayerOnLoad */
    $(window).on('load', function() {
        let datalayerOnLoad = JSON.parse(window.localStorage.getItem("fireDatalayerOnLoad"))

        dataLayer.push({ ecommerce: null })
        var ecommerce = {
            event: 'view_item_list',
            ecommerce : {
                items: datalayerOnLoad.plansObj,
            },
            filters: datalayerOnLoad.filters
        }
        dataLayer.push(ecommerce);
    });
    /* END :: fireDatalayerOnLoad */

}); 

