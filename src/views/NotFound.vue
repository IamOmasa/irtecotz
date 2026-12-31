<script setup>
import { useSeo } from '@/seo'
import PageHead from '@/components/PageHead.vue'
useSeo({ title: 'Page not found', description: 'This page does not exist or has moved.', path: '/404', noindex: true })
</script>
<template><PageHead title="Page not found" text="This page does not exist or has moved."><p class="actions"><router-link to="/" class="btn light">Go to the home page</router-link></p></PageHead></template>
