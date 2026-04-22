const db = require("../config/db");

exports.getAvailableDoctor = (cb) => {
    db.query("SELECT * FROM doctors WHERE status='available' LIMIT 1", cb);
};