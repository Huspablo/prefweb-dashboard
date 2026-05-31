<template>
  <div>
    <h3 class="mb-2">
      Percentages
      <i class="mx-2 tim-icons icon-chart-pie-36 green-icon"></i>
    </h3>
    <p>Number of Prefwebs: {{ total }}</p>
    <div class="canvas-div">
      <canvas ref="chartCanvas"></canvas>
    </div>
  </div>
</template>

<script>
import {
  Chart,
  ArcElement,
  DoughnutController,
  Legend,
  Tooltip
} from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';

Chart.register(ArcElement, DoughnutController, Legend, Tooltip, ChartDataLabels);

export default {
  props: {
    errorCount: { type: Number, default: 0 },
    successCount: { type: Number, default: 0 }
  },
  data() {
    return { chartInstance: null };
  },
  computed: {
    total() {
      return this.errorCount + this.successCount;
    }
  },
  watch: {
    errorCount: 'rebuildChart',
    successCount: 'rebuildChart'
  },
  mounted() {
    this.rebuildChart();
    window.addEventListener('resize', this.rebuildChart);
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.rebuildChart);
    this.destroyChart();
  },
  methods: {
    destroyChart() {
      if (this.chartInstance) {
        this.chartInstance.destroy();
        this.chartInstance = null;
      }
    },
    rebuildChart() {
      if (!this.$refs.chartCanvas) return;

      this.destroyChart();

      const ctx = this.$refs.chartCanvas.getContext('2d');

      const gSuccess = ctx.createLinearGradient(0, 0, 0, 300);
      gSuccess.addColorStop(0, '#37c786');
      gSuccess.addColorStop(1, '#26ff4f');

      const gError = ctx.createLinearGradient(0, 0, 0, 300);
      gError.addColorStop(0, '#ff2e00');
      gError.addColorStop(1, '#ff4800');

      const hasData = this.total > 0;

      this.chartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Success', 'Error'],
          datasets: [{
            data: hasData ? [this.successCount, this.errorCount] : [1, 0],
            backgroundColor: hasData ? [gSuccess, gError] : ['#555', '#555'],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: { duration: 400 },
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                color: '#fff',
                font: { size: 14, family: 'Poppins' },
                padding: 16
              }
            },
            tooltip: { enabled: false },
            datalabels: {
              display: hasData,
              color: '#fff',
              font: { size: 18, weight: 'bold', family: 'Poppins' },
              formatter(value, ctx) {
                const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
                if (!total) return '';
                return Math.round((value / total) * 100) + '%';
              }
            }
          }
        }
      });
    }
  }
};
</script>

