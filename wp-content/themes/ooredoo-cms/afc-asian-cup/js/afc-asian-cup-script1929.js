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


    /* START :: Expanded Box Functionality */
    if ($('.legacy-plans__expanded-box').length) {
        $('.legacy-plans__cta.axpand-btn').on('click', function() {
            var $this = $(this), 
                dataPlan = $this.data('plan');
            if ($this.parents('.legacy-plans__card').hasClass('active')) {
                $('.legacy-plans__card').removeClass('active');
                $('.legacy-plans__expanded-box').slideUp();
            } else {
                $('.legacy-plans__card').removeClass('active');
                $('.legacy-plans__expanded-box').slideUp();
                $this.parents('.legacy-plans__card').toggleClass('active');
                $(dataPlan).slideDown(function() {
                    $('.legacy-plans__expanded-box .row.slick-slider').length && $('.legacy-plans__expanded-box .row').slick('refresh');
                });
            }
            
            return false;
        }); 
        if ($(window).width() < 820){
            $('.legacy-plans__card').each(function() {
                var dataPlan = $(this).find('.legacy-plans__cta.axpand-btn').data('plan');
                $(this).parent().append($(dataPlan));
            });

            $('.legacy-plans__expanded-box .row').not('.slick-initialized').slick({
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
    }
    /* END :: Expanded Box Functionality */
});