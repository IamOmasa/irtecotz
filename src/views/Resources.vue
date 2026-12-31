<script setup>
import { publications, posts, asset } from '@/content'
import { useSeo } from '@/seo'
import PageHead from '@/components/PageHead.vue'
import PostList from '@/components/PostList.vue'
useSeo({ title: 'Resources: reports and brochures', description: 'Download IRTECO’s brochure and read reports on chemicals, water and farming in Tanzania.', path: '/resources', crumbs: [['Resources', '/resources']] })
const guides = posts.filter((p) => /guide/i.test(p.category || ''))
</script>
<template>
  <PageHead title="Resources" text="Reports, brochures and guides you can read or download." />
  <section class="wrap band">
    <ul class="plain needs"><li v-for="p in publications" :key="p.title"><div><h2 class="h3"><a :href="asset(p.url)">{{ p.title }}</a></h2><p>{{ p.description }}</p></div><b>{{ p.year }}</b></li></ul>
  </section>
  <section v-if="guides.length" class="wrap band"><h2>Farming guides</h2><PostList :items="guides" /></section>
</template>
