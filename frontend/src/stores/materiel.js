import {ref, toRaw} from "vue"
import {defineStore} from "pinia"

import MaterielService from "@/services/materiel.service"

export const useMaterielStore = defineStore("materiel", () => {
    
    const materiels = ref([]);

    async function getMateriels() {
        let response = await MaterielService.getMateriels();
        if (response.error === 0) {
            materiels.value = response.data;
        }
        else {
            console.log(response.data);
        }
    }

    return { materiels, getMateriels }
});
