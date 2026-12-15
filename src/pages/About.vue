<script setup lang="ts">
import { ref, onMounted } from 'vue';

const timeline = [
  { year: '2016', title: 'Started learning at 3am', note: 'HTML, CSS, and JavaScript through W3Schools — before every shift, every day.' },
  { year: '2017', title: 'Joined FedEx as a courier', note: 'Continued building and learning on the side.' },
  { year: '2018', title: 'First certification. First client. First LLC.', note: 'Udacity nanodegree earned. Began volunteering as web developer for The Joseph Center on WordPress. Registered Eric Phifer LLC with the state of Colorado.' },
  { year: '2019', title: 'Formal training complete', note: 'Wes Bos courses finished — React, Gatsby, Sanity CMS, Node.js, JavaScript.' },
  { year: '2020', title: 'First paid contract', note: 'Joseph Center volunteer work became a paying engagement.' },
  { year: '2022', title: 'Launched Phifer Web Solutions', note: 'Created the DBA specifically for web design and development. First major commercial builds.' },
  { year: '2023', title: 'Left FedEx — went full-time', note: 'Six years building on the side. Started IT support work with ORBS Computers.' },
  { year: '2024', title: 'Vue 3 becomes the standard', note: 'All new client builds moved to Vue 3. Early manual website audits — the seed of what would become the Health Check tool. Began A+ and Network+ coursework through StationX with Nathan House.' },
  { year: '2025', title: 'Climb13ers and Aspen accessibility update', note: 'Climb13ers platform build. Finalized accessibility compliance update for Aspen Recreation.' },
  { year: '2026', title: 'Full pipeline system complete', note: 'Client Dashboard, Health Check tool, Build Tools, and scaffolder all built. Actively migrating existing clients to Vue 3.' },
];

/* ── Staggered scroll reveal for timeline ── */
const entryRefs = ref<HTMLElement[]>([]);

function setEntryRef(el: unknown, index: number) {
  if (el instanceof HTMLElement) {
    entryRefs.value[index] = el;
  }
}

onMounted(() => {
  entryRefs.value.forEach((el, i) => {
    if (!el) return;
    el.classList.add('reveal-hidden');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setTimeout(() => {
              (entry.target as HTMLElement).classList.remove('reveal-hidden');
              (entry.target as HTMLElement).classList.add('reveal-visible');
            }, i * 80);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
  });
});
</script>

<template>
  <main class="page page--about">
    <!-- ── Header ── -->
    <section class="about-header">
      <h1>About</h1>
    </section>

    <!-- ── Intro ── -->
    <section class="about-intro">
      <p class="about-intro__lead">
        I'm Eric Phifer — a web developer and IT technician based in Fruita,
        Colorado. I've been doing this work since 2018, mostly for nonprofits,
        churches, and community organizations that need a reliable web presence
        and don't have a technical person on staff.
      </p>
    </section>

    <!-- ── Body prose ── -->
    <section class="about-prose">
      <p>
        It started at 3am. I was working full-time as a courier at FedEx
        and spending every spare hour before my shift teaching myself to
        code — HTML and CSS through W3Schools first, then JavaScript, then
        React and Gatsby through Wes Bos. I didn't have a CS degree or a
        bootcamp. I had a goal: work from home, take care of my family, and
        build something that would serve the community I live in.
      </p>
      <p>
        In 2018, I earned my first certification — a Udacity nanodegree in
        programming — and started volunteering as a web developer for The
        Joseph Center, a nonprofit serving people experiencing homelessness
        in the Grand Valley. That first site was WordPress and Elementor.
        The volunteer work eventually became a contract. I've rebuilt the
        site four times since — it's now on its fifth iteration, maintained
        monthly, running on Vue 3 and Sanity. That relationship has lasted
        seven years because the work is built to last.
      </p>
      <p>
        I kept the day job at FedEx for six years while the business grew.
        In 2023 I made the leap — left the courier route and went full-time.
        Around the same time I started doing hands-on IT support for local
        residents through a partnership with ORBS Computers, later continuing
        that work with Computer Solutions.
      </p>
      <p>
        Today I run a solo practice under Phifer Web Solutions. Every project
        is documented, version-controlled, and built with maintenance in mind
        from the start — not bolted on after launch. Most of my clients are
        organizations doing work that matters in their communities.
        That's not an accident.
      </p>
    </section>

    <!-- ── Timeline ── -->
    <section class="about-timeline">
      <h2>A record of the work</h2>
      <div class="timeline">
        <div
          v-for="(entry, i) in timeline"
          :key="entry.year"
          :ref="(el) => setEntryRef(el, i)"
          class="timeline__entry"
        >
          <span class="timeline__year">{{ entry.year }}</span>
          <div class="timeline__body">
            <strong class="timeline__title">{{ entry.title }}</strong>
            <p class="timeline__note">{{ entry.note }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ── How I work ── -->
    <section class="about-how">
      <h2>How I work</h2>
      <div class="how-card">
        <p>
          Communication is async-first. I document decisions, share progress
          through version control, and write things down so nothing depends on
          a meeting that could have been a message.
        </p>
        <p>
          Handoffs are clean. Every project includes documentation — not just
          for me, but for whoever touches it next. If I get hit by a bus,
          your site still works and your next developer can pick it up.
        </p>
        <p>
          Maintenance is built into every build, not added after. Managed
          hosting and domain, security monitoring and updates, bug fixes from
          the original build, and direct support from me are part of the
          deal — not an upsell.
        </p>
      </div>
    </section>
  </main>
</template>

<style scoped>
.about-header {
  max-width: 700px;
  margin: 0 auto;
  padding: 10rem 2rem 3rem;
}

/* ── Intro ── */
.about-intro {
  max-width: 700px;
  margin: 0 auto;
  padding: 0 2rem 3rem;
}

.about-intro__lead {
  font-size: 1.25rem;
  color: var(--color-text-primary);
  line-height: 1.75;
}

/* ── Prose ── */
.about-prose {
  max-width: 680px;
  margin: 0 auto;
  padding: 0 2rem 4rem;
}

.about-prose p {
  color: var(--color-text-secondary);
  font-size: 1rem;
  line-height: 1.75;
  margin-bottom: 1.5rem;
}

/* ── Timeline ── */
.about-timeline {
  max-width: 700px;
  margin: 0 auto;
  padding: 0 2rem 4rem;
}

.about-timeline h2 {
  margin-bottom: 2.5rem;
}

.timeline {
  border-left: 2px solid var(--color-border);
  padding-left: 2rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.timeline__entry {
  display: flex;
  gap: 1.5rem;
  align-items: flex-start;
}

.timeline__year {
  font-family: 'Courier New', Courier, monospace;
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--color-primary);
  flex-shrink: 0;
  min-width: 3rem;
}

.timeline__body {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.timeline__title {
  color: var(--color-text-primary);
  font-size: 1rem;
  font-weight: 600;
}

.timeline__note {
  color: var(--color-text-secondary);
  font-size: 0.875rem;
  line-height: 1.6;
}

/* ── How I work ── */
.about-how {
  max-width: 700px;
  margin: 0 auto;
  padding: 0 2rem 6rem;
}

.about-how h2 {
  margin-bottom: 1.5rem;
}

.how-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 2.5rem;
}

.how-card p {
  color: var(--color-text-secondary);
  font-size: 1rem;
  line-height: 1.75;
  margin-bottom: 1.25rem;
}

.how-card p:last-child {
  margin-bottom: 0;
}

@media (max-width: 768px) {
  .timeline__entry {
    flex-direction: column;
    gap: 0.25rem;
  }
}
</style>
