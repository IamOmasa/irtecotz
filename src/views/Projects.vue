<script setup>
import { ref, computed } from 'vue'
import { projects } from '@/content'
import { useSeo } from '@/seo'
import PageHead from '@/components/PageHead.vue'
import ProjectList from '@/components/ProjectList.vue'
import Partner from '@/components/Partner.vue'
useSeo({ title: 'Projects in Tanzania', description: 'Projects IRTECO has carried out with communities and partners in Tanzania, from chemical safety research to youth campaigns and community support.', path: '/projects', crumbs: [['Projects', '/projects']] })
const cats = [...new Set(projects.map((p) => p.category).filter(Boolean))]
const cat = ref('')
const shown = computed(() => (cat.value ? projects.filter((p) => p.category === cat.value) : projects))
</script>
<template>
  <PageHead title="Projects" text="Work we have carried out with communities and partners." />
  <section class="wrap band">
    <div v-if="cats.length > 1" class="filter" role="group" aria-label="Filter projects by subject">
      <button type="button" :aria-pressed="!cat" @click="cat = ''">All</button>
      <button v-for="c in cats" :key="c" type="button" :aria-pressed="cat === c" @click="cat = c">{{ c }}</button>
    </div>
    <ProjectList :items="shown" />
  </section>
  <Partner />
</template>
