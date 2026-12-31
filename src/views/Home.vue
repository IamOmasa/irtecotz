<script setup>
import { site, focus, projects, posts, networks, siteUrl, phones, digits } from '@/content'
import { useSeo } from '@/seo'
import Photo from '@/components/Photo.vue'
import Plots from '@/components/Plots.vue'
import ProjectList from '@/components/ProjectList.vue'
import PostList from '@/components/PostList.vue'
import Partner from '@/components/Partner.vue'
useSeo({
  title: 'IRTECO | Water, farming and conservation NGO in Tanzania',
  description: site.heroText, path: '/',
  schema: [
    { '@type': 'WebSite', name: site.name, url: siteUrl },
    {
      '@type': 'NGO', '@id': `${siteUrl}/#organization`, name: site.name, legalName: site.fullName, url: siteUrl, description: site.heroText,
      logo: `${siteUrl}/favicon.svg`, email: site.email, foundingDate: String(site.founded || '') || undefined, telephone: phones.map((n) => `+${digits(n)}`),
      address: { '@type': 'PostalAddress', streetAddress: site.address, addressLocality: 'Morogoro', addressCountry: 'TZ' },
      areaServed: { '@type': 'Country', name: 'Tanzania' },
      memberOf: networks.map((n) => ({ '@type': 'Organization', name: n.name, ...(n.website ? { url: n.website } : {}) })),
      sameAs: [site.facebook, site.linkedin, site.x, site.instagram].filter(Boolean),
    },
  ],
})
</script>
<template>
  <section class="hero">
    <div class="hero-text">
      <h1>{{ site.heroTitle }}</h1>
      <p>{{ site.heroText }}</p>
      <p class="actions"><router-link to="/programmes" class="btn light">See our programmes</router-link><router-link to="/get-involved" class="on-dark">Partner with us</router-link></p>
    </div>
    <Photo :img="site.heroPhoto" sizes="(min-width:900px) 58vw, 100vw" eager />
  </section>

  <section class="field">
    <div class="field-intro"><h2>What we do</h2><p>{{ site.intro }}</p></div>
    <Plots />
  </section>

  <section class="focus">
    <div class="wrap focus-grid">
      <div>
        <h2>{{ focus.title }}</h2>
        <p class="lead">{{ focus.summary }}</p>
        <p class="meta">Our focus for {{ focus.period }}</p>
        <router-link to="/get-involved" class="btn">Support this work</router-link>
      </div>
      <ul class="furrows"><li v-for="o in focus.objectives" :key="o">{{ o }}</li></ul>
    </div>
  </section>

  <section class="wrap band">
    <div class="band-head"><h2>Projects</h2><router-link to="/projects">All projects</router-link></div>
    <ProjectList :items="projects.slice(0, 3)" />
  </section>

  <section class="nets">
    <div class="wrap">
      <h2>Part of wider networks</h2>
      <ul class="plain net-list"><li v-for="n in networks" :key="n.name"><b>{{ n.name }}</b><span>{{ n.description }}</span></li></ul>
    </div>
  </section>

  <section class="wrap band">
    <div class="band-head"><h2>News and farming guides</h2><router-link to="/news">All news</router-link></div>
    <PostList :items="posts.slice(0, 2)" />
  </section>
  <Partner />
</template>
