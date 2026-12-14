<template>
  <!doctype html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta
        name="description"
        content="Northstar Studio helps ambitious teams find clarity, tell a better story, and build digital experiences that move them forward."
      />
      <meta name="theme-color" content="#f8f7f3" />
      <title>Northstar Studio — Make your next move matter</title>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap"
        rel="stylesheet"
      />
      <link rel="stylesheet" href="/assets/css/app.css" />
    </head>
    <body class="bg-paper font-body text-ink antialiased">
      <a
        class="sr-only z-50 rounded-full bg-white px-5 py-3 text-ink focus:fixed focus:left-4 focus:top-4 focus:not-sr-only"
        href="#main"
      >Skip to content</a
      >

      <header class="relative z-20 border-b border-ink/10">
        <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <a class="flex items-center gap-3" href="#" aria-label="Northstar Studio home">
            <span class="grid size-10 place-items-center rounded-full bg-forest text-white">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="size-5">
                <path d="M12 2.75 14.7 9.3 21.25 12l-6.55 2.7L12 21.25 9.3 14.7 2.75 12 9.3 9.3 12 2.75Z" fill="currentColor" />
              </svg>
            </span>
            <span class="font-display text-lg font-extrabold tracking-tight">
              Norton<span class="text-forest">.</span>
            </span>
          </a>

          <nav aria-label="Main navigation" class="hidden items-center gap-9 md:flex">
            <a class="text-sm font-medium text-muted transition hover:text-ink" href="#services">What we do</a>
            <a class="text-sm font-medium text-muted transition hover:text-ink" href="#approach">Our approach</a>
            <a class="text-sm font-medium text-muted transition hover:text-ink" href="#about">About us</a>
          </nav>

          <a
            class="hidden items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-white transition hover:bg-forest-dark sm:inline-flex"
            href="mailto:hello@northstar.example"
          >Let’s talk
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" class="size-4">
              <path d="M4.5 10h11m0 0-4.5-4.5M15.5 10 11 14.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
          <button
            id="menu-toggle"
            class="grid size-11 place-items-center rounded-full border border-ink/15 text-ink md:hidden"
            type="button"
            aria-label="Open navigation menu"
            aria-expanded="false"
            aria-controls="mobile-menu"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="size-5">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <main id="main">
        <section class="mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:px-10 lg:pb-28 lg:pt-24">
          <div class="max-w-2xl">
            <p class="mb-6 inline-flex items-center gap-2 rounded-full border border-forest/15 bg-forest/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-forest">
              Independent strategy & design studio
            </p>
            <h1 class="font-display text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              Make your next move <span class="text-forest">matter.</span>
            </h1>
            <p class="mt-7 max-w-xl text-lg leading-8 text-muted">
              We help ambitious teams find clarity, tell a better story, and create digital experiences built for what's next.
            </p>
            <div class="mt-9 flex flex-wrap items-center gap-4">
              <a
                class="inline-flex items-center gap-3 rounded-full bg-forest px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-forest/15 transition hover:-translate-y-0.5 hover:bg-forest-dark" href="mailto:hello@northstar.example"
              >
                Start a conversation
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" class="size-4">
                  <path d="M4.5 10h11m0 0-4.5-4.5M15.5 10 11 14.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </a>
              <a class="inline-flex items-center gap-2 px-3 py-3 text-sm font-semibold text-ink transition hover:text-forest" href="#services">
                Explore our work
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" class="size-4">
                  <path d="M10 4.5v11m0 0 4.5-4.5M10 15.5 5.5 11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </a>
            </div>
            <div class="mt-12 flex items-center gap-4 border-t border-ink/10 pt-6">
              <div class="flex -space-x-2" aria-hidden="true">
                <span class="grid size-9 place-items-center rounded-full border-2 border-paper bg-sand text-xs font-bold text-forest">S</span>
                <span class="grid size-9 place-items-center rounded-full border-2 border-paper bg-lilac text-xs font-bold text-ink">D</span>
                <span class="grid size-9 place-items-center rounded-full border-2 border-paper bg-forest/15 text-xs font-bold text-forest">B</span>
              </div>
              <p class="text-sm leading-6 text-muted">
                Small by design. <span class="font-semibold text-ink">All in on your ambition.</span>
              </p>
            </div>
          </div>

          <div class="relative mx-auto w-full max-w-xl lg:ml-auto">
            <div class="absolute -right-4 -top-4 size-28 rounded-full bg-lilac/60 blur-2xl sm:-right-8 sm:-top-8 sm:size-40"></div>
            <div class="absolute -bottom-5 -left-5 size-32 rounded-full bg-forest/10 blur-2xl sm:-bottom-8 sm:-left-8 sm:size-44"></div>
            <div class="relative overflow-hidden rounded-[2rem] bg-sand p-3 shadow-2xl shadow-ink/10">
              <img
                class="h-[390px] w-full rounded-[1.5rem] object-cover sm:h-[480px]"
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85"
                alt="Bright, thoughtfully designed creative studio with a shared work table"
                fetchpriority="high"
              />
              <div class="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/60 bg-white/90 p-5 shadow-xl backdrop-blur-md sm:bottom-9 sm:left-9 sm:right-9 sm:p-6">
                <p class="text-xs font-bold uppercase tracking-[0.15em] text-forest">A little more clarity</p>
                <p class="mt-2 font-display text-xl font-semibold tracking-tight sm:text-2xl">Big ideas deserve a clear direction.</p>
              </div>
            </div>
            <div class="absolute -left-5 top-14 hidden items-center gap-3 rounded-2xl border border-ink/5 bg-white px-4 py-3 shadow-lg sm:flex lg:-left-10">
              <span class="grid size-10 place-items-center rounded-xl bg-forest/10 text-forest">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="size-5">
                  <path d="M4 17.5 9 12l3.5 3.5L20 7.5M15 7.5h5v5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
              <span class="text-sm font-semibold">Strategy meets design</span>
            </div>
          </div>
        </section>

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
                <h3 class="mt-3 font-display text-2xl font-semibold tracking-tight">
                  Strategy & positioning
                </h3>
                <p class="mt-3 leading-7 text-muted">
                  Get clear on who you serve, what makes you different, and where to go from here.
                </p>
                <a
                  class="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest" href="mailto:hello@northstar.example?subject=Strategy and positioning"
                >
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
                <h3 class="mt-3 font-display text-2xl font-semibold tracking-tight">
                  Brand & identity
                </h3>
                <p class="mt-3 leading-7 text-muted">
                  Build a distinctive, consistent brand that sounds and feels unmistakably like you.
                </p>
                <a
                  class="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest" href="mailto:hello@northstar.example?subject=Brand and identity"
                >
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
                <h3 class="mt-3 font-display text-2xl font-semibold tracking-tight">
                  Digital experiences
                </h3>
                <p class="mt-3 leading-7 text-muted">
                  Turn a thoughtful plan into a clear, useful website people love to use.
                </p>
                <a
                  class="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest" href="mailto:hello@northstar.example?subject=Digital experiences"
                >
                  Explore digital
                  <span aria-hidden="true" class="transition group-hover:translate-x-1">→</span>
                </a>
              </article>
            </div>
          </div>
        </section>

        <section id="approach" class="overflow-hidden py-20 sm:py-24">
          <div class="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-10">
            <div class="relative">
              <div class="absolute -left-8 -top-8 size-36 rounded-full border border-forest/15"></div>
              <div class="absolute -left-2 -top-2 size-24 rounded-full border border-forest/15"></div>
              <div class="relative rounded-[2rem] bg-forest p-8 text-white sm:p-12">
                <p class="text-xs font-bold uppercase tracking-[0.18em] text-white/65">Better together</p>
                <p class="mt-8 font-display text-4xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl">
                  Clear thinking. <span class="text-lilac">Good energy.</span> Work that works.
                </p>
                <div class="mt-10 flex items-center justify-between border-t border-white/20 pt-5">
                  <span class="text-sm text-white/70">A thoughtful partner, not another vendor.</span>
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="size-8 text-lilac">
                    <path d="M12 2.75 14.7 9.3 21.25 12l-6.55 2.7L12 21.25 9.3 14.7 2.75 12 9.3 9.3 12 2.75Z" fill="currentColor" />
                  </svg>
                </div>
              </div>
            </div>

            <div id="about">
              <p class="text-xs font-bold uppercase tracking-[0.18em] text-forest">A good process, made personal</p>
              <h2 class="mt-4 font-display text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
                The best work happens when we're in it together.
              </h2>
              <p class="mt-5 text-base leading-7 text-muted">
                No bloated teams or one-size-fits-all playbooks. Just senior-level thinking, open collaboration, and a process shaped around the people and problem at hand.
              </p>
              <ul class="mt-8 space-y-5">
                <li class="flex gap-4">
                  <span class="grid size-7 shrink-0 place-items-center rounded-full bg-forest text-xs font-bold text-white">1</span>
                  <span>
                    <strong class="font-semibold">Listen first.</strong> We take time to understand your goals and the people you want to reach.
                  </span>
                </li>
                <li class="flex gap-4">
                  <span class="grid size-7 shrink-0 place-items-center rounded-full bg-forest text-xs font-bold text-white">2</span>
                  <span>
                    <strong class="font-semibold">Make a plan.</strong> We turn what we learn into a clear direction and useful next steps.
                  </span>
                </li>
                <li class="flex gap-4">
                  <span class="grid size-7 shrink-0 place-items-center rounded-full bg-forest text-xs font-bold text-white">3</span>
                  <span>
                    <strong class="font-semibold">Make it real.</strong> We build, learn, and refine with your team at every step.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section class="px-6 pb-20 sm:pb-24 lg:px-10">
          <div class="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-sand">
            <div class="grid gap-8 px-8 py-12 sm:px-12 sm:py-16 lg:grid-cols-[1fr_auto] lg:items-center lg:px-16">
              <div class="max-w-2xl">
                <p class="text-xs font-bold uppercase tracking-[0.18em] text-forest">Your next chapter starts here</p>
                <h2 class="mt-4 font-display text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
                  Have a good one in mind?
                </h2>
                <p class="mt-4 max-w-xl leading-7 text-muted">
                  Bring us the big question, the half-formed idea, or the thing you can't quite crack. We'd love to hear about it.
                </p>
              </div>
              <a
                class="inline-flex w-fit items-center gap-3 rounded-full bg-forest px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-forest-dark" href="mailto:hello@northstar.example"
              >
                Let's make it happen
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" class="size-4">
                  <path d="M4.5 10h11m0 0-4.5-4.5M15.5 10 11 14.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer class="border-t border-ink/10">
        <div class="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <a class="flex items-center gap-2 font-display text-base font-extrabold tracking-tight" href="#" aria-label="Northstar Studio home">
            <span class="grid size-8 place-items-center rounded-full bg-forest text-white">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="size-4">
                <path d="M12 2.75 14.7 9.3 21.25 12l-6.55 2.7L12 21.25 9.3 14.7 2.75 12 9.3 9.3 12 2.75Z" fill="currentColor" />
              </svg>
            </span>
            northstar<span class="-ml-2 text-forest">.</span>
          </a>
          <p class="text-sm text-muted">A fictional studio concept. Replace the sample brand and contact details before publishing.</p>
          <p class="text-sm text-muted">© <span id="year"></span> Northstar Studio</p>
        </div>
      </footer>

      <script>
        const menuToggle = document.querySelector("#menu-toggle");
        const mobileMenu = document.querySelector("#mobile-menu");

        menuToggle.addEventListener("click", () => {
          const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
          menuToggle.setAttribute("aria-expanded", String(!isExpanded));
          menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
          mobileMenu.classList.toggle("hidden", isExpanded);
          mobileMenu.classList.toggle("flex", !isExpanded);
        });

        mobileMenu.addEventListener("click", (event) => {
          if (event.target.closest("a")) {
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
            mobileMenu.classList.add("hidden");
            mobileMenu.classList.remove("flex");
          }
        });

        document.querySelector("#year").textContent = new Date().getFullYear();
      </script>
    </body>
  </html>
</template>