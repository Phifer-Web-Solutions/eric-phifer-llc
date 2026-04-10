<script setup lang="ts">
import { ref, computed, onMounted, watch, nextTick } from 'vue';
import { RouterLink } from 'vue-router';
import { useProjects } from '@/composables/useProjects';
import { sanityImage } from '@/composables/useSanityImage';

const { projects, loading, error } = useProjects();

const filters = ['All', 'Full Stack', 'Web Development', 'Tools', 'IT'];
const activeFilter = ref('All');

const isAllFilter = computed(() => activeFilter.value === 'All');

const fullBuildProjects = computed(() =>
  projects.value.filter((p) => p.role === 'Full Build'),
);

const contributionProjects = computed(() =>
  projects.value.filter((p) => p.role === 'Development Contribution'),
);

const filteredProjects = computed(() => {
  if (isAllFilter.value) return projects.value;
  return projects.value.filter((p) => p.filter === activeFilter.value);
});

/* ── Scroll reveal (staggered) ── */
const cardRefs = ref<HTMLElement[]>([]);

function setCardRef(el: unknown, index: number) {
  if (el instanceof HTMLElement) {
    cardRefs.value[index] = el;
  }
}

function applyReveal() {
  cardRefs.value.forEach((el, i) => {
    if (!el) return;
    el.classList.add('reveal-hidden');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setTimeout(() => {
              (entry.target as HTMLElement).classList.remove('reveal-hidden');
              (entry.target as HTMLElement).classList.add('reveal-visible');
            }, i * 50);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
  });
}

watch(filteredProjects, async () => {
  cardRefs.value = [];
  await nextTick();
  applyReveal();
});

onMounted(() => {
  watch(loading, (val) => {
    if (!val) nextTick(applyReveal);
  }, { immediate: true });
});
</script>

<template>
  <main class="page page--work">
    <section class="work-header">
      <h1>Work</h1>
      <div class="filter-bar">
        <button
          v-for="f in filters"
          :key="f"
          class="filter-pill"
          :class="{ 'filter-pill--active': activeFilter === f }"
          @click="activeFilter = f"
        >
          {{ f }}
        </button>
      </div>
    </section>

    <!-- Loading skeleton -->
    <section v-if="loading" class="work-grid">
      <div v-for="n in 4" :key="n" class="work-card work-card--skeleton">
        <div class="work-card__image"></div>
        <div class="work-card__content">
          <span class="skeleton-line skeleton-line--sm"></span>
          <span class="skeleton-line skeleton-line--lg"></span>
          <span class="skeleton-line skeleton-line--md"></span>
        </div>
      </div>
    </section>

    <!-- Error -->
    <p v-else-if="error" class="work-error">Couldn't load projects.</p>

    <!-- Grouped grid (All filter) -->
    <template v-else-if="isAllFilter">
      <section v-if="fullBuildProjects.length" class="work-grid">
        <RouterLink
          v-for="(project, i) in fullBuildProjects"
          :key="project._id"
          :to="`/work/${project.slug?.current}`"
          :ref="(el) => setCardRef(el, i)"
          class="work-card"
          :class="{ 'work-card--soon': project.comingSoon }"
        >
          <div class="work-card__image">
            <img
              v-if="project.image"
              :src="sanityImage(project.image).width(800).height(600).fit('crop').auto('format').url()"
              :alt="project.name"
              class="work-card__img"
            />
            <span v-if="project.comingSoon" class="work-card__badge">Coming soon</span>
          </div>
          <div class="work-card__content">
            <span class="work-card__category">{{ project.category }}</span>
            <h3 class="work-card__name">{{ project.name }}</h3>
            <p class="work-card__desc">{{ project.description }}</p>
            <div class="work-card__stack">
              <span v-for="tech in project.stack" :key="tech" class="chip">{{ tech }}</span>
            </div>
          </div>
        </RouterLink>
      </section>

      <section v-if="contributionProjects.length" class="work-group">
        <div class="work-group__header">
          <p class="work-group__label">Development Contributions</p>
          <p class="work-group__sub">Projects built in collaboration — my role noted on each.</p>
        </div>
        <div class="work-grid work-grid--inline">
          <RouterLink
            v-for="(project, i) in contributionProjects"
            :key="project._id"
            :to="`/work/${project.slug?.current}`"
            :ref="(el) => setCardRef(el, fullBuildProjects.length + i)"
            class="work-card"
            :class="{ 'work-card--soon': project.comingSoon }"
          >
            <div class="work-card__image">
              <img
                v-if="project.image?.asset?.url"
                :src="project.image.asset.url"
                :alt="project.name"
                class="work-card__img"
              />
              <span v-if="project.comingSoon" class="work-card__badge">Coming soon</span>
            </div>
            <div class="work-card__content">
              <span class="work-card__category">{{ project.category }}</span>
              <h3 class="work-card__name">{{ project.name }}</h3>
              <p class="work-card__desc">{{ project.description }}</p>
              <div class="work-card__stack">
                <span v-for="tech in project.stack" :key="tech" class="chip">{{ tech }}</span>
              </div>
            </div>
          </RouterLink>
        </div>
      </section>
    </template>

    <!-- Flat filtered grid (specific filter) -->
    <section v-else class="work-grid">
      <RouterLink
        v-for="(project, i) in filteredProjects"
        :key="project._id"
        :to="`/work/${project.slug?.current}`"
        :ref="(el) => setCardRef(el, i)"
        class="work-card"
        :class="{ 'work-card--soon': project.comingSoon }"
      >
        <div class="work-card__image">
          <img
            v-if="project.image?.asset?.url"
            :src="project.image.asset.url"
            :alt="project.name"
            class="work-card__img"
          />
          <span v-if="project.comingSoon" class="work-card__badge">Coming soon</span>
        </div>
        <div class="work-card__content">
          <span class="work-card__category">{{ project.category }}</span>
          <h3 class="work-card__name">{{ project.name }}</h3>
          <p class="work-card__desc">{{ project.description }}</p>
          <div class="work-card__stack">
            <span v-for="tech in project.stack" :key="tech" class="chip">{{ tech }}</span>
          </div>
        </div>
      </RouterLink>
    </section>
  </main>
</template>

<style scoped>
.work-header {
  max-width: 72rem;
  margin: 0 auto;
  padding: 10rem 2rem 3rem;
}

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 2rem;
}

.filter-pill {
  padding: 0.4rem 1rem;
  font-size: 0.8125rem;
  font-weight: 500;
  border: none;
  border-radius: 100px;
  cursor: pointer;
  background: var(--color-surface);
  color: var(--color-text-secondary);
  transition: background-color 0.2s ease, color 0.2s ease;
}

.filter-pill:hover {
  color: var(--color-text-primary);
}

.filter-pill--active {
  background: var(--color-primary);
  color: #09090b;
}

.filter-pill:focus-visible {
  outline: 3px dashed var(--color-primary);
  outline-offset: 2px;
}

.work-grid {
  max-width: 72rem;
  margin: 0 auto;
  padding: 0 2rem 6rem;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
}

.work-group {
  max-width: 72rem;
  margin: 0 auto;
  padding: 0 2rem 6rem;
}

.work-group__header {
  margin-bottom: 2rem;
}

.work-group__label {
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-primary);
}

.work-group__sub {
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  margin-top: 0.25rem;
}

.work-grid--inline {
  padding: 0;
}

.work-error {
  max-width: 72rem;
  margin: 0 auto;
  padding: 2rem;
  color: var(--color-text-secondary);
}

.work-card {
  display: block;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  overflow: hidden;
  transition: border-color 0.2s ease;
  text-decoration: none;
  cursor: pointer;
  color: inherit;
}

.work-card:hover {
  border-color: var(--color-primary);
  color: inherit;
}

.work-card--soon {
  opacity: 0.5;
}

.work-card--skeleton {
  opacity: 0.4;
  pointer-events: none;
}

.work-card__image {
  aspect-ratio: 4 / 3;
  background: var(--color-surface-2);
  position: relative;
  overflow: hidden;
}

.work-card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.work-card__badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--color-text-secondary);
  background: var(--color-surface);
  padding: 0.25rem 0.75rem;
  border-radius: 100px;
}

.work-card__content {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.work-card__category {
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-primary);
}

.work-card__name {
  font-family: var(--font-heading);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-text-primary);
}

.work-card__desc {
  color: var(--color-text-secondary);
  font-size: 0.875rem;
  line-height: 1.6;
}

.work-card__stack {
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

/* Skeleton lines */
.skeleton-line {
  display: block;
  height: 0.75rem;
  background: var(--color-surface-2);
  border-radius: 4px;
}

.skeleton-line--sm { width: 4rem; }
.skeleton-line--md { width: 70%; margin-top: 0.5rem; }
.skeleton-line--lg { width: 50%; margin-top: 0.5rem; }

@media (max-width: 768px) {
  .work-grid {
    grid-template-columns: 1fr;
  }
}
</style>
