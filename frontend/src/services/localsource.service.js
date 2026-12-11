import { departements, evenements, inscriptions, benevoles, organisateurs, materiels, categories_materiel, reservations_materiel, faq } from "@/datasource/data.js"

function getAllDepartements() {
    return {error: 0, data: departements};
}

function getAllBenevoles() {
    return {error: 0, data: benevoles};
}

function getAllOrganisateurs() {
    return {error: 0, data: organisateurs};
}

function getAllInscriptions() {
    return {error: 0, data: [...inscriptions]};
}

function getBenevoleInscriptions(idBenevole) {
    return {error: 0, data: inscriptions.filter(i => Number(i.benevole_id) === Number(idBenevole))};
}

function getEvenements() {
    return {error: 0, data: evenements.filter(e => e.valide === true)};
}

function getEvenementsNonValides() {
    return {error: 0, data: evenements.filter(e => !e.valide)};
}

function addInscription(inscription) {
    const existingInscription = inscriptions.find(i =>
        Number(i.benevole_id) === Number(inscription.benevole_id)
        && Number(i.evenement_id) === Number(inscription.evenement_id)
    );
    if (existingInscription) {
        return {error: 0, data: existingInscription};
    }

    inscriptions.push(inscription);
    return {error: 0, data: inscription}
}

function deleteInscription(inscription) {
    const index = inscriptions.findIndex(i =>
        Number(i.benevole_id) === Number(inscription.benevole_id)
        && Number(i.evenement_id) === Number(inscription.evenement_id)
    );
    if (index !== -1) {
        inscriptions.splice(index, 1);
    }
    return {error: 0, data: inscription}
}

function validerEvenement(idEvenement) {
    let evt = evenements.find(e => e.id_evenement === Number(idEvenement));
    if (evt) {
        evt.valide = true;
        return {error: 0, data: evt};
    }
    return {error: 1, status: 404, data: 'Événement non trouvé'};
}

function addEvenement(evenement) {
    const organisateurRaw = evenement.organisateur_id ?? evenement.id_organisateur;
    const organisateurId = Number(organisateurRaw);
    if (organisateurRaw === undefined || organisateurRaw === null || organisateurRaw === '' || Number.isNaN(organisateurId)
        || !organisateurs.some(o => Number(o.id_organisateur) === organisateurId)) {
        return {error: 1, status: 403, data: 'Seul un organisateur peut créer un événement'}
    }
    evenement.organisateur_id = organisateurId;
    if (evenement.valide === undefined) {
        evenement.valide = false;
    }
    evenements.push(evenement);
    console.log(evenements);
    return {error: 0, data: evenement}
}

function deleteEvenement(evenement) {
    let index = evenements.findIndex(e => e.id_evenement === (evenement.id_evenement || evenement));
    if (index !== -1) {
        evenements.splice(index, 1);
    }
    console.log(evenements);
    return {error: 0, data: evenement}
}

function updateEvenement(evenement) {
    let evt = evenements.find(e => e.id_evenement === Number(evenement.id_evenement));
    if (evt) {
        if (evenement.nom !== undefined) evt.nom = evenement.nom;
        if (evenement.nom_evenement !== undefined) evt.nom = evenement.nom_evenement;
        if (evenement.image !== undefined) evt.image = evenement.image;
        if (evenement.date_event !== undefined) evt.date_event = evenement.date_event;
        if (evenement.departement_id !== undefined) evt.departement_id = Number(evenement.departement_id);
        if (evenement.organisateur_id !== undefined) evt.organisateur_id = evenement.organisateur_id === null ? null : Number(evenement.organisateur_id);
        if (evenement.valide !== undefined) evt.valide = Boolean(evenement.valide);
        return {error: 0, data: evt};
    }
    return {error: 1, status: 404, data: 'Événement non trouvé'};
}

function getAllMateriels() {
    return {error: 0, data: materiels};
}

function getAllCategoriesMateriel() {
    return {error: 0, data: categories_materiel};
}

function getAllReservationsMateriel() {
    return {error: 0, data: reservations_materiel};
}

function getAllFaq() {
    return {error: 0, data: faq};
}

function addMateriel(materiel) {
    if (!materiel.id_materiel) {
        const maxId = materiels.reduce((max, m) => Math.max(max, Number(m.id_materiel) || 0), 0);
        materiel.id_materiel = maxId + 1;
    }
    materiels.push(materiel);
    return {error: 0, data: materiel};
}

export default {
    getAllBenevoles,
    getAllOrganisateurs,
    getAllFaq,
    addMateriel,
    getAllCategoriesMateriel,
    getAllReservationsMateriel,

    getAllInscriptions,
    getBenevoleInscriptions,
    addInscription,
    deleteInscription,

    getAllDepartements, 

    getEvenements, 
    getEvenementsNonValides, 
    validerEvenement, 
    addEvenement, 
    deleteEvenement, 
    updateEvenement,

    getAllMateriels
}
