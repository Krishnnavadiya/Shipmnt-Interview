const mongoose = require('mongoose');

const myschema = new mongoose.Schema({
  
}, { timestamps: true });

module.exports = mongoose.model("myschema",myschema);