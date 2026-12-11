<template>
  <div style="width: 50%; margin-inline: auto">
    <div>
      <h1>Créer évenement</h1>
    </div>
    <div v-if="!settings.peutCreerEvenement">
      <p>Votre profil ({{ settings.selectedRole }}) ne peut pas créer d'événement.</p>
    </div>
    <div v-else>
      <span>Nom : <input v-model="nom" required></span>
      <span>Image : <input v-model="image" required></span>
      <span>Date : <input v-model="date_event" type="date" required></span>
      <span>Departement :
      <select v-model="departementId">
        <option v-for="(departement, index) in departementStore.departements" :key="index" :value="departement.id_departement">{{
            departement.nom
          }}
        </option>
      </select>
        </span>
      <span>Organisateur : {{ settings.selectedOrganisateurId }}</span>
      <button @click="addEvenement()">
        Créer Evenement
      </button>
    </div>
  </div>

</template>

<script setup>

import {ref, watch} from "vue";
import {useDepartementStore} from "@/stores/departement.js";
import {useEvenementsStore} from "@/stores/evenements.js";
import {useSettingsStore} from "@/stores/settings.js";

const departementStore = useDepartementStore();
const evenementStore = useEvenementsStore();
const settings = useSettingsStore();

const id = ref(0);
const nom = ref("");
const image = ref("");
const date_event = ref("");
const departementId = ref(0);

watch(() => departementStore.departements, (departements) => {
  if (!departementId.value && departements.length > 0) {
    departementId.value = departements[0].id_departement;
  }
}, { immediate: true });

function addEvenement() {
  if (!settings.peutCreerEvenement) {
    return;
  }
  let e = {
    "id_evenement": evenementStore.lowestAvailableEvenementId,
    "nom": nom.value,
    "image": image.value,
    "date_event": date_event.value,
    "departement_id": departementId.value,
    "organisateur_id": Number(settings.selectedOrganisateurId)
  };
  evenementStore.addEvenement(e);
}

</script>
