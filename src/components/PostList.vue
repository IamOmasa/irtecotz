<script setup>
import { longDate } from '@/content'
import Photo from './Photo.vue'
defineProps({ items: Array })
</script>
<template>
  <ul class="posts plain">
    <li v-for="p in items" :key="p.slug">
      <Photo v-if="p.photo" :img="{ ...p.photo, alt: '' }" sizes="(min-width:700px) 50vw, 100vw" />
      <h3><router-link :to="`/news/${p.slug}`">{{ p.title }}</router-link></h3>
      <p v-if="p.excerpt">{{ p.excerpt }}</p>
      <p class="meta"><time :datetime="p.date">{{ longDate(p.date) }}</time></p>
    </li>
  </ul>
</template>
