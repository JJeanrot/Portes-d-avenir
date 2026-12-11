import {ref, toRaw} from "vue"
import {defineStore} from "pinia"

import InscriptionService from "@/services/inscription.service"

export const useInscriptionStore = defineStore("inscription", () => {
    
    const inscriptions = ref([]);

    async function getInscriptions() {
        let response = await InscriptionService.getInscriptions();
        if (response.error === 0) {
            inscriptions.value = response.data;
        }
        else {
            console.log(response.data);
        }
    }

    async function addInscription(inscription) {
        let response = await InscriptionService.addInscription(inscription);
        if (response.error !== 0) {
            console.log(response.data);
        } else {
            await getInscriptions();
        }
    }

    async function deleteInscription(inscription) {
        let response = await InscriptionService.deleteInscription(inscription);
        if (response.error !== 0) {
            console.log(response.data);
        } else {
            await getInscriptions();
        }
    }   

    function contains(inscription) {
        let c = false;
        inscriptions.value.forEach(ins => {
            if (toRaw(ins).evenement_id === inscription.evenement_id &&
                toRaw(ins).benevole_id === inscription.benevole_id
                ) {
                c = true;
            }
        });

        return c;
    }

    return { inscriptions, getInscriptions, addInscription, deleteInscription, contains }
});
