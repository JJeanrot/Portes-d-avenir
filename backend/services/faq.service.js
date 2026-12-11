const pool = require('../db/pool.js');

async function getFaq() {
    try {
        return await pool.query('SELECT titre, reponse FROM faq');
    } catch (err) {
        throw err;
    }
}

module.exports = { getFaq };
