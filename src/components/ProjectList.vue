<script setup>
import Photo from './Photo.vue'
defineProps({ items: Array })
</script>
<template>
  <ul class="rows plain">
    <li v-for="p in items" :key="p.slug" :class="{ 'has-photo': p.photo }">
      <Photo v-if="p.photo" :img="{ ...p.photo, alt: '' }" sizes="(min-width:700px) 280px, 100vw" />
      <p class="row-side"><b>{{ p.year }}</b><span>{{ p.location }}</span></p>
      <div>
        <h3><router-link :to="`/projects/${p.slug}`">{{ p.title }}</router-link></h3>
        <p class="clamp">{{ p.summary }}</p>
        <p class="meta">{{ [p.category, p.status].filter(Boolean).join(', ') }}</p>
      </div>
    </li>
  </ul>
</template>
