<template>
  <div>
    <div class="row">
      <div class="mx-4 col-2 mt-2 prefstatus">
        <prefstatus :listaPrefwebs="prefwebs"></prefstatus>
      </div>
      <div class="col">
        <div class="row mb-4">
          <div class="col mx-4 mt-2 prefgraph">
            <prefgraph :errorCount="errorCount" :successCount="successCount"></prefgraph>
          </div>
          <div class="col mx-4 mt-2 prefdata">
            <prefdata></prefdata>
          </div>
        </div>
        <div class="row">
          <div class="col mx-4 mt-4 prefnotifications">
            <prefnotifications :prefwebs="prefwebs"></prefnotifications>
          </div>
        </div>
      </div>
    </div>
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
import prefnotifications from '@/components/Cards/PrefNotifications';
import prefdata from '@/components/Cards/PrefData';
import notificationsdropdown from '@/components/NotificationsDropdown';
import notificationslist from '@/components/NotificationsList';
//import datadash from '../accesoBD';

export default {
  components: {
    LineChart,
    BarChart,
    TaskList,
    UserTable,
    prefstatus,
    prefstatusbtn,
    prefgraph,
    prefnotifications,
    prefdata,
    notificationsdropdown,
    notificationslist
  },

  // Aqui van los datos para los dashboards (Sobre todo para el primero)
  data() {
    return {
      urls: ["https://www.prefweb.com/Regicarp/PrefWeb/", "https://pc-psegarra.prefnet.net/PrefWeb/", "https://www.prefweb.com/Solven/PrefWeb/", "https://www.prefweb.com/EGE/PrefWeb/", "https://www.prefweb.com/Windoor/PrefWeb/", "https://www.prefweb.com/Aradas/PrefWeb/", "https://www.prefweb.com/ePrefAnicolor/PrefWeb/", "https://www.prefweb.com/Diquigiovanni/PrefWeb/", "https://www.prefweb.com/ePrefDVP/PrefWeb/", "https://www.prefweb.com/Global/PrefWeb/", "https://www.prefweb.com/Incerco/PrefWeb/", "https://www.prefweb.com/VicenteVila/PrefWeb/", "https://www.prefweb.com/Cesur/PrefWeb/", "https://www.prefweb.com/Brisa/PrefWeb/", "https://www.prefweb.com/Fenestra/PrefWeb/", "https://www.prefweb.com/FinestraItalia/PrefWeb/", "https://www.prefweb.com/ePrefMetalBrasil/PrefWeb/", "https://www.prefweb.com/Alueurope/PrefWeb/", "https://www.prefweb.com/AllWeather/PrefWeb/", "https://www.prefweb.com/Perfil10/PrefWeb/", "https://www.prefweb.com/Ampuero/PrefWeb/", "https://www.prefweb.com/HSF/PrefWeb/", "https://www.prefweb.com/Ideal/PrefWeb/", "https://www.prefweb.com/RotoiAluvision/PrefWeb/", "https://www.prefweb.com/Alsaplas/PrefWeb/", "https://www.prefweb.com/Hoco/PrefWeb/", "https://www.prefweb.com/SistemasRQ/PrefWeb/", "https://www.prefweb.com/ePrefExtrugasa/PrefWeb/", "https://www.prefweb.com/Cibic/PrefWeb/", "https://www.prefweb.com/Construal/PrefWeb/", "https://www.prefweb.com/Sumum/PrefWeb/", "https://www.prefweb.com/SumumSur/PrefWeb/", "https://www.prefweb.com/MisVentanas/PrefWeb/", "https://www.prefweb.com/PersianasGarraf/PrefWeb/", "https://www.prefweb.com/Vetelsa/PrefWeb/", "https://www.prefweb.com/Buchplast/PrefWeb/", "https://www.prefweb.com/Valehi/PrefWeb/", "https://www.prefweb.com/LeroyGrupoMJ/PrefWeb/", "https://www.prefweb.com/CMPerfiles/PrefWeb/", "https://www.prefweb.com/Venluz/PrefWeb/", "https://www.prefweb.com/Catersa/PrefWeb/", "https://www.prefweb.com/IndustriasTorres/PrefWeb/", "https://www.prefweb.com/PanelDesign/PrefWeb/", "https://www.prefweb.com/Lumvi/PrefWeb/", "https://www.prefweb.com/Inrialsa/PrefWeb/", "https://www.prefweb.com/LeroyPVCMadrid/PrefWeb/", "https://www.prefweb.com/ePrefVidriocar/PrefWeb/", "https://www.prefweb.com/CAAP/PrefWeb/", "https://www.prefweb.com/Baltic/PrefWeb/", "https://www.prefweb.com/IdealHolz/PrefWeb/", "https://www.prefweb.com/ePrefAlugom/PrefWeb/", "https://www.prefweb.com/NazanAluminium/PrefWeb/", "https://www.prefweb.com/CidadePVC/PrefWeb/", "https://www.prefweb.com/ePrefExlabesa/PrefWeb/", "https://www.prefweb.com/SecoPVC/PrefWeb/", "https://www.prefweb.com/Aludoors/PrefWeb/", "https://www.prefweb.com/NazanDoors/PrefWeb/", "https://www.prefweb.com/ePrefStrugal/PrefWeb/", "https://www.prefweb.com/WnD/PrefWeb/", "https://www.prefweb.com/ePrefExtrusionesMetalicas/PrefWeb/", "https://www.prefweb.com/Waku/PrefWeb/", "https://www.prefweb.com/Plasto/PrefWeb/", "https://www.prefweb.com/CuprumPlusProfesional/PrefWeb/", "https://www.prefweb.com/NazanPVC/PrefWeb/", "https://www.prefweb.com/Intelivent/PrefWeb/", "https://www.prefweb.com/Emergial/PrefWeb/", "https://www.prefweb.com/ePrefAlcar/PrefWeb/", "https://www.prefweb.com/SucroalSolven/PrefWeb/", "https://www.prefweb.com/ePrefWolff/PrefWeb/", "https://www.prefweb.com/Buch1900_Bauhaus/PrefWeb/", "https://www.prefweb.com/Bazze/PrefWeb/", "https://www.prefweb.com/Nurith/PrefWeb/", "https://www.prefweb.com/Venakal/PrefWeb/", "https://www.prefweb.com/SucroalBrico/PrefWeb/", "https://www.prefweb.com/KTK/PrefWeb/", "https://www.prefweb.com/Atlantic/PrefWeb/", "https://www.prefweb.com/Gradhermetic/PrefWeb/", "https://www.prefweb.com/Hicoa/PrefWeb/", "https://www.prefweb.com/ePrefBrasil/PrefWeb/", "https://www.prefweb.com/E3WS/PrefWeb/", "https://www.prefweb.com/ePrefRotoBrasil/PrefWeb/", "https://www.prefweb.com/ePrefRehauBrasil/PrefWeb/", "https://www.prefweb.com/Allwindows/PrefWeb/", "https://www.prefweb.com/ePrefAlzaga/PrefWeb/", "https://www.prefweb.com/ePrefDimexWinhouse/PrefWeb/", "https://www.prefweb.com/AdisaPVC/PrefWeb/", "https://www.prefweb.com/ePrefKommerlingBrasil/PrefWeb/", "https://www.prefweb.com/IWC/PrefWeb/", "https://www.prefweb.com/DEL/PrefWeb/", "https://www.prefweb.com/DSCaixilharia/PrefWeb/", "https://www.prefweb.com/Heroal/PrefWeb/", "https://www.prefweb.com/Klipervip/PrefWeb/", "https://www.prefweb.com/DemoFactoryPD/PrefWeb/", "https://www.prefweb.com/GCInfissi/PrefWeb/", "https://www.prefweb.com/ePrefHeroal/PrefWeb/", "https://www.prefweb.com/PVCProfilplast/PrefWeb/", "https://www.prefweb.com/AlucampValentia/PrefWeb/", "https://www.prefweb.com/Fossati/PrefWeb/", "https://www.prefweb.com/Waldenmaier/PrefWeb/", "https://www.prefweb.com/Beymetal/PrefWeb/", "https://www.prefweb.com/ePrefCortizo/PrefWeb/", "https://www.prefweb.com/Alunext/PrefWeb/", "https://www.prefweb.com/Hogarven/PrefWeb/"],
      prefwebStructure: {
        url: "",
        name: "",
        healthy: "not checked yet",
        color: "grey",
        failtime: "",
        errordetail: "",
        previousStatus: "",
        history: [],
        showSuccessNotification: false,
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
    setInterval(this.obtenerStatus, 30000);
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

    getFailedNotifications() {
      return this.prefwebs.filter(prefweb => prefweb.healthy === 'Error');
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
            prefweb.healthy = "Success";
            prefweb.color = "green";
            this.$set(this, 'successCount', this.successCount + 1);
            prefweb.failtime = "";
          } else {
            prefweb.healthy = "Error";
            prefweb.errordetail = `Error occurred while fetching status. Error code: ${response.status}`;
            prefweb.color = "red";
            this.$set(this, 'errorCount', this.errorCount + 1)
            prefweb.failtime = new Date().toLocaleString();
          }
        } catch (error) {
          prefweb.healthy = "Error";
          prefweb.errordetail = `Error occurred while fetching status: ${error.message}`;
          prefweb.color = "red";
          console.error('Error trying to obtain the status:', error);
          this.$set(this, 'errorCount', this.errorCount + 1)
          prefweb.failtime = new Date().toLocaleString();
        }

        setTimeout(() => {
          this.prefwebs.push(prefweb);
          // Animation
          prefweb.animate = true;
          this.$emit('prefweb-updated', prefweb);
          if (prefweb.healthy === 'Error') {
            this.$root.$emit('new-notifications', this.getFailedNotifications());
          }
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
              if (prefweb.healthy === 'Error') {
                prefweb.history.push({
                  recoveredTime: new Date().toLocaleString(),
                  previousStatus: prefweb.previousStatus,
                });
                prefweb.showSuccessNotification = true;
              }
              prefweb.healthy = "Success";
              prefweb.color = "green";
              exitos.push(prefweb);
              this.$emit('prefweb-updated', prefweb);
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
          prefweb.previousStatus = prefweb.healthy;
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
        console.error('Error to reach the status', error);
      }
    },

    openNewWindow(url) {
      const landing_url = url.replace('/', '');
      window.open(landing_url, '_blank');
    }
  }
};
</script>
