<template>
  <div class="dashboard-wrap">
    <div class="row no-gutters">

      <!-- ── Status sidebar ── -->
      <div class="col-12 col-lg-3 col-xl-3 pref-col mb-3 mb-lg-0 pr-lg-2">
        <div class="prefstatus">
          <prefstatus :listaPrefwebs="prefwebs" />
        </div>
      </div>

      <!-- ── Main content ── -->
      <div class="col-12 col-lg-9 col-xl-9 pref-col">

        <!-- Top cards row -->
        <div class="row no-gutters">
          <div class="col-12 col-md-6 mb-3 pr-md-2">
            <div class="prefgraph">
              <prefgraph :errorCount="errorCount" :successCount="successCount" />
            </div>
          </div>
          <div class="col-12 col-md-6 mb-3 pl-md-2">
            <div class="prefdata">
              <prefdata
                :prefwebs="prefwebs"
                :history="refreshHistory"
                :last-check="lastCheck"
              />
            </div>
          </div>
        </div>

        <!-- Notifications row -->
        <div class="row no-gutters">
          <div class="col-12">
            <div class="prefnotifications">
              <prefnotifications :prefwebs="prefwebs" />
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script>
import prefstatus from '@/components/Cards/PrefStatus.vue';
import prefgraph from '@/components/Cards/PrefGraph.vue';
import prefnotifications from '@/components/Cards/PrefNotifications.vue';
import prefdata from '@/components/Cards/PrefData.vue';
import { emitter } from '@/eventBus';
import { PREFWEB_URLS } from '@/config/prefwebs.js';
import { aplicacionFromUrl, fetchWithTimeout } from '@/utils/url.js';

const HISTORY_MAX = 24;

export default {
  components: { prefstatus, prefgraph, prefnotifications, prefdata },

  data() {
    return {
      urls: [...PREFWEB_URLS],
      prefwebTemplate: {
        url: '',
        name: '',
        healthy: 'not checked yet',
        color: 'grey',
        failtime: '',
        errordetail: '',
        previousStatus: '',
        history: [],
        showSuccessNotification: false,
        animate: false
      },
      prefwebs: [],
      animationDelay: 100,
      errorCount: 0,
      successCount: 0,
      statusInterval: null,
      refreshHistory: [],
      lastCheck: null
    };
  },

  created() {
    this.sortUrlsByName();
    this.fillPrefwebs();
    this.statusInterval = setInterval(this.obtenerStatus, 30000);
  },

  beforeUnmount() {
    clearInterval(this.statusInterval);
  },

  methods: {
    sortUrlsByName() {
      this.urls.sort((a, b) => {
        const nameA = this.aplicacionFromUrl(a).toUpperCase();
        const nameB = this.aplicacionFromUrl(b).toUpperCase();
        return nameA < nameB ? -1 : nameA > nameB ? 1 : 0;
      });
    },

    aplicacionFromUrl,

    getFailedNotifications() {
      return this.prefwebs.filter(p => p.healthy === 'Error');
    },

    recordHistory() {
      if (this.refreshHistory.length >= HISTORY_MAX) this.refreshHistory.shift();
      const now = new Date();
      this.refreshHistory.push({
        time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        success: this.successCount,
        error: this.errorCount
      });
      this.lastCheck = now;
    },

    fillPrefwebs() {
      let remaining = this.urls.length;

      this.urls.forEach(async (url, index) => {
        const prefweb = { ...this.prefwebTemplate, history: [] };
        prefweb.url = url;
        prefweb.name = this.aplicacionFromUrl(url);

        try {
          const response = await fetchWithTimeout(prefweb.url);
          if (response.ok) {
            prefweb.healthy = 'Success';
            prefweb.color = 'green';
            this.successCount++;
          } else {
            prefweb.healthy = 'Error';
            prefweb.errordetail = `HTTP ${response.status}`;
            prefweb.color = 'red';
            this.errorCount++;
            prefweb.failtime = new Date().toLocaleString();
          }
        } catch (error) {
          prefweb.healthy = 'Error';
          prefweb.errordetail = error.message;
          prefweb.color = 'red';
          this.errorCount++;
          prefweb.failtime = new Date().toLocaleString();
        }

        setTimeout(() => {
          this.prefwebs.push(prefweb);
          prefweb.animate = true;
          if (prefweb.healthy === 'Error') {
            emitter.emit('new-notifications', this.getFailedNotifications());
          }
          remaining--;
          if (remaining === 0) this.recordHistory();
        }, index * this.animationDelay);
      });
    },

    async obtenerStatus() {
      try {
        const exitos = [];
        const errores = [];

        await Promise.all(
          this.prefwebs.map(async prefweb => {
            try {
              const response = await fetchWithTimeout(prefweb.url);
              if (response.ok) {
                if (prefweb.healthy === 'Error') {
                  prefweb.history.push({
                    recoveredTime: new Date().toLocaleString(),
                    previousStatus: prefweb.previousStatus
                  });
                  prefweb.showSuccessNotification = true;
                }
                prefweb.healthy = 'Success';
                prefweb.color = 'green';
                exitos.push(prefweb);
              } else {
                prefweb.healthy = 'Error';
                prefweb.color = 'red';
                errores.push(prefweb);
              }
            } catch {
              prefweb.healthy = 'Error';
              prefweb.color = 'red';
              errores.push(prefweb);
            }
            prefweb.previousStatus = prefweb.healthy;
          })
        );

        errores.sort((a, b) => a.name.localeCompare(b.name));
        exitos.sort((a, b) => a.name.localeCompare(b.name));
        this.prefwebs = errores.concat(exitos);

        this.prefwebs.forEach((prefweb, i) => {
          setTimeout(() => { prefweb.animate = true; }, i * this.animationDelay);
        });

        this.errorCount = errores.length;
        this.successCount = exitos.length;

        this.recordHistory();
        emitter.emit('new-notifications', this.getFailedNotifications());
      } catch (error) {
        console.error('Error refreshing status:', error);
      }
    }
  }
};
</script>

<style scoped>
.dashboard-wrap {
  padding: 0.5rem 0.75rem;
}

.pref-col {
  padding-left: 0.5rem;
  padding-right: 0.5rem;
}
</style>
