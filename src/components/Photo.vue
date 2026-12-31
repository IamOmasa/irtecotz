<script setup>
import { computed } from 'vue'
import { asset } from '@/content'
const props = defineProps({ img: Object, sizes: { type: String, default: '100vw' }, eager: Boolean })
const srcset = computed(() => props.img.sources.map((s) => `${asset(s.src)} ${s.w}w`).join(', '))
</script>
<template>
  <img v-if="img" :src="asset(img.sources[0].src)" :srcset="srcset" :sizes="sizes" :width="img.width" :height="img.height" :alt="img.alt"
    :loading="eager ? 'eager' : 'lazy'" :fetchpriority="eager ? 'high' : undefined" decoding="async" />
</template>
