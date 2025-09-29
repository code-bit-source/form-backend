const mongoose = require("mongoose");

const formSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  projectType: { type: String, required: true },
  details: { type: String },
  budget: { type: String, required: true }, // new field
}, { timestamps: true });

module.exports = mongoose.model("ClientForm", formSchema);
