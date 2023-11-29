<template>
    <div>
        <h3 class="mb-2">Percentages <i class="mx-2 tim-icons icon-chart-pie-36 green-icon"></i></h3>
        <p>Number of Prefwebs: {{ errorCount + successCount }}</p>
        <div class="canvas-div">
            <canvas ref="chartCanvas"></canvas>
        </div>
    </div>
</template>

<script>
import { Chart } from 'chart.js';
import 'chartjs-plugin-labels';

export default {
    props: ['errorCount', 'successCount'],
    watch: {
        errorCount: 'updateChart',
        successCount: 'updateChart'
    },

    mounted() {
        this.renderChart();
        window.addEventListener('resize', this.renderChart);
    },

    beforeDestroy() {
        window.removeEventListener('resize', this.renderChart);
    },

    methods: {
        colorCharts() {
            const ctx = this.$refs.chartCanvas.getContext('2d');
            const gradient_success = ctx.createLinearGradient(0, 0, 0, 1500);
            const gradient_error = ctx.createLinearGradient(0, 0, 0, 900);
            gradient_success.addColorStop(0, '#37c786');
            gradient_success.addColorStop(1, '#26ff4f');
            gradient_error.addColorStop(0, '#ff2e00');
            gradient_error.addColorStop(1, '#ff4800');

            return { gradient_success, gradient_error };
        },

        instanceChart() {
            const ctx = this.$refs.chartCanvas.getContext('2d');
            const { gradient_success, gradient_error } = this.colorCharts();
            this.chartInstance = new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: ['Success', 'Error'],
                    datasets: [
                        {
                            data: [this.successCount, this.errorCount],
                            backgroundColor: [gradient_success, gradient_error],
                            borderWidth: 0,
                        }
                    ]
                },
                options: {
                    responsive: true,
                    events: ['click'],
                    maintainAspectRatio: false,
                    interaction: {
                        mode: 'index',
                        intersect: false,
                    },
                    legend: {
                        position: 'bottom',
                        align: 'end',
                        labels: {
                            fontColor: '#fff',
                            fontSize: 18,
                            fontFamily: '"Poppins"',
                        }
                    },
                    plugins: {
                        labels: {
                            render: 'percentage',
                            position: 'inside',
                            fontSize: 24,
                            fontStyle: 'bold',
                            fontColor: '#000',
                            fontFamily: '"Poppins"',
                        }
                    },
                    tooltips: {
                        enabled: false
                    },
                    hover: {
                        mode: null
                    }
                }
            });

            return this.chartInstance;
        },

        renderChart() {
            this.instanceChart();
        },
        
        updateChart() {
            if (this.chartInstance) {
                this.chartInstance.data.datasets[0].data = [this.successCount, this.errorCount];
                this.chartInstance.update();
            } else {
                this.renderChart();
            }
        }
    }
};
</script>
