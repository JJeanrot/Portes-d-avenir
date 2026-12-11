import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useSettingsStore = defineStore('settings', () => {

  const selectedRole = ref('Benevole');
  const selectedBenevoleId = ref(1);
  const selectedOrganisateurId = ref(1);

  const profilsPouvantCreerEvenement = ['Organisateur'];
  const peutCreerEvenement = computed(() => profilsPouvantCreerEvenement.includes(selectedRole.value));

  return { selectedRole, selectedBenevoleId, selectedOrganisateurId, profilsPouvantCreerEvenement, peutCreerEvenement}
})
