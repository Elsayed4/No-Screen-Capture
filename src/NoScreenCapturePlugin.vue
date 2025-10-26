<template>
  <div class="nsc-watermark" ref="wmRef">
    <slot />
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';

const wmRef = ref(null);
let animationFrame;

const driftWatermark = () => {
  if (wmRef.value) {
    const offset = (Date.now() / 60) % 300;
    wmRef.value.style.backgroundPosition = `${offset}px ${offset}px`;
  }
  animationFrame = requestAnimationFrame(driftWatermark);
};

onMounted(() => {
  driftWatermark();
});

onBeforeUnmount(() => {
  cancelAnimationFrame(animationFrame);
});
</script>

<style scoped>
.nsc-watermark {
  position: relative;
  background-image: repeating-linear-gradient(
    -45deg,
    rgba(0, 0, 0, 0.05) 0 1px,
    transparent 1px 20px
  );
  background-repeat: repeat;
  overflow: hidden;
}
</style>