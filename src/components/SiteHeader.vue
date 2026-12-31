<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import LogoMark from './LogoMark.vue'
const open = ref(false)
const route = useRoute()
watch(() => route.path, () => (open.value = false))
const links = [['/about', 'About'], ['/programmes', 'Programmes'], ['/projects', 'Projects'], ['/news', 'News'], ['/resources', 'Resources'], ['/contact', 'Contact']]
</script>
<template>
  <header class="top" @keydown.esc="open = false">
    <div class="wrap top-row">
      <router-link to="/" class="brand" aria-label="IRTECO home"><LogoMark /><span>IRTECO</span></router-link>
      <button class="menu-btn" type="button" :aria-expanded="open" aria-controls="menu" @click="open = !open">{{ open ? 'Close' : 'Menu' }}</button>
      <nav id="menu" aria-label="Main" :class="{ open }">
        <router-link v-for="[to, label] in links" :key="to" :to="to">{{ label }}</router-link>
        <router-link to="/get-involved" class="btn small">Get involved</router-link>
      </nav>
    </div>
  </header>
</template>
