const db = require("../config/db");

exports.createPatient = (data, cb) => {
    db.query("INSERT INTO patients SET ?", data, cb);
};