const RechargeAllowances = {
    template: `
        <div class="recharge-allowances">
            <span v-for="recurring in recurring" >
                <img :src="onetimeImg" alt="One time" title="One time" v-if="recurring === 'onetime'" />
                <img :src="recurringImg" alt="Recurring" title="Recurring" v-if="recurring === 'recurring'" />
            </span>
            <img :src="localMinutesIcon" alt="Call" title="Call" v-if="localMinutes !== ''" />
            <img :src="localDataIcon" alt="Data" title="Data" v-if="localData !== ''" />
            <img :src="internationalMinutesIcon" alt="International" title="International" v-if="internationalMinutes !== ''" />
            
            <!-- <img src="./images/Credits.svg" alt="Credits" title="Credits" v-if="item.card_filter_settings.recharge_allowances.recharge_amount !== ''" /> -->
            
            <!-- <img :src="roamingIcon" alt="Roaming" title="Roaming" v-if="roaming !== ''" /> -->
        </div> <!-- END :: Recharge Allowances -->
    `,
    props: [
        "recurring",
        "onetimeImg",
        "recurringImg",
        "localMinutes",
        "localMinutesIcon",
        "localData",
        "localDataIcon",
        "internationalMinutes",
        "internationalMinutesIcon",
    ]
};