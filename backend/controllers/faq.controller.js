const service = require('../services/faq.service');

function getFaq(req, res, next) {
    service.getFaq()
        .then((faq) => res.json(faq))
        .catch(next);
}

module.exports = { getFaq };
