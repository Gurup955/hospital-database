const db = require("../config/db");

exports.createToken = (data, cb) => {
    db.query("INSERT INTO tokens SET ?", data, cb);
};

exports.getWaitingCount = (cb) => {
    db.query("SELECT COUNT(*) AS count FROM tokens WHERE status='waiting'", cb);
};