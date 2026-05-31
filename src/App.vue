<template>
  <div>
    <notifications></notifications>
    <router-view :key="$route.fullPath"></router-view>
  </div>
</template>

<script>
export default {
  methods: {
    disableRTL() {
      if (!this.$rtl.isRTL) {
        this.$rtl.disableRTL();
      }
    },
    toggleNavOpen() {
      document.querySelector('html').classList.toggle('nav-open');
    }
  },
  mounted() {
    this.$watch(() => this.$route, this.disableRTL, { immediate: true });
    this.$watch(() => this.$sidebar.showSidebar, this.toggleNavOpen);
  }
};
</script>

<style lang="scss"></style>
