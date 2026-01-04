const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: true,
    },
    specialization: { type: String, required: true },
    yearsOfExperience: { type: Number },
  },
  { timestamps: true }
);

module.exports=mongoose.model("Doctor",doctorSchema);
