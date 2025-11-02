const Patient = require("../models/Patient");
const mongoose = require("mongoose");

exports.registerPatient = async (req, res) => {
  try {
      const patient = new Patient(req.body);
    await patient.save();
    res.status(201).json(patient);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.find({});
    res.json({
      count: patients.length,
      patients: patients
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getPatient = async (req, res) => {
  try {
    const { barcode } = req.params;  

    let patient;

    if (mongoose.Types.ObjectId.isValid(barcode)) {
      patient = await Patient.findOne({
        $or: [{ _id: barcode }, { barcode: barcode }]
      });
    } else {
      patient = await Patient.findOne({ barcode: barcode });
    }


    if (!patient) return res.status(404).json({ error: "Patient not found" });
    res.json(patient);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updatePatient = async (req, res) => {
  try {
    const { id } = req.params;
    const patient = await Patient.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    
    if (!patient) {
      return res.status(404).json({ error: "Patient not found" });
    }
    
    res.json({ patient });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deletePatient = async (req, res) => {
  try {
    const { id } = req.params;
    const patient = await Patient.findByIdAndDelete(id);
    
    if (!patient) {
      return res.status(404).json({ error: "Patient not found" });
    }
    
    res.json({ message: "Patient deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};