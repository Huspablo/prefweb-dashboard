<template>
    <div class="text-center rounded mr-2 cursor-pointer box-animation fs-2"
         :class="{
           'status_color': true,
           'grey': prefweb.healthy === 'Not Tested',
           'green': prefweb.healthy === 'Éxito',
           'red': prefweb.healthy === 'Error',
           'animate-entry': prefweb.animate
         }"
         @click="openNewWindow(prefweb.url)">
      {{ aplicacionFromUrl(prefweb.url) }}
    </div>
  </template>
  
  <script>
  export default {
    props: ['prefweb'],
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