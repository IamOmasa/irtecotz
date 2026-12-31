<script setup>
import { useRoute } from 'vue-router'
import { posts, longDate, siteUrl } from '@/content'
import { useSeo } from '@/seo'
import PageHead from '@/components/PageHead.vue'
import Photo from '@/components/Photo.vue'
import Partner from '@/components/Partner.vue'
import NotFound from './NotFound.vue'
const p = posts.find((x) => x.slug === useRoute().params.slug)
const by = p && [p.author, longDate(p.date)].filter(Boolean).join(', ')
if (p) {
  const person = p.author && p.author !== 'IRTECO'
  useSeo({
    title: p.title, description: p.excerpt || p.title, path: `/news/${p.slug}`, image: p.photo, type: 'article', crumbs: [['News', '/news'], [p.title, `/news/${p.slug}`]],
    schema: [{ '@type': 'Article', headline: p.title, datePublished: p.date, dateModified: p.updatedAt || p.date, author: person ? { '@type': 'Person', name: p.author } : { '@id': `${siteUrl}/#organization` }, publisher: { '@id': `${siteUrl}/#organization` } }],
  })
}
</script>
<template>
  <NotFound v-if="!p" />
  <template v-else>
    <PageHead :title="p.title" :text="p.excerpt" :back="['News', '/news']"><p class="by">{{ by }}</p></PageHead>
    <article class="wrap band article"><Photo v-if="p.photo" :img="p.photo" sizes="(min-width:900px) 760px, 100vw" eager /><div class="prose" v-html="p.body"></div></article>
    <Partner />
  </template>
</template>
