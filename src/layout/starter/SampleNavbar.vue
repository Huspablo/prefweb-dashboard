<template>
  <nav class="navbar navbar-expand-lg navbar-absolute"
       :class="{ 'bg-white': showMenu, 'navbar-transparent': !showMenu }">
    <div class="container-fluid">
      <div class="navbar-wrapper">
        <div class="navbar-toggle d-inline" :class="{ toggled: $sidebar.showSidebar }">
          <button type="button" class="navbar-toggler" @click="toggleSidebar">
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
            <base-dropdown tag="li" :menu-on-right="!$rtl.isRTL" title-tag="a"
              class="nav-item" menu-classes="dropdown-navbar">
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

export default {
  components: { Modal },
  computed: {
    routeName() {
      return this.capitalizeFirstLetter(this.$route.name);
    }
  },
  data() {
    return {
      showMenu: false,
      searchModalVisible: false,
      searchQuery: ''
    };
  },
  methods: {
    capitalizeFirstLetter(s) {
      return s.charAt(0).toUpperCase() + s.slice(1);
    },
    toggleSidebar() {
      this.$sidebar.displaySidebar(!this.$sidebar.showSidebar);
    },
    toggleMenu() {
      this.showMenu = !this.showMenu;
    }
  }
};
</script>

<style scoped>
.collapse-enter-active, .collapse-leave-active { transition: opacity 0.2s ease; }
.collapse-enter-from, .collapse-leave-to { opacity: 0; }
</style>
