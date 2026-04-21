$(function () {
    'use strict';

    /* START :: Search */
    $('.search-wrapper .search-input').on('keyup focus', function () {
        var searchVal = $(this).val();
        var filterItems = $('[data-filter-item]');

        if (searchVal != '') {
            filterItems.addClass('d-none');
            $('[data-filter-item][data-filter-name*="' + searchVal.toLowerCase() + '"]').removeClass('d-none');
            $('.search-results').addClass('active');
        } else {
            $('.search-results').removeClass('active');
            filterItems.removeClass('d-none');
        }
    });
    $('.search-wrapper .search-input').on('blur', function () {
        setTimeout(function () {
            $('.search-results').removeClass('active');
        }, 200);
    });
    /* END :: Search */


    /* START :: Help Centre Accordions */
    if ($('.questions-cats').length) {
        // Main Accordion
        $('.questions-cat__heading').on('click', function () {
            var $this = $(this);
            $('.questions-cat__questions').not($this.next('.questions-cat__questions')).slideUp();
            $('.questions-cat__heading i').not($this.find('i')).removeClass('fa-minus-circle').addClass('fa-plus-circle');
            $this.find('i').toggleClass('fa-plus-circle fa-minus-circle');
            $this.next('.questions-cat__questions').slideToggle();
        });

        // Inner Accordion
        $('.hc-accordion__heading').not('.faq-heading').on('click', function () {
            var $this = $(this);
            $('.hc-accordion__heading').not($this).removeClass('active');
            if ($('.hc-accordion__heading').hasClass("active")) {
                $this.removeClass('active');
            } else {
                $this.addClass('active');

                // Adding hashtag to the URL
                if ($('[data-main-category]').length) {
                    window.location.hash = $this.parents('[data-main-category]').data('main-category') + '-' + $this.parent().data('main-id-quez');
                }
            }
            $('.hc-accordion__body').not($this.next('.hc-accordion__body')).slideUp();
            $this.next('.hc-accordion__body').slideToggle();
        });


        // Go to the selected 
        function goToQuezSection(quezHeading, catID, quezID) {
            $('html, body').animate({
                scrollTop: quezHeading.offset().top - 150
            });

            // Adding hashtag to the URL
            window.location.hash = catID + '-' + quezID;
        }
        $('[data-category-id]').on('click', function (e) {
            e.preventDefault();
            var $this = $(this),
                catId = $this.data('category-id'),
                quezId = $this.data('quez-id'),
                quezBody = $('[data-main-category=' + catId + '] [data-main-id-quez=' + quezId + '] .hc-accordion__body'),
                quezHeading = $('[data-main-category=' + catId + '] [data-main-id-quez=' + quezId + '] .hc-accordion__heading');

            if ($('[data-main-category=' + catId + '] .questions-cat__questions').css('display') != 'block') {
                $('[data-main-category=' + catId + '] .questions-cat__heading').click();

                if (quezBody.css('display') != 'block') {
                    quezHeading.click();
                    goToQuezSection(quezHeading, catId, quezId);
                } else {
                    goToQuezSection(quezHeading, catId, quezId);
                }

            } else {
                if (quezBody.css('display') == 'block') {
                    goToQuezSection(quezHeading, catId, quezId);
                } else {
                    quezHeading.click();
                    goToQuezSection(quezHeading, catId, quezId);
                }
            }

        });

        // Open the Question if there is a hash in the URL
        $(window).on('load', function () {
            var quezHash = window.location.hash,
                catId = quezHash.substring(1, quezHash.lastIndexOf('-')),
                quezId = quezHash.substring(quezHash.lastIndexOf('-') + 1);
            $('[data-main-category=' + catId + '] .questions-cat__heading').click();
            $('[data-main-category=' + catId + '] [data-main-id-quez=' + quezId + '] .hc-accordion__heading').click();
            $('html, body').animate({
                scrollTop: $('[data-main-category=' + catId + '] [data-main-id-quez=' + quezId + ']').offset().top - 150
            });
        });
    }

    // Accordion inside the detailed page 
    function arrowsToggle(el) {
        if ($(el).length) {
            $(el).not('.faq-heading').on('click', function () {
                $(el).not($(this)).removeClass('expanded');
                $(this).toggleClass('expanded');
            });
        }
    }
    arrowsToggle('.hc-detailed-page .questions-cats .questions-cat__heading');
    arrowsToggle('.hc-detailed-page .questions-cats .hc-accordion__heading');

    // FAQ Accordion
    // Inner Accordion
    $('.faq-heading').on('click', function () {
        var $this = $(this);
        $('.faq-heading').not($this).removeClass('expanded');
        $this.toggleClass('expanded');

        $('.faq-heading + .hc-accordion__body').not($this.next('.hc-accordion__body')).slideUp();
        $this.next('.hc-accordion__body').slideToggle();
    });
    /* END :: Help Centre Accordions */


    /* START :: Video Page Script */
    if ($('[data-video-id]').length) {

        // Search results
        $('[data-video-id]').on('click', function () {
            var $this = $(this),
                videoVal = $this.data('video-id');
            $('[data-main-video="' + videoVal + '"]').click();
            return false;
        });


        // Add Hashtag once the user click on the link to open the video modal
        $('[data-main-video]').on('click', function () {
            var $this = $(this),
                videoVal = $this.data('main-video');
            window.location.hash = videoVal;
        });

        // Slide toggle for videos filter
        $('.videos-body .videos-filter__label').on('click', function () {
            $(this).toggleClass('active').next().slideToggle();
        });

        // Slide Toggle for the filter on the mobile
        $('.videos-body .videos-filter__mobile-title').on('click', function () {
            $(this).parent().toggleClass('active');
        });

        // Filter
        $('.videos-body .main-checkbox').on('change', function () {
            $('[data-lang][data-service]').hide();
            $('.videos-body .filter-by-service .main-checkbox').each(function (index) {
                var $this = $(this),
                    serviceVal = '';
                if ($this.prop('checked') == true) {
                    serviceVal = $this.prop('id');
                    $('.videos-body .filter-by-lang .main-checkbox').each(function () {
                        if ($(this).prop('checked') == true) {
                            // console.log('[data-lang="'+ $(this).prop('id') +'"][data-service="'+ serviceVal +'"]');
                            $('[data-lang="' + $(this).prop('id') + '"][data-service="' + serviceVal + '"]').show();
                        }
                    });

                }
            });
        });

        // Play/Stop the Youtube Video once the modal is hidden/shown
        if ($('.video-card iframe[src*="youtu"]').length) {
            $('iframe[src*="youtu"]').each(function (index) {
                var ytSrc = $(this).attr('src');

                // Add Youtube API to the Video
                $(this).attr('src', ytSrc + '?enablejsapi=1&version=3&playerapiid=ytplayer');

                // Stop youtube video once you closed the modal
                $('.modal').on('hidden.bs.modal', function () {
                    $('iframe[src*="youtu"]')[index].contentWindow.postMessage('{"event":"command","func":"' + 'stopVideo' + '","args":""}', '*');
                });

                // Play Youtube Video once you opned the modal
                $('.modal').on('shown.bs.modal', function () {
                    $(this).find('iframe[src*="youtu"]')[index].contentWindow.postMessage('{"event":"command","func":"' + 'playVideo' + '","args":""}', '*');
                });

            });
        }


        // Open the Video Modal if there is a hash in the URL
        var videoHash = window.location.hash,
            videoId = videoHash.substring(1);

        if (videoHash) {
            $('[data-main-video=' + videoId + ']').click();
            $('[data-lang][data-service]').not($('[data-main-video=' + videoId + ']').parents('.col-6')).hide();
        } else {
            $('[data-lang][data-service]').hide();
            // Click on the items that have clicked-item class
            $('.clicked-item').click();
        }



    }


});

/* START :: Live Chat */
jQuery('#Clicks_Need_Help_Live_Chat').click(function () {
    window.LC_API.open_chat_window();
})
/* END :: Live Chat */