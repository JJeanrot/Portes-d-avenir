const service = require('../services/materiel.service');

function getMateriels(req, res, next) {
    service.getMateriels()
        .then((materiels) => res.json(materiels))
        .catch(next);
}

function getCategoriesMateriel(req, res, next) {
    service.getCategoriesMateriel()
        .then((categories) => res.json(categories))
        .catch(next);
}

function getReservationsMateriel(req, res, next) {
    service.getReservationsMateriel()
        .then((reservations) => res.json(reservations))
        .catch(next);
}

function createMateriel(req, res, next) {
    service.createMateriel(req.body)
        .then((result) => {
            res.status(201).json({
                message: "Matériel créé",
                id_materiel: Number(result.insertId)
            });
        })
        .catch(next);
}

module.exports = { getMateriels, getCategoriesMateriel, getReservationsMateriel, createMateriel };
