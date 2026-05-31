<template>
  <div class="sidebar" :data="backgroundColor">
    <div class="sidebar-wrapper" id="style-3">
      <div class="logo">
        <a href="https://www.preference.com/es/">
          <img class="p-2" src="./Preference_logo.svg" alt="Preference" />
        </a>
      </div>
      <slot></slot>
      <ul class="nav">
        <slot name="links">
          <sidebar-link
            v-for="(link, index) in sidebarLinks"
            :key="index"
            :to="link.path"
            :name="link.name"
            :icon="link.icon"
          />
        </slot>
      </ul>
    </div>
  </div>
</template>

<script>
import SidebarLink from './SidebarLink.vue';

export default {
  components: { SidebarLink },
  props: {
    title: { type: String, default: 'Preference S.L' },
    backgroundColor: { type: String, default: 'vue' },
    activeColor: {
      type: String,
      default: 'success',
      validator: value => ['primary', 'info', 'success', 'warning', 'danger'].includes(value)
    },
    sidebarLinks: { type: Array, default: () => [] },
    autoClose: { type: Boolean, default: true }
  },
  provide() {
    return {
      autoClose: this.autoClose,
      addLink: this.addLink,
      removeLink: this.removeLink
    };
  },
  data() {
    return {
      links: [],
      activeLinkIndex: 0
    };
  },
  methods: {
    addLink(link) {
      this.links.push(link);
    },
    removeLink(link) {
      const index = this.links.indexOf(link);
      if (index > -1) this.links.splice(index, 1);
    },
    findActiveLink() {
      this.links.forEach((link, index) => {
        if (link.isActive()) {
          this.activeLinkIndex = index;
        }
      });
    }
  },
  mounted() {
    this.$watch(() => this.$route, this.findActiveLink, { immediate: true });
  }
};
</script>
