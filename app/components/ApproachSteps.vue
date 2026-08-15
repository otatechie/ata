<script setup lang="ts">
interface Step {
  title: string
  body: string
}

const props = defineProps<{ steps: Step[] }>()

const root = ref<HTMLElement | null>(null)
const progress = ref(0)

// Static list is the baseline; the sticky scroll is progressive enhancement.
// Starting false means no-JS visitors get readable content rather than 200vh of
// empty track, and reduced-motion / small screens simply never turn it on.
const scrollDriven = ref(false)

let frame = 0
let mqReduce: MediaQueryList | null = null
let mqLarge: MediaQueryList | null = null

function measure() {
  const el = root.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const travel = rect.height - window.innerHeight
  progress.value = travel <= 0 ? 1 : Math.min(1, Math.max(0, -rect.top / travel))
}

// getBoundingClientRect forces layout, so coalesce to one read per frame.
function onScroll() {
  if (frame) return
  frame = requestAnimationFrame(() => {
    frame = 0
    measure()
  })
}

const startOf = (i: number) => i / props.steps.length

/** 0-100: how far this step's rule has filled. */
function fillOf(i: number) {
  if (!scrollDriven.value) return 100
  const start = startOf(i)
  const end = startOf(i + 1)
  if (progress.value <= start) return 0
  if (progress.value >= end) return 100
  return ((progress.value - start) / (end - start)) * 100
}

// >= rather than > so step one reads as active on arrival, instead of staying
// dimmed until the first scroll tick moves progress off zero.
const isActive = (i: number) => !scrollDriven.value || progress.value >= startOf(i)

function sync() {
  scrollDriven.value = !mqReduce?.matches && !!mqLarge?.matches
  if (scrollDriven.value) measure()
}

onMounted(() => {
  // Below lg the steps are tall enough to overflow a short viewport, and pinning
  // the page on a phone is worse than just letting it scroll.
  mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)')
  mqLarge = window.matchMedia('(min-width: 1024px)')
  mqReduce.addEventListener('change', sync)
  mqLarge.addEventListener('change', sync)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  sync()
})

onBeforeUnmount(() => {
  mqReduce?.removeEventListener('change', sync)
  mqLarge?.removeEventListener('change', sync)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (frame) cancelAnimationFrame(frame)
})
</script>

<template>
  <!-- The tall track supplies the scroll distance; the sticky child is what you see. -->
  <div ref="root" :class="scrollDriven ? 'relative h-[200vh]' : ''">
    <div :class="scrollDriven ? 'sticky top-0 flex h-svh items-center' : 'py-16 sm:py-24'">
      <!-- Two columns from lg, matching the About section above: without them the
           steps sat in a 2xl-wide measure with the right 40% of the page empty. -->
      <!-- lg:items-center: the heading is two lines against a much taller step list,
           so left-aligning it to the top left the whole lower half of that column void. -->
      <div class="mx-auto grid w-full max-w-6xl gap-10 px-6 lg:grid-cols-2 lg:items-center lg:gap-20">
        <slot />

        <ol class="space-y-14">
          <li
            v-for="(item, i) in steps"
            :key="item.title"
            class="flex gap-5 transition-opacity duration-500"
            :class="isActive(i) ? 'opacity-100' : 'opacity-70'"
          >
            <!-- Progress rule. Decorative: the <ol> already carries the ordering. -->
            <div class="relative w-0.5 shrink-0 bg-earth-200" aria-hidden="true">
              <div
                class="absolute inset-x-0 top-0 bg-gold-600"
                :style="{ height: `${fillOf(i)}%` }"
              />
            </div>

            <div>
              <!-- Body is earth-800, not the earth-600 used elsewhere: dimmed to 70%
                   earth-600 falls to 2.5:1, while earth-800 holds 4.72:1. -->
              <h3 class="text-xl font-semibold tracking-tight text-earth-900 sm:text-2xl">
                {{ item.title }}
              </h3>
              <p class="mt-2 text-base leading-relaxed text-earth-800 sm:text-lg">
                {{ item.body }}
              </p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </div>
</template>
