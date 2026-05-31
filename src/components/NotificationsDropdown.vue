<template>
  <div class="d-flex align-items-center" @click="$emit('click')">
    <i
      class="icon-font-20 text-white tim-icons icon-alert-circle-exc cursor-pointer"
      :class="{ 'text-red': hasNotifications }"
    ></i>
  </div>
</template>

<script>
export default {
  props: {
    hasNotifications: { type: Boolean, default: false }
  },
  emits: ['click']
};
</script>
