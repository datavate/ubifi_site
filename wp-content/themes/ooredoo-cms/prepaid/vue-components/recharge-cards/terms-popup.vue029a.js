const TermsPopup = {
    template: `
    <div class="recharge-validity">
        <span>
            {{ subTitle }} <span v-if="subTitle != ''"> | </span> 
        </span>

        <a href="#" :id="termsId" class="recharge-validity__terms recharge-popup-btn"> {{ mainTitle }} </a>
        <!-- START :: HOW TO RECHARGE POPUP -->
        <div class="recharge-popup">
            <div class="recharge-popup__body">
                <div class="container">
                    <h3 class="recharge-popup__title h3 d-flex justify-content-between">
                        {{ mainPopupTitle }}
                        <button class="recharge-popup__close"> 
                            <img :src="closeIcon" alt="Close" title="Close" />    
                        </button>
                    </h3>
                    <div v-html="termsHtml"></div>
                </div>
            </div>
        </div>
        <!-- END :: HOW TO RECHARGE POPUP -->
    </div> <!-- END :: Recharge Validity & Terms and Conditions -->
    `,
    props: [
        "subTitle",
        "mainTitle",
        "mainPopupTitle",
        "closeIcon",
        "termsHtml",
        "termsId"
    ],
};