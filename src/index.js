import NoScreenCapturePlugin from './NoScreenCapturePlugin.vue';

export default {
  install(app, options = {}) {
    app.component(options.name || 'NoScreenCapture', NoScreenCapturePlugin);
    app.directive('nsc-blur', {
      mounted(el) {
        const toggleBlur = () => {
          el.style.filter = document.hidden ? 'blur(10px)' : '';
        };
        document.addEventListener('visibilitychange', toggleBlur);
      },
      unmounted() {
        document.removeEventListener('visibilitychange', toggleBlur);
      }
    });
  }
};