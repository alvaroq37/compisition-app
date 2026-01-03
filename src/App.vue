<script setup lang="ts">
import { RouterView } from 'vue-router'
import NavBar from '@/shared/views/components/NavBar.vue'
import { routerLinks } from '@/router/list-route'
</script>

<template>
  <header>
    <NavBar title="PokémonApp" :links="routerLinks" is-secondary />
  </header>
  <RouterView />
</template>

<style scoped>
header {
  line-height: 1.5;
  max-height: 100vh;
}
</style>
