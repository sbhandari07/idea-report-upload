import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import appGlobal from "@/app_global/app_global";

import VueFlatPickr from "vue-flatpickr-component";
import "flatpickr/dist/flatpickr.css"

import BootstrapVue from "bootstrap-vue"

import vSelect from "vue-select";

import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap-vue/dist/bootstrap-vue.css"

import '@fortawesome/fontawesome-free/css/all.css'

import '@fortawesome/fontawesome-free/js/all.js';

Vue.config.productionTip = false

import Vuelidate from 'vuelidate'

Vue.use(BootstrapVue)

Vue.use(Vuelidate)

Vue.component("datepicker", VueFlatPickr);

import { BootstrapVueIcons } from 'bootstrap-vue'



import moment from 'moment'

Vue.filter('formatDate', function (value) {
  if (value) {
    return moment(String(value)).format('DD/MM/YYYY hh:mm')
  }
});

import "vue-select/dist/vue-select.css";

Vue.component("v-select", vSelect);

import 'bootstrap-vue/dist/bootstrap-vue-icons.min.css'

Vue.use(BootstrapVueIcons)

Vue.filter('toCurrency', function (value) {  
  if (isNaN(value)) {
    return value;
  }
  return _.toNumber(value).toLocaleString();
});

// Custom and Bootstrap CSS
import "./app.scss";

appGlobal().then(function () {

  showApp();

});

function showApp() {
  new Vue({
    router,
    store,
    render: h => h(App)
  }).$mount('#app')
}