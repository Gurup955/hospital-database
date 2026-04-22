const db = require("../config/db");

exports.getDashboard = (req, res) => {
    const data = {};

    db.query("SELECT COUNT(*) AS total FROM patients", (err, r1) => {
        data.totalPatients = r1[0].total;

        db.query("SELECT COUNT(*) AS waiting FROM tokens WHERE status='waiting'", (err, r2) => {
            data.waiting = r2[0].waiting;

            db.query("SELECT COUNT(*) AS available FROM doctors WHERE status='available'", (err, r3) => {
                data.availableDoctors = r3[0].available;

                res.send(data);
            });
        });
    });
};