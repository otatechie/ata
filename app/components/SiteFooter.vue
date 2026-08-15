<script setup lang="ts">
const links = [
  { href: '/#about', label: 'About' },
  { href: '/#services', label: 'What We Do' },
  { href: '/#approach', label: 'Approach' },
  { href: '/contact', label: 'Contact' }
]

const legal = [
  { to: '/privacy', label: 'Privacy Policy' },
  { to: '/terms', label: 'Terms of Use' },
  { to: '/cookies', label: 'Cookie Notice' }
]

const practices = [
  'Energy Transition',
  'Climate Finance',
  'Policy & Regulation',
  'Sustainability & ESG'
]

const year = new Date().getFullYear()
</script>

<template>
  <!-- Gold rule separates the footer from the navy contact section above,
       which is only 1.19:1 against it. -->
  <footer class="border-t-2 border-gold-500 bg-brand-900 text-brand-100">
    <div class="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <div class="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-y-12 md:grid-cols-12">
        <!-- Brand -->
        <div class="col-span-2 md:col-span-4">
          <div class="flex items-center gap-3">
            <img
              src="/brand/symbol-white.svg"
              alt=""
              aria-hidden="true"
              class="h-12 w-auto"
            >
            <img
              src="/brand/wordmark-compact-white.svg"
              alt="Africa Transition Advisors"
              class="h-6 w-auto"
            >
          </div>
          <p class="mt-5 max-w-sm text-sm leading-relaxed text-brand-200/80">
            Advisory support for governments, developers, and investors building
            low-carbon, climate-resilient energy and transport systems across Africa.
          </p>
        </div>

        <!-- Navigate -->
        <nav aria-labelledby="footer-nav-heading" class="md:col-span-2">
          <p id="footer-nav-heading" class="text-sm font-semibold text-white">
            Navigate
          </p>
          <ul class="mt-4 sm:mt-5">
            <li v-for="link in links" :key="link.href">
              <NuxtLink
                :to="link.href"
                class="-mx-2 block rounded px-2 py-2.5 text-sm text-brand-200/80 underline decoration-transparent decoration-1 underline-offset-4 transition-all hover:text-white hover:decoration-gold-500/70"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <!-- Practice areas -->
        <div class="md:col-span-3">
          <p class="text-sm font-semibold text-white">
            Practice areas
          </p>
          <ul class="mt-4 sm:mt-5">
            <li v-for="practice in practices" :key="practice">
              <NuxtLink
                to="/#services"
                class="-mx-2 block rounded px-2 py-2.5 text-sm text-brand-200/80 underline decoration-transparent decoration-1 underline-offset-4 transition-all hover:text-white hover:decoration-gold-500/70"
              >
                {{ practice }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Contact -->
        <div class="col-span-2 md:col-span-3">
          <p class="text-sm font-semibold text-white">
            Get in touch
          </p>
          <address class="mt-5 space-y-4 not-italic">
            <p class="text-sm leading-relaxed text-brand-200/80">
              6 Ashur Suites, North Legon<br >Accra, Ghana
            </p>
            <a
              href="mailto:info@africatransitionadvisors.com"
              class="block wrap-break-word text-sm text-brand-200/80 underline decoration-gold-500/40 decoration-1 underline-offset-4 transition-all hover:text-white hover:decoration-gold-500/70"
            >
              info@africatransitionadvisors.com
            </a>
          </address>
        </div>
      </div>

      <!-- Bottom bar -->
      <div class="mt-10 flex flex-col items-start gap-4 border-t border-white/10 pt-6 sm:mt-14 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-8">
        <p class="text-xs text-brand-200/60">
          © {{ year }} Africa Transition Advisors. All rights reserved.
        </p>

        <ul class="-mx-2 flex flex-wrap items-center gap-y-1">
          <li v-for="item in legal" :key="item.to">
            <NuxtLink
              :to="item.to"
              class="block rounded px-2 py-2 text-xs text-brand-200/60 underline decoration-transparent decoration-1 underline-offset-4 transition-all hover:text-white hover:decoration-gold-500/70"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
          <li>
            <!-- #top, not "/": this was reloading the whole document instead of
                 scrolling, and did nothing useful when already on the home page. -->
            <a
              href="#top"
              class="group inline-flex items-center gap-1.5 rounded px-2 py-2 text-xs text-brand-200/60 underline decoration-transparent decoration-1 underline-offset-4 transition-all hover:text-white hover:decoration-gold-500/70"
            >
              Back to top
              <svg
                class="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5"
                fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"
                stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
              >
                <path d="M12 19V5m0 0-7 7m7-7 7 7" />
              </svg>
            </a>
          </li>
        </ul>
      </div>
    </div>
  </footer>
</template>
