<script setup lang="ts">
import { services } from '~/data/services'

const approach = [
  {
    step: '01',
    title: 'Diagnose',
    body: 'We start with the policy, market, and technical realities on the ground, not a template. Every engagement begins with a clear-eyed assessment of what is actually feasible.'
  },
  {
    step: '02',
    title: 'Structure',
    body: 'We translate strategy into bankable structures: financial models, regulatory pathways, and risk allocation that investors and development partners can act on.'
  },
  {
    step: '03',
    title: 'Mobilise',
    body: 'We connect projects to the right capital and partners, and build the institutional capacity clients need to deliver and sustain results beyond our involvement.'
  }
]
</script>

<template>
  <div>
    <!-- Hero -->
    <HeroSection />

    <!-- About -->
    <section aria-labelledby="about-heading" id="about" class="border-b border-earth-200 bg-white">
      <div class="mx-auto grid max-w-6xl gap-8 px-6 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 id="about-heading" class="text-3xl font-bold tracking-tight sm:text-4xl">
            Advisory built for the realities of African energy markets.
          </h2>
        </div>
        <div class="space-y-5 text-lg leading-relaxed text-earth-600">
          <p>
            The transition to clean energy is not only a technical challenge. It is a
            question of policy design, project structuring, and access to the right
            capital at the right time.
          </p>
          <p>
            ATA works across that full chain. We advise public and private sector clients
            on decarbonisation strategy, help developers structure renewable energy and
            e-mobility projects to bankability, and connect institutions to climate and
            blended finance.
          </p>
          <p>
            Our work is grounded in a commitment to a transition that is just, equitable,
            and inclusive, one that strengthens institutions and builds local capacity
            rather than bypassing it.
          </p>
        </div>
      </div>
    </section>

    <!-- Services -->
    <section aria-labelledby="services-heading" id="services" class="border-b border-earth-200">
      <div class="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <h2 id="services-heading" class="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
          Seven areas of advisory practice.
        </h2>

        <ServiceCarousel :services="services" class="mt-14" />
      </div>
    </section>

    <!-- Approach -->
    <section aria-labelledby="approach-heading" id="approach" class="border-b border-earth-200 bg-white">
      <div class="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <h2 id="approach-heading" class="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
          From diagnosis to delivery.
        </h2>

        <ol class="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-3">
          <li
            v-for="(item, i) in approach"
            :key="item.step"
            class="relative flex flex-col"
          >
            <!-- Connector: runs between steps, not past the last one -->
            <span
              v-if="i < approach.length - 1"
              class="absolute left-12 right-0 top-5 hidden h-px bg-linear-to-r from-gold-500/60 to-earth-200 sm:block"
              aria-hidden="true"
            />

            <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-800 text-xs font-bold tabular-nums text-gold-400">
              {{ item.step }}
            </span>

            <h3 class="mt-6 text-xl font-semibold tracking-tight text-earth-900">{{ item.title }}</h3>
            <p class="mt-3 max-w-sm text-base leading-relaxed text-earth-600">{{ item.body }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- Contact -->
    <section aria-labelledby="contact-heading" id="contact" class="bg-brand-800 text-white">
      <div class="mx-auto grid max-w-6xl gap-8 px-6 py-16 sm:py-24 lg:grid-cols-2 lg:gap-12">
        <div>
          <h2 id="contact-heading" class="text-3xl font-bold tracking-tight sm:text-4xl">
            Let's talk about your transition.
          </h2>
          <p class="mt-5 max-w-md text-lg leading-relaxed text-brand-100">
            Whether you are shaping national policy, structuring a project, or seeking
            climate finance, we would like to hear what you are working on.
          </p>
        </div>

        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4 lg:justify-end lg:pt-2">
          <a
            href="mailto:info@africatransitionadvisors.com"
            class="btn-primary w-full px-7 py-4 text-base sm:w-auto"
          >
            Email us
          </a>
          <a
            href="#services"
            class="w-full rounded-full border border-white/40 px-7 py-4 text-center text-base font-semibold text-white transition-colors hover:border-white/70 hover:bg-white/5 sm:w-auto"
          >
            See our services
          </a>
        </div>
      </div>
    </section>
  </div>
</template>
