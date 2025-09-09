const express = require("express");
const {
  CreateShipment,
  addHop,
} = require("../controllers/shipment-controller");

const router = express.Router();

//all the routes
router.post("/create", CreateShipment);
router.post("/:shipment_number/hops/add", addHop);
router.get("/:shipment_number/hops",);

module.exports = router;
