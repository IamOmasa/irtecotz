<script setup>
import { posts } from '@/content'
import { useSeo } from '@/seo'
import PageHead from '@/components/PageHead.vue'
import PostList from '@/components/PostList.vue'
useSeo({ title: 'News and farming guides', description: 'Reports, field updates and practical farming guides from IRTECO’s work with small-scale farmers in Tanzania.', path: '/news', crumbs: [['News', '/news']] })
</script>
<template>
  <PageHead title="News and farming guides" text="Reports, field updates and practical advice for farmers." />
  <section class="wrap band"><PostList :items="posts" /></section>
</template>
