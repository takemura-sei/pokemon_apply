<script setup lang="ts">
import { usePokemon } from '@/composables/usePokemon'

const { data: pokemons } = usePokemon()
console.log(pokemons.value)

</script>

<template>
  <main>
    <h1>ポケモン図鑑</h1>
    <ul>
      <li v-for="pokemon in pokemons" :key="pokemon.id">
        <img :src="pokemon.imageUrl" width="96" height="96">
        <p>No.{{ pokemon.id }} {{ pokemon.name }}</p>
        <p>{{ (pokemon.types as string[]).join(' / ') }}</p>
      </li>
    </ul>
  </main>
</template>