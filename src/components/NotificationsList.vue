<template>
  <div class="notification-list font-size-x-large">
    <div class="d-flex align-items-center" v-for="(notification, index) in notifications" :key="index">
      <p class="mb-2"><i class="icon-simple-remove tim-icons red-icon font-weight-bold mb-1"> </i> {{ notification.name
      }} ha producido un estado de error.</p>
    </div>
    <div class="" v-if="notifications.length === 0">
      <p>No hay notificaciones disponibles.</p>
    </div>
    <button class="close-button rounded cursor-pointer w-50 mt-3" @click="close">Cerrar</button>
  </div>
</template>
  
<script>
export default {
  props: {
    notifications: Array,
  },

  methods: {
    close() {
      this.$emit('close');
    },
  },
};
</script>