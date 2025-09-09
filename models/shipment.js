const mongoose = require('mongoose');

const ShipmentSchema = new mongoose.Schema({
    shipment_number:{
        type: String,
        required: true,
        unique: true
    },
    origin:{
        type: String,
        required: true
    },
    destination:{
        type: String,
        required: true
    },
    hops:[{
        type: String,
    }]
}, { timestamps: true });

module.exports = mongoose.model("Shipment",ShipmentSchema);