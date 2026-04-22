const db = require("../config/db");

exports.getDoctors = (req, res) => {
    db.query("SELECT * FROM doctors", (err, result) => {
        if (err) return res.status(500).send(err);
        res.send(result);
    });
};

exports.addDoctor = (req, res) => {
    const { name, specialization, consultation_time } = req.body;

    db.query(
        "INSERT INTO doctors (name, specialization, consultation_time, status) VALUES (?, ?, ?, 'available')",
        [name, specialization, consultation_time],
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.send("Doctor added");
        }
    );
};