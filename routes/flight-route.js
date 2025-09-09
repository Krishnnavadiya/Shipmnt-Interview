const express = require("express");
const {
  addFlight,
  updateFlight
} = require("../controllers/flight-controller");

const router = express.Router();

//all the routes
router.post("/:shipment_number/flights/add", addFlight);
router.put("/:flight_number/status", updateFlight);

module.exports = router;
