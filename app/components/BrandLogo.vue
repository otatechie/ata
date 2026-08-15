<script setup lang="ts">
withDefaults(
  defineProps<{
    /** 'lockup' = symbol + wordmark, 'symbol' = mark only */
    variant?: 'lockup' | 'symbol'
    /** 'dark' for light backgrounds, 'light' for dark backgrounds */
    tone?: 'dark' | 'light'
    class?: string
  }>(),
  { variant: 'lockup', tone: 'dark' }
)
</script>

<template>
  <span class="inline-flex items-center gap-3" :class="$props.class">
    <img
      :src="tone === 'light' ? '/brand/symbol-white.svg' : '/brand/symbol.svg'"
      alt=""
      aria-hidden="true"
      class="h-full w-auto shrink-0"
    >
    <img
      v-if="variant === 'lockup'"
      :src="tone === 'light' ? '/brand/wordmark-white.svg' : '/brand/wordmark.svg'"
      alt="Africa Transition Advisors"
      class="hidden h-full w-auto sm:block"
    >
    <span v-else class="sr-only">Africa Transition Advisors</span>
  </span>
</template>
