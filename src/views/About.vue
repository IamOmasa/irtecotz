<script setup>
import { site, team, networks } from '@/content'
import { useSeo } from '@/seo'
import PageHead from '@/components/PageHead.vue'
import Photo from '@/components/Photo.vue'
import Partner from '@/components/Partner.vue'
useSeo({ title: 'About us: mission, team and networks', description: `${site.fullName} is a registered national NGO in Morogoro, Tanzania, with branches in Moshi and Arusha. Meet the team.`, path: '/about', crumbs: [['About', '/about']] })
</script>
<template>
  <PageHead title="About IRTECO" :text="`${site.fullName} supports farming communities across Tanzania from its head office in Morogoro.`" />
  <section class="wrap band two">
    <div class="prose">
      <h2>Our mission</h2><p>{{ site.mission }}</p>
      <h2>Our vision</h2><p>{{ site.vision }}</p>
      <h2>Our aim</h2><p>{{ site.aim }}</p>
    </div>
    <dl class="facts">
      <div><dt>Status</dt><dd>{{ site.registration }}</dd></div>
      <div v-if="site.founded"><dt>Founded</dt><dd>{{ site.founded }}</dd></div>
      <div><dt>Head office</dt><dd>Morogoro</dd></div>
      <div><dt>Branches</dt><dd>{{ site.branches }}</dd></div>
      <div><dt>Where we work</dt><dd>Nationwide, Tanzania</dd></div>
      <div><dt>Who we work with</dt><dd>Self-organised groups of women and men, local government, schools and other NGOs</dd></div>
    </dl>
  </section>
  <section class="tint"><div class="wrap band">
    <h2 id="team">Our team</h2>
    <ul class="plain people">
      <li v-for="t in team" :key="t.name"><Photo v-if="t.photo" :img="t.photo" sizes="280px" /><h3>{{ t.name }}</h3><p class="role">{{ t.role }}</p><p>{{ t.bio }}</p></li>
    </ul>
  </div></section>
  <section class="wrap band">
    <h2>Networks we belong to</h2>
    <ul class="plain net-list dark"><li v-for="n in networks" :key="n.name"><a v-if="n.website" :href="n.website">{{ n.name }}</a><b v-else>{{ n.name }}</b><span>{{ n.description }}</span></li></ul>
  </section>
  <Partner />
</template>
