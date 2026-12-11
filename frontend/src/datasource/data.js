let departements = [
    {
        "id_departement": 1,
        "nom": "Informatique",
        "adresse": "19 Avenue du Maréchal Juin, 90000 Belfort"
    },
    {
        "id_departement": 2,
        "nom": "Génie Civil",
        "adresse": "19 Avenue du Maréchal Juin, 90000 Belfort"
    },
    {
        "id_departement": 3,
        "nom": "Réseaux et Télécommunications",
        "adresse": "4 Place Tharradin, 25200 Montbéliard"
    }
];

let evenements = [
    {
        "id_evenement": 1,
        "nom": "Journée Portes Ouvertes Informatique",
        "image": "jpo_informatique.jpg",
        "date_event": "2026-12-05 09:00:00",
        "departement_id": 1,
        "organisateur_id": 1,
        "valide": true
    },
    {
        "id_evenement": 2,
        "nom": "Portes Ouvertes Informatique - Session lycéens",
        "image": "jpo_informatique_lyceens.jpg",
        "date_event": "2027-02-06 13:30:00",
        "departement_id": 1,
        "organisateur_id": 1,
        "valide": false
    },

    {
        "id_evenement": 3,
        "nom": "Journée Portes Ouvertes Génie Civil",
        "image": "jpo_genie_civil.jpg",
        "date_event": "2026-12-12 09:00:00",
        "departement_id": 2,
        "organisateur_id": 2,
        "valide": true
    },
    {
        "id_evenement": 4,
        "nom": "Portes Ouvertes Génie Civil - Visite des laboratoires",
        "image": "jpo_genie_civil_labos.jpg",
        "date_event": "2027-01-30 14:00:00",
        "departement_id": 2,
        "organisateur_id": 2,
        "valide": false
    },

    {
        "id_evenement": 5,
        "nom": "Journée Portes Ouvertes Réseaux et Télécoms",
        "image": "jpo_reseaux_telecoms.jpg",
        "date_event": "2026-12-05 10:00:00",
        "departement_id": 3,
        "organisateur_id": 3,
        "valide": true
    },
    {
        "id_evenement": 6,
        "nom": "Portes Ouvertes Réseaux et Télécoms - Découverte des formations",
        "image": "jpo_reseaux_formations.jpg",
        "date_event": "2027-03-06 09:30:00",
        "departement_id": 3,
        "organisateur_id": 3,
        "valide": false
    }
];

// A étoffer (aussi dans le back)
let benevoles = [
    {
        "id_benevole": 1,
        "departement_id": 1
    },
    {
        "id_benevole": 2,
        "departement_id": 1
    },
    {
        "id_benevole": 3,
        "departement_id": 2
    }
];

let organisateurs = [
    {
        "id_organisateur": 1,
        "departement_id": 1
    },
    {
        "id_organisateur": 2,
        "departement_id": 2
    },
    {
        "id_organisateur": 3,
        "departement_id": 3
    }
];

let inscriptions = [
    {
        "benevole_id" : 1,
        "evenement_id" : 1
    }
];

let categories_materiel = [
    { "id_categorie_materiel": 1, "nom": "Mobilier" },
    { "id_categorie_materiel": 2, "nom": "Informatique" },
    { "id_categorie_materiel": 3, "nom": "Audiovisuel" }
];

let materiels = [
    // Informatique (departement 1)
    { "id_materiel": 1, "categorie_materiel_id": 2, "nom": "Ordinateur portable", "quantite": 20, "departement_id": 1 },
    { "id_materiel": 2, "categorie_materiel_id": 1, "nom": "Table", "quantite": 15, "departement_id": 1 },
    { "id_materiel": 3, "categorie_materiel_id": 1, "nom": "Chaise", "quantite": 100, "departement_id": 1 },
    { "id_materiel": 10, "categorie_materiel_id": 3, "nom": "Vidéoprojecteur", "quantite": 4, "departement_id": 1 },
    { "id_materiel": 11, "categorie_materiel_id": 2, "nom": "Multiprise 6 ports", "quantite": 12, "departement_id": 1 },
    // Génie Civil (departement 2)
    { "id_materiel": 4, "categorie_materiel_id": 1, "nom": "Table", "quantite": 12, "departement_id": 2 },
    { "id_materiel": 5, "categorie_materiel_id": 1, "nom": "Chaise", "quantite": 80, "departement_id": 2 },
    { "id_materiel": 6, "categorie_materiel_id": 2, "nom": "Ordinateur portable", "quantite": 6, "departement_id": 2 },
    { "id_materiel": 12, "categorie_materiel_id": 1, "nom": "Panneau d'affichage", "quantite": 8, "departement_id": 2 },
    // Réseaux et Télécoms (departement 3)
    { "id_materiel": 7, "categorie_materiel_id": 2, "nom": "Ordinateur portable", "quantite": 15, "departement_id": 3 },
    { "id_materiel": 8, "categorie_materiel_id": 1, "nom": "Table", "quantite": 10, "departement_id": 3 },
    { "id_materiel": 9, "categorie_materiel_id": 1, "nom": "Chaise", "quantite": 60, "departement_id": 3 },
    { "id_materiel": 13, "categorie_materiel_id": 3, "nom": "Micro sans fil", "quantite": 3, "departement_id": 3 }
];

let reservations_materiel = [
    // JPO Informatique
    { "evenement_id": 1, "materiel_id": 1, "quantite": 10 },
    { "evenement_id": 1, "materiel_id": 2, "quantite": 6 },
    { "evenement_id": 1, "materiel_id": 3, "quantite": 40 },
    { "evenement_id": 1, "materiel_id": 10, "quantite": 2 },
    // Session lycéens Informatique
    { "evenement_id": 2, "materiel_id": 1, "quantite": 8 },
    { "evenement_id": 2, "materiel_id": 2, "quantite": 4 },
    { "evenement_id": 2, "materiel_id": 3, "quantite": 30 },
    // JPO Génie Civil
    { "evenement_id": 3, "materiel_id": 4, "quantite": 8 },
    { "evenement_id": 3, "materiel_id": 5, "quantite": 50 },
    { "evenement_id": 3, "materiel_id": 6, "quantite": 3 },
    // Visite labos Génie Civil
    { "evenement_id": 4, "materiel_id": 4, "quantite": 5 },
    { "evenement_id": 4, "materiel_id": 5, "quantite": 30 },
    // JPO Réseaux et Télécoms
    { "evenement_id": 5, "materiel_id": 7, "quantite": 8 },
    { "evenement_id": 5, "materiel_id": 8, "quantite": 6 },
    { "evenement_id": 5, "materiel_id": 9, "quantite": 40 },
    { "evenement_id": 5, "materiel_id": 13, "quantite": 2 },
    // Découverte des formations Réseaux et Télécoms
    { "evenement_id": 6, "materiel_id": 7, "quantite": 5 },
    { "evenement_id": 6, "materiel_id": 8, "quantite": 4 },
    { "evenement_id": 6, "materiel_id": 9, "quantite": 30 }
];

let faq = [
    {
        "titre": "Comment consulter les événements à venir ?",
        "reponse": "Ouvrez la page Événements pour parcourir les événements validés. Vous pouvez les rechercher et les filtrer par département, ville ou date."
    },
    {
        "titre": "Où trouver les informations sur le matériel disponible ?",
        "reponse": "La page Matériel présente les stocks disponibles. Vous pouvez filtrer la liste par département et par catégorie."
    },
    {
        "titre": "La FAQ est-elle accessible à tous ?",
        "reponse": "Oui. La FAQ est publique et peut être consultée sans sélectionner de rôle ni de bénévole."
    }
];

export {
    departements,
    evenements,
    benevoles,
    organisateurs,
    inscriptions,
    categories_materiel,
    materiels,
    reservations_materiel,
    faq
}
