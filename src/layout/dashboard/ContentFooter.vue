<template>
  <footer class="footer">
    <div class="container-fluid">
      <ul class="nav">
        <li class="nav-item">
          <a class="nav-link" href="https://www.preference.com/es/">
            Preference
          </a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="https://www.preference.com/es/about-us/">
            About us
          </a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="https://www.preference.com/es/quotation-and-selling-software/cloud-solutions/">
            Cloud Solutions
          </a>
        </li>
      </ul>
      <div class="copyright">
        © {{year}} made with <i class="tim-icons icon-heart-2"></i> by
        <a href="https://www.linkedin.com/in/pablo-segarra/" target="_blank" rel="noopener">Pablo Segarra</a>&nbsp;
      </div>
    </div>
  </footer>
</template>
<script>
  export default {
    data() {
      return {
        year: new Date().getFullYear()
      }
    }
  };
</script>
<style>
</style>
