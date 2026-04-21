$(function() {
    'use strict';

    /* START :: Main Accordion */
    $('.reg-accordion__title').on('click', function() {
        var $this = $(this);
        $('.reg-accordion__body').not($this.next('.reg-accordion__body')).slideUp();
        $('.reg-accordion__title').not($this).removeClass('active');
        $this.toggleClass('active');
        $this.next('.reg-accordion__body').slideToggle();
    });
    /* END :: Main Accordion */

});