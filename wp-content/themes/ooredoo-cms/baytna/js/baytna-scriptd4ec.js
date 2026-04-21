$(function() {
    'use strict';
    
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


    /* START :: Make the height of benefits boxs are matched with each other */
    function matchedHeight(el) {
        if (el.length && $(window).width() > 992) {
            var tallestBenefitsBox = 0;
            el.each(function() {
                var $this = $(this);
                if ($this.height() > tallestBenefitsBox) {
                    tallestBenefitsBox = $this.height();
                }
            });
            el.height(tallestBenefitsBox)
        }
    }
    matchedHeight($('.bytna-benefits__content'));
    /* END :: Make the height of benefits boxs are matched with each other */


    /* START :: Functionality of Expanded Benefits */
    if ($('.expanded-benifits').length && $('.bytna-benefits__cta').length) {
        $('.bytna-benefits__cta').on('click', function(e) {
            e.preventDefault();
            var $this = $(this);
            $('.bytna-benefits__cta').not($this).removeClass('active');
            if (!$this.hasClass('active')) {
                $this.addClass('active');
                $('.expanded-benifits').fadeOut();
                $($this.data('section')).fadeIn(function() {
                    // Scroll down to the section itself
                    $('html, body').animate({
                        scrollTop: $($this.data('section')).offset().top - 160
                    });
                });
            }
            
            if ($this.data('section') === "#almaha") {
                setTimeout(function() { matchedHeight($('#almaha .expanded-benifits__col')); }, 500)
            }
        });
        $('.expanded-benifits__close').on('click', function() {
            $('.expanded-benifits').fadeOut();
            $('.bytna-benefits__cta').removeClass('active');
            // Scroll up to the CTA
            $('html, body').animate({
                scrollTop: $('.bytna-benefits').offset().top - 160
            });
            return false;
        });
    }
    if ($(window).width() < 992) {
        if ($('.expanded-benifits#almaha').length) {
            $('.expanded-benifits#almaha').insertAfter('.bytna-benefits .container .row.first-row > div:first-child');
        }
        if ($('.expanded-benifits#vip-valet').length) {
            $('.expanded-benifits#vip-valet').insertAfter('.bytna-benefits .container .row.first-row > div:last-child');
        }
    }
    /* END :: Functionality of Expanded Benefits */


    /* START :: Go to Terms & Conditions */
    if ($('.bytna-plnas__terms a').length) {
        $('.bytna-plnas__terms a').on('click', function(e) {
            e.preventDefault();
            $('body, html').animate({
                scrollTop: $('.fine-print').offset().top - 160
            });
        });
    }
    /* END :: Go to Terms & Conditions */
});