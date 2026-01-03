<script setup lang="ts">
import NavBar from '@/shared/views/components/NavBar.vue'
import { RouterView } from 'vue-router'
import type { RouterLink } from '@/router/list-route'
import { pokemonRoute } from '../router'

const routeLinks: RouterLink[] =
  pokemonRoute.children?.map(({ name, path, props }) => {
    return {
      name: name?.toString() ?? '',
      path: path,
      title: (props as { title: string }).title,
    }
  }) || []
</script>
<template>
  <div>
    <NavBar :links="routeLinks" is-secondary />
    <!-- <Suspense> -->
    <RouterView />
    <!-- <template #fallback>Loading...</template>
    </Suspense> -->
  </div>
</template>
<style scoped></style>
