<template>
  <div class="notifications">
    <TransitionGroup name="list">
      <notification
        v-for="notification in notifications"
        v-bind="notification"
        :clickHandler="notification.onClick"
        :key="notification.timestamp.getTime()"
        @close="removeNotification"
      />
    </TransitionGroup>
  </div>
</template>

<script>
import Notification from './Notification.vue';

export default {
  components: { Notification },
  props: {
    transitionName: { type: String, default: 'list' },
    overlap: { type: Boolean, default: false }
  },
  data() {
    return {
      notifications: this.$notifications.state
    };
  },
  created() {
    this.$notifications.settings.overlap = this.overlap;
  },
  watch: {
    overlap(newVal) {
      this.$notifications.settings.overlap = newVal;
    }
  },
  methods: {
    removeNotification(timestamp) {
      this.$notifications.removeNotification(timestamp);
    }
  }
};
</script>

<style lang="scss">
.notifications {
  .list-move {
    transition: transform 0.3s, opacity 0.4s;
  }
  .list-enter-active {
    transition: transform 0.2s ease-in, opacity 0.4s ease-in;
  }
  .list-leave-active {
    transition: transform 1s ease-out, opacity 0.4s ease-out;
  }
  .list-enter-from {
    opacity: 0;
    transform: scale(1.1);
  }
  .list-leave-to {
    opacity: 0;
    transform: scale(1.2, 0.7);
  }
}
</style>
