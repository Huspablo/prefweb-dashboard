import { reactive } from 'vue';
import Notifications from './Notifications.vue';

const NotificationStore = reactive({
  state: [],
  settings: {
    overlap: false,
    verticalAlign: 'top',
    horizontalAlign: 'right',
    type: 'info',
    timeout: 5000,
    closeOnClick: true,
    showClose: true
  },
  setOptions(options) {
    Object.assign(NotificationStore.settings, options);
  },
  removeNotification(timestamp) {
    const index = NotificationStore.state.findIndex(n => n.timestamp === timestamp);
    if (index !== -1) NotificationStore.state.splice(index, 1);
  },
  addNotification(notification) {
    if (typeof notification === 'string') {
      notification = { message: notification };
    }
    notification.timestamp = new Date();
    notification.timestamp.setMilliseconds(
      notification.timestamp.getMilliseconds() + NotificationStore.state.length
    );
    notification = Object.assign({}, NotificationStore.settings, notification);
    NotificationStore.state.push(notification);
  },
  notify(notification) {
    if (Array.isArray(notification)) {
      notification.forEach(n => NotificationStore.addNotification(n));
    } else {
      NotificationStore.addNotification(notification);
    }
  }
});

const NotificationsPlugin = {
  install(app, options) {
    app.config.globalProperties.$notify = NotificationStore.notify.bind(NotificationStore);
    app.config.globalProperties.$notifications = NotificationStore;
    app.component('Notifications', Notifications);
    if (options) NotificationStore.setOptions(options);
  }
};

export default NotificationsPlugin;
