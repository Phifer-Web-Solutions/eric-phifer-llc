<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { RouterLink } from 'vue-router';
import { Menu, X } from 'lucide-vue-next';

const mobileOpen = ref(false);
const scrolled = ref(false);

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

function onScroll() {
  scrolled.value = window.scrollY > 60;
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }));
onUnmounted(() => window.removeEventListener('scroll', onScroll));
</script>

<template>
  <header class="site-header" :class="{ 'site-header--scrolled': scrolled }">
    <div class="site-header__inner">
      <RouterLink to="/" class="site-header__logo" @click="mobileOpen = false">
        Eric Phifer
      </RouterLink>

      <nav class="site-header__nav">
        <RouterLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="site-header__link"
        >
          {{ link.label }}
        </RouterLink>
      </nav>

      <button
        class="site-header__hamburger"
        :aria-label="mobileOpen ? 'Close menu' : 'Open menu'"
        :aria-expanded="mobileOpen"
        @click="mobileOpen = !mobileOpen"
      >
        <X v-if="mobileOpen" :size="24" />
        <Menu v-else :size="24" />
      </button>
    </div>

    <!-- Mobile overlay -->
    <Transition name="overlay">
      <div v-if="mobileOpen" class="site-header__overlay" @click.self="mobileOpen = false">
        <nav class="site-header__overlay-nav">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="site-header__overlay-link"
            @click="mobileOpen = false"
          >
            {{ link.label }}
          </RouterLink>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  background-color: transparent;
  border-bottom: 1px solid transparent;
  transition: background-color 300ms ease, border-color 300ms ease;
}

.site-header--scrolled {
  background-color: var(--color-surface);
  border-bottom-color: var(--color-border);
  backdrop-filter: blur(12px);
}

.site-header__inner {
  max-width: 72rem;
  margin: 0 auto;
  padding: 0 1.5rem;
  height: 4rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.site-header__logo {
  font-family: var(--font-heading);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-text-primary);
  text-decoration: none;
  flex-shrink: 0;
}

.site-header__logo:hover {
  color: var(--color-text-primary);
}

.site-header__nav {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.site-header__link {
  color: var(--color-text-secondary);
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.01em;
  text-decoration: none;
  transition: color 0.2s ease;
}

.site-header__link:hover {
  color: var(--color-text-primary);
}

.site-header__link.router-link-exact-active {
  color: var(--color-primary);
}

.site-header__hamburger {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--color-text-primary);
  padding: 0.375rem;
}

.site-header__logo:focus-visible,
.site-header__link:focus-visible,
.site-header__hamburger:focus-visible {
  outline: 3px dashed var(--color-primary);
  outline-offset: 2px;
}

/* ─── Mobile overlay ─── */
.site-header__overlay {
  position: fixed;
  inset: 0;
  z-index: 40;
  background-color: var(--color-bg);
  display: flex;
  align-items: center;
  justify-content: center;
}

.site-header__overlay-nav {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
}

.site-header__overlay-link {
  font-family: var(--font-heading);
  font-size: clamp(1.5rem, 5vw, 2.5rem);
  font-weight: 700;
  color: var(--color-text-secondary);
  text-decoration: none;
  transition: color 0.2s ease;
}

.site-header__overlay-link:hover {
  color: var(--color-text-primary);
}

.site-header__overlay-link.router-link-exact-active {
  color: var(--color-primary);
}

.site-header__overlay-link:focus-visible {
  outline: 3px dashed var(--color-primary);
  outline-offset: 4px;
}

/* Overlay transition */
.overlay-enter-active,
.overlay-leave-active {
  transition: opacity 0.3s ease;
}

.overlay-enter-from,
.overlay-leave-to {
  opacity: 0;
}

@media (max-width: 768px) {
  .site-header__nav {
    display: none;
  }

  .site-header__hamburger {
    display: flex;
  }
}
</style>
