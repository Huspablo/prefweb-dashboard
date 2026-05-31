<template>
  <div>
    <h5 class="mb-2">
      Notification Alerts ({{ errorCount }})
      <i class="mx-2 tim-icons icon-alert-circle-exc red-icon"></i>
    </h5>
    <hr class="white-line">
    <div class="alert-list">
      <div v-for="(prefweb, index) in sortedPrefwebs" :key="index">
        <template v-if="prefweb.healthy === 'Error'">
          <div class="prefalert prefalert-danger d-flex justify-content-between rounded" role="alert">
            <div>
              <strong>{{ prefweb.name }} is in error state!</strong>
              {{ prefweb.errordetail }}
            </div>
            <div class="ml-3 text-nowrap">Error at {{ prefweb.failtime }}</div>
          </div>
        </template>
        <template v-if="prefweb.healthy === 'Success' && prefweb.showSuccessNotification">
          <div class="prefalert prefalert-success d-flex justify-content-between rounded" role="alert">
            <div>
              <strong>{{ prefweb.name }} has recovered!</strong>
              Previous status: {{ prefweb.previousStatus }}
            </div>
          </div>
        </template>
      </div>
      <p v-if="errorCount === 0" style="opacity:0.4; font-size:0.85rem;">
        All services are online.
      </p>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    prefwebs: { type: Array, required: true, default: () => [] }
  },
  computed: {
    errorCount() {
      return this.prefwebs.filter(p => p.healthy === 'Error').length;
    },
    sortedPrefwebs() {
      return [...this.prefwebs].sort((a, b) => {
        if (a.healthy === 'Error' && b.healthy !== 'Error') return -1;
        if (b.healthy === 'Error' && a.healthy !== 'Error') return 1;
        return new Date(b.failtime) - new Date(a.failtime);
      });
    }
  }
};
</script>
