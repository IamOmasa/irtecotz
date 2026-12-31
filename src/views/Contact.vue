<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { site, phones, digits } from '@/content'
import { useSeo } from '@/seo'
import PageHead from '@/components/PageHead.vue'
useSeo({ title: 'Contact us in Morogoro, Tanzania', description: `Contact IRTECO in Morogoro by phone, WhatsApp or email: ${[...phones, site.email].join(', ')}.`, path: '/contact', crumbs: [['Contact', '/contact']] })
const subjects = { training: 'Training for a group or school', funding: 'Funding an activity', partnership: 'Partnership', other: 'Something else' }
const about = ref('training')
const state = ref('idle')
const route = useRoute()
onMounted(() => { if (subjects[route.query.about]) about.value = route.query.about })
async function send(e) {
  const form = e.target
  state.value = 'sending'
  try {
    const res = await fetch('/contact', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() })
    if (!res.ok) throw new Error(res.status)
    state.value = 'sent'
    form.reset()
  } catch { state.value = 'failed' }
}
</script>
<template>
  <PageHead title="Contact us" text="Tell us where you are and what you need. You can write in English or Swahili." />
  <section class="wrap band two">
    <form name="contact" method="POST" action="/contact" data-netlify="true" netlify-honeypot="website" class="form" @submit.prevent="send">
      <input type="hidden" name="form-name" value="contact" />
      <p hidden><label>Leave this empty <input name="website" tabindex="-1" autocomplete="off" /></label></p>
      <label for="c-name">Your name</label><input id="c-name" name="name" autocomplete="name" required />
      <label for="c-email">Email</label><input id="c-email" name="email" type="email" autocomplete="email" required />
      <label for="c-phone">Phone or WhatsApp (optional)</label><input id="c-phone" name="phone" type="tel" autocomplete="tel" />
      <label for="c-about">What is it about?</label>
      <select id="c-about" v-model="about" name="about"><option v-for="(label, key) in subjects" :key="key" :value="key">{{ label }}</option></select>
      <label for="c-msg">Message</label><textarea id="c-msg" name="message" rows="6" required></textarea>
      <button class="btn" type="submit" :disabled="state === 'sending'">{{ state === 'sending' ? 'Sending' : 'Send message' }}</button>
      <p role="status" class="form-status" :class="state">
        <template v-if="state === 'sent'">Message sent. We will reply by email.</template>
        <template v-if="state === 'failed'">The message was not sent. Email {{ site.email }} or use WhatsApp: {{ site.whatsapp }}.</template>
      </p>
    </form>
    <dl class="facts">
      <div><dt>Phone</dt><dd v-for="n in phones" :key="n"><a :href="`tel:+${digits(n)}`">{{ n }}</a></dd></div>
      <div><dt>WhatsApp</dt><dd><a :href="`https://wa.me/${digits(site.whatsapp)}`">{{ site.whatsapp }}</a></dd></div>
      <div><dt>Email</dt><dd><a :href="`mailto:${site.email}`">{{ site.email }}</a></dd></div>
      <div><dt>Head office</dt><dd>{{ site.address }}</dd></div>
      <div><dt>Branches</dt><dd>{{ site.branches }}</dd></div>
      <div><dt>Office hours</dt><dd>{{ site.officeHours }}</dd></div>
    </dl>
  </section>
</template>
