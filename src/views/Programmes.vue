<script setup>
import { useSeo } from '@/seo'
import PageHead from '@/components/PageHead.vue'
import Plots from '@/components/Plots.vue'
import Partner from '@/components/Partner.vue'
useSeo({ title: 'Programmes: water, soil, conservation and livelihoods', description: 'IRTECO’s five programmes in Tanzania: water management, agroecology and soil health, biodiversity, toxics-free communities, and youth and livelihoods.', path: '/programmes', crumbs: [['Programmes', '/programmes']] })
</script>
<template>
  <PageHead title="Programmes" text="Five areas of work that depend on each other, like plots fed by the same canal." />
  <section class="field alone"><Plots /></section>
  <Partner />
</template>
