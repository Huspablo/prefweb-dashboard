<template>
  <div>

    <!-- Header -->
    <h5 class="mb-3">
      Statistics
      <i class="mx-1 tim-icons icon-chart-bar-32 blue-icon"></i>
    </h5>

    <!-- KPI row -->
    <div class="row no-gutters mb-3">
      <div class="col-4 pr-1">
        <div class="stat-card">
          <div class="stat-value">{{ total }}</div>
          <div class="stat-label">Total</div>
        </div>
      </div>
      <div class="col-4 px-1">
        <div class="stat-card">
          <div class="stat-value" :style="{ color: uptimeColor }">{{ uptimePct }}%</div>
          <div class="stat-label">Uptime</div>
        </div>
      </div>
      <div class="col-4 pl-1">
        <div class="stat-card">
          <div class="stat-value" style="color:#ff4800">{{ errorCount }}</div>
          <div class="stat-label">Offline</div>
        </div>
      </div>
    </div>

    <!-- Status history line chart -->
    <p class="section-title">
      Status over time
      <span v-if="lastCheck" style="float:right; font-size:0.65rem; opacity:0.45; text-transform:none;">
        Last check {{ lastCheckLabel }}
      </span>
    </p>

    <div v-if="history.length > 1" class="stats-canvas-div">
      <canvas ref="historyCanvas"></canvas>
    </div>
    <div v-else class="stats-canvas-div d-flex align-items-center justify-content-center">
      <span style="opacity:0.35; font-size:0.8rem;">Waiting for first refresh cycle…</span>
    </div>

    <!-- Top affected services -->
    <template v-if="topFailing.length">
      <p class="section-title mt-2">Most affected services</p>
      <div class="top-failing-list">
        <div v-for="svc in topFailing" :key="svc.name" class="tf-item">
          <span style="min-width:90px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
            {{ svc.name }}
          </span>
          <div class="tf-bar-wrap">
            <div class="tf-bar" :style="{ width: svc.pct + '%' }"></div>
          </div>
          <span class="tf-count">{{ svc.incidents }} ×</span>
        </div>
      </div>
    </template>

    <template v-else-if="currentlyOffline.length">
      <p class="section-title mt-2">Currently offline</p>
      <div class="top-failing-list">
        <div v-for="svc in currentlyOffline" :key="svc.name" class="tf-item">
          <span style="min-width:90px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:#ff4800;">
            {{ svc.name }}
          </span>
          <span class="tf-count" style="opacity:0.5; min-width:auto;">{{ svc.failtime }}</span>
        </div>
      </div>
    </template>

  </div>
</template>

<script setup>
import { ref, computed, watch, onBeforeUnmount, nextTick } from 'vue';
import {
  Chart,
  LineElement, LineController,
  CategoryScale, LinearScale,
  PointElement, Filler,
  Tooltip, Legend
} from 'chart.js';

Chart.register(LineElement, LineController, CategoryScale, LinearScale, PointElement, Filler, Tooltip, Legend);

// ── Props ────────────────────────────────────────────────
const props = defineProps({
  prefwebs:  { type: Array,  required: true, default: () => [] },
  history:   { type: Array,  required: true, default: () => [] },
  lastCheck: { type: Date,   default: null }
});

// ── Template refs ────────────────────────────────────────
const historyCanvas = ref(null);
let chartInstance = null;

// ── Computed KPIs ────────────────────────────────────────
const total = computed(() => props.prefwebs.length);

const errorCount = computed(() =>
  props.prefwebs.filter(p => p.healthy === 'Error').length
);

const successCount = computed(() =>
  props.prefwebs.filter(p => p.healthy === 'Success').length
);

const uptimePct = computed(() => {
  if (!total.value) return '--';
  return ((successCount.value / total.value) * 100).toFixed(1);
});

const uptimeColor = computed(() => {
  const pct = parseFloat(uptimePct.value);
  if (isNaN(pct)) return '#fff';
  if (pct >= 95) return '#37c786';
  if (pct >= 80) return '#fd9827';
  return '#ff4800';
});

const lastCheckLabel = computed(() =>
  props.lastCheck
    ? props.lastCheck.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    : ''
);

const topFailing = computed(() => {
  const withIncidents = props.prefwebs
    .filter(p => p.history?.length > 0)
    .map(p => ({ name: p.name, incidents: p.history.length }))
    .sort((a, b) => b.incidents - a.incidents)
    .slice(0, 5);

  if (!withIncidents.length) return [];
  const max = withIncidents[0].incidents;
  return withIncidents.map(s => ({ ...s, pct: Math.round((s.incidents / max) * 100) }));
});

const currentlyOffline = computed(() =>
  props.prefwebs
    .filter(p => p.healthy === 'Error')
    .slice(0, 6)
    .map(p => ({ name: p.name, failtime: p.failtime }))
);

// ── Chart ────────────────────────────────────────────────
function destroyChart() {
  if (chartInstance) {
    chartInstance.destroy();
    chartInstance = null;
  }
}

function rebuildChart() {
  if (!historyCanvas.value) return;
  destroyChart();

  const ctx = historyCanvas.value.getContext('2d');

  chartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: props.history.map(h => h.time),
      datasets: [
        {
          label: 'Online',
          data: props.history.map(h => h.success),
          borderColor: '#37c786',
          backgroundColor: 'rgba(55,199,134,0.12)',
          fill: true,
          tension: 0.4,
          pointRadius: 3,
          pointHoverRadius: 5,
          pointBackgroundColor: '#37c786',
          borderWidth: 2
        },
        {
          label: 'Error',
          data: props.history.map(h => h.error),
          borderColor: '#ff4800',
          backgroundColor: 'rgba(255,72,0,0.10)',
          fill: true,
          tension: 0.4,
          pointRadius: 3,
          pointHoverRadius: 5,
          pointBackgroundColor: '#ff4800',
          borderWidth: 2
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 300 },
      interaction: { mode: 'index', intersect: false },
      scales: {
        x: {
          ticks: { color: 'rgba(255,255,255,0.55)', maxTicksLimit: 6, font: { size: 10, family: 'Poppins' } },
          grid:   { color: 'rgba(255,255,255,0.04)' },
          border: { color: 'rgba(255,255,255,0.1)' }
        },
        y: {
          beginAtZero: true,
          ticks: { color: 'rgba(255,255,255,0.55)', stepSize: 1, font: { size: 10, family: 'Poppins' } },
          grid:   { color: 'rgba(255,255,255,0.04)' },
          border: { color: 'rgba(255,255,255,0.1)' }
        }
      },
      plugins: {
        legend: {
          labels: {
            color: 'rgba(255,255,255,0.7)',
            font: { size: 11, family: 'Poppins' },
            boxWidth: 10,
            padding: 10
          }
        },
        tooltip: {
          backgroundColor: 'rgba(20,20,40,0.88)',
          titleColor: '#fff',
          bodyColor: 'rgba(255,255,255,0.8)',
          borderColor: 'rgba(255,255,255,0.1)',
          borderWidth: 1,
          padding: 8
        },
        datalabels: { display: false }
      }
    }
  });
}

watch(
  () => props.history,
  (newVal) => {
    if (newVal.length > 1) nextTick(rebuildChart);
  }
);

onBeforeUnmount(destroyChart);
</script>
