<script setup>
import { site, programmes, phones, digits } from '@/content'
const social = [['Facebook', site.facebook], ['LinkedIn', site.linkedin], ['X', site.x], ['Instagram', site.instagram]].filter(([, url]) => url)
</script>
<template>
  <footer class="foot">
    <div class="wrap foot-grid">
      <div>
        <p class="foot-name">{{ site.fullName }}</p>
        <p>{{ site.registration }}</p>
        <ul v-if="social.length" class="plain foot-social"><li v-for="[name, url] in social" :key="name"><a :href="url">{{ name }}</a></li></ul>
      </div>
      <nav aria-label="Programmes">
        <h2>Programmes</h2>
        <ul class="plain"><li v-for="p in programmes" :key="p.slug"><router-link :to="`/programmes/${p.slug}`">{{ p.title }}</router-link></li></ul>
      </nav>
      <div>
        <h2>Contact</h2>
        <address>
          {{ site.address }}<br />
          <template v-for="n in phones" :key="n"><a :href="`tel:+${digits(n)}`">{{ n }}</a><br /></template>
          <a :href="`mailto:${site.email}`">{{ site.email }}</a>
        </address>
      </div>
    </div>
  </footer>
</template>
