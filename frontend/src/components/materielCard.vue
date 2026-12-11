<script setup>
import { computed } from "vue";
import { useDepartementStore } from "@/stores/departement.js";
import { useMaterielStore } from "@/stores/materiel.js";
import { useEvenementsStore } from "@/stores/evenements.js";
import { useSettingsStore } from "@/stores/settings.js";

const props = defineProps({
  materiel: {
    type: Object,
    required: true
  }
});

const departementStore = useDepartementStore();
const materielStore = useMaterielStore();
const evenementsStore = useEvenementsStore();
const settings = useSettingsStore();

const categorieNom = computed(() => {
  const cat = materielStore.categories.find(
    c => c.id_categorie_materiel === props.materiel.categorie_materiel_id
  );
  return cat ? cat.nom : "Autre";
});

const departementNom = computed(() => {
  const dept = departementStore.departements.find(
    d => d.id_departement === props.materiel.departement_id
  );
  return dept ? dept.nom : `Département #${props.materiel.departement_id}`;
});

const reservationsAssociees = computed(() => {
  return materielStore.reservations
    .filter(r => r.materiel_id === props.materiel.id_materiel)
    .map(r => {
      const evt =
        evenementsStore.evenements.find(e => e.id_evenement === r.evenement_id) ||
        evenementsStore.evenementsNonValides.find(e => e.id_evenement === r.evenement_id);
      return {
        evenement_id: r.evenement_id,
        evenement_nom: evt ? (evt.nom || evt.nom_evenement) : `Événement #${r.evenement_id}`,
        quantite: r.quantite
      };
    });
});

const quantiteReservee = computed(() => {
  return reservationsAssociees.value.reduce((total, r) => total + Number(r.quantite || 0), 0);
});

const quantiteDisponible = computed(() => {
  return Math.max(0, Number(props.materiel.quantite) - quantiteReservee.value);
});
</script>

<template>
  <article class="carte">
    <div class="carte-header">
      <span class="categorie">{{ categorieNom }}</span>
      <span class="departement">{{ departementNom }}</span>
    </div>

    <div class="carte-infos">
      <h3 class="nom">{{ materiel.nom }}</h3>

      <div class="stock-grid">
        <div class="stock-item">
          <span class="stock-label">Total</span>
          <span class="stock-val">{{ materiel.quantite }}</span>
        </div>
        <div class="stock-item">
          <span class="stock-label">Réservé</span>
          <span class="stock-val stock-reserve">{{ quantiteReservee }}</span>
        </div>
        <div class="stock-item">
          <span class="stock-label">Disponible</span>
          <span class="stock-val stock-dispo">{{ quantiteDisponible }}</span>
        </div>
      </div>

      <div v-if="reservationsAssociees.length > 0" class="reservations-list">
        <p class="reservations-title">Réservations :</p>
        <ul>
          <li v-for="res in reservationsAssociees" :key="res.evenement_id">
            <span>{{ res.evenement_nom }}</span>
            <strong>{{ res.quantite }}</strong>
          </li>
        </ul>
      </div>
      <p v-else class="no-reservation">Aucune réservation en cours</p>
    </div>

    <div v-if="settings.selectedRole === 'Mega_organisateur'" class="carte-footer">
      <span class="role-notice">Consultation uniquement (Méga-Organisateur)</span>
    </div>
  </article>
</template>

<style scoped>
.carte {
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.carte:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.18);
}

.carte-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px 0;
  gap: 8px;
}

.categorie {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  background: #eff6ff;
  color: #2563eb;
  padding: 3px 8px;
  border-radius: 9999px;
}

.departement {
  font-size: 0.8rem;
  font-weight: 600;
  color: #4b5563;
}

.carte-infos {
  padding: 12px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
}

.nom {
  margin: 0;
  font-size: 1.15rem;
  color: #111827;
}

.stock-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  background: #f9fafb;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  text-align: center;
}

.stock-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.stock-label {
  font-size: 0.75rem;
  color: #6b7280;
}

.stock-val {
  font-size: 1.05rem;
  font-weight: 700;
  color: #111827;
}

.stock-reserve {
  color: #d97706;
}

.stock-dispo {
  color: #16a34a;
}

.reservations-list {
  font-size: 0.85rem;
  color: #374151;
}

.reservations-title {
  margin: 0 0 6px;
  font-weight: 600;
  color: #4b5563;
}

.reservations-list ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.reservations-list li {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  padding: 4px 8px;
  background: #f3f4f6;
  border-radius: 6px;
}

.no-reservation {
  margin: 0;
  font-size: 0.85rem;
  color: #9ca3af;
  font-style: italic;
}

.carte-footer {
  padding: 10px 16px;
  background: #f9fafb;
  border-top: 1px solid #f0f0f0;
  text-align: center;
}

.role-notice {
  font-size: 0.8rem;
  color: #6b7280;
  font-style: italic;
}
</style>
