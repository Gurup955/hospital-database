const queueModel = require("../models/queueModel");

exports.getQueue = (req, res) => {
    queueModel.getQueue((err, result) => {
        if (err) return res.status(500).send(err);
        res.send(result);
    });
};