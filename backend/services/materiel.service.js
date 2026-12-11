const pool = require('../db/pool.js');

async function getMateriels() {
    try {
        const query = `
            SELECT m.id_materiel, m.nom, m.quantite, m.categorie_materiel_id, m.departement_id,
                   c.nom AS nom_categorie, d.nom AS nom_departement
            FROM materiel m
            LEFT JOIN categorie_materiel c ON m.categorie_materiel_id = c.id_categorie_materiel
            LEFT JOIN departement d ON m.departement_id = d.id_departement
        `;
        return await pool.query(query);
    } catch (err) {
        throw err;
    }
}

async function getCategoriesMateriel() {
    try {
        const query = "SELECT id_categorie_materiel, nom FROM categorie_materiel";
        return await pool.query(query);
    } catch (err) {
        throw err;
    }
}

async function getReservationsMateriel() {
    try {
        const query = `
            SELECT r.evenement_id, r.materiel_id, r.quantite, e.nom AS nom_evenement
            FROM reservation_materiel r
            LEFT JOIN evenement e ON r.evenement_id = e.id_evenement
        `;
        return await pool.query(query);
    } catch (err) {
        throw err;
    }
}

async function createMateriel(materielData) {
    try {
        const nom = materielData.nom;
        const quantite = materielData.quantite;
        const categorie_materiel_id = materielData.categorie_materiel_id;
        const departement_id = materielData.departement_id;
        const query = "INSERT INTO materiel (nom, quantite, categorie_materiel_id, departement_id) VALUES (?, ?, ?, ?)";
        return await pool.query(query, [nom, quantite, categorie_materiel_id, departement_id]);
    } catch (err) {
        throw err;
    }
}

module.exports = { getMateriels, getCategoriesMateriel, getReservationsMateriel, createMateriel };
