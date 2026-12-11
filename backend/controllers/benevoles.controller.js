const service = require('../services/benevoles.service');


function getEvenementsBenevole(req, res, next) {
    const idBenevole = Number(req.query.id_benevole);
    if (!Number.isInteger(idBenevole) || idBenevole <= 0) {
        return res.status(400).json({ message: "L'identifiant du bénévole est invalide" });
    }

    service.getEvenementsBenevole(idBenevole)
        .then((evenements) => res.json(evenements))
        .catch(next);
}

module.exports = {
    getEvenementsBenevole
};
