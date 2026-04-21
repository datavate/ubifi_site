const RechargeCard = {
    methods: {
        rechargeUrl() {
            this.dataLayerEvents() // store selected plan in localstorage;
            let pageLang = (document.getElementsByTagName("html")[0].getAttribute('dir') === "rtl") ? 'ar' : 'en';
            return `https://www.ooredoo.qa/recharge/payment?subscriptionCode=${this.ctaSubscriptionCode}&subscriptionHandle=${this.ctaSubscriptionHandle}&rechargeName=${this.planName}&price=${this.planPrice}&lang=${pageLang}&type=prepaid`
        },
        rechargeCta(){
            let newFilteredObject = JSON.parse(window.localStorage.getItem("prepaidRechargeFilterObj")) ;
            let urlParam = window.location.hash.substring(1).charAt(0) == '&' ? window.location.hash.substring(1).replaceAll("&", "+").replaceAll("-", " ").substring(1): window.location.hash.substring(1).replaceAll("&", "+").replaceAll("-", " ");
            var ecommerce = {
                'event': 'select_item',
                'ecommerce': {
                    'items': [
                        {
                        item_id: this.ctaSubscriptionCode+this.ctaSubscriptionHandle,
                        item_name: this.planName,
                        currency: "QAR",
                        index: +this.cardIndex,
                        item_brand: "hala",
                        item_category: "prepaid-recharge",
                        price: +this.planPrice,   // send price 0 as initial cost of sim is 0
                        quantity: 1
                    }]
                },
                'filters':`sort-${newFilteredObject.sortBy},recharge_type-'${window.location.hash.substring(1)?urlParam:'ALL'}',recurring-'${newFilteredObject.rechargeRecurring}',amount-${+newFilteredObject.rechargeAmount},data-${+newFilteredObject.localData},local_min-${+newFilteredObject.localMinutes},Int_min-${+newFilteredObject.internationalMinutes},int_pack-'${newFilteredObject.internationalPacks}'`,
            }
            dataLayer.push({ ecommerce: null });
            dataLayer.push(ecommerce);
        },
        
        dataLayerEvents(){
            const planObjs = {
                planName : this.planName,
                cardIndex: this.cardIndex,
                planPrice: this.planPrice,
            }
            window.localStorage.setItem("prepaidRechargePlans", JSON.stringify(planObjs)); 
        }
    },
    template: `
    <div :data-card-number="cardNumber">
        <div class="recharge-card" :class="[(tagType !== 'default' ? 'with-tag ' + tagType : ''), (tagDailyBonus !== false ? 'tag-daily-bonus' : '')]">
            <div class="recharge-card__middle d-flex">
                <div class="recharge-card__brief">
                    <h3 class="h3 recharge-card__title"> {{ planName }} </h3>
                    <p class="recharge-card__desc"> 
                        {{ planInfo }}
                        <span class="for-more-info" v-if="planInfoTooltip != ''">
                            <img :src="toolTipIcon" alt="tool tip icon">
                            <span class="for-more-info__text">
                                {{ planInfoTooltip }}
                            </span>
                        </span> 
                    </p>
                    <div class="recharge-card__price">
                        <sup> {{ currency }} </sup>
                        <strong> {{ planPrice }} </strong>
                        <span class="price-term"> {{ planPriceTerm }} </span>
                    </div>
                </div> <!-- END :: Recharge Price & Brief -->

                <!-- Recharge Benefits Component -->
                <recharge-benefits :benefits="rechargeBenefits" :toolTipIcon="toolTipIcon"></recharge-benefits>

                <div class="recharge-card__actions text-center">
                    <a :href="rechargeUrl()" @click="rechargeCta" :id="ctaBottomId" class="recharge-main-btn" v-if="!isDirectLink"> 
                        {{ ctaBottomText }}    
                    </a>
                    <a :href="directLink" @click="rechargeCta" :id="ctaBottomId" class="recharge-main-btn d-none d-lg-block" v-if="isDirectLink"> 
                        {{ ctaBottomText }}    
                    </a>
                    <a :href="directLinkMobile" @click="rechargeCta" :id="ctaBottomId" class="recharge-main-btn d-lg-none" v-if="isDirectLink"> 
                        {{ ctaBottomText }}    
                    </a>
                    <!-- HOW TO POPUP COMPONENT -->
                    <how-to-popup
                        :how-to-recharge-title="howToRechargeTitle"
                        :popup-title="howToPopupTitle"
                        :close-icon="popupCloseIcon"
                        :popup-data="howToHtmlPopup"
                        :recharge-types="rechargeTypes"
                        :roaming-popup-title="roamingPopupTitle"
                        :roaming-popup-subtitle="roamingPopupSubtitle"
                        :roaming-popup-default-select-value="roamingPopupDefaultSelectValue"
                        :roaming-popup-passport-partner="roamingPopupPassportPartner"
                        :roaming-popup-non-passport-partner="roamingPopupNonPassportPartner"
                        :roaming-popup-standard-roaming-title="roamingPopupStandardRoamingTitle"
                        :roaming-popup-in-country-label="roamingPopupInCountryLabel"
                        :roaming-popup-another-country-label="roamingPopupAnotherCountryLabel"
                        :roaming-popup-qatar-country-label="roamingPopupQatarCountryLabel"
                        :roaming-popup-send-sms-label="roamingPopupSendSmsLabel"
                        :roaming-popup-receive-call-label="roamingPopupReceiveCallLabel"
                        :roaming-popup-internet-label="roamingPopupInternetLabel"
                        :roaming-popup-main-title="roamingPopupMainTitle"
                        :roaming-popup-close-icon="roamingPopupCloseIcon"
                    ></how-to-popup>
                </div> <!-- END :: Recharge Actions -->
            </div>

            <div class="recharge-card__bottom d-flex align-items-center">
                
                <!-- Recharge Allowances Component -->
                <recharge-allowances
                    :recurring="rechargeRecurring"
                    :onetime-img="onetimeImg"
                    :recurring-img="recurringImg"
                    :local-minutes="localMinutes"
                    :local-minutes-icon="localMinutesIcon"
                    :local-data="localData"
                    :local-data-icon="localDataIcon"
                    :international-minutes="internationalMinutes"
                    :international-minutes-icon="internationalMinutesIcon"
                ></recharge-allowances>

                <!-- Terms Popup Component -->
                <terms-popup
                    :sub-title="subTermsTitle"
                    :main-title="mainTermsTitle"
                    :main-popup-title="termsPopupTitle"
                    :close-icon="popupCloseIcon"
                    :terms-html="termsHtmlPopup"
                    :terms-id="termsPopupId"
                ></terms-popup>

            </div>

            <!-- Special Tag -->
            <div class="with-tag__body" v-if="tagType !== 'default' || tagDailyBonus !== false">
                <span class="primary-tag" v-if="tagType !== 'default'"> {{ tagText }} </span>
                <span class="secondary-tag" v-if="tagDailyBonus !== false"> {{ tagDailyBonusText }} </span>
            </div>
        </div>

        <!-- Amazing Banner Component -->
        <amazing-banner
            :index="cardIndex"
            :desktop-img="amazingBannerImgDesktop"
            :mobile-img="amazingBannerImgMobile"
            :banner-text="amazingBannerText"
            :amazing-banner-link="amazingBannerLink"
            :amazing-banner-id="amazingBannerId"
        ></amazing-banner>
    </div>
    `,
    mounted () {
        // Your JQuery code here ==> The below code is important to Recharge Popups and for the Flexi tabs as well.
        
        $(function() {
            //get subscribtion code from URL
            function getUrlParameter(name, _this) {
                let currenUrl = _this.parents(".recharge-card__actions").find("a").attr('href');
                name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
                var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
                var results = regex.exec(currenUrl);
                return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, '    '));
            };            
            // Datalayer for LearnMore CTA
            function datalayerLaernMore(_this){
                let newFilteredObject = JSON.parse(window.localStorage.getItem("prepaidRechargeFilterObj")) ;
                let urlParam = window.location.hash.substring(1).charAt(0) == '&' ? window.location.hash.substring(1).replaceAll("&", "+").replaceAll("-", " ").substring(1): window.location.hash.substring(1).replaceAll("&", "+").replaceAll("-", " ");
                var ecommerce = {
                    'event': 'view_item',
                    'ecommerce': {
                        'items': [
                            { 
                            item_id: getUrlParameter('subscriptionCode',_this)+getUrlParameter('subscriptionHandle',_this), 
                            item_name: _this.parents(".recharge-card").find(".recharge-card__brief .recharge-card__title").text().trim(),
                            currency: "QAR",
                            index: +_this.parents(".recharge-card").parent().attr("data-card-number"),
                            item_brand: "hala",
                            item_category: "prepaid-recharge",
                            price: +_this.parents(".recharge-card").find(".recharge-card__brief .recharge-card__price strong").text().trim(),   // send price 0 as initial cost of sim is 0
                            quantity: 1
                            }]
                    },
                    'filters':`sort-${newFilteredObject.sortBy},recharge_type-'${window.location.hash.substring(1)?urlParam:'ALL'}',recurring-'${newFilteredObject.rechargeRecurring}',amount-${+newFilteredObject.rechargeAmount},data-${+newFilteredObject.localData},local_min-${+newFilteredObject.localMinutes},Int_min-${+newFilteredObject.internationalMinutes},int_pack-'${newFilteredObject.internationalPacks}'`,
                }
                dataLayer.push({ ecommerce: null });
                dataLayer.push(ecommerce);

            }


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


            /* START :: Open/Close Recharge Popup */             
            
            if ($('.recharge-popup').length) {

                $(".recharge-popup-btn").unbind().click(function(e) {
                    if($(this).hasClass('how-to-recharge-btn')){
                        datalayerLaernMore($(this));
                    }
                    e.preventDefault();
                    var $this = $(this),
                    nextItem = $this.next('.recharge-popup');
                    nextItem.fadeIn(100, function() {
                        nextItem.find('.recharge-popup__body').css('bottom', '0');

                        /* START :: Roaimg AJAX Request */
                        var roamingRatesOp = '';
                        if ($('html').attr('dir') == "rtl") {
                            roamingRatesOp = '{ "operation": "OoredooRoamingCountries","language": "ARABIC", "parameters": [] }';
                        } else {
                            roamingRatesOp = '{ "operation": "OoredooRoamingCountries","language": "ENGLISH", "parameters": [] }';
                        }
                        $.post("https://www.ooredoo.qa/webgate/api", roamingRatesOp, function (data) {
                            if (data.result) {
                                var result = data.countries;

                                $.each(result, function (i, item) {
                                    $('.roaming-rates select').append('<option value="' + i + '">' + item['country'] + '</option>');
                                });

                                // if ($('select').length) {
                                //     $('select').select2();
                                // }

                                $('.roaming-rates select').on('change', function () {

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

                                        $('.partners-list').each(function () {
                                            var $this = $(this);
                                            if ($this.find('li').length < 1) {
                                                $this.append(`<li class="no-passport"> <i class="fa fa-exclamation-circle"></i> ${$('html').attr('dir') == 'rtl' ? 'لا يوجد' : 'None'} </li>`)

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
                });
        
                $('.recharge-popup__close').on('click', function() {
                    $(this).parents('.recharge-popup__body').css('bottom', '-100%');
                    $(this).parents('.recharge-popup').fadeOut(100);
                });
        
                $('.recharge-popup__body').on('click', function(e) { e.stopPropagation() });
        
                $('.recharge-popup').on('click', function() {
                    $(this).find('.recharge-popup__body').css('bottom', '-100%');
                    $(this).fadeOut(100);
                });
            }
            /* END :: Open/Close Recharge Popup */

            

            /* START :: Flexi tabs */
            if ($('.flexi-tabs button').length) {
                $('.flexi-tabs button').on('click', function() {
                    $(this).addClass('active').parent().siblings('li').find('button').removeClass('active');
                });
            }
            /* END :: Flexi tabs */
        });
    },
    props: [
        "tagType",
        "tagDailyBonus",
        "tagDailyBonusText",
        "planName",
        "planInfo",
        "currency",
        "planPrice",
        "planPriceTerm",
        "rechargeBenefits",
        "ctaBottomId",
        "ctaBottomText",
        "howToRechargeTitle",
        "howToPopupTitle",
        "popupCloseIcon",
        "howToHtmlPopup",
        "subTermsTitle",
        "mainTermsTitle",
        "termsPopupTitle",
        "termsHtmlPopup",
        'termsPopupId',
        "tagText",
        "cardIndex",
        "amazingBannerImgDesktop",
        "amazingBannerImgMobile",
        "amazingBannerText",
        "amazingBannerLink",
        "amazingBannerId",
        "rechargeRecurring",
        "onetimeImg",
        "recurringImg",
        "localMinutes",
        "localMinutesIcon",
        "localData",
        "localDataIcon",
        "internationalMinutes",
        "internationalMinutesIcon",
        "planInfoTooltip",
        "toolTipIcon",
        "rechargeTypes",
        "roamingPopupTitle",
        "roamingPopupSubtitle",
        "roamingPopupDefaultSelectValue",
        "roamingPopupPassportPartner",
        "roamingPopupNonPassportPartner",
        "roamingPopupStandardRoamingTitle",
        "roamingPopupInCountryLabel",
        "roamingPopupAnotherCountryLabel",
        "roamingPopupQatarCountryLabel",
        "roamingPopupSendSmsLabel",
        "roamingPopupReceiveCallLabel",
        "roamingPopupInternetLabel",
        "roamingPopupMainTitle",
        "roamingPopupCloseIcon",
        "ctaSubscriptionCode",
        "ctaSubscriptionHandle",
        "isDirectLink",
        "directLink",
        "directLinkMobile",
        "cardNumber"
    ],
};