const { timeStamp } = require("console");
const mongoose = require("mongoose");
const { ref } = require("process");
const medicalRecordSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true,
    },

    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
    },
    diagnosis: { type: String, required: true },
   
    prescriptions: { type: String, required: true },
  },
  { timeseries: true }
);
