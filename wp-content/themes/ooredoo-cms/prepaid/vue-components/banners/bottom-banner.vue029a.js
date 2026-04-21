const BottomBanner = {
    template: `
    <div class="recharge-bottom-banner">
        <a :href="bannerLink">
            <!-- Desktop & iPad & iPad Pro Banner -->
            <img :id="bannerId" :src="desktopImg" class="d-none d-md-inline-block" :alt="imgAlt" :title="imgTitle" />
            
            <!-- Mobile Banner -->
            <img :id="bannerId" :src="mobileImg" class="d-md-none" :alt="imgAlt" :title="imgTitle" />
        </a>
    </div>
    `,
    props: {
        "desktopImg": String,
        "mobileImg": String,
        "bannerLink": String,
        "bannerId": String,
        "imgTitle": String,
        "imgAlt": String,
    },
};