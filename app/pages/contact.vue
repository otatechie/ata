<script setup lang="ts">
const heroImage = 'https://images.cnippet.dev/image/upload/v1770400411/img_14002.jpg'

useHead({ title: 'Contact' })
useSeoMeta({
  ogTitle: 'Contact | Africa Transition Advisors',
  ogDescription:
    'Get in touch with Africa Transition Advisors about energy transition strategy, project bankability, climate finance, and ESG advisory.'
})

const enquiryTypes = [
  'Energy transition strategy',
  'Project development & bankability',
  'Climate finance',
  'Policy & regulation',
  'ESG & sustainability',
  'Other'
]

const form = reactive({
  name: '',
  email: '',
  organisation: '',
  enquiry: '',
  message: ''
})

const errors = reactive<Record<string, string>>({})
const submitted = ref(false)

function validate() {
  Object.keys(errors).forEach(k => delete errors[k])
  if (!form.name.trim()) errors.name = 'Please enter your name.'
  if (!form.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!form.message.trim()) errors.message = 'Please tell us what you are working on.'
  return Object.keys(errors).length === 0
}

// Not wired to a backend yet. Submitting only reports back to the user.
async function onSubmit() {
  submitted.value = false
  if (!validate()) {
    // Send focus to the first field at fault, so the message is announced and
    // the caret is already where the correction has to happen.
    await nextTick()
    document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    return
  }
  submitted.value = true
}
</script>

<template>
  <div class="bg-white">
    <!-- Banner: sets tone without competing with the form -->
    <div
      class="h-40 bg-cover bg-[center_65%] sm:h-64 lg:h-72"
      :style="{ backgroundImage: `url(${heroImage})` }"
      role="img"
      aria-label="Offshore wind turbines at sea"
    />

    <section class="mx-auto max-w-3xl px-6 py-10 sm:py-16">
      <h1 class="text-balance text-4xl font-bold tracking-tight text-earth-900 sm:text-5xl">
        Let's talk about your transition.
      </h1>
      <p class="mt-5 text-pretty text-sm leading-relaxed text-earth-600 sm:text-base">
        Whether you are shaping national policy, structuring a project, or seeking
        climate finance, we would like to hear what you are working on.
      </p>

      <!-- novalidate: without it the browser's own constraint validation fires
           first, the submit event never dispatches, and the inline errors below
           (which are announced and tied to their fields) never get to run. -->
      <form class="mt-8 space-y-5 sm:mt-10 sm:space-y-6" novalidate @submit.prevent="onSubmit">
            <p class="text-sm text-earth-600">
              Fields marked <span class="font-semibold text-earth-800" aria-hidden="true">*</span> are required.
            </p>
            <div class="grid gap-6 sm:grid-cols-2">
              <div>
                <label for="name" class="block text-sm font-medium text-earth-800">
                  Name <span class="text-earth-600" aria-hidden="true">*</span><span class="sr-only">(required)</span>
                </label>
                <input
                  id="name"
                  v-model="form.name"
                  type="text"
                  name="name"
                  autocomplete="name"
                  required
                  :aria-invalid="!!errors.name"
                  :aria-describedby="errors.name ? 'name-error' : undefined"
                  class="mt-2 block w-full rounded-lg border bg-white px-4 py-3 text-base text-earth-900 sm:text-sm transition-colors focus:outline-none focus:ring-2"
                  :class="errors.name
                    ? 'border-red-600 focus:border-red-600 focus:ring-red-600/20'
                    : 'border-earth-400 focus:border-brand-600 focus:ring-brand-600/20'"
                >
                <p v-if="errors.name" :id="'name-error'" role="alert" class="mt-2 text-sm text-red-700">
                  {{ errors.name }}
                </p>
              </div>

              <div>
                <label for="email" class="block text-sm font-medium text-earth-800">
                  Email <span class="text-earth-600" aria-hidden="true">*</span><span class="sr-only">(required)</span>
                </label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  name="email"
                  autocomplete="email"
                  required
                  :aria-invalid="!!errors.email"
                  :aria-describedby="errors.email ? 'email-error' : undefined"
                  class="mt-2 block w-full rounded-lg border bg-white px-4 py-3 text-base text-earth-900 sm:text-sm transition-colors focus:outline-none focus:ring-2"
                  :class="errors.email
                    ? 'border-red-600 focus:border-red-600 focus:ring-red-600/20'
                    : 'border-earth-400 focus:border-brand-600 focus:ring-brand-600/20'"
                >
                <p v-if="errors.email" :id="'email-error'" role="alert" class="mt-2 text-sm text-red-700">
                  {{ errors.email }}
                </p>
              </div>
            </div>

            <div>
              <label for="organisation" class="block text-sm font-medium text-earth-800">
                Organisation <span class="font-normal text-earth-600">(optional)</span>
              </label>
              <input
                id="organisation"
                v-model="form.organisation"
                type="text"
                name="organisation"
                autocomplete="organization"
                class="mt-2 block w-full rounded-lg border border-earth-400 bg-white px-4 py-3 text-base text-earth-900 sm:text-sm transition-colors placeholder:text-earth-600/60 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
              >
            </div>

            <div>
              <label for="enquiry" class="block text-sm font-medium text-earth-800">
                What is this about?
              </label>
              <select
                id="enquiry"
                v-model="form.enquiry"
                name="enquiry"
                class="mt-2 block w-full rounded-lg border border-earth-400 bg-white px-4 py-3 text-base text-earth-900 sm:text-sm transition-colors focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
              >
                <option value="">Select an option</option>
                <option v-for="type in enquiryTypes" :key="type" :value="type">
                  {{ type }}
                </option>
              </select>
            </div>

            <div>
              <label for="message" class="block text-sm font-medium text-earth-800">
                Message <span class="text-earth-600" aria-hidden="true">*</span><span class="sr-only">(required)</span>
              </label>
              <textarea
                id="message"
                v-model="form.message"
                name="message"
                rows="5"
                required
                :aria-invalid="!!errors.message"
                :aria-describedby="errors.message ? 'message-error' : undefined"
                class="mt-2 block w-full rounded-lg border bg-white px-4 py-3 text-base leading-relaxed text-earth-900 sm:text-sm transition-colors focus:outline-none focus:ring-2"
                :class="errors.message
                  ? 'border-red-600 focus:border-red-600 focus:ring-red-600/20'
                  : 'border-earth-400 focus:border-brand-600 focus:ring-brand-600/20'"
              />
              <p v-if="errors.message" id="message-error" role="alert" class="mt-2 text-sm text-red-700">
                {{ errors.message }}
              </p>
            </div>

            <div class="flex flex-col gap-4 sm:flex-row sm:items-center">
              <button type="submit" class="btn-primary w-full px-7 py-4 text-base sm:w-auto sm:py-3.5 sm:text-sm">
                Send message
              </button>
              <p v-if="submitted" role="status" class="text-sm text-earth-600">
                Not sent. This form is a placeholder.
              </p>
            </div>

            <!-- A "we reply within X" line lived here but rendered its own TODO
                 placeholder to visitors. Removed rather than invented: it is a
                 promise to prospective clients and needs ATA to agree the number. -->

            <p class="text-sm leading-relaxed text-earth-600 sm:text-xs">
              By sending a message you agree to our
              <NuxtLink
                to="/privacy"
                class="underline decoration-gold-500 underline-offset-2 hover:text-earth-800"
              >Privacy Policy</NuxtLink>.
            </p>
      </form>
    </section>
  </div>
</template>
