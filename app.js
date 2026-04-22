require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/patients", require("./routes/patientRoutes"));
app.use("/api/doctors", require("./routes/doctorRoutes"));
app.use("/api/tokens", require("./routes/tokenRoutes"));
app.use("/api/queue", require("./routes/queueRoutes"));
app.use("/api/dashboard", require("./routes/dashboardRoutes"));

app.use(express.static("public"));

module.exports = app;