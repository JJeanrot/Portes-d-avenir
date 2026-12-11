<script setup>
import { ref, computed } from 'vue';
import { useEvenementsStore } from '@/stores/evenements.js';
import { useDepartementStore } from '@/stores/departement.js';
import { useBenevoleStore } from '@/stores/benevole.js';
import { useInscriptionStore } from '@/stores/inscription.js';
import { useSettingsStore } from '@/stores/settings.js';
import eventCard from '@/components/eventCard.vue';

const es = useEvenementsStore();
const departementStore = useDepartementStore();
const benevoleStore = useBenevoleStore();
const inscriptionStore = useInscriptionStore();
const settings = useSettingsStore();
const showOnlyMyEvents = ref(false);

const benevoleSelectionne = computed(() => benevoleStore.benevoles.find(
  benevole => Number(benevole.id_benevole) === Number(settings.selectedBenevoleId)
));
const benevoleIdActif = computed(() =>
  benevoleSelectionne.value?.id_benevole ?? settings.selectedBenevoleId
);

function estInscrit(evenement) {
  return inscriptionStore.inscriptions.some(inscription =>
    Number(inscription.benevole_id) === Number(benevoleIdActif.value)
    && Number(inscription.evenement_id) === Number(evenement.id_evenement)
  );
}

const nombreEvenementsInscrits = computed(() =>
  es.evenements.filter(estInscrit).length
);

// Critères de filtrage
const texteRecherche = ref('');
const departementSelectionne = ref('');
const dateFiltre = ref('');
const villeFiltre = ref('');

// Critères de tri
const sortBy = ref('date');
const sortDirection = ref('asc');

// Liste dynamique des villes extraites des adresses des départements (optionnel mais pratique pour un <select>)
const listeVilles = computed(() => {
  const villes = new Set();
  departementStore.departements.forEach(dep => {
    if (dep.adresse) {
      // Récupère le dernier mot ou la ville après le code postal
      const match = dep.adresse.match(/\d{5}\s+([a-zA-ZÀ-ÿ\s-]+)$/);
      if (match) {
        villes.add(match[1].trim());
      }
    }
  });
  return Array.from(villes);
});

// Pipeline optimisé : Filtrage multi-critères puis Tri
const evenementsFiltresEtTries = computed(() => {
  // 1. Filtrage
  let resultat = es.evenements.filter(e => {
    // Filtre Nom
    const nom = (e.nom_evenements || e.nom_evenement || e.nom || '').toLowerCase();
    const correspondTexte = nom.includes(texteRecherche.value.toLowerCase().trim());

    // Filtre Département
    const correspondDepartement = departementSelectionne.value === ''
        || Number(e.departement_id) === Number(departementSelectionne.value);

    // Filtre Date (format YYYY-MM-DD)
    const dateEventStr = String(e.date_evenements || e.date_event || '');
    const correspondDate = !dateFiltre.value
        || dateEventStr.startsWith(dateFiltre.value);

    // Filtre Ville (via l'adresse du département associé ou champ ville si existant)
    const dep = departementStore.departements.find(d => d.id_departement === Number(e.departement_id));
    const adresseComplete = (dep?.adresse || e.ville || '').toLowerCase();
    const correspondVille = !villeFiltre.value
        || adresseComplete.includes(villeFiltre.value.toLowerCase().trim());

    const correspondInscription = !showOnlyMyEvents.value || estInscrit(e);

    return correspondTexte
      && correspondDepartement
      && correspondDate
      && correspondVille
      && correspondInscription;
  });

  // 2. Tri
  const direction = sortDirection.value === 'asc' ? 1 : -1;
  return resultat.sort((a, b) => {
    if (sortBy.value === 'name') {
      const nomA = a.nom_evenements || a.nom_evenement || a.nom || '';
      const nomB = b.nom_evenements || b.nom_evenement || b.nom || '';
      return nomA.localeCompare(nomB, 'fr', { sensitivity: 'base', numeric: true }) * direction;
    } else {
      const dateA = new Date(String(a.date_evenements || a.date_event || '').replace(' ', 'T')).getTime();
      const dateB = new Date(String(b.date_evenements || b.date_event || '').replace(' ', 'T')).getTime();
      return (dateA - dateB) * direction;
    }
  });
});
</script>

<template>
  <div class="page-container">
    <div class="top-bar">
      <h1>Événements</h1>
      <router-link :to="{ name: 'eventValidation' }" class="lien-validation">
        Événements en attente de validation ({{ es.evenementsNonValides.length }})
      </router-link>
    </div>

    <!-- Contrôles de filtrage -->
    <!-- Contrôles de filtrage -->
    <div class="filter-controls">
      <!-- Recherche par nom -->
      <input
          type="text"
          v-model="texteRecherche"
          placeholder="Rechercher par nom..."
      />

      <!-- Filtrer par département -->
      <select v-model="departementSelectionne">
        <option value="">Tous les départements</option>
        <option
            v-for="dep in departementStore.departements"
            :key="dep.id_departement"
            :value="dep.id_departement"
        >
          {{ dep.nom }}
        </option>
      </select>

      <!-- Filtrer par ville -->
      <select v-model="villeFiltre">
        <option value="">Toutes les villes</option>
        <option v-for="ville in listeVilles" :key="ville" :value="ville">
          {{ ville }}
        </option>
      </select>

      <!-- Filtrer par date -->
      <input
          type="date"
          v-model="dateFiltre"
          aria-label="Filtrer par date"
      />

      <!-- Bouton réinitialiser les filtres (optionnel) -->
      <button
          v-if="texteRecherche || departementSelectionne || dateFiltre || villeFiltre"
          class="btn-reset"
          @click="texteRecherche = ''; departementSelectionne = ''; dateFiltre = ''; villeFiltre = '';"
      >
        Réinitialiser
      </button>
    </div>

    <div v-if="settings.selectedRole === 'Benevole'" class="benevole-filter">
      <button
        type="button"
        class="btn-inscriptions"
        :class="{ 'is-active': showOnlyMyEvents }"
        :aria-pressed="showOnlyMyEvents"
        @click="showOnlyMyEvents = !showOnlyMyEvents"
      >
        {{ showOnlyMyEvents ? 'Afficher tous les événements' : 'Mes événements inscrits' }}
        <span class="inscription-count">{{ nombreEvenementsInscrits }}</span>
      </button>
    </div>

    <!-- Contrôles de tri -->
    <div class="sort-controls">
      <label for="sort-by">Trier par</label>
      <select id="sort-by" v-model="sortBy">
        <option value="date">Date</option>
        <option value="name">Nom</option>
      </select>

      <label for="sort-direction">Ordre</label>
      <select id="sort-direction" v-model="sortDirection">
        <option value="asc">
          {{ sortBy === 'name' ? 'A → Z' : 'Du plus ancien au plus récent' }}
        </option>
        <option value="desc">
          {{ sortBy === 'name' ? 'Z → A' : 'Du plus récent au plus ancien' }}
        </option>
      </select>
    </div>

    <!-- Affichage réactif de la liste filtrée et triée -->
    <div class="event-container">
      <div v-for="e in evenementsFiltresEtTries" :key="e.id_evenement">
        <event-card :evenement="e"></event-card>
      </div>
    </div>
    <p v-if="evenementsFiltresEtTries.length === 0" class="empty-state">
      Aucun événement ne correspond à ces filtres.
    </p>
  </div>
</template>

<style scoped>
.page-container {
  width: min(100% - 2rem, 80rem);
  margin: 0 auto;
  padding: clamp(1.5rem, 4vw, 3rem) 0;
}

.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem 2rem;
  margin-bottom: clamp(1.5rem, 3vw, 2.5rem);
}

.top-bar h1 {
  margin: 0;
  color: var(--green-900, #1c3328);
  font-size: clamp(1.8rem, 4vw, 2.5rem);
}

.lien-validation {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  max-width: 100%;
  padding: 0.65rem 1rem;
  border: 1px solid var(--green-200, #cddcd3);
  border-radius: 0.65rem;
  background-color: var(--green-50, #f2f6f3);
  color: var(--green-800, #264536);
  text-align: center;
  text-decoration: none;
  font-weight: 600;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.lien-validation:hover {
  border-color: var(--green-300, #a7c2b2);
  background-color: var(--green-100, #e4ede7);
}

.filter-controls {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.6rem 0.8rem;
  margin-bottom: 1rem;
}

.filter-controls input,
.filter-controls select {
  width: auto;
  min-width: 12rem;
  padding: 0.4rem 0.6rem;
  border: 1px solid var(--green-200, #cddcd3);
  border-radius: 0.5rem;
}

.benevole-filter {
  margin-bottom: 1.25rem;
}

.btn-inscriptions {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.6rem 0.9rem;
  border: 1px solid var(--green-300, #a7c2b2);
  border-radius: 0.6rem;
  background: var(--surface, #fff);
  color: var(--green-800, #264536);
  font-weight: 600;
}

.btn-inscriptions:hover,
.btn-inscriptions.is-active {
  border-color: var(--green-700, #2f5842);
  background: var(--green-100, #e4ede7);
  color: var(--green-900, #1c3328);
}

.inscription-count {
  display: inline-grid;
  min-width: 1.5rem;
  height: 1.5rem;
  padding: 0 0.35rem;
  place-items: center;
  border-radius: 999px;
  background: var(--green-700, #2f5842);
  color: #fff;
  font-size: 0.8rem;
}

.empty-state {
  margin: 2rem 0;
  padding: 1.5rem;
  border: 1px dashed var(--green-300, #a7c2b2);
  border-radius: 0.75rem;
  color: var(--text-muted, #55655c);
  text-align: center;
}

.sort-controls {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.6rem 0.8rem;
  margin-bottom: 1.25rem;
}

.sort-controls label {
  margin: 0;
  color: var(--green-900, #1c3328);
  font-weight: 600;
}

.sort-controls select {
  width: auto;
  min-width: 10rem;
}

.event-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  align-items: stretch;
  gap: clamp(1rem, 2.5vw, 1.5rem);
}

.event-container > div {
  min-width: 0;
}

@media (max-width: 38rem) {
  .page-container {
    width: min(100% - 1.25rem, 80rem);
    padding-top: 1.25rem;
  }

  .top-bar {
    align-items: stretch;
    flex-direction: column;
  }

  .lien-validation {
    align-self: flex-start;
  }

  .filter-controls {
    display: flex;
    flex-direction: column;
    align-items: stretch;
  }

  .filter-controls input,
  .filter-controls select {
    width: 100%;
    min-width: 0;
  }

  .btn-inscriptions {
    width: 100%;
    justify-content: center;
  }

  .sort-controls {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
  }

  .sort-controls select {
    min-width: 0;
  }
}
</style>