<script setup>


import { ref, computed } from 'vue';
import { useMaterielStore } from '@/stores/materiel.js';

const materielStore = useMaterielStore();

</script>

<template>
  <div style="width: 75%; margin-inline: auto">
    <div>
      <h3>Matériel disponible</h3>
    </div>

    <div>
      <div v-for="m in materielStore.materiels" :key="m.id_materiel">
            
          <div class="carte">
            <h5 class="nom">{{ m.nom }}</h5>
            <p>{{ m.quantite }}</p>
            <button>Réserver</button>
          </div>

      </div>
    </div>
  </div>

</template>

<style scoped>
.carte {
  width: 100%;
  min-width: 0;
  height: 100%;
  border: 1px solid var(--border, #cddcd3);
  border-radius: 1rem;
  overflow: hidden;
  background: var(--surface, #fff);
  box-shadow: 0 0.35rem 1.1rem rgba(28, 51, 40, 0.08);
  display: flex;
  flex-direction: column;
  position: relative;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.carte:hover {
  transform: translateY(-4px);
  border-color: var(--green-300, #a7c2b2);
  box-shadow: 0 0.8rem 1.8rem rgba(28, 51, 40, 0.14);
}

.carte-image {
  width: 100%;
  aspect-ratio: 16 / 9;
  background: var(--green-100, #e4ede7);
}

.carte-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.carte-infos {
  flex: 1;
  padding: 1rem 1.1rem 1.15rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.45rem;
}

.departement {
  font-size: 0.76rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--green-600, #3d6f53);
}

.nom {
  margin: 0;
  color: var(--green-900, #1c3328);
  font-size: 1.1rem;
  line-height: 1.35;
  overflow-wrap: anywhere;
}

.date {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.45;
  color: var(--text-muted, #55655c);
}

.detail-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  width: fit-content;
  margin-top: 0.35rem;
  color: var(--green-700, #2f5842);
  font-size: 0.9rem;
  font-weight: 650;
  text-decoration: none;
}

.detail-link:hover {
  color: var(--green-900, #1c3328);
  text-decoration: underline;
}

.carte-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  background: var(--green-50, #f2f6f3);
  border-top: 1px solid var(--border, #cddcd3);
  margin-top: auto;
}

.carte-actions > a {
  flex: 1 1 5rem;
  min-width: 0;
}

.carte-actions button {
  width: 100%;
  min-height: 2.5rem;
  padding: 0.55rem 0.65rem;
  font-size: 0.78rem;
}

.btn-valider {
  flex: 1;
  background-color: #16a34a;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.btn-valider:hover {
  background-color: #15803d;
}

.btn-modifier {
  flex: 1;
  background-color: #d97706;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.btn-modifier:hover {
  background-color: #b45309;
}

.btn-supprimer {
  flex: 1;
  background-color: #dc2626;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.btn-supprimer:hover {
  background-color: #b91c1c;
}

@media (max-width: 38rem) {
  .carte:hover {
    transform: none;
  }
}
</style>
