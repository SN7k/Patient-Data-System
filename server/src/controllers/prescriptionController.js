const Prescription = require("../models/Prescription");

exports.createPrescription = async (req, res) => {
  try {
    const prescription = new Prescription(req.body);
    await prescription.save();
    res.status(201).json({ 
      success: true, 
      prescription 
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAllPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({})
      .populate('patientId', 'name age gender')
      .populate('doctorId', 'name specialization')
      .sort({ createdAt: -1 });
    res.json({ 
      success: true, 
      prescriptions 
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getPrescription = async (req, res) => {
  try {
    const prescription = await Prescription.findById(req.params.id)
      .populate('patientId', 'name age gender contact')
      .populate('doctorId', 'name specialization');
    if (!prescription) return res.status(404).json({ error: "Prescription not found" });
    res.json({ 
      success: true, 
      prescription 
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getPrescriptionsByPatient = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ patientId: req.params.patientId })
      .populate('doctorId', 'name specialization')
      .sort({ createdAt: -1 });
    res.json({ 
      success: true, 
      prescriptions 
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getPrescriptionsByDoctor = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ doctorId: req.params.doctorId })
      .populate('patientId', 'name age gender')
      .sort({ createdAt: -1 });
    res.json({ 
      success: true, 
      prescriptions 
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};