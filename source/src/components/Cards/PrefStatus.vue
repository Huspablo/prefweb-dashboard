<template>
  <div>
    <div class="d-flex justify-content-center mt-4">
      <img class="i-logo mr-3" src="@/assets/img/icon_preference.jpg" alt="">
      <h3>PrefWeb Status</h3>
    </div>
    <div class="prefstatuslist">
      <div class="m-3 align-items-baseline" v-for="(prefweb, index) in prefwebs" :key="index">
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
  name: "prefstatus",
  data() {
    return {
      urls: ["https://stg.prefweb.com/Regicarp/PrefWeb/api/health", "https://pc-psegarra.prefnet.net/PrefWeb/api/health", "https://stg.prefweb.com/Solven/PrefWeb/api/health", "https://stg.prefweb.com/EGE/PrefWeb/api/health", "https://stg.prefweb.com/Windoor/PrefWeb/api/health", "https://stg.prefweb.com/Aradas/PrefWeb/api/health", "https://stg.prefweb.com/ePrefAnicolor/PrefWeb/api/health", "https://stg.prefweb.com/Diquigiovanni/PrefWeb/api/health", "https://stg.prefweb.com/ePrefDVP/PrefWeb/api/health", "https://stg.prefweb.com/Global/PrefWeb/api/health", "https://stg.prefweb.com/Incerco/PrefWeb/api/health", "https://stg.prefweb.com/VicenteVila/PrefWeb/api/health", "https://stg.prefweb.com/Cesur/PrefWeb/api/health", "https://stg.prefweb.com/Brisa/PrefWeb/api/health", "https://stg.prefweb.com/Fenestra/PrefWeb/api/health", "https://stg.prefweb.com/FinestraItalia/PrefWeb/api/health", "https://stg.prefweb.com/ePrefMetalBrasil/PrefWeb/api/health", "https://stg.prefweb.com/Alueurope/PrefWeb/api/health", "https://stg.prefweb.com/AllWeather/PrefWeb/api/health", "https://stg.prefweb.com/Perfil10/PrefWeb/api/health", "https://stg.prefweb.com/Ampuero/PrefWeb/api/health", "https://stg.prefweb.com/HSF/PrefWeb/api/health", "https://stg.prefweb.com/Ideal/PrefWeb/api/health", "https://stg.prefweb.com/RotoiAluvision/PrefWeb/api/health", "https://stg.prefweb.com/Alsaplas/PrefWeb/api/health", "https://stg.prefweb.com/Hoco/PrefWeb/api/health", "https://stg.prefweb.com/SistemasRQ/PrefWeb/api/health", "https://stg.prefweb.com/ePrefExtrugasa/PrefWeb/api/health", "https://stg.prefweb.com/Cibic/PrefWeb/api/health", "https://stg.prefweb.com/Construal/PrefWeb/api/health", "https://stg.prefweb.com/Sumum/PrefWeb/api/health", "https://stg.prefweb.com/SumumSur/PrefWeb/api/health", "https://stg.prefweb.com/MisVentanas/PrefWeb/api/health", "https://stg.prefweb.com/PersianasGarraf/PrefWeb/api/health", "https://stg.prefweb.com/Vetelsa/PrefWeb/api/health", "https://stg.prefweb.com/Buchplast/PrefWeb/api/health", "https://stg.prefweb.com/Valehi/PrefWeb/api/health", "https://stg.prefweb.com/LeroyGrupoMJ/PrefWeb/api/health", "https://stg.prefweb.com/CMPerfiles/PrefWeb/api/health", "https://stg.prefweb.com/Venluz/PrefWeb/api/health", "https://stg.prefweb.com/Catersa/PrefWeb/api/health", "https://stg.prefweb.com/IndustriasTorres/PrefWeb/api/health", "https://stg.prefweb.com/PanelDesign/PrefWeb/api/health", "https://stg.prefweb.com/Lumvi/PrefWeb/api/health", "https://stg.prefweb.com/Inrialsa/PrefWeb/api/health", "https://stg.prefweb.com/LeroyPVCMadrid/PrefWeb/api/health", "https://stg.prefweb.com/ePrefVidriocar/PrefWeb/api/health", "https://stg.prefweb.com/CAAP/PrefWeb/api/health", "https://stg.prefweb.com/Baltic/PrefWeb/api/health", "https://stg.prefweb.com/IdealHolz/PrefWeb/api/health", "https://stg.prefweb.com/ePrefAlugom/PrefWeb/api/health", "https://stg.prefweb.com/NazanAluminium/PrefWeb/api/health", "https://stg.prefweb.com/CidadePVC/PrefWeb/api/health", "https://stg.prefweb.com/ePrefExlabesa/PrefWeb/api/health", "https://stg.prefweb.com/SecoPVC/PrefWeb/api/health", "https://stg.prefweb.com/Aludoors/PrefWeb/api/health", "https://stg.prefweb.com/NazanDoors/PrefWeb/api/health", "https://stg.prefweb.com/ePrefStrugal/PrefWeb/api/health", "https://stg.prefweb.com/WnD/PrefWeb/api/health", "https://stg.prefweb.com/ePrefExtrusionesMetalicas/PrefWeb/api/health", "https://stg.prefweb.com/Waku/PrefWeb/api/health", "https://stg.prefweb.com/Plasto/PrefWeb/api/health", "https://stg.prefweb.com/CuprumPlusProfesional/PrefWeb/api/health", "https://stg.prefweb.com/NazanPVC/PrefWeb/api/health", "https://stg.prefweb.com/Intelivent/PrefWeb/api/health", "https://stg.prefweb.com/Emergial/PrefWeb/api/health", "https://stg.prefweb.com/ePrefAlcar/PrefWeb/api/health", "https://stg.prefweb.com/SucroalSolven/PrefWeb/api/health", "https://stg.prefweb.com/ePrefWolff/PrefWeb/api/health", "https://stg.prefweb.com/Buch1900_Bauhaus/PrefWeb/api/health", "https://stg.prefweb.com/Bazze/PrefWeb/api/health", "https://stg.prefweb.com/Nurith/PrefWeb/api/health", "https://stg.prefweb.com/Venakal/PrefWeb/api/health", "https://stg.prefweb.com/SucroalBrico/PrefWeb/api/health", "https://stg.prefweb.com/ShineWindows/PrefWeb/api/health", "https://stg.prefweb.com/KTK/PrefWeb/api/health", "https://stg.prefweb.com/Atlantic/PrefWeb/api/health", "https://stg.prefweb.com/Gradhermetic/PrefWeb/api/health", "https://stg.prefweb.com/Hicoa/PrefWeb/api/health", "https://stg.prefweb.com/ePrefBrasil/PrefWeb/api/health", "https://stg.prefweb.com/E3WS/PrefWeb/api/health", "https://stg.prefweb.com/ePrefRotoBrasil/PrefWeb/api/health", "https://stg.prefweb.com/ePrefRehauBrasil/PrefWeb/api/health", "https://stg.prefweb.com/Allwindows/PrefWeb/api/health", "https://stg.prefweb.com/ePrefAlzaga/PrefWeb/api/health", "https://stg.prefweb.com/ePrefDimexWinhouse/PrefWeb/api/health", "https://stg.prefweb.com/AdisaPVC/PrefWeb/api/health", "https://stg.prefweb.com/ePrefKommerlingBrasil/PrefWeb/api/health", "https://stg.prefweb.com/IWC/PrefWeb/api/health", "https://stg.prefweb.com/DEL/PrefWeb/api/health", "https://stg.prefweb.com/DSCaixilharia/PrefWeb/api/health", "https://stg.prefweb.com/Heroal/PrefWeb/api/health", "https://stg.prefweb.com/Klipervip/PrefWeb/api/health", "https://stg.prefweb.com/DemoFactoryPD/PrefWeb/api/health", "https://stg.prefweb.com/GCInfissi/PrefWeb/api/health", "https://stg.prefweb.com/ePrefHeroal/PrefWeb/api/health", "https://stg.prefweb.com/PVCProfilplast/PrefWeb/api/health", "https://stg.prefweb.com/AlucampValentia/PrefWeb/api/health", "https://stg.prefweb.com/Fossati/PrefWeb/api/health", "https://stg.prefweb.com/Waldenmaier/PrefWeb/api/health", "https://stg.prefweb.com/Beymetal/PrefWeb/api/health", "https://stg.prefweb.com/ePrefCortizo/PrefWeb/api/health", "https://stg.prefweb.com/Alunext/PrefWeb/api/health", "https://stg.prefweb.com/Hogarven/PrefWeb/api/health"],
      prefwebs: [],
      animationDelay: 100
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
        var prefweb = {
          url: "",
          name: "",
          healthy: "",
          color: "grey",
          animate: false
        };

        prefweb.url = url;
        prefweb.name = this.aplicacionFromUrl(url);

        try {
          const response = await fetch(prefweb.url);

          if (response.ok) {
            prefweb.healthy = "Éxito";
            prefweb.color = "green";
          } else {
            prefweb.healthy = "Error";
            prefweb.color = "red";
          }
        } catch (error) {
          prefweb.healthy = "Error";
          prefweb.color = "red";
          console.error('Error al obtener status:', error);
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
