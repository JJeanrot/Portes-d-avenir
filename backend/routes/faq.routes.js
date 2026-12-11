const express = require('express');
const controleur = require('../controllers/faq.controller');

const router = express.Router();

router.get('/', controleur.getFaq);

module.exports = router;
