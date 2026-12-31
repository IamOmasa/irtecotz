<script setup>
import { useRoute } from 'vue-router'
import { programmes, siteUrl } from '@/content'
import { useSeo } from '@/seo'
import PageHead from '@/components/PageHead.vue'
import Photo from '@/components/Photo.vue'
import Partner from '@/components/Partner.vue'
import NotFound from './NotFound.vue'
const p = programmes.find((x) => x.slug === useRoute().params.slug)
const others = programmes.filter((x) => x !== p)
if (p) useSeo({ title: `${p.title} in Tanzania`, description: p.summary, path: `/programmes/${p.slug}`, image: p.photo, crumbs: [['Programmes', '/programmes'], [p.title, `/programmes/${p.slug}`]], schema: [{ '@type': 'Service', name: p.title, description: p.summary, areaServed: 'Tanzania', provider: { '@id': `${siteUrl}/#organization` } }] })
</script>
<template>
  <NotFound v-if="!p" />
  <template v-else>
    <PageHead :title="p.title" :text="p.summary" :back="['Programmes', '/programmes']" />
    <Photo v-if="p.photo" class="wide-photo" :img="p.photo" eager />
    <section class="wrap band two">
      <div class="prose" v-html="p.body"></div>
      <aside v-if="p.activities?.length"><h2 class="h3">What we do</h2><ul class="furrows on-light"><li v-for="a in p.activities" :key="a">{{ a }}</li></ul></aside>
    </section>
    <nav class="wrap others" aria-label="Other programmes"><h2 class="h3">Other programmes</h2><ul class="plain"><li v-for="o in others" :key="o.slug"><router-link :to="`/programmes/${o.slug}`">{{ o.title }}</router-link></li></ul></nav>
    <Partner />
  </template>
</template>
