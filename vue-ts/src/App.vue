<script setup lang="ts">
import ErrorBoundary from './layout/ErrorBoundary.vue';
const isDevelop = import.meta.env.MODE === "development"
</script>

<template>
  <ErrorBoundary v-if="isDevelop">
    <router-view/>
  </ErrorBoundary>
  <router-view v-else/>
</template>
