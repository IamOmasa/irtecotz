<script setup>
import { programmes } from '@/content'
import Photo from './Photo.vue'
</script>
<!-- The programmes drawn as an irrigated field: water runs down the main canal and between the plots. -->
<template>
  <ul class="plots plain">
    <li v-for="p in programmes" :key="p.slug">
      <router-link :to="`/programmes/${p.slug}`">
        <Photo v-if="p.photo" :img="{ ...p.photo, alt: '' }" sizes="(min-width:900px) 40vw, 100vw" />
        <span class="plot-text"><span class="plot-title">{{ p.title }}</span><span>{{ p.summary }}</span></span>
      </router-link>
    </li>
  </ul>
</template>
