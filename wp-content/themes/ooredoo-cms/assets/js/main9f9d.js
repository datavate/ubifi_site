/*--------------------------------------------------------------
##  Scripts Files
--------------------------------------------------------------*/

$(document).ready(function () {
    var hasExpandedItemClass = 'has-expanded-item';
    var expandedClass = 'expanded';

    function editBackTitle(title) {
        var headerNavBar = $('.header__navbar'); // main header navbar
        if (title) {
            headerNavBar.addClass(hasExpandedItemClass); // added to show the back button
            $('#nav_back_button .button-title').text(title); // set the back button title
        } else {
            headerNavBar.removeClass(hasExpandedItemClass); // removed to hide the button
        }
    }

    $('.navbar-toggler').on('click', function () {
        var header = $('header.header');
        if ($(this).attr('aria-expanded') !== 'false') {
            header.removeClass('opened');
        } else {
            header.addClass('opened');
        }
    });

    $('#nav_back_button').on('click', function () {
        var subItem = $('.nav-item.has-expanded-item').eq(0); // check in which menu level
        if (subItem.length) { // means that we are in sub level so close the sub and return to parent
            subItem.removeClass(hasExpandedItemClass)
                .find('.drop-menu__list__item').removeClass(expandedClass);
            editBackTitle('main menu');
        } else {
            $('.navbar-nav').removeClass(hasExpandedItemClass);
            $('.nav-item').removeClass(expandedClass);
            editBackTitle(null);
        }
    });

    $('.nav-link').on('click', function () {
        $(this)
            .parent('.nav-item')
            .addClass(expandedClass)
            .parent('.navbar-nav')
            .addClass(hasExpandedItemClass)
            .siblings('.navbar-nav')
            .addClass(hasExpandedItemClass);
        editBackTitle('main menu');
    });

    $('.drop-menu__list__item > a').on('click', function () {
        $(this)
            .closest('.drop-menu__list__item')
            .addClass(expandedClass)
            .closest('.nav-item')
            .addClass(hasExpandedItemClass);
        // set back button title from the parent
        editBackTitle($(this).closest('.nav-item').eq(0).children('.nav-link').text());
    });

    $('.navbar-buttons__button').on('click', function () {
        var navToggler = $('.navbar-toggler');
        if (navToggler.attr('aria-expanded') === 'false') {
            navToggler.trigger('click'); // to open the menu if it's not opened yet
        }
        $('#nav_back_button').trigger('click').trigger('click'); // to close multi level expanded menu
        var index = $(this).index();
        // check the index of the links as the icons in the bar has different order
        if (index === 1) {
            index = 2;
        } else if (index === 2) {
            index = 1;
        }
        $('.navbar-nav.hide-md .nav-link').eq(index).trigger('click');
    })
})


/*--------------------------------------------------------------
##  Live Chat Scripts
--------------------------------------------------------------*/





/* START :: menu new tag for DATA SIM */
$('.navbar-item-title > [href*="/web/en/postpaid-plans/data-sim/"]').parent().append('<span class="menu-new-tag"> New </span>');
$('.navbar-item-title > [href*="/web/ar/postpaid-plans/data-sim/"]').parent().append('<span class="menu-new-tag"> جديد </span>');
/* End :: menu new tag DATA SIM */


if ($(window).width() < 768) {
	/* START :: menu new tag for DATA SIM */
    $('.navbar-nav .panel-default > [href*="#Postpaidplans_2"]').parent().append('<span class="menu-new-tag"> New </span>');
    // Check if the site direction is RTL
    if ($('body').css('direction') === 'rtl') {
        // Execute the code only if the direction is RTL
        $('.navbar-nav .panel-default > [href*="#Postpaidplans_2"]').parent().append('<span class="menu-new-tag"> جديد </span>');
    }  /* End :: menu new tag DATA SIM */  
}