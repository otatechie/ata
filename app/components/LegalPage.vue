<script setup lang="ts">
defineProps<{
  title: string
  lastUpdated: string
}>()
</script>

<template>
  <article class="bg-white">
    <div class="mx-auto max-w-3xl px-6 pb-24 pt-32 sm:pt-40">
      <h1 class="text-4xl font-bold tracking-tight text-earth-900 sm:text-5xl">
        {{ title }}
      </h1>
      <p class="mt-4 text-sm text-earth-600">Last updated: {{ lastUpdated }}</p>
      <div class="mt-6 h-0.5 w-12 bg-gold-500" />

      <div class="legal-body mt-12">
        <slot />
      </div>

      <p class="mt-16 border-t border-earth-200 pt-8 text-sm text-earth-600">
        Questions about this page? Contact us at
        <a
          href="mailto:info@africatransitionadvisors.com"
          class="font-medium text-brand-800 underline decoration-gold-500 underline-offset-4 hover:text-brand-600"
        >info@africatransitionadvisors.com</a>.
      </p>
    </div>
  </article>
</template>

<style scoped>
/* 1.5rem, matching the h3 step elsewhere: at 1.25rem these sat only a shade
   above the 1rem body and read as bold paragraphs rather than section breaks. */
.legal-body :deep(h2) {
  margin-top: 2.5rem;
  margin-bottom: 0.75rem;
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-earth-900);
}

.legal-body :deep(p),
.legal-body :deep(li) {
  color: var(--color-earth-600);
  line-height: 1.75;
}

.legal-body :deep(p) {
  margin-bottom: 1rem;
}

.legal-body :deep(ul) {
  margin-bottom: 1rem;
  list-style: disc;
  padding-left: 1.25rem;
}

.legal-body :deep(li) {
  margin-bottom: 0.5rem;
}

/* Unresolved items that must be replaced before publication */
.legal-body :deep(.todo) {
  display: block;
  margin: 1rem 0;
  border-left: 3px solid var(--color-gold-500);
  background-color: var(--color-gold-50);
  padding: 0.75rem 1rem;
  font-size: 0.875rem;
  color: var(--color-gold-800);
}
</style>
