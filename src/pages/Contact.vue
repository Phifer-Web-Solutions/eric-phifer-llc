<script setup lang="ts">
import { ref } from 'vue';

const formEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;

const name = ref('');
const email = ref('');
const message = ref('');
const status = ref<'idle' | 'sending' | 'sent' | 'error'>('idle');

async function onSubmit() {
  if (!formEndpoint) {
    status.value = 'error';
    return;
  }
  status.value = 'sending';
  try {
    const res = await fetch(formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name: name.value, email: email.value, message: message.value }),
    });
    if (res.ok) {
      status.value = 'sent';
      name.value = '';
      email.value = '';
      message.value = '';
    } else {
      status.value = 'error';
    }
  } catch {
    status.value = 'error';
  }
}
</script>

<template>
  <main class="page page--contact">
    <section class="contact-header">
      <h1>Contact</h1>
      <p class="contact-header__sub">
        No intake form, no qualifying questions.
        If you want to talk about a project, send an email.
      </p>
      <a href="mailto:eric@ericphiferllc.com" class="contact-email">
        eric@ericphiferllc.com
      </a>
    </section>

    <section class="contact-form-section">
      <form v-if="status !== 'sent'" class="contact-form" @submit.prevent="onSubmit">
        <div class="contact-form__field">
          <label for="name">Name</label>
          <input id="name" v-model="name" type="text" required />
        </div>
        <div class="contact-form__field">
          <label for="email">Email</label>
          <input id="email" v-model="email" type="email" required />
        </div>
        <div class="contact-form__field">
          <label for="message">Message</label>
          <textarea id="message" v-model="message" rows="6" required></textarea>
        </div>
        <button type="submit" class="contact-form__submit" :disabled="status === 'sending'">
          {{ status === 'sending' ? 'Sending…' : 'Send' }}
        </button>
        <p v-if="status === 'error'" class="contact-form__error">
          Something went wrong. Try emailing directly instead.
        </p>
      </form>

      <div v-else class="contact-form__success">
        <p>Message sent. I'll get back to you soon.</p>
      </div>

      <p class="contact-note">
        Based in Fruita, CO — available for remote collaboration.
      </p>
    </section>
  </main>
</template>

<style scoped>
.page--contact {
  min-height: 100dvh;
}

.contact-header {
  max-width: 700px;
  padding: 10rem 2rem 3rem;
}

.contact-header__sub {
  font-size: 1.125rem;
  color: var(--color-text-secondary);
  margin-top: 1rem;
  line-height: 1.75;
}

.contact-email {
  display: inline-block;
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-primary);
  margin-top: 1.5rem;
  text-decoration: none;
  transition: text-decoration-color 0.2s ease;
}

.contact-email:hover {
  text-decoration: underline;
  color: var(--color-primary);
}

/* ── Form ── */
.contact-form-section {
  max-width: 480px;
  padding: 3rem 2rem 4rem;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.contact-form__field {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.contact-form__field label {
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--color-text-secondary);
}

.contact-form__field input,
.contact-form__field textarea {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  color: var(--color-text-primary);
  border-radius: 8px;
  padding: 0.75rem 1rem;
  font-family: var(--font-body);
  font-size: 1rem;
  transition: border-color 0.2s ease;
  resize: vertical;
}

.contact-form__field input:focus,
.contact-form__field textarea:focus {
  border-color: var(--color-primary);
  outline: none;
}

.contact-form__submit {
  align-self: flex-start;
  background: var(--color-primary);
  color: #09090b;
  font-weight: 700;
  font-size: 1rem;
  border: none;
  border-radius: 8px;
  padding: 0.75rem 2rem;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.contact-form__submit:hover:not(:disabled) {
  background: var(--color-primary-hover);
}

.contact-form__submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.contact-form__submit:focus-visible {
  outline: 3px dashed var(--color-primary);
  outline-offset: 2px;
}

.contact-form__error {
  color: #f87171;
  font-size: 0.875rem;
  margin-top: 0.5rem;
}

.contact-form__success p {
  color: var(--color-text-primary);
  font-size: 1.125rem;
}

.contact-note {
  margin-top: 3rem;
  font-size: 0.875rem;
  color: var(--color-text-secondary);
}
</style>
