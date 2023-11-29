<template>
    <div class="text-center rounded cursor-pointer box-animation fs-2"
         :class="{
           'status_color': true,
           'grey': prefweb.healthy === 'Not Tested',
           'green': prefweb.healthy === 'Success',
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