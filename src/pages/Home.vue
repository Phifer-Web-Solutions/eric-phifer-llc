<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { RouterLink } from 'vue-router';
import { ChevronDown, Layers, Code, Wrench } from 'lucide-vue-next';
import { useScrollReveal } from '@/composables/useScrollReveal';
import { useProjects } from '@/composables/useProjects';
import { sanityImage } from '@/composables/useSanityImage';

const { projects, loading: projectsLoading, error: projectsError } = useProjects();
const featuredProjects = computed(() =>
  projects.value.filter((p) => p.featured).slice(0, 3),
);

/* ── Cursor-reactive gradient ── */
const gradientX = ref(30);
const gradientY = ref(60);
let raf = 0;

function onMouseMove(e: MouseEvent) {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => {
    gradientX.value = Math.round((e.clientX / window.innerWidth) * 100);
    gradientY.value = Math.round((e.clientY / window.innerHeight) * 100);
  });
}

onMounted(() => window.addEventListener('mousemove', onMouseMove));
onUnmounted(() => {
  window.removeEventListener('mousemove', onMouseMove);
  cancelAnimationFrame(raf);
});

/* ── Disciplines ── */
const disciplines = [
  {
    icon: Layers,
    title: 'Full-Stack Builds',
    description: 'End-to-end builds — layout, code, and content structure. No designer handoff required.',
  },
  {
    icon: Code,
    title: 'Web Development',
    description: 'Modern stack, clean handoffs. Every project is version-controlled, documented, and built to last.',
  },
  {
    icon: Wrench,
    title: 'IT Support',
    description: 'Local, residential tech support for Fruita and the Grand Valley. Hardware, software, and network troubleshooting.',
  },
];

/* ── Stats ── */
const stats = [
  { value: '10+', label: 'Years' },
  { value: '30+', label: 'Projects' },
  { value: 'Fruita, CO', label: 'Based' },
  { value: 'Monthly', label: 'Maintained' },
];

/* ── Scroll reveal ── */
const statsRef = ref<HTMLElement | null>(null);
useScrollReveal(statsRef);
</script>

<template>
  <main class="page page--home">
    <!-- ── Hero ── -->
    <section
      class="hero"
      :style="{
        background: `radial-gradient(600px circle at ${gradientX}% ${gradientY}%, rgba(245,158,11,0.08) 0%, transparent 70%), var(--color-bg)`,
      }"
    >
      <div class="hero__content">
        <p class="eyebrow">Web Designer · Developer · IT Technician</p>
        <h1>Eric Phifer</h1>
        <p class="hero__sub">
          A decade of building purposeful digital experiences —
          for organizations that matter, with people who care about the work.
        </p>
        <div class="hero__links">
          <RouterLink to="/work" class="hero__link">View the work →</RouterLink>
          <RouterLink to="/contact" class="hero__link">Get in touch →</RouterLink>
        </div>
      </div>
      <div class="hero__scroll-indicator">
        <ChevronDown :size="20" />
      </div>
    </section>

    <!-- ── Featured Work ── -->
    <section class="featured">
      <div class="featured__inner">
        <p class="eyebrow">Selected Work</p>

        <!-- Loading placeholders -->
        <div v-if="projectsLoading" class="featured__cards">
          <article v-for="n in 3" :key="n" class="project-card project-card--skeleton">
            <div class="project-card__image"></div>
            <div class="project-card__content">
              <span class="skeleton-line skeleton-line--sm"></span>
              <span class="skeleton-line skeleton-line--lg"></span>
              <span class="skeleton-line skeleton-line--md"></span>
            </div>
          </article>
        </div>

        <!-- Error -->
        <p v-else-if="projectsError" class="featured__error">Couldn't load projects.</p>

        <!-- Real cards -->
        <div v-else class="featured__cards">
          <RouterLink
            v-for="project in featuredProjects"
            :key="project._id"
            :to="`/work/${project.slug?.current}`"
            class="project-card"
          >
            <div class="project-card__image">
              <img
                v-if="project.image"
                :src="sanityImage(project.image).width(800).height(450).fit('crop').auto('format').url()"
                :alt="project.name"
                class="project-card__img"
              />
            </div>
            <div class="project-card__content">
              <span class="project-card__category">{{ project.category }}</span>
              <h3 class="project-card__name">{{ project.name }}</h3>
              <p class="project-card__desc">{{ project.description }}</p>
              <div class="project-card__stack">
                <span v-for="tech in project.stack" :key="tech" class="chip">{{ tech }}</span>
              </div>
            </div>
          </RouterLink>
        </div>

        <div class="featured__more">
          <RouterLink to="/work" class="text-link">View all work →</RouterLink>
        </div>
      </div>
    </section>

    <!-- ── Disciplines ── -->
    <section class="disciplines">
      <div class="disciplines__inner">
        <div v-for="d in disciplines" :key="d.title" class="discipline">
          <component :is="d.icon" :size="28" class="discipline__icon" />
          <h3 class="discipline__title">{{ d.title }}</h3>
          <p class="discipline__desc">{{ d.description }}</p>
        </div>
      </div>
    </section>

    <!-- ── Stats ── -->
    <section ref="statsRef" class="stats">
      <div class="stats__inner">
        <div v-for="stat in stats" :key="stat.label" class="stat">
          <span class="stat__value">{{ stat.value }}</span>
          <span class="stat__label">{{ stat.label }}</span>
        </div>
      </div>
    </section>

    <!-- ── Closing ── -->
    <section class="closing">
      <p class="closing__text">
        The work is the introduction. If you want to talk about what
        comes next, the
        <RouterLink to="/contact">contact page</RouterLink>
        is one click away.
      </p>
    </section>
  </main>
</template>

<style scoped>
/* ── Eyebrow (reused) ── */
.eyebrow {
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-primary);
}

/* ── Hero ── */
.hero {
  position: relative;
  height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0 clamp(2rem, 8vw, 8rem);
}

.hero__content {
  max-width: 900px;
  text-align: left;
}

.hero__sub {
  font-size: 1.25rem;
  color: var(--color-text-secondary);
  max-width: 600px;
  margin-top: 1.5rem;
  line-height: 1.75;
}

.hero__links {
  display: flex;
  gap: 2rem;
  margin-top: 2.5rem;
}

.hero__link {
  color: var(--color-primary);
  font-weight: 600;
  text-decoration: none;
  transition: text-decoration-color 0.2s ease;
}

.hero__link:hover {
  text-decoration: underline;
  color: var(--color-primary);
}

.hero__scroll-indicator {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  color: var(--color-text-secondary);
  opacity: 0.4;
  animation: bob 2s ease-in-out infinite;
}

@keyframes bob {
  0%, 100% { transform: translateX(-50%) translateY(0); }
  50% { transform: translateX(-50%) translateY(6px); }
}

/* ── Featured Work ── */
.featured {
  padding: 8rem 2rem;
}

.featured__inner {
  max-width: 72rem;
  margin: 0 auto;
}

.featured__cards {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  margin-top: 3rem;
}

.project-card {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  cursor: pointer;
  transition: border-color 0.2s ease;
}

.project-card:hover {
  border-color: var(--color-primary);
  color: inherit;
}

.project-card--skeleton {
  opacity: 0.4;
  pointer-events: none;
}

.project-card__image {
  aspect-ratio: 16 / 9;
  background: var(--color-surface-2);
  border-right: 1px solid var(--color-border);
  overflow: hidden;
}

.project-card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.featured__error {
  color: var(--color-text-secondary);
  margin-top: 2rem;
}

.skeleton-line {
  display: block;
  height: 0.75rem;
  background: var(--color-surface-2);
  border-radius: 4px;
}

.skeleton-line--sm { width: 4rem; }
.skeleton-line--md { width: 70%; margin-top: 0.5rem; }
.skeleton-line--lg { width: 50%; margin-top: 0.5rem; }

.project-card__content {
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.5rem;
}

.project-card__category {
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-primary);
}

.project-card__name {
  font-family: var(--font-heading);
  font-size: 1.375rem;
  font-weight: 700;
  color: var(--color-text-primary);
}

.project-card__desc {
  color: var(--color-text-secondary);
  font-size: 0.9375rem;
  line-height: 1.6;
}

.project-card__stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.chip {
  font-size: 0.7rem;
  padding: 0.2rem 0.6rem;
  background: var(--color-surface-2);
  color: var(--color-text-secondary);
  border-radius: 4px;
}

.featured__more {
  text-align: right;
  margin-top: 2rem;
}

.text-link {
  color: var(--color-primary);
  font-weight: 600;
  text-decoration: none;
}

.text-link:hover {
  text-decoration: underline;
  color: var(--color-primary);
}

/* ── Disciplines ── */
.disciplines {
  background: var(--color-surface);
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
  padding: 4rem 2rem;
}

.disciplines__inner {
  max-width: 72rem;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3rem;
}

.discipline__icon {
  color: var(--color-primary);
  margin-bottom: 1rem;
}

.discipline__title {
  font-family: var(--font-heading);
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-text-primary);
  margin-bottom: 0.5rem;
}

.discipline__desc {
  color: var(--color-text-secondary);
  font-size: 0.9375rem;
  line-height: 1.6;
}

/* ── Stats ── */
.stats {
  padding: 6rem 2rem;
}

.stats__inner {
  max-width: 72rem;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  gap: 4rem;
  flex-wrap: wrap;
}

.stat {
  text-align: center;
}

.stat__value {
  display: block;
  font-family: var(--font-heading);
  font-size: 2rem;
  font-weight: 800;
  color: var(--color-primary);
}

.stat__label {
  display: block;
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  margin-top: 0.25rem;
}

/* ── Closing ── */
.closing {
  padding: 6rem 2rem;
  text-align: center;
}

.closing__text {
  max-width: 640px;
  margin: 0 auto;
  font-style: italic;
  font-size: 1.125rem;
  color: var(--color-text-secondary);
  line-height: 1.75;
}

.closing__text a {
  color: var(--color-primary);
  text-decoration: underline;
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .project-card {
    grid-template-columns: 1fr;
  }

  .project-card__image {
    border-right: none;
    border-bottom: 1px solid var(--color-border);
  }

  .disciplines__inner {
    grid-template-columns: 1fr;
  }

  .stats__inner {
    gap: 2.5rem;
  }

  .hero__links {
    flex-direction: column;
    gap: 1rem;
  }
}
</style>
