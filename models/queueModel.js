const db = require("../config/db");

exports.getQueue = (cb) => {
    db.query(`
        SELECT tokens.token_number, patients.name, tokens.status, patients.priority
        FROM tokens
        JOIN patients ON tokens.patient_id = patients.id
        ORDER BY 
            FIELD(patients.priority, 'emergency', 'high', 'normal', 'low'),
            tokens.created_at
    `, cb);
};