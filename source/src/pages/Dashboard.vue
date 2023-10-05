<template>
  <div>
    <div class="row">
      <div class="mx-4 col-2 mt-2 prefstatus">
        <prefstatus :listaPrefwebs="prefwebs"></prefstatus>
      </div>
      <div class="mx-4 col-4 mt-2 prefgraph">
        <prefgraph :errorCount="errorCount" :successCount="successCount"></prefgraph>
      </div>
    </div>
    <!-- <div class="row">
      <div class="col-12">
        <card type="chart">
          <template slot="header">
            <div class="row">
              <div class="col-sm-6">
                <h5 class="card-category">{{ $t('dashboard.performance') }}</h5>
                <h2 class="card-title">{{ $t('dashboard.prefwebStatus') }}</h2>
              </div>
              <div class="col-sm-6">
                <div class="btn-group btn-group-toggle" data-toggle="buttons">
                  <label v-for="(option, index) in bigLineChartCategories" :key="option"
                    class="btn btn-sm btn-primary btn-simple" :class="{ active: bigLineChart.activeIndex === index }"
                    :id="index">
                    <input type="radio" @click="initBigChart(index)" name="options" autocomplete="off"
                      :checked="bigLineChart.activeIndex === index">
                    {{ option }}
                  </label>
                </div>
              </div>
            </div>
          </template>
          <div class="chart-area">
            <line-chart style="height: 100%" ref="bigChart" chart-id="big-line-chart" :chart-data="bigLineChart.chartData"
              :gradient-colors="bigLineChart.gradientColors" :gradient-stops="bigLineChart.gradientStops"
              :extra-options="bigLineChart.extraOptions">
            </line-chart>
          </div>
        </card>
      </div>
    </div>
    <div class="row">
      <div class="col-lg-4">
        <card type="chart">
          <template slot="header">
            <h5 class="card-category">{{ $t('dashboard.totalShipments') }}</h5>
            <h3 class="card-title"><i class="tim-icons icon-bell-55 text-primary "></i> 763,215</h3>
          </template>
          <div class="chart-area">
            <line-chart style="height: 100%" chart-id="purple-line-chart" :chart-data="purpleLineChart.chartData"
              :gradient-colors="purpleLineChart.gradientColors" :gradient-stops="purpleLineChart.gradientStops"
              :extra-options="purpleLineChart.extraOptions">
            </line-chart>
          </div>
        </card>
      </div>
      <div class="col-lg-4">
        <card type="chart">
          <template slot="header">
            <h5 class="card-category">{{ $t('dashboard.dailySales') }}</h5>
            <h3 class="card-title"><i class="tim-icons icon-delivery-fast text-info "></i> 3,500€</h3>
          </template>
          <div class="chart-area">
            <bar-chart style="height: 100%" chart-id="blue-bar-chart" :chart-data="blueBarChart.chartData"
              :gradient-stops="blueBarChart.gradientStops" :extra-options="blueBarChart.extraOptions">
            </bar-chart>
          </div>
        </card>
      </div>
      <div class="col-lg-4">
        <card type="chart">
          <template slot="header">
            <h5 class="card-category">{{ $t('dashboard.completedTasks') }}</h5>
            <h3 class="card-title"><i class="tim-icons icon-send text-success "></i> 12,100K</h3>
          </template>
          <div class="chart-area">
            <line-chart style="height: 100%" chart-id="green-line-chart" :chart-data="orangeLineChart.chartData"
              :gradient-stops="orangeLineChart.gradientStops" :extra-options="orangeLineChart.extraOptions">
            </line-chart>
          </div>
        </card>
      </div>
    </div>
    <div class="row">
      <div class="col-lg-6 col-md-12">
        <card type="tasks">
          <template slot="header">
            <h6 class="title d-inline">{{ $t('dashboard.tasks', { count: 5 }) }}</h6>
            <p class="card-category d-inline">{{ $t('dashboard.today') }}</p>
            <base-dropdown menu-on-right="" tag="div" title-classes="btn btn-link btn-icon" aria-label="Settings menu">
              <i slot="title" class="tim-icons icon-settings-gear-63"></i>
              <a class="dropdown-item" href="#pablo">{{ $t('dashboard.dropdown.action') }}</a>
              <a class="dropdown-item" href="#pablo">{{ $t('dashboard.dropdown.anotherAction') }}</a>
              <a class="dropdown-item" href="#pablo">{{ $t('dashboard.dropdown.somethingElse') }}</a>
            </base-dropdown>
          </template>
          <div class="table-full-width table-responsive">
            <task-list></task-list>
          </div>
        </card>
      </div>
      <div class="col-lg-6 col-md-12">
        <card class="card">
          <h4 slot="header" class="card-title">{{ $t('dashboard.simpleTable') }}</h4>
          <div class="table-responsive">
            <user-table></user-table>
          </div>
        </card>
      </div>
    </div> -->
  </div>
</template>
<script>
import LineChart from '@/components/Charts/LineChart';
import BarChart from '@/components/Charts/BarChart';
import * as chartConfigs from '@/components/Charts/config';
import TaskList from './Dashboard/TaskList';
import UserTable from './Dashboard/UserTable';
import config from '@/config';
import prefstatus from '@/components/Cards/PrefStatus';
import prefstatusbtn from '@/components/PrefStatusBtn';
import prefgraph from '@/components/Cards/PrefGraph';
//import datadash from '../accesoBD';

export default {
  components: {
    LineChart,
    BarChart,
    TaskList,
    UserTable,
    prefstatus,
    prefstatusbtn,
    prefgraph
  },

  // Aqui van los datos para los dashboards (Sobre todo para el primero)
  data() {
    return {
      urls: ["https://stg.prefweb.com/Regicarp/PrefWeb/api/health", "https://pc-psegarra.prefnet.net/PrefWeb/api/health", "https://stg.prefweb.com/Solven/PrefWeb/api/health", "https://stg.prefweb.com/EGE/PrefWeb/api/health", "https://stg.prefweb.com/Windoor/PrefWeb/api/health", "https://stg.prefweb.com/Aradas/PrefWeb/api/health", "https://stg.prefweb.com/ePrefAnicolor/PrefWeb/api/health", "https://stg.prefweb.com/Diquigiovanni/PrefWeb/api/health", "https://stg.prefweb.com/ePrefDVP/PrefWeb/api/health", "https://stg.prefweb.com/Global/PrefWeb/api/health", "https://stg.prefweb.com/Incerco/PrefWeb/api/health", "https://stg.prefweb.com/VicenteVila/PrefWeb/api/health", "https://stg.prefweb.com/Cesur/PrefWeb/api/health", "https://stg.prefweb.com/Brisa/PrefWeb/api/health", "https://stg.prefweb.com/Fenestra/PrefWeb/api/health", "https://stg.prefweb.com/FinestraItalia/PrefWeb/api/health", "https://stg.prefweb.com/ePrefMetalBrasil/PrefWeb/api/health", "https://stg.prefweb.com/Alueurope/PrefWeb/api/health", "https://stg.prefweb.com/AllWeather/PrefWeb/api/health", "https://stg.prefweb.com/Perfil10/PrefWeb/api/health", "https://stg.prefweb.com/Ampuero/PrefWeb/api/health", "https://stg.prefweb.com/HSF/PrefWeb/api/health", "https://stg.prefweb.com/Ideal/PrefWeb/api/health", "https://stg.prefweb.com/RotoiAluvision/PrefWeb/api/health", "https://stg.prefweb.com/Alsaplas/PrefWeb/api/health", "https://stg.prefweb.com/Hoco/PrefWeb/api/health", "https://stg.prefweb.com/SistemasRQ/PrefWeb/api/health", "https://stg.prefweb.com/ePrefExtrugasa/PrefWeb/api/health", "https://stg.prefweb.com/Cibic/PrefWeb/api/health", "https://stg.prefweb.com/Construal/PrefWeb/api/health", "https://stg.prefweb.com/Sumum/PrefWeb/api/health", "https://stg.prefweb.com/SumumSur/PrefWeb/api/health", "https://stg.prefweb.com/MisVentanas/PrefWeb/api/health", "https://stg.prefweb.com/PersianasGarraf/PrefWeb/api/health", "https://stg.prefweb.com/Vetelsa/PrefWeb/api/health", "https://stg.prefweb.com/Buchplast/PrefWeb/api/health", "https://stg.prefweb.com/Valehi/PrefWeb/api/health", "https://stg.prefweb.com/LeroyGrupoMJ/PrefWeb/api/health", "https://stg.prefweb.com/CMPerfiles/PrefWeb/api/health", "https://stg.prefweb.com/Venluz/PrefWeb/api/health", "https://stg.prefweb.com/Catersa/PrefWeb/api/health", "https://stg.prefweb.com/IndustriasTorres/PrefWeb/api/health", "https://stg.prefweb.com/PanelDesign/PrefWeb/api/health", "https://stg.prefweb.com/Lumvi/PrefWeb/api/health", "https://stg.prefweb.com/Inrialsa/PrefWeb/api/health", "https://stg.prefweb.com/LeroyPVCMadrid/PrefWeb/api/health", "https://stg.prefweb.com/ePrefVidriocar/PrefWeb/api/health", "https://stg.prefweb.com/CAAP/PrefWeb/api/health", "https://stg.prefweb.com/Baltic/PrefWeb/api/health", "https://stg.prefweb.com/IdealHolz/PrefWeb/api/health", "https://stg.prefweb.com/ePrefAlugom/PrefWeb/api/health", "https://stg.prefweb.com/NazanAluminium/PrefWeb/api/health", "https://stg.prefweb.com/CidadePVC/PrefWeb/api/health", "https://stg.prefweb.com/ePrefExlabesa/PrefWeb/api/health", "https://stg.prefweb.com/SecoPVC/PrefWeb/api/health", "https://stg.prefweb.com/Aludoors/PrefWeb/api/health", "https://stg.prefweb.com/NazanDoors/PrefWeb/api/health", "https://stg.prefweb.com/ePrefStrugal/PrefWeb/api/health", "https://stg.prefweb.com/WnD/PrefWeb/api/health", "https://stg.prefweb.com/ePrefExtrusionesMetalicas/PrefWeb/api/health", "https://stg.prefweb.com/Waku/PrefWeb/api/health", "https://stg.prefweb.com/Plasto/PrefWeb/api/health", "https://stg.prefweb.com/CuprumPlusProfesional/PrefWeb/api/health", "https://stg.prefweb.com/NazanPVC/PrefWeb/api/health", "https://stg.prefweb.com/Intelivent/PrefWeb/api/health", "https://stg.prefweb.com/Emergial/PrefWeb/api/health", "https://stg.prefweb.com/ePrefAlcar/PrefWeb/api/health", "https://stg.prefweb.com/SucroalSolven/PrefWeb/api/health", "https://stg.prefweb.com/ePrefWolff/PrefWeb/api/health", "https://stg.prefweb.com/Buch1900_Bauhaus/PrefWeb/api/health", "https://stg.prefweb.com/Bazze/PrefWeb/api/health", "https://stg.prefweb.com/Nurith/PrefWeb/api/health", "https://stg.prefweb.com/Venakal/PrefWeb/api/health", "https://stg.prefweb.com/SucroalBrico/PrefWeb/api/health", "https://stg.prefweb.com/ShineWindows/PrefWeb/api/health", "https://stg.prefweb.com/KTK/PrefWeb/api/health", "https://stg.prefweb.com/Atlantic/PrefWeb/api/health", "https://stg.prefweb.com/Gradhermetic/PrefWeb/api/health", "https://stg.prefweb.com/Hicoa/PrefWeb/api/health", "https://stg.prefweb.com/ePrefBrasil/PrefWeb/api/health", "https://stg.prefweb.com/E3WS/PrefWeb/api/health", "https://stg.prefweb.com/ePrefRotoBrasil/PrefWeb/api/health", "https://stg.prefweb.com/ePrefRehauBrasil/PrefWeb/api/health", "https://stg.prefweb.com/Allwindows/PrefWeb/api/health", "https://stg.prefweb.com/ePrefAlzaga/PrefWeb/api/health", "https://stg.prefweb.com/ePrefDimexWinhouse/PrefWeb/api/health", "https://stg.prefweb.com/AdisaPVC/PrefWeb/api/health", "https://stg.prefweb.com/ePrefKommerlingBrasil/PrefWeb/api/health", "https://stg.prefweb.com/IWC/PrefWeb/api/health", "https://stg.prefweb.com/DEL/PrefWeb/api/health", "https://stg.prefweb.com/DSCaixilharia/PrefWeb/api/health", "https://stg.prefweb.com/Heroal/PrefWeb/api/health", "https://stg.prefweb.com/Klipervip/PrefWeb/api/health", "https://stg.prefweb.com/DemoFactoryPD/PrefWeb/api/health", "https://stg.prefweb.com/GCInfissi/PrefWeb/api/health", "https://stg.prefweb.com/ePrefHeroal/PrefWeb/api/health", "https://stg.prefweb.com/PVCProfilplast/PrefWeb/api/health", "https://stg.prefweb.com/AlucampValentia/PrefWeb/api/health", "https://stg.prefweb.com/Fossati/PrefWeb/api/health", "https://stg.prefweb.com/Waldenmaier/PrefWeb/api/health", "https://stg.prefweb.com/Beymetal/PrefWeb/api/health", "https://stg.prefweb.com/ePrefCortizo/PrefWeb/api/health", "https://stg.prefweb.com/Alunext/PrefWeb/api/health", "https://stg.prefweb.com/Hogarven/PrefWeb/api/health"],
      prefwebStructure: {
        url: "",
        name: "",
        healthy: "not checked yet",
        color: "grey",
        animate: false
      },
      prefwebs: [],
      animationDelay: 100,
      errorCount: 0,
      successCount: 0
    }
  },
  created() {
    this.sortUrlsByName();
    // this.urls.reverse();
    this.fillPrefwebs();
    setInterval(this.obtenerStatus, 11000);
  },

  methods: {
    sortUrlsByName() {
      this.urls.sort((a, b) => {
        const appNameA = this.aplicacionFromUrl(a).toUpperCase();
        const appNameB = this.aplicacionFromUrl(b).toUpperCase();

        if (appNameA < appNameB) return -1;
        if (appNameA > appNameB) return 1;
        return 0;
      });
    },

    aplicacionFromUrl(url) {
      const parts = url.split('/');
      return parts[3];
    },

    fillPrefwebs() {
      this.urls.forEach(async (url, index) => {
        var prefweb = { ...this.prefwebStructure }; 
        prefweb.url = url;
        prefweb.name = this.aplicacionFromUrl(url);

        try {
          const response = await fetch(prefweb.url);

          if (response.ok) {
            prefweb.healthy = "Éxito";
            prefweb.color = "green";
            this.$set(this, 'successCount', this.successCount + 1);
          } else {
            prefweb.healthy = "Error";
            prefweb.color = "red";
            this.$set(this, 'errorCount', this.errorCount + 1)
          }
        } catch (error) {
          prefweb.healthy = "Error";
          prefweb.color = "red";
          console.error('Error al obtener status:', error);
          this.$set(this, 'errorCount', this.errorCount + 1)
        }

        setTimeout(() => {
          this.prefwebs.push(prefweb);
          // Animation
          prefweb.animate = true;
        }, index * this.animationDelay);
      });
    },


    async obtenerStatus() {
      try {
        const exitos = [];
        const errores = [];

        await Promise.all(this.prefwebs.map(async (prefweb) => {
          try {
            const response = await fetch(prefweb.url);
            if (response.ok) {
              prefweb.healthy = "Éxito";
              prefweb.color = "green";
              exitos.push(prefweb);
            } else {
              prefweb.healthy = "Error";
              prefweb.color = "red";
              errores.push(prefweb);
            }
          } catch (error) {
            prefweb.healthy = "Error";
            prefweb.color = "red";
            errores.push(prefweb);
          }
        }));

        errores.sort((a, b) => a.name.localeCompare(b.name));
        exitos.sort((a, b) => a.name.localeCompare(b.name));

        this.prefwebs = errores.concat(exitos);

        this.prefwebs.forEach((prefweb, index) => {
          setTimeout(() => {
            prefweb.animate = true;
          }, index * this.animationDelay);
        });

        this.$set(this, 'errorCount', errores.length);
        this.$set(this, 'successCount', exitos.length);
      } catch (error) {
        console.error('Error al obtener status:', error);
      }
    },

    openNewWindow(url) {
      const landing_url = url.replace('/api/health', '');
      window.open(landing_url, '_blank');
    }
  }
};
</script>
