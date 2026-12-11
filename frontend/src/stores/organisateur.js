import {ref} from "vue"
import {defineStore} from "pinia"

import OrganisateurService from "@/services/organisateur.service"

export const useOrganisateurStore = defineStore("organisateur", () => {

    const organisateurs = ref([]);

    async function getOrganisateurs() {
        let response = await OrganisateurService.getOrganisateurs();
        if (response.error === 0) {
            organisateurs.value = response.data.data;
        }
        else {
            console.log(response.data);
        }
    }

    return { organisateurs, getOrganisateurs }
});
