<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="app-container">
    <RouterView />
  </div>
</template>

<style>
@import './assets/pixel-style.css';

.app-container {
  min-height: 100vh;
  width: 100%;
}
</style>
