<script setup lang="ts">
import { ref } from 'vue'

const count = ref(10)
const increase = () => count.value++
</script>
<template>
  <div>
    <h1>Counter View: {{ count }}</h1>
    <button @click="increase">+1</button>
  </div>
</template>

<style scoped></style>
