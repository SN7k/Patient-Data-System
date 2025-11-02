const mongoose = require("mongoose");

const VisitHistorySchema = new mongoose.Schema({
  patientId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Patient", 
    required: true 
  },
  doctorId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Doctor", 
    required: true 
  },
  visitDate: {
    type: Date,
    default: Date.now
  },
  department: {
    type: String,
    required: true
  },
  reason: { 
    type: String, 
    required: true 
  },
  status: {
    type: String,
    enum: ['Scheduled', 'In Progress', 'Completed', 'Cancelled'],
    default: 'Scheduled'
  },
  notes: {
    type: String
  },
  vitals: {
    bp: String,
    pulse: String,
    temperature: String,
    weight: String
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
});

const VisitHistory = mongoose.model("VisitHistory", VisitHistorySchema);
module.exports = VisitHistory;