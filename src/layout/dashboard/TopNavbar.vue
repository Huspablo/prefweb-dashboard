<template>
  <nav class="navbar navbar-expand-lg navbar-absolute"
       :class="{ 'bg-white': showMenu, 'navbar-transparent': !showMenu }">
    <div class="container-fluid">
      <div class="navbar-wrapper">
        <div class="navbar-toggle d-inline" :class="{ toggled: $sidebar.showSidebar }">
          <button type="button" class="navbar-toggler" aria-label="Navbar toggle button" @click="toggleSidebar">
            <span class="navbar-toggler-bar bar1"></span>
            <span class="navbar-toggler-bar bar2"></span>
            <span class="navbar-toggler-bar bar3"></span>
          </button>
        </div>
        <a class="navbar-brand" href="#pablo">{{ routeName }}</a>
      </div>
      <button class="navbar-toggler" type="button" @click="toggleMenu"
        aria-controls="navigation-index" aria-label="Toggle navigation">
        <span class="navbar-toggler-bar navbar-kebab"></span>
        <span class="navbar-toggler-bar navbar-kebab"></span>
        <span class="navbar-toggler-bar navbar-kebab"></span>
      </button>

      <Transition name="collapse">
        <div class="collapse navbar-collapse show" v-show="showMenu">
          <ul class="navbar-nav" :class="$rtl.isRTL ? 'mr-auto' : 'ml-auto'">
            <div class="search-bar input-group" @click="searchModalVisible = true">
              <button class="btn btn-link" id="search-button">
                <i class="tim-icons icon-zoom-split"></i>
              </button>
            </div>
            <modal v-model:show="searchModalVisible" class="modal-search" id="searchModal"
              :centered="false" :show-close="true">
              <template v-slot:header>
                <input v-model="searchQuery" type="text" class="form-control"
                  id="inlineFormInputGroup" placeholder="SEARCH">
              </template>
            </modal>
            <notificationsdropdown @click="toggleNotificationsList"
              :hasNotifications="notifications.length > 0"></notificationsdropdown>
            <notificationslist v-if="showNotificationsList" :notifications="notifications"
              @close="closeNotificationsList"></notificationslist>
            <base-dropdown tag="li" title-tag="a" class="nav-item" menu-classes="dropdown-navbar">
              <template v-slot:title>
                <div class="photo">
                  <img src="/img/FotouserPablo.jpg" alt="User">
                </div>
                <b class="caret d-none d-lg-block d-xl-block"></b>
                <p class="d-lg-none">Log out</p>
              </template>
              <li class="nav-link">
                <a href="#" class="nav-item dropdown-item">Profile</a>
              </li>
              <li class="nav-link">
                <a href="#" class="nav-item dropdown-item">Settings</a>
              </li>
              <div class="dropdown-divider"></div>
              <li class="nav-link">
                <a href="#" class="nav-item dropdown-item">Log out</a>
              </li>
            </base-dropdown>
          </ul>
        </div>
      </Transition>
    </div>
  </nav>
</template>

<script>
import Modal from '@/components/Modal.vue';
import notificationsdropdown from '@/components/NotificationsDropdown.vue';
import notificationslist from '@/components/NotificationsList.vue';
import { emitter } from '@/eventBus';

export default {
  components: {
    Modal,
    notificationsdropdown,
    notificationslist
  },
  computed: {
    routeName() {
      const { name } = this.$route;
      return this.capitalizeFirstLetter(name);
    }
  },
  data() {
    return {
      activeNotifications: false,
      showMenu: false,
      searchModalVisible: false,
      searchQuery: '',
      showNotificationsList: false,
      notifications: []
    };
  },
  created() {
    emitter.on('new-notifications', this.handleNewNotifications);
  },
  unmounted() {
    emitter.off('new-notifications', this.handleNewNotifications);
  },
  methods: {
    capitalizeFirstLetter(string) {
      return string.charAt(0).toUpperCase() + string.slice(1);
    },
    toggleSidebar() {
      this.$sidebar.displaySidebar(!this.$sidebar.showSidebar);
    },
    hideSidebar() {
      this.$sidebar.displaySidebar(false);
    },
    toggleMenu() {
      this.showMenu = !this.showMenu;
    },
    handleNewNotifications(notifications) {
      this.notifications = notifications;
    },
    toggleNotificationsList() {
      this.showNotificationsList = !this.showNotificationsList;
    },
    closeNotificationsList() {
      this.showNotificationsList = false;
    }
  }
};
</script>

<style scoped>
.collapse-enter-active,
.collapse-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.collapse-enter-from,
.collapse-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
