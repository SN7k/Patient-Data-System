const mongoose = require("mongoose");

const PatientSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true, 
    trim: true 
  },
  age: { 
    type: Number, 
    required: true, 
    min: 0, 
    max: 150 
  },
  gender: { 
    type: String, 
    enum: ["Male", "Female", "Other"], 
    required: true 
  },
  barcode: { 
    type: String, 
    unique: true, 
    required: true 
  },
  contact: { 
    type: String, 
    required: true, 
    validate: {
      validator: function (v) {
        return /^[0-9]{10}$/.test(v);
      },
      message: props => `${props.value} is not a valid phone number!`
    }
  },
  address: { 
    type: String, 
    default: "Not provided" 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
});

const Patient = mongoose.model("Patient", PatientSchema);

module.exports = Patient;