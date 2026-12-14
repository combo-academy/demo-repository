<script setup>
</script>

<template>
<!-- Services page -->
<section id="services" class="bg-white py-20 sm:py-24">
  <div class="mx-auto max-w-7xl px-6 lg:px-10">
    <div class="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
      <div>
        <p class="text-xs font-bold uppercase tracking-[0.18em] text-forest">How we help</p>
        <h2 class="mt-4 max-w-md font-display text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
          Good work starts with the right questions.
        </h2>
      </div>
      <p class="max-w-xl text-base leading-7 text-muted lg:justify-self-end">
        The best solutions aren't off the shelf. We bring thoughtful strategy and intentional design together to solve the challenge in front of you.
      </p>
    </div>

    <div class="mt-12 grid gap-5 md:grid-cols-3">
      <article class="group rounded-3xl border border-ink/10 bg-paper p-7 transition hover:-translate-y-1 hover:border-forest/20 hover:shadow-xl hover:shadow-ink/5">
        <span class="grid size-12 place-items-center rounded-2xl bg-forest/10 text-forest">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="size-6">
            <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" stroke-width="1.6" />
            <path d="m16 16 4.2 4.2M10.8 7.5v6.6M7.5 10.8h6.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
          </svg>
        </span>
        <p class="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-muted">01 / Find focus</p>
        <h3 class="mt-3 font-display text-2xl font-semibold tracking-tight">Strategy & positioning</h3>
        <p class="mt-3 leading-7 text-muted">Get clear on who you serve, what makes you different, and where to go from here.</p>
        <a class="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest" href="mailto:hello@northstar.example?subject=Strategy and positioning">
          Explore strategy
          <span aria-hidden="true" class="transition group-hover:translate-x-1">→</span>
        </a>
      </article>

      <article class="group rounded-3xl border border-ink/10 bg-paper p-7 transition hover:-translate-y-1 hover:border-forest/20 hover:shadow-xl hover:shadow-ink/5">
        <span class="grid size-12 place-items-center rounded-2xl bg-lilac/70 text-ink">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="size-6">
            <path d="M4 5.5h16v13H4zM8 9h8M8 12h5M8 15h3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </span>
        <p class="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-muted">02 / Tell your story</p>
        <h3 class="mt-3 font-display text-2xl font-semibold tracking-tight">Brand & identity</h3>
        <p class="mt-3 leading-7 text-muted">Build a distinctive, consistent brand that sounds and feels unmistakably like you.</p>
        <a class="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest" href="mailto:hello@northstar.example?subject=Brand and identity">
          Explore branding
          <span aria-hidden="true" class="transition group-hover:translate-x-1">→</span>
        </a>
      </article>

      <article class="group rounded-3xl border border-ink/10 bg-paper p-7 transition hover:-translate-y-1 hover:border-forest/20 hover:shadow-xl hover:shadow-ink/5">
        <span class="grid size-12 place-items-center rounded-2xl bg-sand text-forest">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="size-6">
            <rect x="4" y="4.5" width="16" height="15" rx="2.5" stroke="currentColor" stroke-width="1.6" />
            <path d="M4 9h16M9 9v10.5" stroke="currentColor" stroke-width="1.6" />
          </svg>
        </span>
        <p class="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-muted">03 / Build what's next</p>
        <h3 class="mt-3 font-display text-2xl font-semibold tracking-tight">Digital experiences</h3>
        <p class="mt-3 leading-7 text-muted">Turn a thoughtful plan into a clear, useful website people love to use.</p>
        <a class="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest" href="mailto:hello@northstar.example?subject=Digital experiences">
          Explore digital
          <span aria-hidden="true" class="transition group-hover:translate-x-1">→</span>
        </a>
      </article>
    </div>
  </div>
</section>
</template>