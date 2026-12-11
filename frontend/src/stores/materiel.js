import {ref, toRaw} from "vue"
import {defineStore} from "pinia"

import MaterielService from "@/services/materiel.service"

export const useMaterielStore = defineStore("materiel", () => {
    
    const materiels = ref([]);
    const categories = ref([]);
    const reservations = ref([]);

    async function getMateriels() {
        let response = await MaterielService.getMateriels();
        if (response.error === 0) {
            materiels.value = response.data;
        }
        else {
            console.log(response.data);
        }
    }

    async function getCategories() {
        let response = await MaterielService.getCategoriesMateriel();
        if (response.error === 0) {
            categories.value = response.data;
        }
        else {
            console.log(response.data);
        }
    }

    async function getReservations() {
        let response = await MaterielService.getReservationsMateriel();
        if (response.error === 0) {
            reservations.value = response.data;
        }
        else {
            console.log(response.data);
        }
    }

    async function addMateriel(materiel) {
        let response = await MaterielService.addMateriel(materiel);
        if (response.error !== 0) {
            console.log(response.data);
        } else {
            await getMateriels();
        }
    }

    return { materiels, categories, reservations, getMateriels, addMateriel, getCategories, getReservations }
});
