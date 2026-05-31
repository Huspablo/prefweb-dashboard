<template>
  <div
    class="text-center rounded cursor-pointer box-animation status_color"
    :class="statusClass"
    @click="openPrefWeb"
    :title="prefweb.name"
  >
    {{ prefweb.name }}
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  prefweb: {
    type: Object,
    required: true
  }
});

const statusClass = computed(() => ({
  grey:  props.prefweb.healthy !== 'Success' && props.prefweb.healthy !== 'Error',
  green: props.prefweb.healthy === 'Success',
  red:   props.prefweb.healthy === 'Error',
  'animate-entry': props.prefweb.animate
}));

function openPrefWeb() {
  window.open(props.prefweb.url, '_blank');
}
</script>
