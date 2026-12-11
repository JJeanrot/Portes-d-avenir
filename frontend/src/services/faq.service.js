import LocalSource from "@/services/localsource.service.js";

async function getFaq() {
    try {
        return await LocalSource.getAllFaq();
    } catch (err) {
        return { error: 1, status: 404, data: 'erreur réseau, impossible de se connecter au serveur' };
    }
}

export default { getFaq };
