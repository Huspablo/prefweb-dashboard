<template>
  <div>
    <div class="pref-status-header">
      <img class="i-logo" src="@/assets/img/icon_preference.jpg" alt="Preference" />
      <h5 class="mb-0">PrefWeb Status</h5>
    </div>
    <div class="prefstatuslist">
      <pref-status-btn
        v-for="(prefweb, index) in listaPrefwebs"
        :key="index"
        :prefweb="prefweb"
      />
    </div>
  </div>
</template>

<script>
import PrefStatusBtn from '../PrefStatusBtn.vue';

export default {
  components: { PrefStatusBtn },
  props: {
    listaPrefwebs: { type: Array, default: () => [] }
  }
};
</script>
