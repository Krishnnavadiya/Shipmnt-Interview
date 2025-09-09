const mongoose = require("mongoose");

const FlightSchema = new mongoose.Schema(
  {
    flight_number: {
      type: String,
      required: true,
      unique: true,
    },
    shipment_number: {
      type: String,
      required: true,
    },
    carrier: {
      type: String,
      required: true,
    },
    from: {
      type: String,
      required: true,
    },
    to: {
      type: String,
      required: true,
    },
    departure:{
        type: Number,
        required: true
    },
    arrival:{
        type: Number,
        required: true
    },
    status:{
        type: String,
        enum:["in-transit", "landed"],
        default: "in-transit"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Flight", FlightSchema);
