<script setup>
import { needs, focus } from '@/content'
import { useSeo } from '@/seo'
import PageHead from '@/components/PageHead.vue'
useSeo({ title: 'Get involved: fund or partner with us', description: 'See the trainings, workshops and nurseries IRTECO needs support for in Tanzania, with who each one reaches and what it costs.', path: '/get-involved', crumbs: [['Get involved', '/get-involved']] })
const eur = (n) => `€${Number(n).toLocaleString('en-GB')}`
</script>
<template>
  <PageHead title="Get involved" text="Pay for one activity, share your expertise or bring a training to your group." />
  <section class="wrap band">
    <h2>What needs support</h2>
    <p class="narrow">These activities belong to our {{ focus.period }} focus: {{ focus.title.charAt(0).toLowerCase() + focus.title.slice(1) }}.</p>
    <ul class="plain needs"><li v-for="n in needs" :key="n.title"><div><h3>{{ n.title }}</h3><p>{{ n.who }}</p></div><b v-if="n.amountEur">{{ eur(n.amountEur) }}</b></li></ul>
    <router-link to="/contact?about=funding" class="btn">Talk to us about funding</router-link>
  </section>
  <section class="tint"><div class="wrap band ways">
    <div><h2>Technical partners</h2><p>We work with research bodies, NGOs and government on water, agroecology, chemicals and conservation. Send us your idea or call for proposals.</p><router-link to="/contact?about=partnership">Propose a partnership</router-link></div>
    <div><h2>Farmer groups and schools</h2><p>If your group, water user association or school wants training, tell us where you are and what you grow.</p><router-link to="/contact?about=training">Ask for training</router-link></div>
  </div></section>
</template>
