const pool = require('../db/pool.js');

async function getEvenementsBenevole(idBenevole) {
    try {
        const query = `
            SELECT e.id_evenement, e.nom AS nom_evenement, e.image, e.date_event,
                   e.departement_id, e.valide
            FROM inscription i
            JOIN evenement e ON i.evenement_id = e.id_evenement
            WHERE i.benevole_id = ?
        `;
        return await pool.query(query, [idBenevole]);
    } catch (err) {
        throw err;
    }
}

module.exports = {
    getEvenementsBenevole
};
