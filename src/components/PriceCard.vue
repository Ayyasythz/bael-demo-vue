<script setup>
defineProps({ name: String, symbol: String, price: Number, change: Number });
</script>

<template>
  <article>
    <h2>{{ name }} <small>{{ symbol }}</small></h2>
    <strong>${{ price.toLocaleString() }}</strong>
    <p :class="change < 0 ? 'down' : 'up'">{{ change }}%</p>
  </article>
</template>

<style scoped>
article { background: #1a2130; border-radius: 8px; padding: 16px; }
.up { color: #4ade80; }
.down { color: #f87171; }
</style>
