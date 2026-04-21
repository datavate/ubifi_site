const HowToPopup = {
    template: `
    <!-- 
        NOTE :: The popup " recharge-popup " must be next to its btn " recharge-popup-btn " 
        Like the below example
    -->

    <span>
        <a href="#" class="how-to-recharge-btn recharge-popup-btn"> {{ howToRechargeTitle }} </a>

        <!-- START :: HOW TO RECHARGE POPUP -->
        <div class="recharge-popup" v-if="!rechargeTypes.includes('Roaming')">
            <div class="recharge-popup__body">
                <div class="container">
                    <h3 class="recharge-popup__title h3 d-flex justify-content-between">
                        {{ popupTitle }}
                        <button class="recharge-popup__close"> 
                            <img :src="closeIcon" alt="Close" title="Close" />    
                        </button>
                    </h3>
                    <div class="recharge-popup__data" v-html="popupData"></div>
                </div>
            </div>
        </div>
        <!-- END :: HOW TO RECHARGE POPUP -->



        <!-- START :: ROAMING POPUP -->
        <div class="recharge-popup" v-if="rechargeTypes.includes('Roaming')">
            <div class="recharge-popup__body">
                <div class="container">
                    <h3 class="recharge-popup__title h3 d-flex justify-content-between">
                        {{ roamingPopupMainTitle }}
                        <button class="recharge-popup__close">
                            <img :src="roamingPopupCloseIcon" alt="Close"
                                title="Close" />
                        </button>
                    </h3>


                    <div class="recharge-popup__data">
                        <div class="roaming-rates">
                            <h5 class="h5 roaming-rates__small-title">{{roamingPopupSubtitle}}</h5>
                            <h2 class="h2 roaming-rates__main-title"> {{roamingPopupTitle}} </h2>
                            <select class="form-control">
                                <option value="-1"> {{roamingPopupDefaultSelectValue}} </option>
                            </select>

                            <div class="roaming-rates__row d-none special-case">
                                <div class="roaimg-top-area">
                                    <!-- The country flag and name will come from JS API  -->
                                    <h3
                                        class="h3 roaming-rates__row-flag d-inline-flex align-items-center">
                                        <img src="" />
                                        <span> </span>
                                    </h3>
                                </div>

                                <p><strong> {{roamingPopupPassportPartner}} </strong></p>

                                <!-- The partners will come from JS API  -->
                                <ul
                                    class="list-unstyled partners-list passport d-flex align-items-center">
                                    <li></li>
                                </ul>
                            </div>

                            <div class="roaming-rates__row d-none opRates">
                                <p><strong> {{roamingPopupStandardRoamingTitle}} </strong></p>
                                <div class="row">
                                    <div class="col-12 col-lg-6">
                                        <div>
                                            <div
                                                class="roaming-rates__row--field in-country d-flex justify-content-between align-items-center">
                                                <span class="field-label"> {{roamingPopupInCountryLabel}} </span>
                                                <span class="field-value"></span>
                                            </div>
                                            <div
                                                class="roaming-rates__row--field another-country d-flex justify-content-between align-items-center">
                                                <span class="field-label"> {{roamingPopupAnotherCountryLabel}} </span>
                                                <span class="field-value"></span>
                                            </div>
                                            <div
                                                class="roaming-rates__row--field qatar-country d-flex justify-content-between align-items-center">
                                                <span class="field-label"> {{roamingPopupQatarCountryLabel}}
                                                </span>
                                                <span class="field-value"></span>
                                            </div>
                                        </div>
                                    </div>
                                    <!-- END :: COL -->
                                    <div class="col-12 col-lg-6">
                                        <div>
                                            <div
                                                class="roaming-rates__row--field send-sms d-flex justify-content-between align-items-center">
                                                <span class="field-label"> {{roamingPopupSendSmsLabel}}
                                                </span>
                                                <span class="field-value"></span>
                                            </div>
                                            <div
                                                class="roaming-rates__row--field receive-call d-flex justify-content-between align-items-center">
                                                <span class="field-label"> {{roamingPopupReceiveCallLabel}} </span>
                                                <span class="field-value"></span>
                                            </div>
                                            <div
                                                class="roaming-rates__row--field internet d-flex justify-content-between align-items-center">
                                                <span class="field-label"> {{roamingPopupInternetLabel}}
                                                </span>
                                                <span class="field-value"></span>
                                            </div>
                                        </div>
                                    </div>
                                    <!-- END :: COL -->
                                </div>
                            </div>
                            <!-- END :: opRates -->

                            <div class="roaming-rates__row d-none special-case">
                                <p><strong> {{roamingPopupNonPassportPartner}} </strong></p>

                                <!-- The partners will come from JS API  -->
                                <ul
                                    class="list-unstyled partners-list non-passport d-flex align-items-center">
                                    <li></li>
                                </ul>
                            </div>

                            <div class="roaming-rates__row d-none standard-rates">
                                <p><strong> {{roamingPopupStandardRoamingTitle}} </strong></p>

                                <div class="row">
                                    <div class="col-12 col-lg-6">
                                        <div>
                                            <div
                                                class="roaming-rates__row--field in-country d-flex justify-content-between align-items-center">
                                                <span class="field-label"> {{roamingPopupInCountryLabel}} </span>
                                                <span class="field-value"> </span>
                                            </div>
                                            <div
                                                class="roaming-rates__row--field another-country d-flex justify-content-between align-items-center">
                                                <span class="field-label"> {{roamingPopupAnotherCountryLabel}} </span>
                                                <span class="field-value"></span>
                                            </div>
                                            <div
                                                class="roaming-rates__row--field qatar-country d-flex justify-content-between align-items-center">
                                                <span class="field-label"> {{roamingPopupQatarCountryLabel}} </span>
                                                <span class="field-value"></span>
                                            </div>
                                        </div>
                                    </div>
                                    <!-- END :: COL -->
                                    <div class="col-12 col-lg-6">
                                        <div>
                                            <div
                                                class="roaming-rates__row--field send-sms d-flex justify-content-between align-items-center">
                                                <span class="field-label"> {{roamingPopupSendSmsLabel}} </span>
                                                <span class="field-value"></span>
                                            </div>
                                            <div
                                                class="roaming-rates__row--field receive-call d-flex justify-content-between align-items-center">
                                                <span class="field-label"> {{roamingPopupReceiveCallLabel}} </span>
                                                <span class="field-value">QR3 /
                                                    Minute</span>
                                            </div>
                                            <div
                                                class="roaming-rates__row--field internet d-flex justify-content-between align-items-center">
                                                <span class="field-label"> {{roamingPopupInternetLabel}}
                                                </span>
                                                <span class="field-value"></span>
                                            </div>
                                        </div>
                                    </div>
                                    <!-- END :: COL -->
                                </div>
                            </div>
                            <!-- END :: Standard Rates -->
                        </div>

                    </div>
                </div>
            </div>
        </div>
        <!-- END :: ROAMING POPUP -->




    </span>

    `,
    props: [
        "popupTitle",
        "closeIcon",
        "popupData",
        "howToRechargeTitle",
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
        "roamingPopupCloseIcon"
    ]
};