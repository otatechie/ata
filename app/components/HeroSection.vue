<script setup lang="ts">
const heroImage = 'https://images.cnippet.dev/image/upload/v1770400411/img_14002.jpg'
</script>

<template>
  <section class="relative flex min-h-svh w-full items-center justify-center py-24">
    <!-- Background image -->
    <div
      class="absolute inset-0 bg-cover bg-center"
      :style="{ backgroundImage: `url(${heroImage})` }"
    >
      <!-- Darker at the top so the transparent header's white nav stays legible. -->
      <div class="absolute inset-0 bg-black/45" />
      <div class="absolute inset-x-0 top-0 h-56 bg-linear-to-b from-black/50 to-transparent" />
    </div>

    <!-- Column rules: desktop only, they crowd a narrow screen -->
    <div class="absolute inset-0 z-10 hidden md:block" aria-hidden="true">
      <div class="mx-auto grid h-full max-w-6xl grid-cols-12 px-6">
        <div class="col-span-1 border-l border-white/15" />
        <div class="col-span-3 border-l border-white/15" />
        <div class="col-span-4 border-l border-white/15" />
        <div class="col-span-3 border-l border-white/15" />
        <div class="col-span-1 border-x border-white/15" />
      </div>
    </div>

    <!-- Content -->
    <div class="relative z-20 mx-auto w-full max-w-5xl px-6 text-center text-white">
      <h1 class="text-balance text-[2.5rem] font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
        Sustainable Solutions for a Better Future
      </h1>

      <p class="mx-auto mt-5 mb-9 max-w-md text-pretty text-base font-normal leading-relaxed text-white/85 sm:mt-6 sm:max-w-xl sm:text-lg md:text-xl">
        Empowering businesses and communities to thrive in a low-carbon world
        through tailored clean energy solutions.
      </p>

      <NuxtLink to="/contact" class="btn-primary group mx-auto w-full px-7 py-4 text-base sm:w-auto">
        Start a Project
        <!-- Two arrows slide through the same slot on hover -->
        <span class="relative h-5 w-5 overflow-hidden" aria-hidden="true">
          <svg
            class="absolute inset-0 h-5 w-5 transition-transform duration-500 ease-in-out group-hover:translate-x-6 group-hover:-translate-y-6"
            fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"
            stroke-linecap="round" stroke-linejoin="round"
          >
            <path d="M7 17 17 7M7 7h10v10" />
          </svg>
          <svg
            class="absolute inset-0 h-5 w-5 -translate-x-6 translate-y-6 transition-transform duration-500 ease-in-out group-hover:translate-x-0 group-hover:translate-y-0"
            fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"
            stroke-linecap="round" stroke-linejoin="round"
          >
            <path d="M7 17 17 7M7 7h10v10" />
          </svg>
        </span>
      </NuxtLink>
    </div>
  </section>
</template>
