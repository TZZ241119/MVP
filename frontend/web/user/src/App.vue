<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import ArdotDefs from './components/ArdotDefs.vue'

const scale = ref(1)
const DESIGN_WIDTH = 1440
const DESIGN_HEIGHT = 1024

function updateScale() {
  scale.value = Math.min(1, window.innerWidth / DESIGN_WIDTH)
}

onMounted(() => {
  updateScale()
  window.addEventListener('resize', updateScale)
})

onBeforeUnmount(() => window.removeEventListener('resize', updateScale))
</script>

<template>
  <ArdotDefs />
  <div class="ardot-stage" :style="{ height: `${DESIGN_HEIGHT * scale}px` }">
    <div
      class="ardot-scaler"
      :style="{ transform: `scale(${scale})`, height: `${DESIGN_HEIGHT}px` }"
    >
      <router-view />
    </div>
  </div>
</template>
