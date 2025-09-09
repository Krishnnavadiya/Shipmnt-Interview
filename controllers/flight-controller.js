const Flight = require("../models/flight");
const Shipment = require("../models/shipment");

//business logic
const addFlight = async (req, res) => {
  try {
    const { shipment_number } = req.params;
    const { carrier, from, to, flight_number, departure, arrival } = req.body;

    if (!carrier || !from || !to || !flight_number || !departure || !arrival) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const shipment = await Shipment.findOne({shipment_number});
    if (!shipment) {
      return res.status(404).json({
        success: false,
        message: "Shipment ID not found",
      });
    }

    const previousIndex = shipment.hops.indexOf(from);
    const nextIndex = shipment.hops.indexOf(to);

    if (
      previousIndex === -1 &&
      nextIndex === -1 &&
      nextIndex !== previousIndex + 1
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Unable to add a flight. The 'from' and 'to' locations are not consecutive hops for this shipment.",
      });
    }

    const newFlight = new Flight({
      flight_number,
      shipment_number,
      carrier,
      from,
      to,
      departure,
      arrival,
      status: "in-transit",
    });

    await newFlight.save();

    return res.status(201).json({
      success: true,
      message: "Flight information added successfully.",
      data: {
        shipment_number: shipment_number,
        flight_number: newFlight.flight_number,
        flight_path: `${newFlight.from} - ${newFlight.carrier} - ${newFlight.to}`,
        departure: newFlight.departure,
        arrival: newFlight.arrival,
        status: newFlight.status,
      },
    });
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const updateFlight = async (req, res) => {
  try {
    const { flight_number } = req.params;
    const { status } = req.body;

    if (!status || !['in-trasit', 'landed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be either in-transit or landed",
      });
    }

    const flight = await Flight.findOne({flight_number});
    if (!flight) {
      return res.status(400).json({
        success: false,
        message: "Flight ID not found",
      });
    }

    flight.status = status;
    await flight.save();
    
    return res.status(200).json({
      success: true,
      message: "Flight status updated successfully.",
      data: {
        "flight_number": flight.flight_number,
        "status": flight.status
      },
    });
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = { addFlight, updateFlight };
