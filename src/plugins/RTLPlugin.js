import { reactive } from 'vue';

function toggleBootstrapRTL(value) {
  for (let i = 0; i < document.styleSheets.length; i++) {
    const { href } = document.styleSheets[i];
    if (href && href.endsWith('bootstrap-rtl.css')) {
      document.styleSheets[i].disabled = !value;
    }
  }
}

export default {
  install(app) {
    const rtl = reactive({
      isRTL: false,
      enableRTL() {
        rtl.isRTL = true;
        document.body.classList.add('rtl', 'menu-on-right');
        toggleBootstrapRTL(true);
      },
      disableRTL() {
        rtl.isRTL = false;
        document.body.classList.remove('rtl', 'menu-on-right');
        toggleBootstrapRTL(false);
      }
    });

    app.config.globalProperties.$rtl = rtl;
  }
};
