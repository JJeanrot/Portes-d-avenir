<script setup>
import { computed, ref } from "vue";
import { useMaterielStore } from "@/stores/materiel.js";
import { useDepartementStore } from "@/stores/departement.js";
import { useSettingsStore } from "@/stores/settings.js";
import materielCard from "@/components/materielCard.vue";

const materielStore = useMaterielStore();
const departementStore = useDepartementStore();
const settings = useSettingsStore();

const selectedDepartement = ref("all");
const selectedCategorie = ref("all");

const materielsFiltres = computed(() => {
  return materielStore.materiels.filter(m => {
    const matchDept =
      selectedDepartement.value === "all" ||
      m.departement_id === Number(selectedDepartement.value);
    const matchCat =
      selectedCategorie.value === "all" ||
      m.categorie_materiel_id === Number(selectedCategorie.value);
    return matchDept && matchCat;
  });
});
</script>

<template>
  <div class="page-container">
    <div class="top-bar">
      <h1>Stocks de matériel</h1>
      <span v-if="settings.selectedRole === 'Mega_organisateur'" class="info-badge">
        Mode Méga-Organisateur : consultation des stocks (réservation désactivée)
      </span>
    </div>

    <div class="filter-controls">
      <label for="filter-dept">Département</label>
      <select id="filter-dept" v-model="selectedDepartement">
        <option value="all">Tous les départements</option>
        <option
          v-for="dept in departementStore.departements"
          :key="dept.id_departement"
          :value="dept.id_departement"
        >
          {{ dept.nom }}
        </option>
      </select>

      <label for="filter-cat">Catégorie</label>
      <select id="filter-cat" v-model="selectedCategorie">
        <option value="all">Toutes les catégories</option>
        <option
          v-for="cat in materielStore.categories"
          :key="cat.id_categorie_materiel"
          :value="cat.id_categorie_materiel"
        >
          {{ cat.nom }}
        </option>
      </select>
    </div>

    <div v-if="materielsFiltres.length > 0" class="materiel-container">
      <div v-for="m in materielsFiltres" :key="m.id_materiel">
        <materiel-card :materiel="m" />
      </div>
    </div>
    <div v-else class="empty-state">
      <p>Aucun matériel trouvé pour ces critères.</p>
    </div>
  </div>
</template>

<style scoped>
.page-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 1.5rem;
}

.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.top-bar h1 {
  margin: 0;
  color: #111827;
}

.info-badge {
  background-color: #fef3c7;
  color: #92400e;
  padding: 8px 14px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 500;
  border: 1px solid #fde68a;
}

.filter-controls {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
}

.filter-controls label {
  font-weight: 600;
  color: #374151;
}

.filter-controls select {
  padding: 6px 10px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background-color: #fff;
  color: #111827;
}

.materiel-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}

.empty-state {
  text-align: center;
  padding: 3rem;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  color: #6b7280;
}
</style>
