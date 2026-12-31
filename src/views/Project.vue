<script setup>
import { useRoute } from 'vue-router'
import { projects } from '@/content'
import { useSeo } from '@/seo'
import PageHead from '@/components/PageHead.vue'
import Photo from '@/components/Photo.vue'
import Partner from '@/components/Partner.vue'
import NotFound from './NotFound.vue'
const p = projects.find((x) => x.slug === useRoute().params.slug)
if (p) useSeo({ title: p.title, description: p.summary || p.title, path: `/projects/${p.slug}`, image: p.photo, crumbs: [['Projects', '/projects'], [p.title, `/projects/${p.slug}`]] })
</script>
<template>
  <NotFound v-if="!p" />
  <template v-else>
    <PageHead :title="p.title" :back="['Projects', '/projects']" />
    <section class="wrap band two">
      <div class="prose"><Photo v-if="p.photo" :img="p.photo" sizes="(min-width:900px) 60vw, 100vw" eager /><div v-html="p.body"></div></div>
      <dl class="facts">
        <div v-if="p.status"><dt>Status</dt><dd>{{ p.status }}</dd></div>
        <div v-if="p.year"><dt>Year</dt><dd>{{ p.year }}</dd></div>
        <div v-if="p.location"><dt>Location</dt><dd>{{ p.location }}</dd></div>
        <div v-if="p.category"><dt>Subject</dt><dd>{{ p.category }}</dd></div>
      </dl>
    </section>
    <Partner />
  </template>
</template>
