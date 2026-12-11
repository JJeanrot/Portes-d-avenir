<script setup>
import { onMounted } from "vue";
import { useFaqStore } from "@/stores/faq.js";

const faqStore = useFaqStore();

onMounted(() => {
  faqStore.getFaq();
});
</script>

<template>
  <div class="faq-page">
    <header class="faq-header">
      <p class="eyebrow">Besoin d'aide ?</p>
      <h1>Questions fréquentes</h1>
      <p>Retrouvez les réponses aux questions les plus courantes sur Portes d'avenir.</p>
    </header>

    <p v-if="faqStore.erreur" class="error-message" role="alert">
      Impossible de charger la FAQ : {{ faqStore.erreur }}
    </p>

    <section v-else-if="faqStore.questions.length" class="faq-list" aria-label="Questions et réponses">
      <details v-for="(question, index) in faqStore.questions" :key="question.titre">
        <summary>
          <span class="question-number">{{ String(index + 1).padStart(2, "0") }}</span>
          {{ question.titre }}
        </summary>
        <p>{{ question.reponse }}</p>
      </details>
    </section>

    <p v-else class="empty-state">Aucune question fréquente n'est disponible pour le moment.</p>
  </div>
</template>

<style scoped>
header {
  background: white;
}
.faq-page {
  width: min(100% - 2rem, 52rem);
  margin: 0 auto;
  padding: clamp(2rem, 6vw, 4rem) 0;
}

.faq-header {
  margin-bottom: 2rem;
  text-align: center;
}

.faq-header h1 {
  margin: 0.35rem 0 0.75rem;
  font-size: clamp(2rem, 5vw, 2.75rem);
}

.faq-header p:last-child {
  margin: 0 auto;
  color: var(--text-muted, #55655c);
}

.eyebrow {
  margin: 0;
  color: var(--primary, #2f5842);
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.faq-list {
  display: grid;
  gap: 0.85rem;
}

.faq-list details {
  margin: 0;
  padding: 0;
  overflow: hidden;
  border: 1px solid var(--border, #cddcd3);
  border-radius: 0.75rem;
  background: var(--surface, #fff);
  box-shadow: var(--shadow, 0 1px 2px rgba(28, 51, 40, 0.08));
}

.faq-list summary {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 1.15rem 1.25rem;
  list-style: none;
}

.faq-list summary::-webkit-details-marker {
  display: none;
}

.question-number {
  display: grid;
  flex: 0 0 2rem;
  width: 2rem;
  height: 2rem;
  place-items: center;
  border-radius: 50%;
  background: var(--green-100, #e4ede7);
  color: var(--green-800, #264536);
  font-size: 0.75rem;
}

.faq-list details[open] summary {
  color: var(--green-900, #1c3328);
}

.faq-list details p {
  margin: 0;
  padding: 0 1.25rem 1.25rem 4.1rem;
  color: var(--text-muted, #55655c);
}

.empty-state,
.error-message {
  padding: 1.25rem;
  border: 1px solid var(--border, #cddcd3);
  border-radius: 0.75rem;
  background: var(--surface, #fff);
  color: var(--text-muted, #55655c);
  text-align: center;
}

.error-message {
  color: var(--danger, #9a3b32);
}

@media (max-width: 38rem) {
  .faq-page {
    width: min(100% - 1.25rem, 52rem);
  }

  .faq-list summary {
    align-items: flex-start;
    padding: 1rem;
  }

  .faq-list details p {
    padding: 0 1rem 1rem;
  }
}
</style>
