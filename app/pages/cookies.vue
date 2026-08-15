<script setup lang="ts">
useHead({ title: 'Cookie Notice' })
useSeoMeta({ robots: 'noindex' })
</script>

<template>
  <LegalPage title="Cookie Notice" last-updated="[TODO: date of publication]">
    <p class="todo">
      <strong>DRAFT: reflects the site as currently built.</strong> This notice is
      accurate only while the site sets no cookies. It must be revised, and a consent
      mechanism added, if analytics or embedded third-party content are introduced.
    </p>

    <h2>Cookies on this site</h2>
    <p>
      This website does not currently set cookies. It uses no analytics, advertising, or
      tracking scripts, and no third-party embeds. Web fonts are served from this domain
      rather than an external provider, so browsing the site makes no requests to third
      parties.
    </p>
    <p>
      Because no cookies are set and no personal data is collected as you browse, no
      consent banner is presented.
    </p>

    <h2>If this changes</h2>
    <p>
      Should we add analytics or other functionality that sets cookies, we will update this
      notice and, where required, ask for your consent before any non-essential cookies
      are placed.
    </p>
    <p class="todo">
      [TODO: Before adding any analytics tool, confirm the consent requirement for your
      audience. Tools that set cookies or process EU visitors' data generally require
      opt-in consent obtained <em>before</em> the script loads; a banner shown after the
      fact does not satisfy this.]
    </p>

    <h2>Managing cookies</h2>
    <p>
      You can control or delete cookies through your browser settings at any time. Doing so
      affects all sites you visit, not only this one.
    </p>

    <h2>More information</h2>
    <p>
      For how we handle personal data generally, see our
      <NuxtLink
        to="/privacy"
        class="font-medium text-brand-800 underline decoration-gold-500 underline-offset-4 hover:text-brand-600"
      >Privacy Policy</NuxtLink>.
    </p>
  </LegalPage>
</template>
