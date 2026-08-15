<script setup lang="ts">
import emblaCarouselVue from 'embla-carousel-vue'
import type { Service } from '~/data/services'

defineProps<{ services: Service[] }>()

const [emblaRef, emblaApi] = emblaCarouselVue({ align: 'start', loop: true })

const canScrollPrev = ref(false)
const canScrollNext = ref(false)

function onSelect() {
  const api = emblaApi.value
  if (!api) return
  canScrollPrev.value = api.canScrollPrev()
  canScrollNext.value = api.canScrollNext()
}

const scrollPrev = () => emblaApi.value?.scrollPrev()
const scrollNext = () => emblaApi.value?.scrollNext()

// Scroll-triggered stagger, via IntersectionObserver rather than an animation library.
const section = ref<HTMLElement | null>(null)
const visible = ref(false)
let observer: IntersectionObserver | null = null

onMounted(() => {
  const api = emblaApi.value
  if (api) {
    onSelect()
    api.on('select', onSelect)
    api.on('reInit', onSelect)
  }

  // Respect users who have asked for reduced motion.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    visible.value = true
    return
  }

  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry?.isIntersecting) {
        visible.value = true
        observer?.disconnect()
      }
    },
    { threshold: 0.2 }
  )
  if (section.value) observer.observe(section.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  const api = emblaApi.value
  if (api) {
    api.off('select', onSelect)
    api.off('reInit', onSelect)
  }
})
</script>

<template>
  <div ref="section" class="relative">
    <div
      ref="emblaRef"
      class="overflow-hidden"
      role="region"
      aria-roledescription="carousel"
      aria-label="Our services"
      tabindex="0"
      @keydown.left.prevent="scrollPrev"
      @keydown.right.prevent="scrollNext"
    >
      <div class="-ml-4 flex">
        <div
          v-for="(service, index) in services"
          :key="service.title"
          role="group"
          aria-roledescription="slide"
          class="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/3"
        >
          <article
            class="group flex h-80 flex-col overflow-hidden rounded-2xl bg-brand-800 p-7 text-white transition-all duration-700 ease-out"
            :class="visible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'"
            :style="{ transitionDelay: `${index * 100}ms` }"
          >
            <!-- Top row: index + icon share a baseline -->
            <div class="flex items-center justify-between">
              <span class="font-mono text-xs tracking-widest text-white/70">
                {{ String(index + 1).padStart(2, '0') }}
              </span>
              <svg
                class="h-7 w-7 text-gold-400 transition-transform duration-500 group-hover:scale-110"
                fill="none" stroke="currentColor" stroke-width="1.5"
                stroke-linecap="round" stroke-linejoin="round"
                viewBox="0 0 24 24" aria-hidden="true"
              >
                <path :d="service.icon" />
              </svg>
            </div>

            <!-- Content sits at the bottom -->
            <div class="mt-auto">
              <h3 class="text-xl font-semibold leading-tight tracking-tight text-white">
                {{ service.title }}
              </h3>
              <div class="my-4 h-px w-10 bg-gold-500" />
              <p class="text-sm leading-relaxed text-white/85">
                {{ service.description }}
              </p>
            </div>
          </article>
        </div>
      </div>
    </div>

    <!-- Controls -->
    <div class="mt-8 flex justify-end gap-3">
      <button
        class="flex h-11 w-11 items-center justify-center rounded-full border border-earth-200 bg-white text-earth-800 transition-colors hover:bg-brand-50 hover:text-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
        :disabled="!canScrollPrev"
        aria-label="Previous slide"
        @click="scrollPrev"
      >
        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2"
             stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
          <path d="M19 12H5m0 0 7 7m-7-7 7-7" />
        </svg>
      </button>
      <button
        class="flex h-11 w-11 items-center justify-center rounded-full border border-earth-200 bg-white text-earth-800 transition-colors hover:bg-brand-50 hover:text-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
        :disabled="!canScrollNext"
        aria-label="Next slide"
        @click="scrollNext"
      >
        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2"
             stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
          <path d="M5 12h14m0 0-7-7m7 7-7 7" />
        </svg>
      </button>
    </div>
  </div>
</template>
