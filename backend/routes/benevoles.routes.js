const express = require('express');
const controleur = require('../controllers/benevoles.controller');

const router = express.Router();

router.get('/', controleur.getEvenementsBenevole);

module.exports = router;
