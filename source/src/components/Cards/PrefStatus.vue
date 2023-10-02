<template>
  <div>
    <div class="d-flex justify-content-center mt-4">
      <img class="i-logo mr-3" src="@/assets/img/icon_preference.jpg" alt="">
      <h3>PrefWeb Status</h3>
    </div>
    <div class="prefstatuslist">
      <div class="m-3 align-items-baseline" v-for="(prefweb, index) in listaPrefwebs" :key="index">
        <div class="text-center rounded mr-2 cursor-pointer box-animation fs-2" :class="{
          'status_color': true,
          'grey': prefweb.healthy === 'Not Tested',
          'green': prefweb.healthy === 'Éxito',
          'red': prefweb.healthy === 'Error',
          'animate-entry': prefweb.animate
        }" @click="openNewWindow(prefweb.url)">
          {{ aplicacionFromUrl(prefweb.url) }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ['listaPrefwebs'],

  methods: {
    aplicacionFromUrl(url) {
      const parts = url.split('/');
      return parts[3];
    },

    openNewWindow(url) {
      const landing_url = url.replace('/api/health', '');
      window.open(landing_url, '_blank');
    }
  }
};
</script>
