<script setup lang="ts">
import type { Pokemon } from '../interfaces/pokemons'
import PokemonCard from './PokemonCard.vue'

interface Props {
  pokemons: Pokemon[]
}
defineProps<Props>()
</script>

<template>
  <div class="card-list">
    <PokemonCard v-for="pokemon of $props.pokemons" :key="pokemon.id" :pokemon="pokemon" />
  </div>
</template>

<style scoped>
.card-list {
  display: flex;
  flex-wrap: wrap;
  flex-direction: row;
}
</style>
