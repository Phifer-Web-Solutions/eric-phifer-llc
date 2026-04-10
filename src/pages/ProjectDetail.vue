<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import { sanityClient } from '@/lib/sanity';
import { sanityImage } from '@/composables/useSanityImage';
import type { Project } from '@/composables/useProjects';

const route = useRoute();
const project = ref<Project | null>(null);
const loading = ref(true);
const notFound = ref(false);

const DETAIL_QUERY = `*[_type == "project" && slug.current == $slug][0] {
  _id, name, slug, category, filter, role, collaborator, description,
  stack, url, featured, comingSoon, order,
  image { ..., asset-> { _id, url } }
}`;

onMounted(async () => {
  try {
    const result = await sanityClient.fetch<Project | null>(DETAIL_QUERY, {
      slug: route.params.slug,
    });
    if (!result) {
      notFound.value = true;
    } else {
      project.value = result;
    }
  } catch (e) {
    console.error(e);
    notFound.value = true;
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <main class="page page--project-detail">
    <!-- Loading -->
    <div v-if="loading" class="detail-loading">
      <div class="detail-loading__ring"></div>
    </div>

    <!-- Not found -->
    <div v-else-if="notFound" class="detail-not-found">
      <p>Project not found.</p>
      <RouterLink to="/work" class="detail-back">← Back to Work</RouterLink>
    </div>

    <!-- Project content -->
    <template v-else-if="project">
      <!-- Hero image -->
      <div v-if="project.image" class="detail-hero">
        <div class="detail-hero__overlay"></div>
        <img
          :src="sanityImage(project.image).width(1440).height(480).fit('crop').auto('format').url()"
          :alt="project.name"
          class="detail-hero__img"
        />
      </div>
      <div v-else class="detail-hero detail-hero--empty"></div>

      <!-- Content -->
      <div class="detail-content">
        <RouterLink to="/work" class="detail-back">← Back to Work</RouterLink>

        <!-- Category + role -->
        <p class="detail-meta">
          <span class="detail-meta__category">{{ project.category }}</span>
          <template v-if="project.role === 'Development Contribution'">
            <span class="detail-meta__sep"> · </span>
            <span class="detail-meta__role">Development Contribution</span>
          </template>
        </p>

        <!-- Name -->
        <h1 class="detail-name">{{ project.name }}</h1>

        <!-- Description -->
        <p class="detail-desc">{{ project.description }}</p>

        <!-- Collaborator -->
        <p v-if="project.collaborator" class="detail-collaborator">
          {{ project.collaborator }}
        </p>

        <!-- Stack -->
        <div v-if="project.stack?.length" class="detail-stack">
          <p class="detail-stack__label">Stack</p>
          <div class="detail-stack__chips">
            <span v-for="tech in project.stack" :key="tech" class="chip">{{ tech }}</span>
          </div>
        </div>

        <!-- Live URL -->
        <a
          v-if="project.url"
          :href="project.url"
          target="_blank"
          rel="noopener noreferrer"
          class="detail-live"
        >
          View live site →
        </a>

        <!-- Bottom nav -->
        <div class="detail-bottom-nav">
          <RouterLink to="/work" class="detail-back detail-back--bottom">← Back to Work</RouterLink>
        </div>
      </div>
    </template>
  </main>
</template>

<style scoped>
/* ── Loading ── */
.detail-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
}

.detail-loading__ring {
  width: 2rem;
  height: 2rem;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* ── Not found ── */
.detail-not-found {
  max-width: 720px;
  padding: 12rem 2rem 6rem;
}

.detail-not-found p {
  color: var(--color-text-secondary);
  font-size: 1.125rem;
  margin-bottom: 1.5rem;
}

/* ── Hero image ── */
.detail-hero {
  width: 100%;
  overflow: hidden;
  position: relative;
}

.detail-hero__overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 120px;
  background: linear-gradient(to bottom, rgba(9, 9, 11, 0.6) 0%, transparent 100%);
  z-index: 1;
  pointer-events: none;
}

.detail-hero__img {
  width: 100%;
  max-height: 480px;
  object-fit: cover;
  display: block;
}

.detail-hero--empty {
  height: 320px;
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
}

/* ── Content ── */
.detail-content {
  max-width: 720px;
  padding: 0 clamp(1.5rem, 5vw, 4rem);
}

/* ── Back link ── */
.detail-back {
  display: inline-block;
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  text-decoration: none;
  transition: color 0.2s ease;
  margin-top: 2.5rem;
  margin-bottom: 2rem;
}

.detail-back:hover {
  color: var(--color-primary);
}

.detail-back--bottom {
  margin-top: 0;
  margin-bottom: 0;
}

/* ── Category + role ── */
.detail-meta {
  display: flex;
  align-items: center;
}

.detail-meta__category {
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-primary);
}

.detail-meta__sep {
  font-size: 0.8rem;
  color: var(--color-text-secondary);
  margin: 0 0.5rem;
}

.detail-meta__role {
  font-size: 0.8rem;
  color: var(--color-text-secondary);
}

/* ── Name ── */
.detail-name {
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 800;
  color: var(--color-text-primary);
  margin-top: 0.75rem;
  line-height: 1.1;
}

/* ── Description ── */
.detail-desc {
  font-size: 1.125rem;
  color: var(--color-text-secondary);
  max-width: 640px;
  line-height: 1.75;
  margin-top: 1.25rem;
}

/* ── Collaborator ── */
.detail-collaborator {
  font-style: italic;
  color: var(--color-text-secondary);
  font-size: 0.9rem;
  margin-top: 0.75rem;
}

/* ── Stack ── */
.detail-stack {
  margin-top: 2.5rem;
}

.detail-stack__label {
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-primary);
}

.detail-stack__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 0.75rem;
}

.chip {
  font-size: 0.7rem;
  padding: 4px 8px;
  background: var(--color-surface-2);
  color: var(--color-text-secondary);
  border-radius: 4px;
}

/* ── Live link ── */
.detail-live {
  display: inline-block;
  margin-top: 2rem;
  color: var(--color-primary);
  font-weight: 600;
  text-decoration: none;
  transition: text-decoration-color 0.2s ease;
}

.detail-live:hover {
  text-decoration: underline;
  color: var(--color-primary);
}

/* ── Bottom nav ── */
.detail-bottom-nav {
  margin-top: 5rem;
  padding-top: 2rem;
  border-top: 1px solid var(--color-border);
  padding-bottom: 4rem;
}
</style>
