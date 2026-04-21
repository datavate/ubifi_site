const AmazingBanner = {
    template: `
    <!-- Banner of Amazing Offer -->
    <a :href="amazingBannerLink" class="d-block amazing-offerr-banner" v-if="index === 2"> 
        <!-- Desktop Banner -->
        <img :id="amazingBannerId" :src="desktopImg" class="d-none d-md-inline" :alt="bannerText" :title="bannerText" />
        <!-- Mobile Banner -->
        <img :id="amazingBannerId" :src="mobileImg" class="d-md-none" :alt="bannerText" :title="bannerText" />
    </a>
    `,
    props: [
        "index",
        "desktopImg",
        "mobileImg",
        "bannerText",
        "amazingBannerLink",
        "amazingBannerId"
    ]
  };
  