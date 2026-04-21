function find_page_number(element) {
    element.find('span').remove();
    return parseInt(element.html());
}

function get_page(page) {
    console.log(page);

    var current_page = parseInt($('.wp-pagenavi li span.current').html());

    if (page === '«') {
        return (current_page - 1)
    } else if (page === '»') {
        return (current_page + 1)
    } else {
        return page
    }
}

function removePaginationClasses () {
    if($('.wp-pagenavi a.last')){
        $('.wp-pagenavi a.last').parent().remove();
    }

    if($('.wp-pagenavi a.first')){
        $('.wp-pagenavi a.first').parent().remove();
    }

    if($('.wp-pagenavi span.extend')){
        $('.wp-pagenavi span.extend').parent().remove();
    }
}

$(document).ready(function () {
    removePaginationClasses();
});

$(document).on('click', '.wp-pagenavi a', function (event) {
    event.preventDefault();
    var checkboxes = [];
    var page;

    if ($(this).hasClass('page')) {
        page = find_page_number($(this).clone());
    } else {
        page = get_page($(this).html());
    }

    var category = $('.category_id').attr('value');
    var tag_name = $('.tag_name').attr('value');
    var search_term = $('.search_term').attr('value');
    var is_search = $('body').hasClass('search-results');

    $("input:checkbox[name=month_year]:checked").each(function () {
        checkboxes.push($(this).val());
    });

    $.ajax({
        url: ajaxnavigation.ajaxurl,
        data: {
            action: 'ajax_pagination',
            page: get_page(page),
            category: category,
            month_year: checkboxes,
            search_page: is_search,
            tag: tag_name,
            s: search_term
        },
        type: 'post',
        beforeSend: function () {
            if ($('.data-content').length) {
                $('.data-content').addClass('loading-data');
            }

            if ($('.data-content').length) {
                $('.data-content').addClass('loading-data');
            }
        },
        success: function (data) {
            if ($('.press-release').length) {
                $('.press-release > .row').html(data);
            }

            if ($('.press-results-list').length) {
                $('.press-results-list').html(data);
            }
            $('.press-post__title').matchHeight({property: 'min-height'});

            $('.data-content').removeClass('loading-data');

            removePaginationClasses();

            $('.filters-box').removeClass('active');
        }
    });
});