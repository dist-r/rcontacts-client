<script setup lang="ts">
import { ref, onErrorCaptured } from 'vue'

const hasError = ref(false)
const errorMessage = ref('')

onErrorCaptured((err) => {
  hasError.value = true
  errorMessage.value = String(err)

  return false
})
</script>

<template>  
  <div v-if="hasError">
    <p class="text-4xl font-bold">Ooops.. Terjadi Kesalahan</p>
    <p class="text-gray-600">{{ errorMessage }}</p>
  </div>

  <slot v-else />
</template>