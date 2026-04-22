const tokenModel = require("../models/TokenModel");
const assignService = require("../services/assignmentService");
const waitService = require("../services/waitingTimeService");

exports.generateToken = (req, res) => {
    assignService.assignDoctor((err, doctor) => {
        if (err) return res.status(500).send(err);

        const tokenData = {
            token_number: "TKN-" + Date.now(),
            patient_id: req.body.patient_id,
            doctor_id: doctor ? doctor.id : null,
            status: "waiting"
        };

        tokenModel.createToken(tokenData, (err) => {
            if (err) return res.status(500).send(err);

            waitService.calculateWaitingTime((err, time) => {
                res.send({
                    message: "Token Generated",
                    expected_waiting_time: time
                });
            });
        });
    });
};