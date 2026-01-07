const mongoose = require("mongoose");

const PatientSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    dateOfBirth: { type: date },
    gender: { type: String, enum: ["Male", "Female"], required: true },
    contactInfo: { type: Number, required: true },
    midicalHistory: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Patient", PatientSchema);
