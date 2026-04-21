$(function() {
    'use strict';

    
    /* START :: Roaimg AJAX Request */
    var roamingRatesOp = '';
    if ($('html').attr('dir') == "ltr") {
        roamingRatesOp = '{ "operation": "OoredooRoamingCountries","language": "ENGLISH", "parameters": [] }';
    } else {
        roamingRatesOp = '{ "operation": "OoredooRoamingCountries","language": "ARABIC", "parameters": [] }';
    }
    $.post( "https://www.ooredoo.qa/webgate/api", roamingRatesOp , function(data) {
        if(data.result) {
            var result = data.countries;
            
            $.each(result, function (i, item) {
                $('.roaming-rates select').append('<option value="'+ i +'">'+ item['country'] +'</option>');
            });

            if ($('select').length) {
                $('select').select2();
            }

            // console.log(result);

            $('.roaming-rates select').on('change', function() {
                
                if ($(this).val() == "-1") {
                    $('.roaming-rates__row').addClass('d-none');
                } else {
                    $('.roaming-rates__row').removeClass('d-none');

                    var standardRates = result[$(this).val()].standardRates,
                        opRates = result[$(this).val()].opRates,
                        countryFlag = result[$(this).val()].flag, 
                        countryName = result[$(this).val()].country,
                        countryOperations = result[$(this).val()].countryOperators;

                    $('.partners-list li').remove();
                    $.each(countryOperations, function (i, item) {
                        if (item['passportSupport'] == true && item['serviceId'] == '4') {
                            $('.partners-list.passport').append('<li> ' + item['telecom'] + ' </li>');
                        } else if (item['passportSupport'] == false && item['serviceId'] == '4') {
                            $('.partners-list.non-passport').append('<li> ' + item['telecom'] + ' </li>');
                        }
                    });

                    $('.partners-list').each(function() {
                        var $this = $(this);
                        if ($this.find('li').length < 1) {
                            $this.append(`<li class="no-passport"> <i class="fa fa-exclamation-circle"></i> ${ $('html').attr('dir') == 'ltr' ? 'None' : 'لا يوجد' } </li>`)
                            
                            if ($this.hasClass('passport')) {
                                $('.roaming-rates__row.opRates').addClass('d-none');
                            } else {
                                $('.roaming-rates__row.standard-rates').addClass('d-none');
                            }
                        }
                    });
                    

                    $('.roaming-rates__row-flag img').attr('src', 'data:image/png;base64,' + countryFlag);
                    $('.roaming-rates__row-flag span').text(countryName);

                    $('.standard-rates .in-country .field-value').text(standardRates.callingSameCountryRate);
                    $('.standard-rates .another-country .field-value').text(standardRates.callingAnotherCountryRate);
                    $('.standard-rates .qatar-country .field-value').text(standardRates.callingQatarRate);
                    $('.standard-rates .send-sms .field-value').text(standardRates.smsRate);
                    $('.standard-rates .receive-call .field-value').text(standardRates.receivingCallRate);
                    $('.standard-rates .internet .field-value').text(standardRates.internetRate);
    
                    $('.opRates .in-country .field-value').text(opRates.callingSameCountryRate);
                    $('.opRates .another-country .field-value').text(opRates.callingAnotherCountryRate);
                    $('.opRates .qatar-country .field-value').text(opRates.callingQatarRate);
                    $('.opRates .send-sms .field-value').text(opRates.smsRate);
                    $('.opRates .receive-call .field-value').text(opRates.receivingCallRate);
                    $('.opRates .internet .field-value').text(opRates.internetRate);
                }

                // console.log(result[$(this).val()]) ;
            });

        } else {
            $('.roaming-rates select').append('<option value="ERROR">There is something error!</option>');
            $('.roaming-rates__row').addClass('d-none');
        }
    }, 'json');
    /* END :: Roaimg AJAX Request */

    

});