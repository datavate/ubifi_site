const NoResult = {
    template: `
    <div class="recharge-no-result text-center">
        <div class="recharge-no-result__img">
            <img :src="img" alt="No result" />
        </div>
        <h4 class="h4 recharge-no-result__label"> {{ title }} </h4>
        <p class="recharge-no-result__desc">
            {{ desc }}
        </p>
        <!-- <h3 class="h3 recharge-no-result__most-cards main-ooredoo-color"> {{ check-recharges-text }} </h3> -->
    </div>
    `,
    props: {
        "img": String,
        "title": String,
        "desc": String,
        "check-recharges-text": String
    },
};