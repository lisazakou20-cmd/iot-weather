const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  temperature: { type: Number, required: true },
  humidity: { type: Number, required: true },
  timestamp: { type: Date, required: true }
});

module.exports = mongoose.model("Reading", schema);
