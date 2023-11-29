<template>
  <div class="d-flex align-items-center" @click="toggleNotificationsList">
    <i class="icon-font-20 text-white tim-icons icon-alert-circle-exc cursor-pointer"
      :class="{ 'text-red': hasErrorNotifications }"></i>
  </div>
</template>

<script>
export default {
  methods: {
    toggleNotificationsList() {
      this.$emit('click');
    },
    updateErrorStatus(hasErrorNotifications) {
      this.hasErrorNotifications = hasErrorNotifications;
    }
  },
  data() {
    return {
      hasErrorNotifications: false,
    }
  }
}
</script>
