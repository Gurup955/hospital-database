const db = require("../config/db");

exports.addPatient = (req, res) => {
    const { name, age, priority } = req.body;

    // Step 1: Insert patient
    db.query(
        "INSERT INTO patients (name, age, priority) VALUES (?, ?, ?)",
        [name, age, priority],
        (err, result) => {
            if (err) return res.status(500).send(err);

            const patientId = result.insertId;

            // Step 2: Generate token automatically
            const tokenNumber = "TKN-" + patientId;

            db.query(
                "INSERT INTO tokens (token_number, patient_id, status) VALUES (?, ?, 'waiting')",
                [tokenNumber, patientId],
                (err2) => {
                    if (err2) return res.status(500).send(err2);

                    res.send({
                        message: "Patient + Token Created",
                        token: tokenNumber
                    });
                }
            );
        }
    );
};