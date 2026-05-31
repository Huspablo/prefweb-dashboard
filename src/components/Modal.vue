<template>
  <Transition name="slide-y-up">
    <div
      v-if="show"
      class="modal fade show d-block"
      :class="[{ 'modal-mini': type === 'mini' }]"
      @click.self="closeModal"
      tabindex="-1"
      role="dialog"
    >
      <div
        class="modal-dialog"
        :class="[{ 'modal-notice': type === 'notice' }, { 'modal-dialog-centered': centered }, modalClasses]"
      >
        <div class="modal-content" :class="[gradient ? `bg-gradient-${gradient}` : '', modalContentClasses]">
          <div class="modal-header" :class="[headerClasses]" v-if="$slots.header">
            <slot name="header"></slot>
            <slot name="close-button">
              <button
                v-if="showClose"
                type="button"
                class="close"
                @click="closeModal"
                aria-label="Close"
              >
                <i class="tim-icons icon-simple-remove"></i>
              </button>
            </slot>
          </div>
          <div v-if="$slots.default" class="modal-body" :class="bodyClasses">
            <slot></slot>
          </div>
          <div class="modal-footer" :class="footerClasses" v-if="$slots.footer">
            <slot name="footer"></slot>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script>
export default {
  name: 'modal',
  props: {
    show: Boolean,
    showClose: { type: Boolean, default: true },
    centered: { type: Boolean, default: true },
    type: {
      type: String,
      default: '',
      validator: value => ['', 'notice', 'mini'].includes(value)
    },
    modalClasses: [Object, String],
    modalContentClasses: [Object, String],
    gradient: String,
    headerClasses: [Object, String],
    bodyClasses: [Object, String],
    footerClasses: [Object, String]
  },
  emits: ['update:show', 'close'],
  methods: {
    closeModal() {
      this.$emit('update:show', false);
      this.$emit('close');
    }
  },
  watch: {
    show(val) {
      document.body.classList.toggle('modal-open', val);
    }
  }
};
</script>

<style>
.modal.show {
  background-color: rgba(0, 0, 0, 0.3);
}
.slide-y-up-enter-active,
.slide-y-up-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.slide-y-up-enter-from {
  opacity: 0;
  transform: translateY(-20px);
}
.slide-y-up-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
