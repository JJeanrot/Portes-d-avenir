import { ref } from "vue";
import { defineStore } from "pinia";

import FaqService from "@/services/faq.service.js";

export const useFaqStore = defineStore("faq", () => {
    const questions = ref([]);
    const erreur = ref("");

    async function getFaq() {
        const response = await FaqService.getFaq();
        if (response.error === 0) {
            questions.value = response.data;
            erreur.value = "";
        } else {
            erreur.value = response.data;
        }
    }

    return { questions, erreur, getFaq };
});
