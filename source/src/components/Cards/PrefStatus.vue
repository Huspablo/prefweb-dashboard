<template>
  <div>
    <div class="d-flex justify-content-center mt-4">
      <img class="i-logo mr-3" src="@/assets/img/icon_preference.jpg" alt="">
      <h3>PrefWeb Status</h3>
    </div>
    <div class="prefstatuslist">
      <div class="m-3 align-items-baseline" v-for="(prefweb, index) in listaPrefwebs" :key="index">
        <pref-status-btn :prefweb="prefweb" />
      </div>
    </div>
  </div>
</template>

<script>
import PrefStatusBtn from '../PrefStatusBtn.vue';

export default {
  components: {
    PrefStatusBtn
  },
  props: ['listaPrefwebs']
};
</script>
