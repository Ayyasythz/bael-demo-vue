<script setup>
import PriceCard from './components/PriceCard.vue';

const coins = [
  { name: 'Bitcoin', symbol: 'BTC', price: 64250, change: 2.4 },
  { name: 'Ethereum', symbol: 'ETH', price: 3180, change: -1.1 },
  { name: 'Solana', symbol: 'SOL', price: 148, change: 5.7 },
];
</script>

<template>
  <main>
    <h1>Crypto Dashboard</h1>
    <p>Task: add a search box and sort the coins by price.</p>
    <section><PriceCard v-for="c in coins" :key="c.symbol" v-bind="c" /></section>
  </main>
</template>

<style>
body { font-family: system-ui, sans-serif; background: #10141c; color: #e8ecf3; }
main { max-width: 720px; margin: 48px auto; }
section { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
</style>
