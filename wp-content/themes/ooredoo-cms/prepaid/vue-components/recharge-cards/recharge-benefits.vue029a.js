const RechargeBenefits = {
    template: `
    <div class="recharge-card__widgets d-flex">
        <div class="recharge-card__widget" v-for="benefit in benefits">
            <h2 class="h2 d-inline" v-html="benefit.title"></h2>
            <span class="for-more-info" v-if="benefit.title_tool_tip != ''">
                <img :src="toolTipIcon" alt="tool tip icon">
                <span class="for-more-info__text">
                    {{ benefit.title_tool_tip }}
                </span>
            </span> 
            <span class="d-block"> {{ benefit.sub_title }} </span>
            <span class="validity-label"> {{ benefit.text }} </span>
        </div>
    </div> <!-- END :: Recharge Widgets -->
    `,
    props: [
        "benefits",
        "toolTipIcon"
    ]
};