<script setup lang="ts">
const links = [
  { href: '/#about', label: 'About' },
  { href: '/#services', label: 'What We Do' },
  { href: '/#approach', label: 'Approach' },
  { href: '/contact', label: 'Contact' }
]

const open = ref(false)

// Translucent plate over the hero, opaque once scrolled past it.
const scrolled = ref(false)
function onScroll() {
  scrolled.value = window.scrollY > 40
  // Close the mobile menu on scroll so it can't be left hanging open.
  if (open.value) open.value = false
}
function onResize() {
  if (window.innerWidth >= 768) open.value = false
}
// Escape backs out of the open menu: it is the expected way out of anything
// overlaying the page, and the toggle is easy to lose track of once it is open.
function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) {
    open.value = false
    toggle.value?.focus()
  }
}
const toggle = ref<HTMLButtonElement | null>(null)

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize)
  window.addEventListener('keydown', onKeydown)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
  window.removeEventListener('keydown', onKeydown)
})

// These routes open with a dark hero the header can float over. Everywhere else
// it must be opaque from the start, or white-on-white nav links go invisible.
const route = useRoute()
const heroRoutes = ['/']
const overHero = computed(() => heroRoutes.includes(route.path))

// The open mobile menu also needs the opaque treatment at the top of the page.
const solid = computed(() => !overHero.value || scrolled.value || open.value)
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-colors duration-300"
    :class="solid
      ? 'border-b border-earth-200 bg-earth-50/95 shadow-sm backdrop-blur'
      : 'border-b border-transparent bg-transparent'"
  >
    <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
      <NuxtLink to="/" class="flex items-center gap-3" aria-label="Africa Transition Advisors home">
        <img
          :src="solid ? '/brand/symbol.svg' : '/brand/symbol-white.svg'"
          alt=""
          aria-hidden="true"
          class="h-11 w-auto sm:h-12"
        >
        <img
          :src="solid ? '/brand/wordmark-compact.svg' : '/brand/wordmark-compact-white.svg'"
          alt="Africa Transition Advisors"
          class="h-5 w-auto sm:h-6 md:h-7"
        >
      </NuxtLink>

      <nav aria-label="Main" class="hidden items-center gap-8 md:flex">
        <NuxtLink
          v-for="link in links"
          :key="link.href"
          :to="link.href"
          class="text-sm font-medium transition-colors"
          :class="solid
            ? 'text-earth-600 hover:text-brand-800'
            : 'text-white/90 drop-shadow hover:text-white'"
        >
          {{ link.label }}
        </NuxtLink>
        <NuxtLink
          to="/contact"
          class="btn-primary px-5 py-2.5 text-sm"
        >
          Get in touch
        </NuxtLink>
      </nav>

      <button
        ref="toggle"
        class="relative flex h-11 w-11 items-center justify-center rounded-full border transition-colors md:hidden"
        :class="solid
          ? 'border-earth-200 bg-white text-earth-800'
          : 'border-white/30 bg-white/10 text-white backdrop-blur-sm'"
        :aria-expanded="open"
        aria-controls="mobile-nav"
        aria-label="Toggle navigation"
        @click="open = !open"
      >
        <span class="relative block h-4 w-5" aria-hidden="true">
          <span
            class="absolute left-0 block h-0.5 w-full rounded-full bg-current transition-transform duration-300 ease-out"
            :class="open ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'"
          />
          <span
            class="absolute left-0 top-1/2 block h-0.5 w-full -translate-y-1/2 rounded-full bg-current transition-opacity duration-200"
            :class="open ? 'opacity-0' : 'opacity-100'"
          />
          <span
            class="absolute left-0 block h-0.5 w-full rounded-full bg-current transition-transform duration-300 ease-out"
            :class="open ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-0'"
          />
        </span>
      </button>
    </div>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="-translate-y-2 opacity-0"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="-translate-y-2 opacity-0"
    >
      <nav v-if="open" id="mobile-nav" aria-label="Mobile" class="border-t border-earth-200 bg-earth-50 px-6 pb-5 pt-2 md:hidden">
        <NuxtLink
          v-for="link in links"
          :key="link.href"
          :to="link.href"
          class="block border-b border-earth-200/70 py-3 text-base font-medium text-earth-800"
          @click="open = false"
        >
          {{ link.label }}
        </NuxtLink>
        <NuxtLink
          to="/contact"
          class="btn-primary mt-4 w-full px-5 py-3 text-sm"
          @click="open = false"
        >
          Get in touch
        </NuxtLink>
      </nav>
    </Transition>
  </header>
</template>
