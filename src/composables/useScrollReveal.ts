import { onMounted, onUnmounted, type Ref } from 'vue';

interface ScrollRevealOptions {
  threshold?: number;
  delay?: number;
}

export function useScrollReveal(
  el: Ref<HTMLElement | null>,
  options: ScrollRevealOptions = {},
) {
  const { threshold = 0.15, delay = 0 } = options;
  let observer: IntersectionObserver | null = null;

  onMounted(() => {
    if (!el.value) return;

    el.value.classList.add('reveal-hidden');

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            if (delay > 0) {
              setTimeout(() => {
                target.classList.remove('reveal-hidden');
                target.classList.add('reveal-visible');
              }, delay);
            } else {
              target.classList.remove('reveal-hidden');
              target.classList.add('reveal-visible');
            }
            observer?.unobserve(target);
          }
        }
      },
      { threshold },
    );

    observer.observe(el.value);
  });

  onUnmounted(() => {
    observer?.disconnect();
  });
}
