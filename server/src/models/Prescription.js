const mongoose = require("mongoose");

const PrescriptionSchema = new mongoose.Schema({
  patientId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Patient", 
    required: true 
  },
  patientName: {
    type: String,
    required: true
  },
  doctorId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Doctor", 
    required: true 
  },
  doctorName: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  diagnosis: { 
    type: String,
    required: true 
  },
  medicines: [{
    name: { type: String, required: true },
    dosage: { type: String, required: true },
    frequency: { type: String, required: true },
    duration: { type: String, required: true }
  }],
  notes: { 
    type: String 
  },
  status: {
    type: String,
    enum: ['Pending', 'Completed', 'Cancelled'],
    default: 'Pending'
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
});

const Prescription = mongoose.model("Prescription", PrescriptionSchema);

module.exports = Prescription;