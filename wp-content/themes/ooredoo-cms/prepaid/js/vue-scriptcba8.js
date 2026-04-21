// No Result Component
Vue.component("NoResult", NoResult);

// Recharge Card Component
Vue.component("RechargeCard", RechargeCard);

// Recharge Postpaid Card Component
Vue.component("RechargePostpaidCard", RechargePostpaidCard);

// Bottom Banner Component
Vue.component("BottomBanner", BottomBanner);

// Amazing Banner Component
Vue.component("AmazingBanner", AmazingBanner);

// Recharge Benefits Component
Vue.component("RechargeBenefits", RechargeBenefits);

// How To PopUp Component
Vue.component("HowToPopup", HowToPopup);

// Terms Popup Component
Vue.component("TermsPopup", TermsPopup);

// Recharge Allowances Component
Vue.component("RechargeAllowances", RechargeAllowances);

// Recharge Postpaid Allowances Component
Vue.component("RechargePostPaidAllowances", RechargePostPaidAllowances);

var app = new Vue({
    el: '#app',
    data: {
        "filter_options": JSON.parse(document.getElementById('recharge-json-data').value).filter_options,
        "recharge_cards": JSON.parse(document.getElementById('recharge-json-data').value).recharge_cards,
        'rechargeType': 'All',
        'rechargeTypeArr': ['All'], // The Current Variable That Used 
        'rechargeOneTime': true, 
        'rechargeRecurring': true, 
        'rechargeAmount': "",
        'localData': "",
        'localMinutes': "",
        // 'roaming': "",
        'internationalMinutes': "",
        'internationalPacks': "All Countries",
        'prevFilteredCards': [],
        'isFilterEmpty': false,
        'sortBy': 'default',
        'areAllItemsdisplayed': false,
        'isActionByVue': false,
        'rerenderPagination': true,
        'page': 1,
        'perPage': 6,
        'pages': [],	
        'cardsData' : [''],
        'searchVal': '',
        'isPostpaid': false 
    },
    beforeMount(){
        this.rechargeAmount = this.filter_options.recharge_amount.max;
        this.localData = this.filter_options.recharge_allowances.local_data.max;
        this.isPostpaid = this.filter_options.isPostpaid;
        if (!this.isPostpaid) {
          this.localMinutes = this.filter_options.recharge_allowances.local_minutes.max;
        }
        // this.roaming = this.filter_options.recharge_allowances.roaming.max;
        this.internationalMinutes = this.filter_options.recharge_allowances.international_minutes.max;
      },
    methods: {
        handleCategory(catType, catClasses) {
            setTimeout(() => {
                const index = this.rechargeTypeArr.indexOf(catType);
                if (catClasses.contains('active')) { // ACTIVATE
                    if (catType === "All") {
                        this.rechargeTypeArr = ['All']
                    } else {
                        if (index === -1) {
                            this.rechargeTypeArr.push(catType)
                        }
                    }
                    
                } else { // NOT ACTIVE
                    if (index > -1) {
                        this.rechargeTypeArr.splice(index, 1);
                    }
                }
                
            }, 300);
        },
        setPages () {
            this.pages = [];
            let numberOfPages = Math.ceil(this.cardsData.length / this.perPage);
            for (let index = 1; index <= numberOfPages; index++) {
                this.pages.push(index);
            }
        },
        paginate (cardsData) {
            let page = this.page;
            let perPage = this.perPage;
            let from = (page * perPage) - perPage;
            let to = (page * perPage);
            return  cardsData.slice(from, to);
        },
        handlePaginate (pageNum) {
            this.page = pageNum;
            window.scrollTo({top: 300, behavior: 'smooth'});
        },
        resetHandler () {
            this.rechargeAmount = this.filter_options.recharge_amount.max;
            this.localData = this.filter_options.recharge_allowances.local_data.max;
            if (!this.isPostpaid) {
                this.localMinutes = this.filter_options.recharge_allowances.local_minutes.max;
            }
            // this.roaming = this.filter_options.recharge_allowances.roaming.max;
            this.internationalMinutes = this.filter_options.recharge_allowances.international_minutes.max;
            if (!this.isPostpaid) {
                this.rechargeOneTime = true;
                this.rechargeRecurring = true;
            }
            this.internationalPacks = "All Countries";

            let resetBtn = document.querySelector('[data-deep-link="all"]');
            if (!resetBtn.classList.contains("active")) {
                resetBtn.click();
            }

            let allCountriesBtn = document.querySelector('[data-val="All Countries"]');
            allCountriesBtn.click();

            let defaultSort = document.querySelector('.default-sort');
            defaultSort.click();

            this.searchVal = '';
        },
        resetSearchIfItClosed () {
            if(window.innerWidth > 820) {
                this.searchVal = '';
            }
        }
    },
    computed: {
        filteredRechargeCards() {
            this.rerenderPagination = false;
            
            let finalData = [];

            // Variable for filtered cards by category only
            let filteredCardsByCategory = [];

            // Get all cards based on the selected categories
            this.rechargeTypeArr.map((item) => {
                if (this.rechargeTypeArr.length > 1) {
                    if (item !== "All") {
                        filteredCardsByCategory.push(...this.recharge_cards.filter((card) => {
                            return card.card_filter_settings.type_of_recharge.includes(item)
                        }));
                    }
                } else {
                    filteredCardsByCategory = this.recharge_cards;
                }
            });

            // Remove duplicated items
            filteredCardsByCategory = [...new Set(filteredCardsByCategory)];

            // Filter data based on the [ Recharge recurring and onetime ]
            if (this.rechargeOneTime && this.rechargeRecurring) {
                finalData = filteredCardsByCategory;
            } else if(!this.rechargeOneTime && !this.rechargeRecurring) {
                finalData = [];
            } else if(!this.rechargeOneTime && this.rechargeRecurring) {
                finalData.push(...filteredCardsByCategory.filter(card => card.card_filter_settings.recharge_recurring.includes("recurring")))
            } else if(this.rechargeOneTime && !this.rechargeRecurring) {
                finalData.push(...filteredCardsByCategory.filter(card => card.card_filter_settings.recharge_recurring.includes("onetime")))
            }

            // Filter data based on the sliders and countries
            let filteredData = finalData.filter((card) => {
                return ((((card.card_filter_settings.international_packs.includes(this.internationalPacks) &&
                ((this.rechargeAmount && +this.rechargeAmount !== "") ? this.rechargeAmount >= +card.card_filter_settings.recharge_amount : true )) &&
                ((this.localData && +this.localData !== "") ? this.localData >= +card.card_filter_settings.recharge_allowances.local_data : true )) &&
                ((this.localMinutes && +this.localMinutes !== "") ? this.localMinutes >= +card.card_filter_settings.recharge_allowances.local_minutes : true )) &&
                ((this.internationalMinutes && +this.internationalMinutes !== "") ? this.internationalMinutes >= +card.card_filter_settings.recharge_allowances.international_minutes : true ))
            });

            // Handling Search Bar
            if (this.searchVal !== '') {
                filteredData = filteredData.filter((card) => {
                    let planLowerName = card.card_data.plan_name.toLowerCase(),
                        searchLowerVal = this.searchVal.toLowerCase();
                    return planLowerName.includes(searchLowerVal, 0);
                });
            }

            // Return empty array if the recharge amount equal to ZERO
            if (+this.rechargeAmount === 0) {
                filteredData = [];
            }

            // Check if there are filtered Items or not!
            this.isFilterEmpty = (filteredData.length === 0) ? true : false;

            // Sorting Items before display it.
            /*
                * If the result is negative a is sorted before b.
                * If the result is positive b is sorted before a.
                * If the result is 0 no changes are done with the sort order of the two values.
            */
            switch(this.sortBy) {
                case 'price-desc':
                    filteredData.sort((a, b) => parseFloat(b.card_data.plan_price) - parseFloat(a.card_data.plan_price));
                    break;
                case 'price-asce':
                    filteredData.sort((a, b) => parseFloat(a.card_data.plan_price) - parseFloat(b.card_data.plan_price));
                    break;
                case 'recommended':
                    filteredData.sort((a, b) => {
                        let x = a.card_filter_settings.card_sorting.recommended,
                            y = b.card_filter_settings.card_sorting.recommended;
                        return (x === y) ? 0 : x ? -1 : 1;
                    });
                    break;
                case 'promotions':
                    filteredData.sort((a, b) => {
                        let x = a.card_filter_settings.card_sorting.promotions,
                            y = b.card_filter_settings.card_sorting.promotions;
                        return (x === y) ? 0 : x ? -1 : 1;
                    });
                    break;
            }

            // If the below variable equal true => we will hide the WP section and will display the Vue section.
            this.isActionByVue = true;

            // Remove the duplicated pages 
            this.pages = [...new Set(this.pages)];      
            
            //storing filter data to localstorage for Datalayer 
            this.isPostpaid = this.filter_options.isPostpaid; // Check if it postpaid or prepaid

            const filterObj = this.isPostpaid ? {
                rechargeAmount : this.rechargeAmount,
                localData: this.localData,
                internationalMinutes: this.internationalMinutes,
                internationalPacks:this.internationalPacks,
                sortBy:this.sortBy.replaceAll("-", " "),
            } : {
                rechargeAmount : this.rechargeAmount,
                localData: this.localData,
                localMinutes: this.localMinutes,
                internationalMinutes: this.internationalMinutes,
                internationalPacks:this.internationalPacks,
                sortBy:this.sortBy.replaceAll("-", " "),
                rechargeRecurring: `${this.rechargeRecurring && this.rechargeOneTime ? `both` : this.rechargeRecurring ? `recurring` : `one time`}`
            };

            this.isPostpaid ? window.localStorage.setItem("postpaidRechargeFilterObj", JSON.stringify(filterObj)) : window.localStorage.setItem("prepaidRechargeFilterObj", JSON.stringify(filterObj));

            // Initiate the main data for view_item_list event
            let plansObj = [];
            filteredData.map((plan, index)=>{
              return plansObj.length < 10 && plansObj.push({
                    item_id: plan.card_data.card_cta_options.subscription_code+plan.card_data.card_cta_options.subscription_handle,
                    item_name: plan.card_data.plan_name,
                    index: index,
                    currency: "QAR",
                    item_brand: "hala",
                    item_category: this.isPostpaid ? "postpaid-recharge" : "prepaid-recharge",
                    price: +plan.card_data.plan_price,
                    quantity: 1
                })
            });
            const filtersAnalyticsHandler = () => {
                let urlParam = window.location.hash.substring(1).charAt(0) == '&' ? window.location.hash.substring(1).replaceAll("&", "+").replaceAll("-", " ").substring(1): window.location.hash.substring(1).replaceAll("&", "+").replaceAll("-", " ");
                return this.isPostpaid ? `sort-${filterObj.sortBy},recharge_type-'${window.location.hash.substring(1)?urlParam:'ALL'}',amount-${+filterObj.rechargeAmount},data-${+filterObj.localData},Int_min-${+filterObj.internationalMinutes},int_pack-'${filterObj.internationalPacks}'` : `sort-${filterObj.sortBy},recharge_type-'${window.location.hash.substring(1)?urlParam:'ALL'}',recurring-'${filterObj.rechargeRecurring}',amount-${+filterObj.rechargeAmount},data-${+filterObj.localData},local_min-${+filterObj.localMinutes},Int_min-${+filterObj.internationalMinutes},int_pack-'${filterObj.internationalPacks}'`
            }

            if(window.innerWidth < 768) {
                let filterHanlder = document.querySelector('.apply-filter-on-mobile button');
                filterHanlder.onclick = function() { // On Click on the APPLY FILTER on the Mobile
                    dataLayer.push({ ecommerce: null })
                    var ecommerce = {
                        event: 'view_item_list',
                        ecommerce : {
                            items: plansObj,
                        },
                        filters: filtersAnalyticsHandler(),
                    }
                    dataLayer.push(ecommerce);
                }
            } 

            // Set new item for => Landing on the Recharge page [ postpaid & prepaid ] NOTE :: The code inside script.js
            window.localStorage.setItem("fireDatalayerOnLoad", JSON.stringify({
                plansObj: plansObj,
                filters: filtersAnalyticsHandler()
            }));
        

            // Check if we have multiple pages or not
            if (filteredData.length >= this.perPage) {
                this.cardsData = filteredData;
                this.setPages();
                this.rerenderPagination = true;

                return this.paginate(this.cardsData);
            } else {
                return filteredData;
            }

            
        
        }
    },
    watch: {
        filteredRechargeCards: function(val) {
            this.page = val.length ? this.page : 1;
        },
    }
});
