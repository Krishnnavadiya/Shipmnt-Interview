const express = require("express");
const connectDB = require("./database/db.js");
const shipmentroute = require("./routes/shipment-route.js");
const flightroute = require("./routes/flight-route.js");

require("dotenv").config();

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());

// Routes
app.use("/shipments", shipmentroute);
app.use("/flights", flightroute);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is now running on port ${PORT}`);
});

module.exports = app;
