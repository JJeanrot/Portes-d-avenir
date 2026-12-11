import LocalSource from "@/services/localsource.service.js";

async function getMaterielsFromLocalSource() {
    return LocalSource.getAllMateriels();
}

async function getMateriels() {
    let response = null;
    try {
        response = await getMaterielsFromLocalSource()
    }
    catch(err) {
        response = {error: 1, status: 404, data: 'erreur réseau, impossible de se connecter au serveur'  }
    }
    return response
}

async function getCategoriesMateriel() {
    try {
        return await LocalSource.getAllCategoriesMateriel();
    } catch (err) {
        return { error: 1, status: 404, data: 'erreur réseau, impossible de se connecter au serveur' };
    }
}

async function getReservationsMateriel() {
    try {
        return await LocalSource.getAllReservationsMateriel();
    } catch (err) {
        return { error: 1, status: 404, data: 'erreur réseau, impossible de se connecter au serveur' };
    }
}

async function addMateriel(materiel) {
    try {
        return await LocalSource.addMateriel(materiel);
    } catch (err) {
        return { error: 1, status: 404, data: 'erreur réseau, impossible de se connecter au serveur' };
    }
}

export default {
    getMateriels,
    addMateriel,
    getCategoriesMateriel,
    getReservationsMateriel
}
