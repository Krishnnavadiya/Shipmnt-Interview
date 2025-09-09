const Shipment = require("../models/shipment");

//business logic
const CreateShipment = async (req, res) => {
  try {
    const { origin, destination, shipment_number } = req.body;

    if (!origin || !destination) {
      return res.status(400).json({
        success: false,
        message: "Origin and destination are required fields.",
      });
    }

    const newShipment = new Shipment({
      shipment_number,
      origin,
      destination,
      hops: [origin, destination],
    });

    await newShipment.save();

    return res.status(200).json({
      success: true,
      message: "Shipment created successfully.",
      data: {
        shipment_number: newShipment.shipment_number,
        hops: newShipment.hops,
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

const addHop = async (req, res) => {
  try {
    const { shipment_number } = req.params;
    console.log(shipment_number);
    const { previous_hop, next_hop, new_hop } = req.body;

    const shipment = await Shipment.findOne({ shipment_number });
    if (!shipment) {
      return res.status(404).json({
        success: false,
        message: "Shipment with ID not found.",
      });
    }

    if (!previous_hop || !next_hop || !new_hop) {
      return res.status(400).json({
        success: false,
        message: "Previous_hop, next_hop and new_hop is required",
      });
    }

    const previousIndex = shipment.hops.indexOf(previous_hop);
    const nextIndex = shipment.hops.indexOf(next_hop);

    if (
      previousIndex === -1 ||
      nextIndex === -1 ||
      nextIndex !== previousIndex + 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Previous and next hops must be consecutive",
      });
    }

    shipment.hops.slice(nextIndex, 0, new_hop);
    await shipment.save();

    return res.status(200).json({
      success: true,
      message: "Hop added successfully",
      data: {
        shipment_number: shipment_number,
        hops: shipment.hops,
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

const getHops = async (req, res) => {
  try {
    const shipment_number = req.params;

    const shipment = await Shipment.findOne({ shipment_number });
    if (!shipment) {
      return res.status(404).json({
        success: false,
        message: `Shipment with ID ${shipment_number} not found.`,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Hops retrieved successfully.",
      data: {
        shipment_number: shipment.shipment_number,
        hops: shipment.hops,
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

module.exports = { CreateShipment, addHop, getHops };
