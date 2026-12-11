const express = require('express');
const controleur = require('../controllers/materiel.controller');

const router = express.Router();

router.get('/', controleur.getMateriels);
router.post('/', controleur.createMateriel);
router.get('/categories', controleur.getCategoriesMateriel);
router.get('/reservations', controleur.getReservationsMateriel);

module.exports = router;
