const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", require("./routes/authRoutes"));
app.use("/courses", require("./routes/courseRoutes"));
app.use("/teetimes", require("./routes/teeTimeRoutes.js"));
app.use("/bookings", require("./routes/bookingRoutes"));

module.exports = app;