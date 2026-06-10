<script setup lang="ts">
const { data: pokemons } = await useFetch('/api/pokemon')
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