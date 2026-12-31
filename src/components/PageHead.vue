<script setup>
defineProps({ title: String, text: String, back: Array })
</script>
<template>
  <header class="page-head">
    <div class="wrap">
      <p v-if="back" class="back"><router-link :to="back[1]">{{ back[0] }}</router-link></p>
      <h1>{{ title }}</h1>
      <p v-if="text" class="lead">{{ text }}</p>
      <slot />
    </div>
  </header>
</template>
