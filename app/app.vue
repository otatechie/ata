<script setup lang="ts">
const siteTitle = 'Africa Transition Advisors | Energy Transition & Sustainability Advisory'
const siteDescription =
  'Africa Transition Advisors (ATA) provides strategic, technical, and policy advisory services accelerating the shift to low-carbon, climate-resilient energy and transport systems across Africa.'

useHead({
  titleTemplate: (title?: string) =>
    title && title !== siteTitle ? `${title} | Africa Transition Advisors` : siteTitle,
  meta: [{ name: 'description', content: siteDescription }],
  link: [
    { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
    { rel: 'icon', type: 'image/svg+xml', href: '/brand/symbol.svg' },
    { rel: 'apple-touch-icon', href: '/brand/icon-180.png' }
  ],
  htmlAttrs: { lang: 'en' }
})

useSeoMeta({
  ogTitle: siteTitle,
  ogDescription: siteDescription,
  ogType: 'website',
  ogImage: '/brand/icon-512.png',
  ogLocale: 'en',
  twitterCard: 'summary',
  twitterTitle: siteTitle,
  twitterDescription: siteDescription,
  twitterImage: '/brand/icon-512.png'
})

// Organisation structured data
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Africa Transition Advisors',
        alternateName: 'ATA',
        description: siteDescription,
        address: {
          '@type': 'PostalAddress',
          streetAddress: '6 Ashur Suites, North Legon',
          addressLocality: 'Accra',
          addressCountry: 'GH'
        }
      })
    }
  ]
})
</script>

<template>
  <div id="top" class="min-h-screen bg-earth-50 text-earth-900 antialiased">
    <NuxtRouteAnnouncer />
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-full focus:bg-brand-800 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
    >
      Skip to content
    </a>
    <SiteHeader />

    <main id="main">
      <NuxtPage />
    </main>

    <SiteFooter />
  </div>
</template>
