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

export default {
    getMateriels
}
