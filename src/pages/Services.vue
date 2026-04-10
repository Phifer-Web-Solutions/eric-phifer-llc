<script setup lang="ts">
import { RouterLink } from 'vue-router';

const techStack = [
  { label: 'Vue 3', icon: 'vuedotjs' },
  { label: 'TypeScript', icon: 'typescript' },
  { label: 'Tailwind CSS', icon: 'tailwindcss' },
  { label: 'Vite', icon: 'vite' },
  { label: 'Sanity CMS', icon: 'sanity' },
  { label: 'Netlify', icon: 'netlify' },
  { label: 'Auth0', icon: 'auth0' },
  { label: 'Turso', icon: 'sqlite' },
  { label: 'Node.js', icon: 'nodedotjs' },
  { label: 'Stripe', icon: 'stripe' },
];
</script>

<template>
  <main class="page page--services">
    <!-- ── Header ── -->
    <section class="services-header">
      <h1>Services</h1>
      <p class="services-header__sub">Three disciplines, clearly scoped.</p>
    </section>

    <!-- ── 01 Full-Stack Builds ── -->
    <section class="service-section">
      <div class="service-section__inner">
        <span class="service-label">01 — Full-Stack Builds</span>
        <h2>The full build — layout, code, and everything between.</h2>
        <p class="service-desc">
          Most developers need a designer to hand them something before they
          can start. I don't. I handle the full build — layout, visual system,
          content structure, and code — so organizations without a dedicated
          design team can still get a site that looks considered and works well.
          It's not a design agency process. It's a builder's process, with an
          eye for the visual details that matter.
        </p>
        <div class="service-fit">
          <strong>Right fit for:</strong>
          <span>
            Organizations that need the whole thing handled, not just the code.
          </span>
        </div>
        <p class="service-not-fit">
          Not the right fit if you need high-fidelity Figma deliverables or
          brand identity work from scratch.
        </p>
        <p class="service-deliverables">
          Layout — Visual system — Content structure — Component build — Launch
        </p>
      </div>
    </section>

    <!-- ── 02 Web Development ── -->
    <section class="service-section">
      <div class="service-section__inner">
        <span class="service-label">02 — Web Development</span>
        <h2>Modern stack, no black boxes.</h2>
        <p class="service-desc">
          Full-stack web development with a bias toward maintainability and
          clean handoffs. Every project is version-controlled, documented, and
          built so the next person — whether that's you, your team, or another
          developer — can pick it up without a call with me first. No
          proprietary lock-in, no mystery code.
        </p>

        <div class="stack-grid">
          <div v-for="tech in techStack" :key="tech.label" class="stack-tile">
            <img
              :src="`https://cdn.simpleicons.org/${tech.icon}/a8a29e`"
              :alt="tech.label"
              class="stack-tile__icon"
              width="32"
              height="32"
              loading="lazy"
            />
            <span class="stack-tile__label">{{ tech.label }}</span>
          </div>
        </div>

        <div class="service-fit">
          <strong>Right fit for:</strong>
          <span>
            Agencies with design-complete projects needing development,
            or organizations that need a full build with ongoing
            maintenance included from day one.
          </span>
        </div>
      </div>
    </section>

    <!-- ── Divider ── -->
    <div class="section-divider">
      <span class="section-divider__label">Local Service</span>
    </div>

    <!-- ── 03 IT Support ── -->
    <section class="service-section">
      <div class="service-section__inner">
        <span class="service-label">03 — IT Support</span>
        <h2>Local, residential IT support for Fruita and the Grand Valley.</h2>
        <p class="service-desc">
          This is hands-on, in-person tech support for residents in and around
          Fruita, Colorado. Hardware troubleshooting, software setup, network
          configuration, device cleanup, and basic security hardening.
        </p>
        <p class="service-desc">
          Available in-person to residents in and around Fruita, CO.
          Remote support considered case by case.
        </p>
      </div>
    </section>

    <!-- ── Contact nudge ── -->
    <section class="contact-nudge">
      <p>
        Questions about scope or fit? →
        <RouterLink to="/contact">contact</RouterLink>
      </p>
    </section>
  </main>
</template>

<style scoped>
.services-header {
  max-width: 700px;
  padding: 10rem 2rem 4rem;
  margin: 0 auto;
}

.services-header__sub {
  font-size: 1.25rem;
  color: var(--color-text-secondary);
  margin-top: 1rem;
}

/* ── Service sections ── */
.service-section {
  padding: 4rem 2rem;
}

.service-section__inner {
  max-width: 700px;
  margin: 0 auto;
}

.service-label {
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-primary);
  display: block;
  margin-bottom: 1rem;
}

.service-section h2 {
  margin-bottom: 1.5rem;
}

.service-desc {
  color: var(--color-text-secondary);
  font-size: 1rem;
  line-height: 1.75;
  margin-bottom: 1.5rem;
}

.service-fit {
  color: var(--color-text-secondary);
  font-size: 0.9375rem;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.service-fit strong {
  color: var(--color-text-primary);
  display: block;
  margin-bottom: 0.25rem;
}

.service-not-fit {
  color: var(--color-text-secondary);
  font-size: 0.875rem;
  font-style: italic;
  margin-bottom: 1.5rem;
}

.service-deliverables {
  color: var(--color-text-secondary);
  font-size: 0.9375rem;
  font-style: italic;
}

/* ── Stack grid ── */
.stack-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 2rem 0;
}

.stack-tile {
  width: 88px;
  height: 72px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  transition: border-color 200ms ease;
}

.stack-tile:hover {
  border-color: var(--color-primary);
}

.stack-tile__icon {
  width: 32px;
  height: 32px;
}

.stack-tile__label {
  font-size: 0.7rem;
  font-weight: 500;
  color: var(--color-text-secondary);
}

/* ── Divider ── */
.section-divider {
  border-top: 1px solid var(--color-border);
  text-align: center;
  padding: 0;
  position: relative;
  max-width: 72rem;
  margin: 2rem auto;
}

.section-divider__label {
  position: relative;
  top: -0.75rem;
  background: var(--color-bg);
  padding: 0 1rem;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-secondary);
}

/* ── Contact nudge ── */
.contact-nudge {
  max-width: 72rem;
  margin: 0 auto;
  padding: 4rem 2rem 6rem;
  text-align: right;
}

.contact-nudge p {
  color: var(--color-text-secondary);
  font-size: 0.9375rem;
}

.contact-nudge a {
  color: var(--color-primary);
  text-decoration: underline;
}
</style>
